import React, { useState, useRef } from 'react'
import { toPng } from 'html-to-image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PostPreview from '@/components/PostPreview'
import BulkUpload from '@/components/BulkUpload'
import GalleryView from '@/components/GalleryView'
import {
  Plus, Trash2, Download, ChevronLeft, ChevronRight,
  Sparkles, Rocket, Zap, Heart, Star, TrendingUp,
  Code, Lightbulb, Target, Award, Coffee, Music,
  Camera, Palette, Book, MessageCircle, Users, Globe,
  Upload, Grid, Minus, Maximize, Flame, CloudRain, Square
} from 'lucide-react'

function App() {
  // Templates predefinidos
  const templates = {
    classic: {
      name: 'Classic',
      description: 'Card tradicional com cantos arredondados',
      icon: Square,
      color: 'purple',
      style: {
        gradient: 'purple',
        borderRadius: 'large',
        shadowEnabled: true,
        cardOpacity: 1,
        arrowPosition: 'bottom-right',
        usernamePosition: 'bottom-left',
        templateStyle: 'classic'
      }
    },
    outline: {
      name: 'Outline',
      description: 'Texto com contorno destacado, sem fundo',
      icon: Minus,
      color: 'purple',
      style: {
        gradient: 'purple',
        borderRadius: 'large',
        shadowEnabled: false,
        cardOpacity: 1,
        arrowPosition: 'bottom-right',
        usernamePosition: 'bottom-left',
        templateStyle: 'outline'
      }
    },
    sticker: {
      name: 'Sticker',
      description: 'Formato de adesivo com sombra elevada',
      icon: Maximize,
      color: 'pink',
      style: {
        gradient: 'pink',
        borderRadius: 'large',
        shadowEnabled: true,
        cardOpacity: 1,
        arrowPosition: 'bottom-center',
        usernamePosition: 'bottom-center',
        templateStyle: 'sticker'
      }
    },
    spray: {
      name: 'Spray',
      description: 'Efeito grafite com fundo texturizado',
      icon: Flame,
      color: 'orange',
      style: {
        gradient: 'orange',
        borderRadius: 'small',
        shadowEnabled: true,
        cardOpacity: 1,
        arrowPosition: 'bottom-center',
        usernamePosition: 'top-left',
        templateStyle: 'spray'
      }
    },
    stencil: {
      name: 'Stencil',
      description: 'Estilo spray paint através de molde',
      icon: Zap,
      color: 'blue',
      style: {
        gradient: 'blue',
        borderRadius: 'medium',
        shadowEnabled: true,
        cardOpacity: 1,
        arrowPosition: 'bottom-center',
        usernamePosition: 'bottom-center',
        templateStyle: 'stencil'
      }
    }
  }

  // Lista de ícones disponíveis
  const availableIcons = [
    { name: 'Sparkles', component: Sparkles },
    { name: 'Rocket', component: Rocket },
    { name: 'Zap', component: Zap },
    { name: 'Heart', component: Heart },
    { name: 'Star', component: Star },
    { name: 'TrendingUp', component: TrendingUp },
    { name: 'Code', component: Code },
    { name: 'Lightbulb', component: Lightbulb },
    { name: 'Target', component: Target },
    { name: 'Award', component: Award },
    { name: 'Coffee', component: Coffee },
    { name: 'Music', component: Music },
    { name: 'Camera', component: Camera },
    { name: 'Palette', component: Palette },
    { name: 'Book', component: Book },
    { name: 'MessageCircle', component: MessageCircle },
    { name: 'Users', component: Users },
    { name: 'Globe', component: Globe },
  ]

  const [slides, setSlides] = useState([
    {
      id: 1,
      badge: 'Vibe Coding',
      icon: null,
      title: 'O que é isso afinal?',
      subtitle: 'DARE = Design AI Reliable Engagement',
      description: 'Não, não é um feitiço do Harry Potter; é um framework open-source que ajuda a usar IA com método.',
      gradient: 'purple',
      arrowPosition: 'bottom-right',
      borderRadius: 'medium',
      shadowEnabled: true,
      cardOpacity: 1,
      image: null,
      imagePosition: 'right',
      imageShape: 'square',
      imageSize: 'medium',
      username: '',
      usernamePosition: 'bottom-left',
      templateStyle: 'classic'
    }
  ])

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [editingSlide, setEditingSlide] = useState(slides[0])
  const [showBulkUpload, setShowBulkUpload] = useState(false)
  const [showGalleryView, setShowGalleryView] = useState(false)
  const previewRef = useRef(null)

  const currentSlide = slides[currentSlideIndex]

  const updateEditingSlide = (field, value) => {
    setEditingSlide(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const saveSlide = () => {
    setSlides(prev => prev.map(slide =>
      slide.id === editingSlide.id ? editingSlide : slide
    ))
  }

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      badge: '',
      icon: null,
      title: '',
      subtitle: '',
      description: '',
      gradient: 'purple',
      arrowPosition: 'bottom-right',
      borderRadius: 'medium',
      shadowEnabled: true,
      cardOpacity: 1,
      image: null,
      imagePosition: 'right',
      imageShape: 'square',
      imageSize: 'medium',
      username: '',
      usernamePosition: 'bottom-left',
      templateStyle: 'classic'
    }
    setSlides(prev => [...prev, newSlide])
    setCurrentSlideIndex(slides.length)
    setEditingSlide(newSlide)
  }

  const deleteSlide = (id) => {
    if (slides.length === 1) {
      alert('Você precisa ter pelo menos 1 slide')
      return
    }

    setSlides(prev => prev.filter(slide => slide.id !== id))
    if (currentSlideIndex >= slides.length - 1) {
      setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))
    }
    setEditingSlide(slides[Math.max(0, currentSlideIndex - 1)])
  }

  const exportToImage = async () => {
    if (previewRef.current) {
      try {
        // Garantir que todas as imagens estejam carregadas
        const images = previewRef.current.getElementsByTagName('img')
        await Promise.all(
          Array.from(images).map(img => {
            if (img.complete) return Promise.resolve()
            return new Promise((resolve, reject) => {
              img.onload = resolve
              img.onerror = reject
              // Force reload se não estiver carregada
              if (!img.complete && img.src) {
                const src = img.src
                img.src = ''
                img.src = src
              }
            })
          })
        )

        // Aguardar renderização completa
        await new Promise(resolve => setTimeout(resolve, 500))

        // Primeira renderização (warm-up)
        await toPng(previewRef.current, {
          cacheBust: true,
          pixelRatio: 2,
          width: 1080,
          height: 1080,
        })

        // Aguardar um pouco
        await new Promise(resolve => setTimeout(resolve, 200))

        // Segunda renderização (a que vamos usar)
        const dataUrl = await toPng(previewRef.current, {
          cacheBust: true,
          pixelRatio: 2,
          width: 1080,
          height: 1080,
          backgroundColor: '#fff',
          skipFonts: false,
        })

        const link = document.createElement('a')
        link.download = `post-instagram-${currentSlideIndex + 1}.png`
        link.href = dataUrl
        link.click()
      } catch (err) {
        console.error('Erro ao exportar imagem:', err)
        alert('Erro ao exportar imagem. Tente novamente.')
      }
    }
  }

  const exportAllSlides = async () => {
    for (let i = 0; i < slides.length; i++) {
      setCurrentSlideIndex(i)

      // Aguarda um pouco para garantir que o componente renderizou
      await new Promise(resolve => setTimeout(resolve, 500))

      if (previewRef.current) {
        try {
          // Garantir que todas as imagens estejam carregadas
          const images = previewRef.current.getElementsByTagName('img')
          await Promise.all(
            Array.from(images).map(img => {
              if (img.complete) return Promise.resolve()
              return new Promise((resolve, reject) => {
                img.onload = resolve
                img.onerror = reject
                // Force reload se não estiver carregada
                if (!img.complete && img.src) {
                  const src = img.src
                  img.src = ''
                  img.src = src
                }
              })
            })
          )

          // Aguardar renderização completa
          await new Promise(resolve => setTimeout(resolve, 500))

          // Primeira renderização (warm-up)
          await toPng(previewRef.current, {
            cacheBust: true,
            pixelRatio: 2,
            width: 1080,
            height: 1080,
          })

          // Aguardar um pouco
          await new Promise(resolve => setTimeout(resolve, 200))

          // Segunda renderização (a que vamos usar)
          const dataUrl = await toPng(previewRef.current, {
            cacheBust: true,
            pixelRatio: 2,
            width: 1080,
            height: 1080,
            backgroundColor: '#fff',
            skipFonts: false,
          })

          const link = document.createElement('a')
          link.download = `post-instagram-${i + 1}.png`
          link.href = dataUrl
          link.click()

          // Aguarda um pouco antes da próxima exportação
          await new Promise(resolve => setTimeout(resolve, 500))
        } catch (err) {
          console.error(`Erro ao exportar slide ${i + 1}:`, err)
        }
      }
    }
  }

  const navigateSlide = (direction) => {
    const newIndex = direction === 'next'
      ? Math.min(currentSlideIndex + 1, slides.length - 1)
      : Math.max(currentSlideIndex - 1, 0)

    setCurrentSlideIndex(newIndex)
    setEditingSlide(slides[newIndex])
  }

  const applyTemplate = (templateKey) => {
    const template = templates[templateKey]
    const updatedSlide = {
      ...editingSlide,
      ...template.style
    }
    setEditingSlide(updatedSlide)
    setSlides(prev => prev.map(slide =>
      slide.id === editingSlide.id ? updatedSlide : slide
    ))
  }

  // Sincroniza o editingSlide quando o slide atual muda
  React.useEffect(() => {
    if (slides[currentSlideIndex]) {
      setEditingSlide(slides[currentSlideIndex])
    }
  }, [currentSlideIndex, slides])

  // Função para upload em massa
  const handleBulkUpload = (newSlides) => {
    setSlides(newSlides)
    setCurrentSlideIndex(0)
    setEditingSlide(newSlides[0])
    setShowBulkUpload(false)
  }

  // Função para editar um slide a partir da galeria
  const handleEditFromGallery = (index) => {
    setCurrentSlideIndex(index)
    setEditingSlide(slides[index])
    setShowGalleryView(false)
  }

  // Função para reordenar slides
  const handleReorderSlides = (newSlides) => {
    setSlides(newSlides)
    // Atualiza o editingSlide se necessário
    if (currentSlideIndex < newSlides.length) {
      setEditingSlide(newSlides[currentSlideIndex])
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Gerador de Posts Instagram</h1>
          <p className="text-gray-600 mb-4">Crie carrosséis completos com design profissional</p>

          {/* Botões de Ação Rápida */}
          <div className="flex justify-center gap-3">
            <Button onClick={() => setShowBulkUpload(true)} variant="outline" size="lg">
              <Upload className="w-4 h-4 mr-2" />
              Upload em Massa
            </Button>
            <Button onClick={() => setShowGalleryView(true)} variant="outline" size="lg">
              <Grid className="w-4 h-4 mr-2" />
              Ver Todos ({slides.length})
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>Editor - Slide {currentSlideIndex + 1}/{slides.length}</span>
                  <Button onClick={addSlide} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Novo Slide
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Templates */}
                <div>
                  <label className="block text-sm font-medium mb-2">Templates Predefinidos</label>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(templates).map(([key, template]) => {
                      const IconComponent = template.icon
                      return (
                        <button
                          key={key}
                          onClick={() => applyTemplate(key)}
                          className="p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-md ${
                              template.color === 'purple' ? 'bg-purple-100' :
                              template.color === 'blue' ? 'bg-blue-100' :
                              template.color === 'orange' ? 'bg-orange-100' :
                              'bg-pink-100'
                            }`}>
                              <IconComponent className={`w-5 h-5 ${
                                template.color === 'purple' ? 'text-purple-600' :
                                template.color === 'blue' ? 'text-blue-600' :
                                template.color === 'orange' ? 'text-orange-600' :
                                'text-pink-600'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm text-gray-900 group-hover:text-blue-700">
                                {template.name}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {template.description}
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Clique em um template para aplicar o estilo ao slide atual
                  </p>
                </div>

                <div className="border-t pt-4">
                  <label className="block text-sm font-medium mb-2">Badge (topo)</label>
                  <Input
                    placeholder="Ex: Vibe Coding"
                    value={editingSlide.badge}
                    onChange={(e) => updateEditingSlide('badge', e.target.value)}
                    onBlur={saveSlide}
                    disabled={!!editingSlide.icon}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {editingSlide.icon ? 'Desmarque o ícone para usar texto' : 'Ou escolha um ícone abaixo'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ícone (substitui badge)</label>
                  <div className="grid grid-cols-6 gap-2">
                    {availableIcons.map(({ name, component: Icon }) => (
                      <button
                        key={name}
                        onClick={() => {
                          const updatedSlide = {
                            ...editingSlide,
                            icon: editingSlide.icon === name ? null : name,
                            badge: editingSlide.icon === name ? editingSlide.badge : ''
                          }
                          setEditingSlide(updatedSlide)
                          setSlides(prev => prev.map(slide =>
                            slide.id === editingSlide.id ? updatedSlide : slide
                          ))
                        }}
                        className={`p-3 rounded-lg border-2 transition-all hover:bg-gray-100 ${
                          editingSlide.icon === name
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200'
                        }`}
                        title={name}
                      >
                        <Icon size={24} className={editingSlide.icon === name ? 'text-blue-600' : 'text-gray-600'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upload de Imagem */}
                <div className="pt-4 border-t">
                  <label className="block text-sm font-medium mb-2">Imagem (opcional)</label>
                  <div className="space-y-3">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          const reader = new FileReader()
                          reader.onload = (event) => {
                            const updatedSlide = { ...editingSlide, image: event.target?.result }
                            setEditingSlide(updatedSlide)
                            setSlides(prev => prev.map(slide =>
                              slide.id === editingSlide.id ? updatedSlide : slide
                            ))
                          }
                          reader.readAsDataURL(file)
                        }
                      }}
                      className="cursor-pointer"
                    />
                    {editingSlide.image && (
                      <>
                        <div className="flex gap-2 items-center">
                          <img
                            src={editingSlide.image}
                            alt="Preview"
                            className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200"
                          />
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              const updatedSlide = { ...editingSlide, image: null }
                              setEditingSlide(updatedSlide)
                              setSlides(prev => prev.map(slide =>
                                slide.id === editingSlide.id ? updatedSlide : slide
                              ))
                            }}
                          >
                            Remover
                          </Button>
                        </div>

                        {/* Posição da Imagem */}
                        <div>
                          <label className="block text-sm font-medium mb-2">Posição da Imagem</label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { value: 'left', label: 'Esquerda' },
                              { value: 'right', label: 'Direita' },
                              { value: 'bottom', label: 'Inferior' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => {
                                  const updatedSlide = { ...editingSlide, imagePosition: option.value }
                                  setEditingSlide(updatedSlide)
                                  setSlides(prev => prev.map(slide =>
                                    slide.id === editingSlide.id ? updatedSlide : slide
                                  ))
                                }}
                                className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                                  editingSlide.imagePosition === option.value
                                    ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Formato da Imagem */}
                        <div>
                          <label className="block text-sm font-medium mb-2">Formato da Imagem</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { value: 'square', label: 'Quadrado' },
                              { value: 'circle', label: 'Redondo' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => {
                                  const updatedSlide = { ...editingSlide, imageShape: option.value }
                                  setEditingSlide(updatedSlide)
                                  setSlides(prev => prev.map(slide =>
                                    slide.id === editingSlide.id ? updatedSlide : slide
                                  ))
                                }}
                                className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                                  editingSlide.imageShape === option.value
                                    ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Tamanho da Imagem */}
                        <div>
                          <label className="block text-sm font-medium mb-2">Tamanho da Imagem</label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { value: 'small', label: 'Pequeno' },
                              { value: 'medium', label: 'Médio' },
                              { value: 'large', label: 'Grande' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => {
                                  const updatedSlide = { ...editingSlide, imageSize: option.value }
                                  setEditingSlide(updatedSlide)
                                  setSlides(prev => prev.map(slide =>
                                    slide.id === editingSlide.id ? updatedSlide : slide
                                  ))
                                }}
                                className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                                  editingSlide.imageSize === option.value
                                    ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-gray-500">
                          Com imagem, subtítulo e descrição ficam ocultos
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Título Principal</label>
                  <Input
                    placeholder="Ex: O que é isso afinal?"
                    value={editingSlide.title}
                    onChange={(e) => updateEditingSlide('title', e.target.value)}
                    onBlur={saveSlide}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subtítulo/Fórmula</label>
                  <Input
                    placeholder="Ex: DARE = Design AI Reliable Engagement"
                    value={editingSlide.subtitle}
                    onChange={(e) => updateEditingSlide('subtitle', e.target.value)}
                    onBlur={saveSlide}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <Textarea
                    placeholder="Ex: Não, não é um feitiço do Harry Potter..."
                    value={editingSlide.description}
                    onChange={(e) => updateEditingSlide('description', e.target.value)}
                    onBlur={saveSlide}
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Gradiente de Fundo</label>
                  <div className="grid grid-cols-5 gap-2">
                    {['purple', 'blue', 'pink', 'orange', 'green'].map(color => (
                      <button
                        key={color}
                        onClick={() => {
                          const updatedSlide = { ...editingSlide, gradient: color }
                          setEditingSlide(updatedSlide)
                          setSlides(prev => prev.map(slide =>
                            slide.id === editingSlide.id ? updatedSlide : slide
                          ))
                        }}
                        className={`h-12 rounded-md transition-all ${
                          editingSlide.gradient === color ? 'ring-4 ring-blue-500 ring-offset-2' : ''
                        } ${
                          color === 'purple' ? 'bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700' :
                          color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-cyan-500' :
                          color === 'pink' ? 'bg-gradient-to-br from-pink-500 to-rose-500' :
                          color === 'orange' ? 'bg-gradient-to-br from-orange-500 to-red-500' :
                          'bg-gradient-to-br from-green-500 to-emerald-500'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Posição da Seta de Continuação</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { value: 'bottom-right', label: 'Inferior Direita' },
                      { value: 'bottom-center', label: 'Inferior Centro' },
                      { value: 'top-right', label: 'Superior Direita' },
                      { value: 'top-center', label: 'Superior Centro' }
                    ].map(position => (
                      <button
                        key={position.value}
                        onClick={() => {
                          const updatedSlide = { ...editingSlide, arrowPosition: position.value }
                          setEditingSlide(updatedSlide)
                          setSlides(prev => prev.map(slide =>
                            slide.id === editingSlide.id ? updatedSlide : slide
                          ))
                        }}
                        className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                          editingSlide.arrowPosition === position.value
                            ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {position.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    A seta só aparece em slides que não são o último
                  </p>
                </div>

                {/* Username */}
                <div>
                  <label className="block text-sm font-medium mb-2">@usuário (opcional)</label>
                  <Input
                    placeholder="Ex: @vibecoding"
                    value={editingSlide.username}
                    onChange={(e) => updateEditingSlide('username', e.target.value)}
                    onBlur={saveSlide}
                  />
                  {editingSlide.username && (
                    <div className="mt-3">
                      <label className="block text-sm font-medium mb-2">Posição do Username</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: 'bottom-left', label: 'Inferior Esquerda' },
                          { value: 'bottom-center', label: 'Inferior Centro' },
                          { value: 'top-left', label: 'Superior Esquerda' },
                          { value: 'top-center', label: 'Superior Centro' }
                        ].map(option => (
                          <button
                            key={option.value}
                            onClick={() => {
                              const updatedSlide = { ...editingSlide, usernamePosition: option.value }
                              setEditingSlide(updatedSlide)
                              setSlides(prev => prev.map(slide =>
                                slide.id === editingSlide.id ? updatedSlide : slide
                              ))
                            }}
                            className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                              editingSlide.usernamePosition === option.value
                                ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Customizações Visuais */}
                <div className="pt-4 border-t">
                  <h3 className="text-sm font-semibold mb-3">Customizações Visuais</h3>

                  {/* Border Radius */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Cantos Arredondados</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'small', label: 'Pequeno' },
                        { value: 'medium', label: 'Médio' },
                        { value: 'large', label: 'Grande' }
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => {
                            const updatedSlide = { ...editingSlide, borderRadius: option.value }
                            setEditingSlide(updatedSlide)
                            setSlides(prev => prev.map(slide =>
                              slide.id === editingSlide.id ? updatedSlide : slide
                            ))
                          }}
                          className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                            editingSlide.borderRadius === option.value
                              ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Shadow */}
                  <div className="mb-4">
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium">Sombra do Card</span>
                      <button
                        onClick={() => {
                          const updatedSlide = { ...editingSlide, shadowEnabled: !editingSlide.shadowEnabled }
                          setEditingSlide(updatedSlide)
                          setSlides(prev => prev.map(slide =>
                            slide.id === editingSlide.id ? updatedSlide : slide
                          ))
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          editingSlide.shadowEnabled ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            editingSlide.shadowEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </label>
                  </div>

                  {/* Card Opacity */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Opacidade do Card</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 0.9, label: '90%' },
                        { value: 0.95, label: '95%' },
                        { value: 1, label: '100%' }
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => {
                            const updatedSlide = { ...editingSlide, cardOpacity: option.value }
                            setEditingSlide(updatedSlide)
                            setSlides(prev => prev.map(slide =>
                              slide.id === editingSlide.id ? updatedSlide : slide
                            ))
                          }}
                          className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                            editingSlide.cardOpacity === option.value
                              ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button
                    variant="destructive"
                    onClick={() => deleteSlide(editingSlide.id)}
                    className="w-full"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Deletar Slide
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Slide Navigator */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <Button
                    onClick={() => navigateSlide('prev')}
                    disabled={currentSlideIndex === 0}
                    variant="outline"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Anterior
                  </Button>

                  <span className="text-sm text-gray-600">
                    Slide {currentSlideIndex + 1} de {slides.length}
                  </span>

                  <Button
                    onClick={() => navigateSlide('next')}
                    disabled={currentSlideIndex === slides.length - 1}
                    variant="outline"
                  >
                    Próximo
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="mt-4 flex gap-1 justify-center">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentSlideIndex(index)
                        setEditingSlide(slides[index])
                      }}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlideIndex
                          ? 'w-8 bg-blue-600'
                          : 'w-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Export Buttons */}
            <div className="flex gap-4">
              <Button onClick={exportToImage} className="flex-1" size="lg">
                <Download className="w-4 h-4 mr-2" />
                Exportar Slide Atual
              </Button>

              <Button onClick={exportAllSlides} variant="secondary" className="flex-1" size="lg">
                <Download className="w-4 h-4 mr-2" />
                Exportar Todos
              </Button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="flex flex-col items-center">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="relative" style={{ transform: 'scale(0.4)', transformOrigin: 'top center' }}>
                  <PostPreview
                    ref={previewRef}
                    slide={currentSlide}
                    showContinuationArrow={currentSlideIndex < slides.length - 1}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modais */}
      {showBulkUpload && (
        <BulkUpload
          onUpload={handleBulkUpload}
          onClose={() => setShowBulkUpload(false)}
        />
      )}

      {showGalleryView && (
        <GalleryView
          slides={slides}
          onClose={() => setShowGalleryView(false)}
          onEditSlide={handleEditFromGallery}
          onReorderSlides={handleReorderSlides}
        />
      )}
    </div>
  )
}

export default App
