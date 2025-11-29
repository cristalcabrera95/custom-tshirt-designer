import { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Image as KonvaImage, Transformer } from 'react-konva';
import { Upload, Download, RotateCw, Trash2, ZoomIn, ZoomOut, Save, ArrowLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDesignerStore } from '../store';
import useImage from '../utils/useImage';

// Componente para la imagen del mockup (playera o sudadera)
const MockupImage = ({ src }) => {
  const [image] = useImage(src);
  return <KonvaImage image={image} width={500} height={600} id="mockup-bg" />;
};

// Componente para la imagen subida por el usuario
const UploadedImage = ({ imageUrl, isSelected, onSelect, imageProps, onTransform }) => {
  const [image] = useImage(imageUrl);
  const imageRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && imageRef.current) {
      trRef.current.nodes([imageRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
      <>
        <KonvaImage
            image={image}
            ref={imageRef}
            {...imageProps}
            draggable
            onClick={onSelect}
            onTap={onSelect}
            onDragEnd={(e) => {
              onTransform({
                ...imageProps,
                x: e.target.x(),
                y: e.target.y(),
              });
            }}
            onTransformEnd={(e) => {
              const node = imageRef.current;
              const scaleX = node.scaleX();
              const scaleY = node.scaleY();

              node.scaleX(1);
              node.scaleY(1);

              onTransform({
                ...imageProps,
                x: node.x(),
                y: node.y(),
                width: Math.max(5, node.width() * scaleX),
                height: Math.max(5, node.height() * scaleY),
                rotation: node.rotation(),
              });
            }}
        />
        {isSelected && (
            <Transformer
                ref={trRef}
                boundBoxFunc={(oldBox, newBox) => {
                  if (newBox.width < 5 || newBox.height < 5) {
                    return oldBox;
                  }
                  return newBox;
                }}
            />
        )}
      </>
  );
};

function Designer() {
  const location = useLocation();
  const navigate = useNavigate();
  const productFromRoute = location.state?.product;

  const {
    selectedGarment,
    setSelectedGarment,
    uploadedImage,
    setUploadedImage,
    baseProduct,
    setBaseProduct
  } = useDesignerStore();

  // Inicializar con el producto recibido
  useEffect(() => {
    if (productFromRoute) {
      setBaseProduct(productFromRoute);
      // Detectar tipo de prenda basado en el nombre o categoría
      const garmentType = productFromRoute.name.toLowerCase().includes('sudadera')
          ? 'hoodie'
          : 'tshirt';
      setSelectedGarment(garmentType);
    }
  }, [productFromRoute, setBaseProduct, setSelectedGarment]);

  const [imageProps, setImageProps] = useState({
    x: 150,
    y: 200,
    width: 200,
    height: 200,
    rotation: 0,
  });
  const [selectedId, setSelectedId] = useState(null);
  const [stageScale, setStageScale] = useState(1);

  const stageRef = useRef(null);
  const fileInputRef = useRef(null);

  // URLs de mockups - AHORA usa la imagen del producto si existe
  const mockups = {
    tshirt: baseProduct?.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    hoodie: baseProduct?.image || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop'
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result);
        setSelectedId('uploaded-image');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRotate = () => {
    setImageProps({
      ...imageProps,
      rotation: imageProps.rotation + 45,
    });
  };

  const handleZoomIn = () => {
    setStageScale(Math.min(stageScale + 0.1, 2));
  };

  const handleZoomOut = () => {
    setStageScale(Math.max(stageScale - 0.1, 0.5));
  };

  const handleClearImage = () => {
    setUploadedImage(null);
    setSelectedId(null);
    setImageProps({
      x: 150,
      y: 200,
      width: 200,
      height: 200,
      rotation: 0,
    });
  };

  const handleExport = () => {
    if (stageRef.current) {
      // IMPORTANTE: Deseleccionar antes de exportar
      setSelectedId(null);

      // Dar tiempo para que se actualice el estado
      setTimeout(() => {
        const uri = stageRef.current.toDataURL();
        const link = document.createElement('a');
        link.download = 'design.png';
        link.href = uri;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 100);
    }
  };

  const handleSaveDesign = () => {
    if (uploadedImage) {
      // Deseleccionar antes de guardar
      setSelectedId(null);

      setTimeout(() => {
        // Aquí podrías guardar el diseño en el store o hacer algo más
        alert('Diseño guardado exitosamente. ¡Puedes agregarlo al carrito!');
      }, 100);
    } else {
      alert('Por favor sube una imagen primero');
    }
  };

  const checkDeselect = (e) => {
    // Verificar si el click fue en el Stage, Layer o en el MockupImage (background)
    const clickedOnEmpty = e.target === e.target.getStage() ||
        e.target.getClassName() === 'Image' && e.target.attrs.id === 'mockup-bg';
    if (clickedOnEmpty) {
      setSelectedId(null);
    }
  };

  return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <button
                  onClick={() => navigate(-1)}
                  className="flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-2"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Volver
              </button>
              <h1 className="text-3xl font-bold text-gray-900">
                {baseProduct
                    ? `Personalizar: ${baseProduct.name}`
                    : 'Diseñador de Prendas'
                }
              </h1>
              <p className="text-gray-600">
                Sube una imagen, ajústala y crea tu diseño personalizado
              </p>
            </div>
            {/* Mostrar info del producto base si existe */}
            {baseProduct && (
                <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
                  <img
                      src={baseProduct.image}
                      alt={baseProduct.name}
                      className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{baseProduct.name}</p>
                    <p className="text-primary-600 font-bold">${baseProduct.price}</p>
                  </div>
                </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Panel de herramientas */}
            <div className="lg:col-span-1 space-y-6">
              {/* Selección de prenda - Deshabilitar si viene de un producto */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="font-semibold text-lg text-gray-900 mb-4">
                  Tipo de Prenda
                </h2>
                {baseProduct && (
                    <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-900">
                        Personalizando: <strong>{baseProduct.name}</strong>
                      </p>
                    </div>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <button
                      onClick={() => !baseProduct && setSelectedGarment('tshirt')}
                      disabled={!!baseProduct}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                          selectedGarment === 'tshirt'
                              ? 'border-primary-600 bg-primary-50'
                              : 'border-gray-300 hover:border-primary-300'
                      } ${baseProduct ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop"
                        alt="Playera"
                        className="w-full h-24 object-cover rounded mb-2"
                    />
                    <p className="text-sm font-semibold text-gray-900">Playera</p>
                  </button>

                  <button
                      onClick={() => !baseProduct && setSelectedGarment('hoodie')}
                      disabled={!!baseProduct}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                          selectedGarment === 'hoodie'
                              ? 'border-primary-600 bg-primary-50'
                              : 'border-gray-300 hover:border-primary-300'
                      } ${baseProduct ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <img
                        src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200&h=200&fit=crop"
                        alt="Sudadera"
                        className="w-full h-24 object-cover rounded mb-2"
                    />
                    <p className="text-sm font-semibold text-gray-900">Sudadera</p>
                  </button>
                </div>
              </div>

              {/* Subir imagen */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="font-semibold text-lg text-gray-900 mb-4">
                  Tu Diseño
                </h2>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                />

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-primary-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center mb-3"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Subir Imagen
                </button>

                {uploadedImage && (
                    <button
                        onClick={handleClearImage}
                        className="w-full bg-red-50 text-red-600 px-4 py-3 rounded-lg font-semibold hover:bg-red-100 transition-colors flex items-center justify-center"
                    >
                      <Trash2 className="w-5 h-5 mr-2" />
                      Eliminar Imagen
                    </button>
                )}

                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Tip:</strong> Usa imágenes PNG con fondo transparente para mejores resultados
                  </p>
                </div>
              </div>

              {/* Herramientas */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="font-semibold text-lg text-gray-900 mb-4">
                  Herramientas
                </h2>

                <div className="space-y-2">
                  <button
                      onClick={handleRotate}
                      disabled={!uploadedImage}
                      className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCw className="w-5 h-5 mr-2" />
                    Rotar 45°
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={handleZoomIn}
                        className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center"
                    >
                      <ZoomIn className="w-5 h-5 mr-2" />
                      Zoom +
                    </button>

                    <button
                        onClick={handleZoomOut}
                        className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center"
                    >
                      <ZoomOut className="w-5 h-5 mr-2" />
                      Zoom -
                    </button>
                  </div>

                  <button
                      onClick={handleExport}
                      disabled={!uploadedImage}
                      className="w-full bg-green-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Exportar Diseño
                  </button>

                  <button
                      onClick={handleSaveDesign}
                      disabled={!uploadedImage}
                      className="w-full bg-primary-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Guardar y Continuar
                  </button>
                </div>
              </div>

              {/* Instrucciones */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="font-semibold text-lg text-gray-900 mb-4">
                  Instrucciones
                </h2>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>1. Selecciona el tipo de prenda</li>
                  <li>2. Sube tu imagen o diseño</li>
                  <li>3. Arrastra para posicionar</li>
                  <li>4. Usa los controles para ajustar tamaño</li>
                  <li>5. Rota si es necesario</li>
                  <li>6. Exporta o guarda tu diseño</li>
                </ul>
              </div>
            </div>

            {/* Canvas de Konva */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="font-semibold text-lg text-gray-900 mb-4">
                  Vista Previa
                </h2>

                <div className="flex justify-center bg-gray-100 rounded-lg p-8 overflow-auto">
                  <div style={{ transform: `scale(${stageScale})`, transformOrigin: 'top center' }}>
                    <Stage
                        width={500}
                        height={600}
                        ref={stageRef}
                        onMouseDown={checkDeselect}
                        onTouchStart={checkDeselect}
                    >
                      <Layer>
                        {/* Mockup de la prenda */}
                        <MockupImage src={mockups[selectedGarment]} />

                        {/* Imagen subida por el usuario */}
                        {uploadedImage && (
                            <UploadedImage
                                imageUrl={uploadedImage}
                                isSelected={selectedId === 'uploaded-image'}
                                onSelect={() => setSelectedId('uploaded-image')}
                                imageProps={imageProps}
                                onTransform={setImageProps}
                            />
                        )}
                      </Layer>
                    </Stage>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Zoom: {Math.round(stageScale * 100)}% •
                    {uploadedImage
                        ? ` Rotación: ${Math.round(imageProps.rotation)}°`
                        : ' Sube una imagen para comenzar'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default Designer;
