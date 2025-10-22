import React from 'react'
import * as LucideIcons from 'lucide-react'
import { ChevronRight } from 'lucide-react'

const PostPreview = React.forwardRef(({ slide, showContinuationArrow = false }, ref) => {
  const gradients = {
    purple: 'bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700',
    blue: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    pink: 'bg-gradient-to-br from-pink-500 to-rose-500',
    orange: 'bg-gradient-to-br from-orange-500 to-red-500',
    green: 'bg-gradient-to-br from-green-500 to-emerald-500',
  }

  const IconComponent = slide.icon ? LucideIcons[slide.icon] : null
  const templateStyle = slide.templateStyle || 'classic'

  // TEMPLATE OUTLINE - Texto com contorno destacado, sem fundo
  const renderOutline = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-20">
      {/* Badge ou Ícone */}
      {(slide.badge || IconComponent) && (
        <div className="mb-12">
          {IconComponent ? (
            <div className="bg-white text-purple-600 p-8 rounded-full inline-block border-4 border-white shadow-2xl">
              <IconComponent size={80} strokeWidth={3} />
            </div>
          ) : (
            <div
              className="inline-block px-10 py-5 rounded-full text-3xl font-black uppercase"
              style={{
                color: 'transparent',
                WebkitTextStroke: '3px white',
                textShadow: '0 0 20px rgba(255,255,255,0.5)'
              }}
            >
              {slide.badge}
            </div>
          )}
        </div>
      )}

      {/* Título com outline */}
      {slide.title && (
        <h1
          className="text-9xl font-black mb-10 leading-tight uppercase"
          style={{
            color: 'transparent',
            WebkitTextStroke: '4px white',
            textShadow: '0 0 30px rgba(255,255,255,0.6), 0 10px 40px rgba(0,0,0,0.3)'
          }}
        >
          {slide.title}
        </h1>
      )}

      {/* Subtítulo */}
      {slide.subtitle && !slide.image && (
        <h2
          className="text-5xl font-black mb-10 leading-tight uppercase"
          style={{
            color: 'transparent',
            WebkitTextStroke: '2px white',
            textShadow: '0 0 20px rgba(255,255,255,0.4)'
          }}
        >
          {slide.subtitle}
        </h2>
      )}

      {/* Descrição */}
      {slide.description && !slide.image && (
        <p className="text-white text-3xl font-bold leading-relaxed max-w-[800px] drop-shadow-2xl">
          {slide.description}
        </p>
      )}

      {/* Imagem */}
      {slide.image && (
        <div className="mt-10">
          <img
            src={slide.image}
            alt="Post"
            crossOrigin="anonymous"
            className={`object-cover ${
              slide.imageShape === 'circle' ? 'rounded-full' : 'rounded-3xl'
            } shadow-2xl border-8 border-white`}
            style={{
              width: slide.imageSize === 'small' ? '300px' :
                     slide.imageSize === 'large' ? '500px' : '400px',
              height: slide.imageSize === 'small' ? '300px' :
                      slide.imageSize === 'large' ? '500px' : '400px'
            }}
          />
        </div>
      )}
    </div>
  )

  // TEMPLATE STICKER - Formato de adesivo com sombra elevada
  const renderSticker = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-12">
      <div
        className="bg-white relative"
        style={{
          borderRadius: '73% 27% 55% 45% / 42% 58% 42% 58%',
          boxShadow: '0 40px 80px rgba(0, 0, 0, 0.4), 0 20px 40px rgba(0, 0, 0, 0.3)',
          border: '10px solid white',
          width: '880px',
          minHeight: '780px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(-2deg)',
          padding: '80px 100px'
        }}
      >
        {/* Badge ou Ícone */}
        {(slide.badge || IconComponent) && (
          <div className="mb-10">
            {IconComponent ? (
              <div
                className="bg-gradient-to-br from-pink-400 to-rose-500 text-white p-7 inline-block transform -rotate-6"
                style={{
                  borderRadius: '68% 32% 47% 53% / 55% 62% 38% 45%',
                  boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)'
                }}
              >
                <IconComponent size={75} strokeWidth={2.5} />
              </div>
            ) : (
              <div
                className="bg-gradient-to-br from-pink-400 to-rose-500 text-white px-9 py-4 text-2xl font-black inline-block uppercase transform -rotate-3"
                style={{
                  borderRadius: '65% 35% 52% 48% / 43% 57% 43% 57%',
                  boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)'
                }}
              >
                {slide.badge}
              </div>
            )}
          </div>
        )}

        {/* Título */}
        {slide.title && (
          <h1
            className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600 text-7xl font-black mb-6 leading-tight uppercase transform -rotate-1"
            style={{
              textShadow: '0 4px 20px rgba(236, 72, 153, 0.3)',
              maxWidth: '100%',
              wordWrap: 'break-word'
            }}
          >
            {slide.title}
          </h1>
        )}

        {/* Subtítulo */}
        {slide.subtitle && !slide.image && (
          <h2 className="text-gray-800 text-4xl font-extrabold mb-6 leading-tight transform rotate-1" style={{ maxWidth: '100%', wordWrap: 'break-word' }}>
            {slide.subtitle}
          </h2>
        )}

        {/* Descrição */}
        {slide.description && !slide.image && (
          <p className="text-gray-600 text-2xl font-bold leading-relaxed" style={{ maxWidth: '100%', wordWrap: 'break-word' }}>
            {slide.description}
          </p>
        )}

        {/* Imagem */}
        {slide.image && (
          <div className="mt-8 transform -rotate-2">
            <img
              src={slide.image}
              alt="Post"
              crossOrigin="anonymous"
              className={`object-cover ${
                slide.imageShape === 'circle' ? 'rounded-full' : ''
              } shadow-2xl`}
              style={{
                borderRadius: slide.imageShape === 'circle' ? '50%' : '62% 38% 55% 45% / 48% 52% 48% 52%',
                width: slide.imageSize === 'small' ? '300px' :
                       slide.imageSize === 'large' ? '500px' : '400px',
                height: slide.imageSize === 'small' ? '300px' :
                        slide.imageSize === 'large' ? '500px' : '400px',
                border: '6px solid white'
              }}
            />
          </div>
        )}
      </div>
    </div>
  )

  // TEMPLATE SPRAY - Efeito grafite com fundo texturizado
  const renderSpray = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-16 relative">
      {/* Fundo texturizado */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)'
        }}
      />

      {/* Badge highlight box */}
      {(slide.badge || IconComponent) && (
        <div className="relative mb-10">
          <div
            className="absolute inset-0 bg-yellow-300 transform -rotate-2"
            style={{
              filter: 'blur(8px)',
              opacity: 0.7,
              width: '110%',
              height: '110%',
              left: '-5%',
              top: '-5%'
            }}
          />
          {IconComponent ? (
            <div className="relative bg-white text-gray-900 p-7 inline-block transform rotate-1 border-4 border-gray-900">
              <IconComponent size={70} strokeWidth={3} />
            </div>
          ) : (
            <div className="relative bg-white text-gray-900 px-10 py-4 text-3xl font-black inline-block uppercase transform rotate-1 border-4 border-gray-900">
              {slide.badge}
            </div>
          )}
        </div>
      )}

      {/* Título com efeito spray */}
      {slide.title && (
        <div className="relative mb-10">
          {/* Highlight amarelo por trás */}
          <div
            className="absolute inset-0 bg-yellow-300 transform -rotate-1"
            style={{
              filter: 'blur(10px)',
              opacity: 0.6,
              width: '105%',
              height: '120%',
              left: '-2.5%',
              top: '-10%'
            }}
          />
          <h1
            className="relative text-gray-900 text-9xl font-black leading-none uppercase italic transform rotate-1"
            style={{
              textShadow: '4px 4px 0px rgba(0,0,0,0.2)',
              letterSpacing: '-0.05em'
            }}
          >
            {slide.title}
          </h1>
        </div>
      )}

      {/* Subtítulo */}
      {slide.subtitle && !slide.image && (
        <h2
          className="text-white text-5xl font-black mb-10 leading-tight uppercase transform -rotate-1"
          style={{
            textShadow: '3px 3px 0px rgba(0,0,0,0.3)'
          }}
        >
          {slide.subtitle}
        </h2>
      )}

      {/* Descrição */}
      {slide.description && !slide.image && (
        <p className="text-white text-3xl font-bold leading-relaxed max-w-[800px] drop-shadow-2xl">
          {slide.description}
        </p>
      )}

      {/* Imagem */}
      {slide.image && (
        <div className="mt-10 relative">
          <div
            className="absolute inset-0 bg-yellow-300"
            style={{
              filter: 'blur(15px)',
              opacity: 0.4,
              width: '110%',
              height: '110%',
              left: '-5%',
              top: '-5%'
            }}
          />
          <img
            src={slide.image}
            alt="Post"
            crossOrigin="anonymous"
            className={`relative object-cover ${
              slide.imageShape === 'circle' ? 'rounded-full' : 'rounded-xl'
            } transform rotate-2`}
            style={{
              width: slide.imageSize === 'small' ? '300px' :
                     slide.imageSize === 'large' ? '500px' : '400px',
              height: slide.imageSize === 'small' ? '300px' :
                      slide.imageSize === 'large' ? '500px' : '400px',
              border: '6px solid white',
              boxShadow: '8px 8px 0px rgba(0,0,0,0.3)'
            }}
          />
        </div>
      )}
    </div>
  )

  // TEMPLATE STENCIL - Estilo spray paint através de molde
  const renderStencil = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-20 relative">
      {/* Textura de parede */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Badge ou Ícone */}
      {(slide.badge || IconComponent) && (
        <div className="mb-12 relative">
          {IconComponent ? (
            <div className="bg-white p-8 inline-block rounded-xl shadow-2xl border-4 border-gray-900">
              <IconComponent size={80} strokeWidth={3.5} className="text-gray-900" />
            </div>
          ) : (
            <div
              className="inline-block px-12 py-5 text-3xl font-black uppercase tracking-tight"
              style={{
                background: 'white',
                color: '#1a1a1a',
                borderRadius: '8px',
                boxShadow: '0 8px 0 rgba(0,0,0,0.3), 0 15px 30px rgba(0,0,0,0.4)',
                border: '4px solid #1a1a1a',
                transform: 'rotate(-1deg)'
              }}
            >
              {slide.badge}
            </div>
          )}
        </div>
      )}

      {/* Título stencil */}
      {slide.title && (
        <div className="relative mb-10">
          {/* Sombra spray */}
          <h1
            className="absolute text-9xl font-black leading-none uppercase"
            style={{
              color: 'rgba(0, 0, 0, 0.4)',
              letterSpacing: '0.02em',
              transform: 'translate(6px, 6px)',
              filter: 'blur(4px)',
              WebkitTextStroke: '2px rgba(0, 0, 0, 0.2)'
            }}
          >
            {slide.title}
          </h1>
          {/* Texto principal */}
          <h1
            className="relative text-9xl font-black leading-none uppercase"
            style={{
              color: 'white',
              letterSpacing: '0.02em',
              textShadow: '0 2px 0 rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.3)',
              WebkitTextStroke: '3px rgba(0, 0, 0, 0.8)',
              paintOrder: 'stroke fill'
            }}
          >
            {slide.title}
          </h1>
        </div>
      )}

      {/* Subtítulo */}
      {slide.subtitle && !slide.image && (
        <div className="relative mb-10">
          {/* Sombra */}
          <h2
            className="absolute text-5xl font-black leading-tight uppercase"
            style={{
              color: 'rgba(0, 0, 0, 0.3)',
              letterSpacing: '0.02em',
              transform: 'translate(4px, 4px)',
              filter: 'blur(3px)'
            }}
          >
            {slide.subtitle}
          </h2>
          {/* Texto principal */}
          <h2
            className="relative text-5xl font-black leading-tight uppercase"
            style={{
              color: 'white',
              letterSpacing: '0.02em',
              textShadow: '0 2px 0 rgba(0,0,0,0.4)',
              WebkitTextStroke: '2px rgba(0, 0, 0, 0.6)'
            }}
          >
            {slide.subtitle}
          </h2>
        </div>
      )}

      {/* Descrição */}
      {slide.description && !slide.image && (
        <div
          className="relative bg-white px-10 py-6 text-3xl font-bold leading-relaxed max-w-[800px] text-gray-900"
          style={{
            borderRadius: '12px',
            boxShadow: '0 6px 0 rgba(0,0,0,0.2), 0 12px 25px rgba(0,0,0,0.3)',
            border: '3px solid #1a1a1a',
            transform: 'rotate(0.5deg)'
          }}
        >
          {slide.description}
        </div>
      )}

      {/* Imagem */}
      {slide.image && (
        <div className="mt-10 relative">
          {/* Sombra da imagem */}
          <div
            className="absolute rounded-2xl"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              filter: 'blur(15px)',
              width: '100%',
              height: '100%',
              transform: 'translate(8px, 8px)'
            }}
          />
          <img
            src={slide.image}
            alt="Post"
            crossOrigin="anonymous"
            className={`relative object-cover ${
              slide.imageShape === 'circle' ? 'rounded-full' : 'rounded-2xl'
            }`}
            style={{
              width: slide.imageSize === 'small' ? '300px' :
                     slide.imageSize === 'large' ? '500px' : '400px',
              height: slide.imageSize === 'small' ? '300px' :
                      slide.imageSize === 'large' ? '500px' : '400px',
              border: '6px solid white',
              boxShadow: '0 0 0 4px #1a1a1a'
            }}
          />
        </div>
      )}
    </div>
  )

  // TEMPLATE CLASSIC - Layout original com card (fallback)
  const renderClassic = () => (
    <div className="w-full max-w-[900px] min-h-[800px]">
      <div
        className="bg-gray-50 p-16 h-full flex flex-col justify-center"
        style={{
          borderRadius: slide.borderRadius === 'small' ? '20px' :
                       slide.borderRadius === 'large' ? '60px' : '40px',
          boxShadow: slide.shadowEnabled !== false ? '0 20px 40px rgba(0, 0, 0, 0.15)' : 'none',
          opacity: slide.cardOpacity || 1
        }}
      >
        {/* Badge ou Ícone */}
        {(slide.badge || IconComponent) && (
          <div className="flex justify-center mb-12">
            {IconComponent ? (
              <div className="bg-purple-500 text-white p-6 rounded-full">
                <IconComponent size={80} strokeWidth={2} />
              </div>
            ) : (
              <div className="bg-purple-500 text-white px-8 py-4 rounded-full text-2xl font-medium">
                {slide.badge}
              </div>
            )}
          </div>
        )}

        {/* Título */}
        {slide.title && (
          <h1 className="text-purple-700 text-7xl font-bold text-center mb-8 leading-tight">
            {slide.title}
          </h1>
        )}

        {/* Subtítulo */}
        {slide.subtitle && !slide.image && (
          <h2 className="text-indigo-900 text-6xl font-bold text-center mb-12 leading-tight">
            {slide.subtitle}
          </h2>
        )}

        {/* Descrição */}
        {slide.description && !slide.image && (
          <p className="text-gray-700 text-3xl text-center leading-relaxed">
            {slide.description}
          </p>
        )}

        {/* Imagem */}
        {slide.image && (
          <div className="flex justify-center mt-8">
            <img
              src={slide.image}
              alt="Post"
              crossOrigin="anonymous"
              className={`object-cover ${
                slide.imageShape === 'circle' ? 'rounded-full' : 'rounded-2xl'
              }`}
              style={{
                width: slide.imageSize === 'small' ? '250px' :
                       slide.imageSize === 'large' ? '450px' : '350px',
                height: slide.imageSize === 'small' ? '250px' :
                        slide.imageSize === 'large' ? '450px' : '350px'
              }}
            />
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div
      ref={ref}
      className="relative w-[1080px] h-[1080px] overflow-hidden"
      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 ${gradients[slide.gradient] || gradients.purple}`} />

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-center p-16">
        {/* Renderiza o template apropriado */}
        {templateStyle === 'outline' && renderOutline()}
        {templateStyle === 'sticker' && renderSticker()}
        {templateStyle === 'spray' && renderSpray()}
        {templateStyle === 'stencil' && renderStencil()}
        {templateStyle === 'classic' && renderClassic()}
      </div>

      {/* Indicador de continuação */}
      {showContinuationArrow && (
        <div className={`absolute ${
          slide.arrowPosition === 'bottom-center' ? 'bottom-8 left-1/2 -translate-x-1/2' :
          slide.arrowPosition === 'top-right' ? 'top-8 right-8' :
          slide.arrowPosition === 'top-center' ? 'top-8 left-1/2 -translate-x-1/2' :
          'bottom-8 right-8' // bottom-right default
        }`}>
          <ChevronRight size={56} className="text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
        </div>
      )}

      {/* Username */}
      {slide.username && (
        <div className={`absolute ${
          slide.usernamePosition === 'bottom-center' ? 'bottom-8 left-1/2 -translate-x-1/2' :
          slide.usernamePosition === 'top-left' ? 'top-8 left-8' :
          slide.usernamePosition === 'top-center' ? 'top-8 left-1/2 -translate-x-1/2' :
          'bottom-8 left-8' // bottom-left default
        }`}>
          <p className="text-white text-2xl font-medium drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
            {slide.username}
          </p>
        </div>
      )}
    </div>
  )
})

PostPreview.displayName = 'PostPreview'

export default PostPreview
