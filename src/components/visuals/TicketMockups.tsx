import { Icon } from '../Icon'

/** Deterministic high-contrast QR matrix SVG for realistic digital ticket mockups. */
export function QrCodeSvg({ size = 132 }: { size?: number }) {
  const cells: [number, number][] = [
    [5, 0], [6, 0], [5, 2], [7, 2], [5, 4], [7, 4], [6, 5], [8, 5],
    [0, 5], [2, 5], [4, 5], [1, 6], [3, 6], [4, 6], [6, 6], [8, 6], [10, 6], [12, 6],
    [0, 7], [2, 7], [5, 7], [7, 7], [9, 7], [11, 7],
    [4, 8], [6, 8], [8, 8], [10, 8], [12, 8],
    [5, 9], [7, 9], [9, 9], [11, 9],
    [5, 10], [6, 10], [8, 10], [10, 10], [12, 10],
    [6, 11], [8, 11], [11, 11],
    [5, 12], [7, 12], [9, 12], [12, 12],
  ]
  return (
    <svg width={size} height={size} viewBox="0 0 13 13" className="rounded-lg bg-white p-2" aria-label="QR Code">
      {[
        [0, 0],
        [9, 0],
        [0, 9],
      ].map(([x, y], idx) => (
        <g key={idx}>
          <rect x={x} y={y} width={4} height={4} fill="#0B0F12" rx={0.4} />
          <rect x={x + 0.7} y={y + 0.7} width={2.6} height={2.6} fill="#FFFFFF" />
          <rect x={x + 1.3} y={y + 1.3} width={1.4} height={1.4} fill="#0B0F12" />
        </g>
      ))}
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={0.85} height={0.85} fill="#0B0F12" rx={0.1} />
      ))}
    </svg>
  )
}

/** Realistic smartphone mockup displaying a paid APSRTC digital QR ticket + sponsored ad below QR. */
export function DigitalTicketPhone({
  showAd = true,
  compact = false,
  label = 'Conceptual Digital Ticket + Sponsored Placement',
}: {
  showAd?: boolean
  compact?: boolean
  label?: string
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative rounded-[42px] border-2 border-white/18 bg-gradient-to-b from-[#1A222C] to-[#0B0F14] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
        {/* Subtle outer ambient glow */}
        <div
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[50px] opacity-40 blur-2xl"
          style={{ background: 'radial-gradient(circle at 50% 40%, rgba(73,198,155,0.22), rgba(244,181,68,0.12), transparent 72%)' }}
        />

        <div className={`${compact ? 'w-[356px]' : 'w-[392px]'} overflow-hidden rounded-[32px] border border-white/10 bg-[#0D1218]`}>
          {/* Phone status bar & speaker pill */}
          <div className={`flex items-center justify-between px-6 ${compact ? 'pb-1.5 pt-2' : 'pb-2 pt-3'} font-mono text-[13px] text-mute`}>
            <span>09:42</span>
            <span className="h-2.5 w-20 rounded-full bg-black/80 ring-1 ring-white/10" />
            <span className="text-emerald">5G · UPI</span>
          </div>

          {/* App header */}
          <div className={`flex items-center justify-between border-b border-line bg-gradient-to-r from-emerald/18 via-[#141B22] to-marigold/12 px-5 ${compact ? 'py-2' : 'py-3'}`}>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-marigold text-ink">
                <Icon name="bus" size={18} />
              </span>
              <div>
                <div className="font-mono text-[14px] font-bold tracking-wider text-paper">TRANSIT · APSRTC</div>
                <div className="font-mono text-[12px] text-mute">VISAKHAPATNAM METRO EXPRESS</div>
              </div>
            </div>
            <span className="rounded-full border border-emerald/45 bg-emerald/20 px-3 py-0.5 font-mono text-[13px] font-bold text-emerald">
              ACTIVE
            </span>
          </div>

          <div className={compact ? 'p-3' : 'p-4'}>
            {/* Ticket route & fare card */}
            <div className={`rounded-2xl border border-line-strong bg-[#151C24] ${compact ? 'p-3.5' : 'p-4'}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[13px] uppercase tracking-wider text-sky">Route 218 · Express</div>
                  <div className={`mt-0.5 ${compact ? 'text-[21px]' : 'text-[23px]'} font-bold leading-tight text-paper`}>RTC Complex → Gajuwaka</div>
                </div>
                <div className="text-right">
                  <div className={`${compact ? 'text-[32px]' : 'text-[36px]'} font-extrabold leading-none text-emerald tnum`}>₹25</div>
                  <div className="mt-0.5 font-mono text-[12px] text-emerald/90">UPI PAID</div>
                </div>
              </div>

              <div className={`${compact ? 'mt-2.5 py-2.5' : 'mt-3.5 py-3.5'} flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.04]`}>
                <QrCodeSvg size={compact ? 104 : 136} />
                <div className="mt-1.5 font-mono text-[13px] font-semibold tracking-wider text-paper/85 tnum">
                  TXN #AP-8419 · 1 ADULT
                </div>
              </div>

              {/* Ticket tear divider */}
              {showAd && (
                <>
                  <div className={`${compact ? 'my-2.5' : 'my-3.5'} flex items-center gap-2`}>
                    <span className="-ml-6 h-4 w-4 rounded-full bg-[#0D1218]" />
                    <div className="h-px flex-1 border-t border-dashed border-white/20" />
                    <span className="-mr-6 h-4 w-4 rounded-full bg-[#0D1218]" />
                  </div>

                  <div className={`rounded-xl border border-marigold/55 bg-gradient-to-br from-marigold/20 via-marigold/10 to-transparent ${compact ? 'p-3' : 'p-3.5'}`}>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-marigold px-2 py-0.5 font-mono text-[12px] font-bold uppercase tracking-wider text-ink">
                        Sponsored Ad
                      </span>
                      <span className="font-mono text-[13px] font-medium text-marigold">Dwaraka Nagar · 400m</span>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-marigold text-ink shadow-md">
                        <Icon name="store" size={22} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[18px] font-bold leading-tight text-paper">Local Supermarket &amp; Clinic</div>
                        <div className="mt-0.5 text-[15px] font-medium text-paper/85">15% commuter offer on QR scan</div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-center font-mono text-[15px] text-mute">{label}</div>
    </div>
  )
}

/** Realistic WhatsApp ticketing flow mockup for Slide 07. */
export function WhatsAppTicketMockup() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 rounded-2xl border border-emerald/40 bg-[#12191F] p-6">
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/20 text-emerald">
            <Icon name="message" size={22} />
          </span>
          <div>
            <div className="text-[24px] font-bold text-paper">Paid Ticket via WhatsApp</div>
            <div className="text-[18px] text-mute">No app download required</div>
          </div>
        </div>
        <span className="rounded-full bg-emerald/15 px-3 py-1 font-mono text-[14px] text-emerald">Conceptual</span>
      </div>

      <div className="space-y-3 text-[19px]">
        <div className="ml-auto w-fit rounded-xl bg-emerald/25 px-4 py-2 font-medium text-paper">
          Benz Circle → Pandit Nehru Bus Station
        </div>
        <div className="rounded-xl border border-line bg-ink-2 px-4 py-2.5 text-mute">
          <span className="font-bold text-paper">Route 90L · ₹20</span> — Instant UPI payment
        </div>
        <div className="flex items-center justify-between rounded-xl border border-teal/40 bg-teal/12 px-4 py-2.5">
          <span className="font-bold text-teal">QR Ticket Sent in Chat</span>
          <Icon name="qr" size={24} className="text-teal" />
        </div>
      </div>
    </div>
  )
}

/** Realistic Stree Shakti zero-fare & smart-card inclusive access visual. */
export function FreeTravelPassMockup() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 rounded-2xl border border-rose/45 bg-[#18141B] p-6">
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/20 text-rose">
            <Icon name="shield" size={22} />
          </span>
          <div>
            <div className="text-[24px] font-bold text-paper">Stree Shakti Zero-Fare Pass</div>
            <div className="text-[18px] text-mute">Digital QR OR Smart Card</div>
          </div>
        </div>
        <span className="text-[32px] font-extrabold text-rose tnum">₹0</span>
      </div>

      <div className="flex items-center gap-5">
        <QrCodeSvg size={98} />
        <div className="space-y-2 text-[20px]">
          <div className="font-bold text-paper">Verified Free Travel</div>
          <div className="text-mute">Logged cleanly on conductor scan</div>
          <div className="font-medium text-rose">Smart-card fallback if no phone</div>
        </div>
      </div>
    </div>
  )
}
