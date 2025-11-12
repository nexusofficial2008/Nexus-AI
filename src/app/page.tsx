"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Code, Rocket, Star, ArrowRight, Sparkles, Bot, Shield, Target, Cpu, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Header */}
      <header className="border-b border-red-900/20 bg-black/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 via-red-700 to-red-900 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-3xl font-black bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
              NEXUS AI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-red-400 transition-colors font-medium">Recursos</a>
            <a href="#pricing" className="text-gray-300 hover:text-red-400 transition-colors font-medium">Preços</a>
            <a href="#about" className="text-gray-300 hover:text-red-400 transition-colors font-medium">Sobre</a>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all duration-300">
              COMEÇAR AGORA
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-red-950/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(220,38,38,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(220,38,38,0.05),transparent_50%)]"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-8 bg-gradient-to-r from-red-600/20 to-red-700/20 text-red-300 border-red-600/40 px-6 py-2 text-lg font-bold animate-pulse">
            <Target className="w-5 h-5 mr-2" />
            50% MAIS BARATO • MESMA QUALIDADE PREMIUM
          </Badge>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent leading-tight">
            NEXUS AI
          </h1>
          
          <div className="text-2xl md:text-3xl text-gray-200 mb-6 max-w-4xl mx-auto font-bold">
            A IA mais <span className="text-red-400 bg-red-400/10 px-3 py-1 rounded-lg">PODEROSA</span> e <span className="text-red-400 bg-red-400/10 px-3 py-1 rounded-lg">ACESSÍVEL</span> do planeta
          </div>
          
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Revolucione seu negócio com IA de última geração. <strong className="text-white">Qualidade enterprise, preço disruptivo.</strong> 
            Pare de pagar fortunas por tecnologia que deveria ser acessível.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button size="lg" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-12 py-6 text-xl font-bold shadow-2xl shadow-red-600/40 hover:shadow-red-600/60 transition-all duration-300 hover:scale-105">
              <Rocket className="w-6 h-6 mr-3" />
              COMEÇAR GRÁTIS AGORA
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-red-600/60 text-red-300 hover:bg-red-600/20 hover:border-red-500 px-12 py-6 text-xl font-bold transition-all duration-300 hover:scale-105">
              VER DEMONSTRAÇÃO
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-red-900/30">
              <Check className="w-8 h-8 text-red-400" />
              <span className="text-white font-bold text-lg">Setup em 30 Segundos</span>
              <span className="text-gray-400">Sem cartão, sem burocracia</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-red-900/30">
              <Shield className="w-8 h-8 text-red-400" />
              <span className="text-white font-bold text-lg">Segurança Militar</span>
              <span className="text-gray-400">Criptografia de nível bancário</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-red-900/30">
              <Sparkles className="w-8 h-8 text-red-400" />
              <span className="text-white font-bold text-lg">Suporte 24/7</span>
              <span className="text-gray-400">Time especializado sempre online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-gradient-to-b from-black via-red-950/5 to-black">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-red-600/20 text-red-300 border-red-600/40 px-4 py-2 text-base font-bold">
              RECURSOS REVOLUCIONÁRIOS
            </Badge>
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
              Tecnologia que <span className="text-red-400">DOMINA</span>
            </h2>
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
              Cada recurso foi projetado para <strong className="text-white">destruir a concorrência</strong>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">IA Ultra-Rápida</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  <strong className="text-red-300">10x mais rápida</strong> que qualquer concorrente. Resultados instantâneos.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">API Devastadora</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  Integração em <strong className="text-red-300">minutos</strong>, não em semanas. Documentação perfeita.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">Segurança Impenetrável</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  <strong className="text-red-300">Criptografia militar</strong> + compliance total. Seus dados blindados.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">Multi-Modal Supremo</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  Texto, imagem, áudio, vídeo. <strong className="text-red-300">Tudo em uma plataforma</strong> dominante.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">Escala Infinita</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  De <strong className="text-red-300">startup a enterprise</strong>. Cresce com você, sem limites.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-red-950/20 border-red-900/40 hover:border-red-600/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20 group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-2xl font-bold">Qualidade Brutal</CardTitle>
                <CardDescription className="text-gray-400 text-lg">
                  <strong className="text-red-300">99.9% de precisão</strong>. Resultados que fazem a diferença real.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-gradient-to-b from-black via-red-950/10 to-black">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-gradient-to-r from-red-600/30 to-red-700/30 text-red-200 border-red-500/50 px-6 py-3 text-xl font-black animate-pulse">
              🔥 PREÇOS REVOLUCIONÁRIOS 🔥
            </Badge>
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
              50% Mais <span className="text-red-400">BARATO</span>
            </h2>
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
              <strong className="text-white">Mesma qualidade premium</strong>, preço que <span className="text-red-400">destrói a concorrência</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <Card className="bg-gradient-to-b from-black/90 to-red-950/20 border-red-900/40 relative hover:scale-105 transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-white text-2xl font-bold mb-2">STARTER</CardTitle>
                <CardDescription className="text-gray-400 text-lg mb-6">
                  Perfeito para começar a dominar
                </CardDescription>
                <div className="mb-4">
                  <span className="text-5xl font-black text-white">$9</span>
                  <span className="text-gray-400 text-xl">/mês</span>
                </div>
                <div className="text-red-400 font-bold text-lg line-through opacity-75">Era $19/mês</div>
                <Badge className="bg-red-600/20 text-red-300 border-red-600/40 mt-2">
                  ECONOMIA DE $120/ANO
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <strong>10.000</strong> requests/mês
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    API completa
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Suporte especializado
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Documentação premium
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 text-lg">
                  COMEÇAR AGORA
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-gradient-to-b from-red-900/30 to-black/90 border-red-500 relative scale-110 shadow-2xl shadow-red-600/30">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 text-lg font-black">
                  🚀 MAIS POPULAR
                </Badge>
              </div>
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-white text-3xl font-black mb-2">PRO</CardTitle>
                <CardDescription className="text-gray-300 text-xl mb-6">
                  Para empresas que querem <strong className="text-red-300">dominar</strong>
                </CardDescription>
                <div className="mb-4">
                  <span className="text-6xl font-black text-white">$49</span>
                  <span className="text-gray-400 text-xl">/mês</span>
                </div>
                <div className="text-red-400 font-bold text-xl line-through opacity-75">Era $99/mês</div>
                <Badge className="bg-red-600/30 text-red-200 border-red-500/50 mt-2 text-lg">
                  ECONOMIA DE $600/ANO
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-gray-200 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <strong>100.000</strong> requests/mês
                  </li>
                  <li className="flex items-center gap-3 text-gray-200 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    API avançada + webhooks
                  </li>
                  <li className="flex items-center gap-3 text-gray-200 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Suporte prioritário 24/7
                  </li>
                  <li className="flex items-center gap-3 text-gray-200 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Analytics em tempo real
                  </li>
                  <li className="flex items-center gap-3 text-gray-200 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Modelos customizados
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 text-xl shadow-lg">
                  COMEÇAR AGORA
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="bg-gradient-to-b from-black/90 to-red-950/20 border-red-900/40 relative hover:scale-105 transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-white text-2xl font-bold mb-2">ENTERPRISE</CardTitle>
                <CardDescription className="text-gray-400 text-lg mb-6">
                  Para corporações que exigem o máximo
                </CardDescription>
                <div className="mb-4">
                  <span className="text-5xl font-black text-white">$199</span>
                  <span className="text-gray-400 text-xl">/mês</span>
                </div>
                <div className="text-red-400 font-bold text-lg line-through opacity-75">Era $399/mês</div>
                <Badge className="bg-red-600/20 text-red-300 border-red-600/40 mt-2">
                  ECONOMIA DE $2.400/ANO
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Requests <strong>ILIMITADOS</strong>
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    API personalizada
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Suporte dedicado 24/7
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    SLA 99.99% garantido
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-lg">
                    <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
                    Infraestrutura dedicada
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 text-lg">
                  FALAR COM VENDAS
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-400 text-lg mb-4">
              💳 <strong className="text-white">Sem cartão de crédito</strong> • 🚀 <strong className="text-white">Setup instantâneo</strong> • 🔒 <strong className="text-white">Cancele quando quiser</strong>
            </p>
            <Badge className="bg-red-600/20 text-red-300 border-red-600/40 px-4 py-2">
              Garantia de 30 dias ou seu dinheiro de volta
            </Badge>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-red-900/30 via-black to-red-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1),transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">
            Pronto para <span className="text-red-400">DOMINAR</span>?
          </h2>
          <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-medium">
            Junte-se a <strong className="text-white">milhares de desenvolvedores</strong> que já escolheram a revolução
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-12 py-6 text-2xl font-black shadow-2xl shadow-red-600/50 hover:shadow-red-600/70 transition-all duration-300 hover:scale-110">
              <Rocket className="w-7 h-7 mr-3" />
              COMEÇAR REVOLUÇÃO AGORA
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-red-600/60 text-red-300 hover:bg-red-600/20 hover:border-red-500 px-12 py-6 text-2xl font-bold transition-all duration-300 hover:scale-110">
              AGENDAR DEMO EXCLUSIVA
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-black text-red-400 mb-2">10x</div>
              <div className="text-white font-bold">Mais Rápido</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-red-400 mb-2">50%</div>
              <div className="text-white font-bold">Mais Barato</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-red-400 mb-2">99.9%</div>
              <div className="text-white font-bold">Precisão</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-red-900/30 bg-black/95 py-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="flex items-center gap-3 mb-8 md:mb-0">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 via-red-700 to-red-900 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <span className="text-4xl font-black bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
                NEXUS AI
              </span>
            </div>
            <div className="flex gap-8 text-gray-400">
              <a href="#" className="hover:text-red-400 transition-colors font-medium text-lg">Termos</a>
              <a href="#" className="hover:text-red-400 transition-colors font-medium text-lg">Privacidade</a>
              <a href="#" className="hover:text-red-400 transition-colors font-medium text-lg">Contato</a>
              <a href="#" className="hover:text-red-400 transition-colors font-medium text-lg">Suporte</a>
            </div>
          </div>
          <div className="border-t border-red-900/30 pt-8 text-center">
            <p className="text-gray-400 text-lg mb-2">
              © 2024 Nexus AI. Todos os direitos reservados.
            </p>
            <p className="text-red-400 font-bold text-xl">
              🚀 Revolucionando a IA com preços que destroem a concorrência
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}