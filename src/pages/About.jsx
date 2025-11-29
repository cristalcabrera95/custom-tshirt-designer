import { Target, Eye, Shield, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Sobre Nosotros</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Conoce nuestra historia, misión y compromiso con la calidad
          </p>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Misión */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Misión</h2>
              <p className="text-gray-600 leading-relaxed">
                Proporcionar una plataforma innovadora y accesible que permita a nuestros clientes 
                expresar su creatividad a través de la personalización de prendas de vestir de alta 
                calidad. Nos comprometemos a ofrecer productos excepcionales, un servicio al cliente 
                impecable y una experiencia de diseño intuitiva que inspire y empodere a cada persona 
                a crear algo único y significativo.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Visión</h2>
              <p className="text-gray-600 leading-relaxed">
                Ser la plataforma líder en Latinoamérica para la personalización de ropa, reconocida 
                por nuestra innovación tecnológica, calidad superior y compromiso con la satisfacción 
                del cliente. Aspiramos a democratizar el diseño de moda, haciendo que la expresión 
                personal a través de la ropa sea accesible para todos, mientras mantenemos los más 
                altos estándares de sostenibilidad y responsabilidad social.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestra Historia</h2>
          </div>
          
          <div className="prose max-w-none text-gray-600">
            <p className="mb-4">
              CustomTees nació en 2023 con una visión clara: democratizar el diseño de moda y 
              permitir que cada persona pueda llevar sus ideas creativas en sus prendas favoritas. 
              Lo que comenzó como un pequeño proyecto entre amigos apasionados por la tecnología 
              y la moda, se ha convertido en una plataforma completa de personalización de ropa.
            </p>
            <p className="mb-4">
              Nuestro equipo está compuesto por diseñadores, desarrolladores y expertos en impresión 
              textil que comparten la misma pasión: hacer que el proceso de diseño sea tan divertido 
              y sencillo como sea posible, sin comprometer la calidad del producto final.
            </p>
            <p>
              Hoy, nos enorgullece servir a miles de clientes en todo México, ayudándoles a crear 
              diseños únicos para sus negocios, eventos especiales, o simplemente para expresar su 
              personalidad a través de su ropa.
            </p>
          </div>
        </div>
      </section>

      {/* Políticas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestras Políticas</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Política de Calidad</h3>
              <p className="text-gray-600">
                Utilizamos únicamente materiales premium certificados y procesos de impresión 
                de última generación. Cada producto pasa por rigurosos controles de calidad 
                antes de ser enviado.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Política de Devoluciones</h3>
              <p className="text-gray-600">
                Ofrecemos 30 días para devoluciones sin preguntas. Si no estás satisfecho con 
                tu compra, te reembolsamos el 100% de tu dinero o te enviamos un reemplazo.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Política de Privacidad</h3>
              <p className="text-gray-600">
                Protegemos tus datos personales con los más altos estándares de seguridad. 
                Nunca compartimos tu información con terceros sin tu consentimiento explícito.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Política de Envíos</h3>
              <p className="text-gray-600">
                Envíos a todo México en 5-7 días hábiles. Envío gratis en compras superiores 
                a $999. Rastreo en tiempo real de tu pedido desde que sale de nuestras instalaciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contáctanos</h2>
            <p className="text-gray-600">Estamos aquí para ayudarte</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Ubicación */}
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Ubicación</h3>
              <p className="text-gray-600">
                Av. Principal 123<br />
                Zapopan, Jalisco<br />
                México, 45050
              </p>
            </div>

            {/* Teléfono */}
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Teléfono</h3>
              <p className="text-gray-600">
                +52 33 1234 5678<br />
                Lun - Vie: 9:00 - 18:00<br />
                Sáb: 10:00 - 14:00
              </p>
            </div>

            {/* Email */}
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <p className="text-gray-600">
                contacto@customtees.com<br />
                soporte@customtees.com<br />
                ventas@customtees.com
              </p>
            </div>
          </div>

          {/* Redes Sociales */}
          <div className="mt-12 text-center">
            <h3 className="font-semibold text-lg mb-4">Síguenos en redes sociales</h3>
            <div className="flex justify-center space-x-6">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-200 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-200 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-200 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
