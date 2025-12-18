import ImageBlocks from "@/src/components/common/Card/ImageBlocks";

const ProductCard = () => {
  return (
    <section className="bg-white dark:bg-gray-950 py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Mobile Layout - Stacked */}
        <div className="flex flex-col gap-8 lg:hidden">
          {/* Text Section */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="h-2 w-2 rounded-full bg-black dark:bg-white animate-pulse" />
              <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wide">
                Nova Coleção
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              DESCUBRA O
              <br />
              FUTURO DO
              <br />
              <span className="bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                MOVIMENTO
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              A nova geração Nike chega com tecnologia criada para impulsionar
              você. Sinta o poder da inovação, do conforto extremo e do design
              que redefine performance.
            </p>
          </div>

          {/* Content Blocks - Mobile */}
          <ImageBlocks isMobile />
        </div>

        {/* Desktop/Tablet Layout - Side by Side */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_1.2fr] gap-12 xl:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 xl:space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div className="h-2 w-2 rounded-full bg-black dark:bg-white animate-pulse" />
                <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wide">
                  Nova Coleção
                </span>
              </div>

              <h1 className="text-6xl xl:text-7xl 2xl:text-8xl font-black tracking-tight text-gray-900 dark:text-white leading-[0.95]">
                DESCUBRA O
                <br />
                FUTURO DO
                <br />
                <span className="bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                  MOVIMENTO
                </span>
              </h1>
              
              <p className="text-xl xl:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl font-medium">
                Explore nossa curadoria de produtos Nike desenvolvidos para quem
                vive em constante evolução.
              </p>
            </div>

            <div className="space-y-4 text-gray-600 dark:text-gray-400 border-l-4 border-black dark:border-white pl-6">
              <p className="text-base xl:text-lg leading-relaxed">
                Performance não é só velocidade — é sensação, conforto e
                confiança em cada movimento. A Nike desenvolve tecnologia para
                levar você além, sem limites.
              </p>
              <p className="text-base xl:text-lg leading-relaxed">
                Cada peça é pensada nos mínimos detalhes: materiais avançados,
                construção precisa e design que une estilo e propósito.
              </p>
            </div>

            
          </div>

          {/* Right Column - Content Blocks Desktop */}
          <div className="grid grid-rows-[auto_auto] gap-6">
            <ImageBlocks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCard;