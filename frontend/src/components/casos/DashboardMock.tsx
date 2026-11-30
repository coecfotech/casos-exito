import Deco from '@/components/ui/Deco';

/** Ilustración de dashboard del hero del listado (Figma: "dashboard" + "debit card"). */
export default function DashboardMock() {
  return (
    <div className="relative h-[369.5px] w-[541px] shrink-0" aria-hidden="true">
      <div className="absolute left-[54px] top-0 h-[369.5px] w-[487px] overflow-hidden rounded-[11px] bg-white/30">
        {/* Sidebar */}
        <div className="absolute left-[28.3px] top-[21.4px] flex flex-col gap-[17.1px]">
          <Deco src="/casos/mock-highnote.svg" className="size-6" />
          <div className="flex flex-col gap-[8.6px]">
            <Deco src="/casos/mock-row-1.svg" className="h-[8.6px] w-[54.9px]" />
            <Deco src="/casos/mock-row-2.svg" className="h-[8.6px] w-[54.9px]" />
            <Deco src="/casos/mock-row-3.svg" className="h-[8.6px] w-[54.9px]" />
          </div>
        </div>

        {/* Contenido */}
        <div className="absolute left-[114px] top-[21.4px] flex h-[348px] w-[373px] flex-col gap-[18.9px]">
          <div className="flex w-[217px] items-start rounded-[17px] bg-white px-[8.6px] py-[4.3px]">
            <span className="text-[8.6px] font-medium tracking-[-0.6px] text-[#9f9f9f]">Search</span>
          </div>

          <div className="relative h-[310px] w-[373px]">
            <div className="flex h-[310px] w-[373px] flex-col gap-[77px] rounded-tl-[8.6px] bg-white px-[17px] py-[31px]">
              <div className="flex flex-col gap-[20.6px]">
                <div className="flex items-center gap-[8.6px]">
                  <div className="h-[17px] w-[27.4px] rounded-[2.6px] bg-black" />
                  <span className="text-[12.9px] font-semibold tracking-[-0.6px] text-black">xxxx</span>
                </div>
                <div className="h-[9px] w-[271px] rounded-full bg-[#e2e0d6]" />
                <div className="flex items-center gap-[8.6px]">
                  <div className="h-[10.3px] w-[27.4px] rounded-[2.6px] bg-[#d9d9d9]" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-[34.3px]">
                <div className="flex flex-col gap-[18px]">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-[5.1px]">
                      <Deco src="/casos/mock-avatar.svg" className="size-[17.1px]" />
                      <div className="flex flex-col gap-[4.3px]">
                        <div className="h-[8.6px] w-[42px] rounded-full bg-[#e2e0d6]" />
                        <div className="h-[4.3px] w-[66.9px] rounded-full bg-[#e2e0d6]" />
                      </div>
                    </div>
                  ))}
                </div>
                {[
                  ['#e2e0d6', '#e2e0d6', '#e2e0d6', '#e2e0d6'],
                  ['#55f5a3', '#55f5a3', '#55f5a3', '#f0344d'],
                  ['#e2e0d6', '#e2e0d6', '#e2e0d6', '#e2e0d6'],
                ].map((col, i) => (
                  <div key={i} className="flex flex-col gap-[25.7px]">
                    {col.map((color, j) => (
                      <div key={j} className="h-[8.6px] w-[42px] rounded-full" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <Deco
              src="/casos/mock-lines.svg"
              className="absolute left-[13.4px] top-[87.8px] h-[44.3px] w-[359.6px] max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Tarjeta */}
      <div className="absolute left-0 top-[176.3px] h-[178.3px] w-[249.5px] rounded-[8.6px] bg-[#4d4d4d]" />
    </div>
  );
}
