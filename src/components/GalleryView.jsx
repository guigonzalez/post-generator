import React, { useRef } from 'react'
import { toPng } from 'html-to-image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PostPreview from '@/components/PostPreview'
import { Download, X, Grid, Pencil, ChevronUp, ChevronDown } from 'lucide-react'

const GalleryView = ({ slides, onClose, onEditSlide, onDownloadAll, onReorderSlides }) => {
  const previewRefs = useRef({})

  const downloadSlide = async (slideId, index) => {
    const ref = previewRefs.current[slideId]
    if (!ref) return

    try {
      // Garantir que todas as imagens estejam carregadas
      const images = ref.getElementsByTagName('img')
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
      await toPng(ref, {
        cacheBust: true,
        pixelRatio: 2,
        width: 1080,
        height: 1080,
      })

      // Aguardar um pouco
      await new Promise(resolve => setTimeout(resolve, 200))

      // Segunda renderização (a que vamos usar)
      const dataUrl = await toPng(ref, {
        cacheBust: true,
        pixelRatio: 2,
        width: 1080,
        height: 1080,
        backgroundColor: '#fff',
        skipFonts: false,
      })

      const link = document.createElement('a')
      link.download = `post-instagram-${index + 1}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Erro ao exportar slide:', err)
      alert('Erro ao exportar slide. Tente novamente.')
    }
  }

  const downloadAllSlides = async () => {
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i]
      await downloadSlide(slide.id, i)

      // Aguarda um pouco entre downloads
      await new Promise(resolve => setTimeout(resolve, 800))
    }
  }

  const moveSlide = (index, direction) => {
    const newSlides = [...slides]
    const targetIndex = direction === 'up' ? index - 1 : index + 1

    if (targetIndex < 0 || targetIndex >= slides.length) return

    // Swap slides
    [newSlides[index], newSlides[targetIndex]] = [newSlides[targetIndex], newSlides[index]]
    onReorderSlides(newSlides)
  }

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Grid className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold">Visualização Geral</h2>
              <p className="text-sm text-gray-600">{slides.length} slide{slides.length !== 1 ? 's' : ''}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={downloadAllSlides} variant="default" size="lg">
              <Download className="w-4 h-4 mr-2" />
              Baixar Todos ({slides.length})
            </Button>
            <Button onClick={onClose} variant="outline" size="lg">
              <X className="w-4 h-4 mr-2" />
              Fechar
            </Button>
          </div>
        </div>
      </div>

      {/* Grid de Slides */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slides.map((slide, index) => (
            <Card key={slide.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <span>Slide {index + 1}</span>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => moveSlide(index, 'up')}
                      disabled={index === 0}
                      title="Mover para cima"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => moveSlide(index, 'down')}
                      disabled={index === slides.length - 1}
                      title="Mover para baixo"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEditSlide(index)}
                      title="Editar slide"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => downloadSlide(slide.id, index)}
                      title="Baixar apenas este slide"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-4">
                <div
                  className="relative overflow-hidden rounded-lg border-2 border-gray-200 mx-auto"
                  style={{
                    width: '270px',
                    height: '270px'
                  }}
                >
                  <div
                    style={{
                      transform: 'scale(0.25)',
                      transformOrigin: 'top left',
                      width: '1080px',
                      height: '1080px'
                    }}
                  >
                    <PostPreview
                      ref={(el) => {
                        if (el) previewRefs.current[slide.id] = el
                      }}
                      slide={slide}
                      showContinuationArrow={index < slides.length - 1}
                    />
                  </div>
                </div>

                {/* Slide Info */}
                <div className="mt-4 p-3 bg-gray-50 rounded-md">
                  <div className="space-y-1 text-xs">
                    {slide.icon && (
                      <p className="text-gray-600">
                        <strong>Ícone:</strong> {slide.icon}
                      </p>
                    )}
                    {slide.badge && (
                      <p className="text-gray-600">
                        <strong>Badge:</strong> {slide.badge}
                      </p>
                    )}
                    {slide.title && (
                      <p className="text-gray-600 truncate">
                        <strong>Título:</strong> {slide.title}
                      </p>
                    )}
                    <p className="text-gray-600">
                      <strong>Gradiente:</strong> {slide.gradient}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryView
