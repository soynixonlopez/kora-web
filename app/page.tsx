import Image from "next/image";
import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  Calendar,
  QrCode,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Shield,
  Zap,
  TrendingUp,
  Play,
  Phone,
  Mail,
  MapPin,
  Award,
  DollarSign,
  Heart,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      icon: Calendar,
      title: "Reserva Fácil",
      description: "Reserva tu cancha favorita en segundos desde cualquier dispositivo.",
    },
    {
      icon: QrCode,
      title: "Control por QR",
      description: "Acceso rápido y seguro con código QR único para cada reserva.",
    },
    {
      icon: Users,
      title: "Membresías",
      description: "Planes flexibles adaptados a tus necesidades deportivas.",
    },
    {
      icon: Clock,
      title: "Disponibilidad en Tiempo Real",
      description: "Consulta la disponibilidad de canchas al instante.",
    },
  ];

  const benefits = [
    "Sin complicaciones",
    "Acceso 24/7",
    "Cancelación flexible"
  ];

  const stats = [
    { value: "10,000+", label: "Usuarios Activos" },
    { value: "50,000+", label: "Reservas Mensuales" },
    { value: "4.9/5", label: "Calificación" },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Crea tu cuenta",
      description: "Regístrate en menos de 2 minutos y elige tu plan de membresía.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
    },
    {
      step: "2",
      title: "Reserva tu cancha",
      description: "Selecciona fecha, hora y cancha disponible. Todo en tiempo real.",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&h=600&fit=crop",
    },
    {
      step: "3",
      title: "Accede con tu QR",
      description: "Presenta tu código QR al llegar y disfruta de tu partido.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    },
  ];

  const testimonials = [
    {
      name: "Carlos Mendoza",
      role: "Jugador de Fútbol",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "La mejor plataforma para reservar canchas. Rápido, fácil y siempre encuentro disponibilidad.",
    },
    {
      name: "Ana García",
      role: "Entrenadora",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Perfecto para gestionar las reservas de mi equipo. El sistema QR es increíblemente práctico.",
    },
    {
      name: "Roberto Silva",
      role: "Aficionado al Tenis",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Nunca más problemas para encontrar cancha. Todo está disponible cuando lo necesito.",
    },
  ];

  const pricingPlans = [
    {
      name: "Básico",
      price: 29,
      period: "mes",
      features: [
        "50 horas/mes",
        "Reserva hasta 7 días antes",
        "Soporte por email",
        "Acceso a todas las canchas",
        "Cancelación gratuita",
      ],
      popular: false,
    },
    {
      name: "Premium",
      price: 59,
      period: "mes",
      features: [
        "100 horas/mes",
        "Reserva hasta 14 días antes",
        "Soporte prioritario 24/7",
        "Descuentos en eventos",
        "Cancelación sin cargo",
        "Estadísticas avanzadas",
      ],
      popular: true,
    },
    {
      name: "VIP",
      price: 99,
      period: "mes",
      features: [
        "200 horas/mes",
        "Reserva hasta 30 días antes",
        "Soporte dedicado",
        "Acceso exclusivo",
        "Entrenador personal incluido",
        "Eventos VIP",
      ],
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "¿Cómo funciona el sistema de reservas?",
      answer: "Simplemente crea tu cuenta, elige tu plan de membresía y comienza a reservar. Puedes ver la disponibilidad en tiempo real y reservar hasta con 30 días de anticipación según tu plan.",
    },
    {
      question: "¿Puedo cancelar una reserva?",
      answer: "Sí, puedes cancelar tus reservas sin cargo hasta 24 horas antes. Los usuarios Premium y VIP tienen políticas de cancelación más flexibles.",
    },
    {
      question: "¿Cómo funciona el código QR?",
      answer: "Cada vez que realizas una reserva, se genera un código QR único. Solo necesitas mostrarlo al llegar a la cancha para acceder inmediatamente.",
    },
    {
      question: "¿Qué tipos de canchas están disponibles?",
      answer: "Tenemos canchas de fútbol, tenis, básquet y vóley. Todas con mantenimiento profesional y equipamiento de primera calidad.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-white overflow-hidden">
          <div className="container-custom py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                  🏆 Plataforma #1 en Reservas Deportivas
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Reserva tu cancha deportiva{" "}
                  <span className="text-primary-600">en un clic</span>
                </h1>
                <p className="text-xl lg:text-2xl text-gray-600 mb-8">
                  La plataforma más moderna para gestionar tus reservas de
                  canchas deportivas. Membresías flexibles y control por QR.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link href="/register">
                    <Button size="lg" className="w-full sm:w-auto">
                      Comenzar Ahora
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      Iniciar Sesión
                    </Button>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-primary-600 mr-2" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative order-1 lg:order-2">
                <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=1200&fit=crop"
                    alt="Cancha de fútbol profesional"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-b border-gray-200">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold text-primary-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Todo lo que necesitas
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Características diseñadas para simplificar tu experiencia y
                hacer que reservar sea más fácil que nunca
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} hover className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                ¿Cómo funciona?
              </h2>
              <p className="text-xl text-gray-600">
                En solo 3 pasos simples, estarás jugando en tu cancha favorita
              </p>
            </div>
            <div className="space-y-12">
              {howItWorks.map((step, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold mb-4">
                      Paso {step.step}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Nuestras Canchas
              </h2>
              <p className="text-xl text-gray-600">
                Instalaciones de primera calidad para todos los deportes
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
                  title: "Cancha de Fútbol",
                  type: "Fútbol 11",
                },
                {
                  image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop",
                  title: "Cancha de Pádel",
                  type: "Pádel Individual",
                },
                {
                  image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop",
                  title: "Cancha de Básquet",
                  type: "Básquet Profesional",
                },
                {
                  image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=600&fit=crop",
                  title: "Cancha de Vóley",
                  type: "Vóley Playa",
                },
                {
                  image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
                  title: "Cancha de Fútbol 7",
                  type: "Fútbol Rápido",
                },
                {
                  image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
                  title: "Cancha de Tenis Dobles",
                  type: "Tenis Dobles",
                },
              ].map((court, index) => (
                <Card key={index} hover className="p-0 overflow-hidden">
                  <div className="relative aspect-video">
                    <Image
                      src={court.image}
                      alt={court.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {court.title}
                    </h3>
                    <p className="text-gray-600">{court.type}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Planes que se adaptan a ti
              </h2>
              <p className="text-xl text-gray-600">
                Elige el plan perfecto para tus necesidades deportivas
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <Card
                  key={index}
                  className={`relative ${plan.popular ? "ring-2 ring-primary-600 scale-105" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Más Popular
                      </span>
                    </div>
                  )}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-gray-900">
                        ${plan.price}
                      </span>
                      <span className="text-gray-600 ml-2">/{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/register" className="block">
                    <Button
                      className="w-full"
                      variant={plan.popular ? "primary" : "outline"}
                      size="lg"
                    >
                      Comenzar Ahora
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-primary-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Lo que dicen nuestros usuarios
              </h2>
              <p className="text-xl text-gray-600">
                Miles de deportistas confían en CuraWeb
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} hover>
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container-custom max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Preguntas Frecuentes
              </h2>
              <p className="text-xl text-gray-600">
                Todo lo que necesitas saber sobre CuraWeb
              </p>
            </div>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} hover>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pt-20 pb-12 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="container-custom text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-xl lg:text-2xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de usuarios que ya están reservando sus canchas
              favoritas. Comienza hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  Crear Cuenta Gratis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Ya tengo cuenta
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-primary-100">
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                <span>Sin tarjeta de crédito</span>
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                <span>Garantía de satisfacción</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
