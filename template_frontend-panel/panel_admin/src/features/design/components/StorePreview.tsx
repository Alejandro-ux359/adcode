import { ArrowRight, Search, ShoppingBag, ShoppingCart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { featuredProducts } from '../design-content'

function PreviewSneaker() {
  return (
    <svg
      viewBox="0 0 360 240"
      aria-hidden="true"
      className="pointer-events-none absolute -right-[1%] -bottom-[2%] h-[94%] w-auto"
    >
      <defs>
        <linearGradient id="spUpper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b6374" />
          <stop offset="55%" stopColor="#333946" />
          <stop offset="100%" stopColor="#1b1f27" />
        </linearGradient>
        <linearGradient id="spSole" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e3e6ec" />
          <stop offset="100%" stopColor="#aeb4c2" />
        </linearGradient>
        <linearGradient id="spMesh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6c7588" />
          <stop offset="100%" stopColor="#3a414f" />
        </linearGradient>
      </defs>
      <ellipse cx="196" cy="222" rx="150" ry="14" fill="#000" opacity="0.65" />
      <g transform="rotate(-7 190 140)">
        <path
          d="M52 180 C58 132 84 98 126 84 C156 74 186 76 214 88 C246 100 278 104 306 118 C334 132 352 156 354 190 L308 178 C230 166 120 164 52 180 Z"
          fill="url(#spUpper)"
        />
        <path
          d="M54 178 C58 146 76 118 104 102 C120 110 132 128 138 152 C142 168 138 176 130 178 C104 172 78 174 54 178 Z"
          fill="url(#spMesh)"
        />
        <path
          d="M300 128 C328 142 344 162 350 188 L312 180 C306 160 300 144 290 128 Z"
          fill="#3d4453"
        />
        <path
          d="M132 88 C150 78 178 78 202 88 L196 104 C176 97 154 97 138 104 Z"
          fill="#4a5262"
        />
        <path
          d="M138 88 C150 80 168 80 180 86 L176 110 L146 110 Z"
          fill="#5a6374"
        />
        <path
          d="M52 180 C58 132 84 98 126 84 C156 74 186 76 214 88 C246 100 278 104 306 118 C334 132 352 156 354 190"
          fill="none"
          stroke="#7a8398"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <path
          d="M112 98 L146 118 M128 87 L162 107 M146 79 L180 99 M164 74 L196 94"
          fill="none"
          stroke="#f1f3f7"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M170 114 C210 124 250 128 288 136"
          fill="none"
          stroke="#515868"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M64 172 C136 156 236 160 320 176"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M22 178 C110 160 230 166 308 178 L354 190 C364 198 362 214 348 220 C250 236 120 232 52 220 C28 214 16 198 22 178 Z"
          fill="url(#spSole)"
        />
        <path
          d="M26 206 C120 226 262 228 352 210 C344 226 300 234 220 234 C140 234 68 226 42 216 C32 212 28 210 26 206 Z"
          fill="#b8bec9"
          opacity="0.85"
        />
        <path
          d="M120 196 C170 204 220 206 268 204"
          fill="none"
          stroke="#9aa1b0"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
    </svg>
  )
}

function TileTshirt() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true" className="h-[86%] w-auto">
      <path
        d="M44 14 29 21 15 38l17 11 8-9v45h44V40l8 9 17-11-14-17-15-7c-2 8-8 12-15 12s-13-4-15-12Z"
        fill="#fbfcfe"
        stroke="#d3d8e3"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M44 14c2 8 8 12 15 12s13-4 15-12"
        fill="none"
        stroke="#c4cad6"
        strokeWidth="2"
      />
      <path
        d="M40 52c6 5 12 8 19 8"
        fill="none"
        stroke="#e1e5ed"
        strokeWidth="2"
      />
      <path
        d="M30 40c4 4 8 6 12 7"
        fill="none"
        stroke="#dfe3ec"
        strokeWidth="2"
      />
    </svg>
  )
}

function TileCap() {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className="h-[78%] w-auto">
      <path
        d="M36 56c0-22 14-36 33-36 17 0 30 13 30 33v5H36v-2Z"
        fill="#1a1d24"
      />
      <path
        d="M48 24c9-5 24-4 32 6"
        fill="none"
        stroke="#333a47"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M32 56h72c17 0 27 7 27 13-20 4-68 4-94 2-8-2-9-15-5-15Z"
        fill="#22262f"
      />
      <ellipse cx="93" cy="65" rx="22" ry="8" fill="#12151b" />
      <circle cx="66" cy="22" r="4" fill="#1a1d24" />
    </svg>
  )
}

function TileSneaker() {
  return (
    <svg viewBox="0 0 140 90" aria-hidden="true" className="h-[70%] w-auto">
      <ellipse cx="74" cy="80" rx="48" ry="5" fill="#d7dbe4" />
      <path
        d="M20 66c2-16 12-24 25-27l14 13 12-5 16 15c12 4 25 6 35 9 5 2 6 6 4 10l-2 4H24c-5-5-5-12-4-19Z"
        fill="#f7f8fb"
        stroke="#d9dee8"
        strokeWidth="1.5"
      />
      <path
        d="M40 50c8-6 17-8 27-6l13 14-17 6-23-14Z"
        fill="#eef0f5"
      />
      <path
        d="M46 48l16 16M55 45l15 16M64 42l14 16M73 40l13 15"
        stroke="#cfd4df"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19 70h104c0 6-4 9-10 9H29c-8 0-11-3-10-9Z"
        fill="#eceef2"
      />
      <path
        d="M19 73h104c-1 4-4 6-9 6H29c-6 0-9-2-10-6Z"
        fill="#c3c8d3"
      />
    </svg>
  )
}

function TileHeadphones() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-[92%] w-auto">
      <path
        d="M16 68C16 34 36 14 62 14s40 20 40 54"
        fill="none"
        stroke="#20242c"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M20 66C22 38 40 20 62 20s36 16 38 46"
        fill="none"
        stroke="#3b424f"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="8" y="56" width="32" height="46" rx="15" fill="#171a21" />
      <rect x="13" y="62" width="22" height="34" rx="11" fill="#2d3340" />
      <rect x="84" y="56" width="32" height="46" rx="15" fill="#171a21" />
      <rect x="89" y="62" width="22" height="34" rx="11" fill="#2d333f" />
    </svg>
  )
}

const tileArt = {
  tshirt: TileTshirt,
  cap: TileCap,
  sneaker: TileSneaker,
  headphones: TileHeadphones,
}

export function StorePreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex h-[552px] flex-col overflow-hidden rounded-[14px] border border-border bg-white shadow-[0_8px_26px_rgba(15,29,66,0.07)]',
        className,
      )}
    >
      <div className="flex h-[40px] shrink-0 items-center gap-3 px-3.5">
        <span className="grid size-[22px] place-items-center rounded-[6px] bg-[#1f6ef5] text-white">
          <ShoppingBag className="size-[13px]" strokeWidth={2.2} />
        </span>
        <span className="text-[13px] font-bold tracking-[-0.01em] text-foreground">
          Mi Tienda
        </span>
        <span className="ml-[22px] flex items-center gap-4 text-[9.5px] font-medium text-foreground">
          <span>Inicio</span>
          <span>Tienda</span>
          <span>Contacto</span>
        </span>
        <span className="ml-auto flex items-center gap-3.5 text-foreground">
          <Search className="size-[15px]" strokeWidth={2.2} />
          <span className="relative">
            <ShoppingCart className="size-[15px]" strokeWidth={2.2} />
            <span className="absolute -top-1.5 -right-1.5 grid size-[11px] place-items-center rounded-full bg-[#ef3d3d] text-[7px] font-bold text-white">
              0
            </span>
          </span>
        </span>
      </div>

      <div className="relative h-[301px] shrink-0 overflow-hidden bg-[radial-gradient(95%_130%_at_68%_40%,#3d424c_0%,#1a1d23_48%,#0b0c10_100%)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.55)_100%)]" />
        <PreviewSneaker />
        <div className="relative z-10 pl-[30px] pt-[44px]">
          <h2 className="text-[30px] leading-[1.1] font-bold tracking-[-0.01em] text-white">
            Estilo que
            <br />
            te distingue
          </h2>
          <p className="mt-3 text-[12px] text-white/85">
            Descubre lo mejor en nuestra tienda
          </p>
          <button
            type="button"
            className="mt-5 inline-flex h-[34px] items-center gap-1.5 rounded-full bg-white px-4 text-[11.5px] font-semibold text-[#141518]"
          >
            Comprar ahora
            <ArrowRight className="size-[13px]" strokeWidth={2.4} />
          </button>
        </div>
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
          <span className="size-[6px] rounded-full bg-[#2f7df6]" />
          <span className="size-[6px] rounded-full bg-white/80" />
        </div>
      </div>

      <div className="shrink-0 pt-[30px] text-center">
        <h3 className="text-[21px] leading-none font-bold tracking-[-0.01em] text-foreground">
          Productos destacados
        </h3>
        <span className="mx-auto mt-2.5 block h-[2.5px] w-[34px] rounded-full bg-[#2f6df6]" />
      </div>

      <div className="mt-[22px] grid shrink-0 grid-cols-4 gap-[10px] px-[14px]">
        {featuredProducts.map((product) => {
          const Art = tileArt[product.kind]
          return (
            <div
              key={product.id}
              className="grid h-[170px] place-items-center overflow-hidden rounded-[12px] bg-[linear-gradient(180deg,#f7f8fb_0%,#eff1f6_100%)]"
            >
              <Art />
            </div>
          )
        })}
      </div>
    </div>
  )
}
