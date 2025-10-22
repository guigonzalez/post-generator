import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Upload, FileJson, AlertCircle } from 'lucide-react'

const BulkUpload = ({ onUpload, onClose }) => {
  const [jsonInput, setJsonInput] = useState('')
  const [error, setError] = useState('')

  const exampleJSON = `[
  {
    "badge": "Exemplo",
    "icon": "Sparkles",
    "title": "Título do Slide",
    "subtitle": "Subtítulo aqui",
    "description": "Descrição detalhada do conteúdo",
    "gradient": "purple",
    "arrowPosition": "bottom-right",
    "borderRadius": "medium",
    "shadowEnabled": true,
    "cardOpacity": 1,
    "image": null,
    "imagePosition": "right",
    "imageShape": "square",
    "imageSize": "medium",
    "username": "@vibecoding",
    "usernamePosition": "bottom-left",
    "templateStyle": "outline"
  },
  {
    "badge": "Com Imagem",
    "icon": null,
    "title": "Slide com Foto",
    "subtitle": "",
    "description": "",
    "gradient": "blue",
    "arrowPosition": "bottom-center",
    "borderRadius": "large",
    "shadowEnabled": true,
    "cardOpacity": 0.95,
    "image": "data:image/png;base64,...",
    "imagePosition": "right",
    "imageShape": "circle",
    "imageSize": "large",
    "username": "",
    "usernamePosition": "bottom-center",
    "templateStyle": "sticker"
  }
]`

  const handleUpload = () => {
    try {
      const data = JSON.parse(jsonInput)

      if (!Array.isArray(data)) {
        setError('O JSON deve ser um array de slides')
        return
      }

      // Validar e adicionar IDs aos slides
      const validatedSlides = data.map((slide, index) => {
        if (typeof slide !== 'object') {
          throw new Error(`Slide ${index + 1} não é um objeto válido`)
        }

        return {
          id: Date.now() + index,
          badge: slide.badge || '',
          icon: slide.icon || null,
          title: slide.title || '',
          subtitle: slide.subtitle || '',
          description: slide.description || '',
          gradient: slide.gradient || 'purple',
          arrowPosition: slide.arrowPosition || 'bottom-right',
          borderRadius: slide.borderRadius || 'medium',
          shadowEnabled: slide.shadowEnabled !== false,
          cardOpacity: slide.cardOpacity || 1,
          image: slide.image || null,
          imagePosition: slide.imagePosition || 'right',
          imageShape: slide.imageShape || 'square',
          imageSize: slide.imageSize || 'medium',
          username: slide.username || '',
          usernamePosition: slide.usernamePosition || 'bottom-left',
          templateStyle: slide.templateStyle || 'classic'
        }
      })

      if (validatedSlides.length === 0) {
        setError('Nenhum slide válido encontrado')
        return
      }

      onUpload(validatedSlides)
      setError('')
      setJsonInput('')
    } catch (err) {
      setError(`Erro ao processar JSON: ${err.message}`)
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      setJsonInput(e.target?.result || '')
    }
    reader.readAsText(file)
  }

  const loadExample = () => {
    setJsonInput(exampleJSON)
    setError('')
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Upload className="w-6 h-6" />
              Upload em Massa
            </span>
            <Button variant="ghost" onClick={onClose}>✕</Button>
          </CardTitle>
          <CardDescription>
            Carregue múltiplos slides de uma vez usando JSON
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Carregar arquivo JSON
            </label>
            <div className="flex gap-2">
              <Input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="flex-1"
              />
              <Button onClick={loadExample} variant="outline">
                <FileJson className="w-4 h-4 mr-2" />
                Exemplo
              </Button>
            </div>
          </div>

          {/* JSON Input */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Ou cole o JSON aqui
            </label>
            <Textarea
              value={jsonInput}
              onChange={(e) => {
                setJsonInput(e.target.value)
                setError('')
              }}
              placeholder="Cole seu JSON aqui..."
              rows={12}
              className="font-mono text-sm"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Format Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <h4 className="font-medium text-sm mb-2 text-blue-900">Formato esperado:</h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li><strong>badge</strong>: Texto do badge (opcional se usar icon)</li>
              <li><strong>icon</strong>: Nome do ícone (Sparkles, Rocket, etc) ou null</li>
              <li><strong>title</strong>: Título principal</li>
              <li><strong>subtitle</strong>: Subtítulo ou fórmula (oculto se usar imagem)</li>
              <li><strong>description</strong>: Descrição detalhada (oculto se usar imagem)</li>
              <li><strong>gradient</strong>: purple, blue, pink, orange ou green</li>
              <li><strong>arrowPosition</strong>: bottom-right, bottom-center, top-right ou top-center</li>
              <li><strong>borderRadius</strong>: small, medium ou large</li>
              <li><strong>shadowEnabled</strong>: true ou false</li>
              <li><strong>cardOpacity</strong>: 0.9, 0.95 ou 1</li>
              <li><strong>image</strong>: URL base64 da imagem ou null</li>
              <li><strong>imagePosition</strong>: left, right ou bottom</li>
              <li><strong>imageShape</strong>: square ou circle</li>
              <li><strong>imageSize</strong>: small, medium ou large</li>
              <li><strong>username</strong>: @usuario (opcional)</li>
              <li><strong>usernamePosition</strong>: bottom-left, bottom-center, top-left ou top-center</li>
              <li><strong>templateStyle</strong>: classic, outline, sticker, spray ou stencil</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleUpload} disabled={!jsonInput.trim()}>
              <Upload className="w-4 h-4 mr-2" />
              Importar Slides
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default BulkUpload
