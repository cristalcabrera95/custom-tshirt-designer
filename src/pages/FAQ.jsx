import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Truck, MapPin, CreditCard, Package } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      category: 'Pedidos y Envíos',
      icon: Truck,
      questions: [
        {
          q: '¿Cuánto tiempo tarda en llegar mi pedido?',
          a: 'El tiempo de entrega es de 5-7 días hábiles para toda la República Mexicana. Una vez que tu pedido sea procesado, recibirás un código de rastreo para que puedas seguir tu envío en tiempo real.'
        },
        {
          q: '¿Cuál es el costo de envío?',
          a: 'El costo de envío varía según tu ubicación y el peso del pedido. Sin embargo, ofrecemos envío GRATIS en compras superiores a $999 MXN a toda la república.'
        },
        {
          q: '¿Puedo rastrear mi pedido?',
          a: 'Sí, una vez que tu pedido sea enviado, recibirás un correo electrónico con el número de rastreo y un enlace para seguir tu paquete en tiempo real.'
        }
      ]
    },
    {
      category: 'Diseño y Personalización',
      icon: Package,
      questions: [
        {
          q: '¿Qué formatos de imagen puedo usar?',
          a: 'Aceptamos los formatos más comunes: JPG, PNG, SVG y PDF. Para mejores resultados, recomendamos usar imágenes de alta resolución (300 DPI) en formato PNG con fondo transparente.'
        },
        {
          q: '¿Cuál es el tamaño máximo de impresión?',
          a: 'El área máxima de impresión varía según la prenda. Para playeras es de aproximadamente 30x40 cm en el frente y 30x35 cm en la espalda. Para sudaderas, el área es ligeramente mayor.'
        },
        {
          q: '¿Puedo ver una vista previa de mi diseño?',
          a: 'Sí, nuestro diseñador te muestra una vista previa en tiempo real de cómo quedará tu diseño en la prenda seleccionada. También puedes exportar una imagen de tu diseño antes de comprarlo.'
        },
        {
          q: '¿Los colores de mi diseño se verán iguales en la prenda?',
          a: 'Nos esforzamos por mantener la fidelidad de color al máximo. Sin embargo, puede haber ligeras variaciones debido al proceso de impresión y el material de la prenda. Recomendamos usar colores RGB para mejores resultados.'
        }
      ]
    },
    {
      category: 'Pagos y Facturación',
      icon: CreditCard,
      questions: [
        {
          q: '¿Qué métodos de pago aceptan?',
          a: 'Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), PayPal, transferencias bancarias y pagos en efectivo a través de OXXO y otros establecimientos.'
        },
        {
          q: '¿Es seguro comprar en CustomTees?',
          a: 'Sí, todas las transacciones están protegidas con encriptación SSL de 256 bits. No almacenamos información de tarjetas de crédito en nuestros servidores. Todos los pagos son procesados por plataformas certificadas.'
        },
        {
          q: '¿Puedo obtener factura?',
          a: 'Sí, puedes solicitar tu factura electrónica hasta 15 días después de tu compra. Solo necesitas enviar tus datos fiscales a facturacion@customtees.com junto con tu número de pedido.'
        }
      ]
    },
    {
      category: 'Productos y Tallas',
      icon: Package,
      questions: [
        {
          q: '¿Cómo sé qué talla elegir?',
          a: 'Cada producto tiene una guía de tallas detallada con medidas en centímetros. Te recomendamos medir una prenda que te quede bien y comparar las medidas con nuestra tabla de tallas.'
        },
        {
          q: '¿Qué tipo de telas usan?',
          a: 'Usamos algodón 100% premium para las playeras básicas, algodón peinado para las premium, y mezclas de algodón/poliéster para las prendas deportivas. Las sudaderas son de algodón fleece de alta calidad.'
        },
        {
          q: '¿Puedo lavar las prendas personalizadas?',
          a: 'Sí, todas nuestras impresiones son resistentes al lavado. Recomendamos lavar a máquina con agua fría, del revés, y evitar el uso de blanqueador. Para secar, usa temperatura baja o seca al aire libre.'
        }
      ]
    },
    {
      category: 'Devoluciones y Cambios',
      icon: MapPin,
      questions: [
        {
          q: '¿Puedo devolver mi pedido?',
          a: 'Sí, aceptamos devoluciones dentro de los 30 días posteriores a la entrega, siempre que la prenda no haya sido usada y conserve sus etiquetas originales. Los productos personalizados solo se pueden devolver si tienen defectos de fabricación.'
        },
        {
          q: '¿Qué hago si mi pedido llega defectuoso?',
          a: 'Si tu pedido llega con algún defecto, contáctanos inmediatamente a soporte@customtees.com con fotos del problema. Te enviaremos un reemplazo sin costo adicional.'
        },
        {
          q: '¿Puedo cambiar mi pedido por otra talla?',
          a: 'Sí, aceptamos cambios de talla dentro de los 15 días posteriores a la entrega. El cliente debe cubrir el costo de envío de regreso. Una vez recibida la prenda, enviaremos la nueva talla sin costo adicional.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HelpCircle className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Preguntas Frecuentes</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre nuestros productos y servicios
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div key={categoryIndex} className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.category}</h2>
                </div>

                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = `${categoryIndex}-${faqIndex}`;
                    const isOpen = openIndex === globalIndex;

                    return (
                      <div key={faqIndex} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <button
                          onClick={() => toggleFAQ(globalIndex)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-gray-900 pr-8">{faq.q}</span>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-primary-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ubicación */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <MapPin className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestra Ubicación</h2>
            <p className="text-gray-600">Visítanos en nuestra tienda física</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Dirección</h3>
              <p className="text-gray-600 mb-6">
                Av. Principal 123<br />
                Colonia Centro<br />
                Zapopan, Jalisco<br />
                México, CP 45050
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Horario de Atención</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Lunes a Viernes:</strong> 9:00 AM - 6:00 PM</li>
                <li><strong>Sábados:</strong> 10:00 AM - 2:00 PM</li>
                <li><strong>Domingos:</strong> Cerrado</li>
              </ul>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Contáctanos</h3>
                <p className="text-gray-600">
                  <strong>Teléfono:</strong> +52 33 1234 5678<br />
                  <strong>Email:</strong> contacto@customtees.com
                </p>
              </div>
            </div>

            <div className="rounded-lg h-96 overflow-hidden">
              <iframe
                  className="w-full h-full rounded-lg"
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.1095952255!2d-103.3496!3d20.6597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428b1f7c607cbc9%3A0xbb42a7ef73b2bda0!2sGuadalajara%2C%20Jal.!5e0!3m2!1ses!2smx!4v0000000000000"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿No encontraste lo que buscabas?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Nuestro equipo de soporte está listo para ayudarte
          </p>
          <a 
            href="mailto:soporte@customtees.com"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Contactar Soporte
          </a>
        </div>
      </section>
    </div>
  );
}

export default FAQ;
