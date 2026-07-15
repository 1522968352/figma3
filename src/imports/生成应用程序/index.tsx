import svgPaths from "./svg-22eb4ax2ux";

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Nunito:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[12px] text-white tracking-[0.3px] whitespace-nowrap">9:41</p>
      </div>
    </div>
  );
}

function Container3() {
  return <div className="bg-white h-[4px] relative rounded-[8px] shrink-0 w-[3px]" data-name="Container" />;
}

function Container4() {
  return <div className="bg-white h-[6px] relative rounded-[8px] shrink-0 w-[3px]" data-name="Container" />;
}

function Container5() {
  return <div className="bg-white h-[8px] relative rounded-[8px] shrink-0 w-[3px]" data-name="Container" />;
}

function Container6() {
  return <div className="bg-[rgba(255,255,255,0.3)] h-[10px] relative rounded-[8px] shrink-0 w-[3px]" data-name="Container" />;
}

function Container2() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-end relative size-full">
        <Container3 />
        <Container4 />
        <Container5 />
        <Container6 />
      </div>
    </div>
  );
}

function Container8() {
  return <div className="bg-white h-[6px] relative rounded-[1px] shrink-0 w-[10px]" data-name="Container" />;
}

function Container7() {
  return (
    <div className="h-[12px] relative rounded-[2px] shrink-0 w-[16px]" data-name="Container">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[2px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[3px] py-px relative size-full">
        <Container8 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container2 />
        <Container7 />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="bg-[#ff6b35] relative shrink-0 w-full" data-name="StatusBar">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[8px] pt-[12px] px-[24px] relative size-full">
          <Text />
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[11px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          2024年3月15日 · 星期五
        </p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[30px] relative shrink-0 w-[202.656px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_JP:Black',sans-serif] font-extrabold leading-[27.5px] relative shrink-0 text-[22px] text-white whitespace-nowrap">早上好，Samuel 👋</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[202.656px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.7)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          今天生意不错，继续加油！
        </p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[202.656px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph />
        <Heading />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p985d280} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p2ac55e70} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute bg-[#ffd60a] left-[24px] rounded-[33554400px] size-[8px] top-[6px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#ff6b35] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex flex-col items-start justify-center p-[10px] relative rounded-[16px] shrink-0" data-name="Button">
      <Icon />
      <Text1 />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="relative shrink-0" data-name="Button:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[4px] relative size-full">
        <Button />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container12 />
        <ButtonMargin />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#ff6b35] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[40px] pt-[8px] px-[20px] relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Nunito:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#1a1a2e] text-[12px] whitespace-nowrap">今日概览</p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#8a8a99] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          今日营收
        </p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[30px] relative shrink-0 w-[134px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold',sans-serif] font-extrabold leading-[28px] relative shrink-0 text-[#ff6b35] text-[20px] whitespace-nowrap">₹3,400</p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Icon">
          <path d={svgPaths.p16f7fb00} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
          <path d="M4.5 7.125V1.875" id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[#00c950] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          +12%
        </p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[21px] relative shrink-0 w-[134px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-center pt-[4px] relative size-full">
        <Icon1 />
        <Text2 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-[#f0ede8] content-stretch flex flex-col h-[91px] items-start left-0 p-[12px] rounded-[16px] top-0 w-[158px]" data-name="Container">
      <Paragraph3 />
      <Paragraph4 />
      <Container17 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#8a8a99] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          今日订单
        </p>
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[30px] relative shrink-0 w-[134px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_SC:Black',sans-serif] font-extrabold leading-[28px] relative shrink-0 text-[#2b7fff] text-[20px] whitespace-nowrap">14 单</p>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Icon">
          <path d={svgPaths.p16f7fb00} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
          <path d="M4.5 7.125V1.875" id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_SC:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[#00c950] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          +2 单
        </p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[21px] relative shrink-0 w-[134px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-center pt-[4px] relative size-full">
        <Icon2 />
        <Text3 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-[#f0ede8] content-stretch flex flex-col h-[91px] items-start left-[168px] p-[12px] rounded-[16px] top-0 w-[158px]" data-name="Container">
      <Paragraph5 />
      <Paragraph6 />
      <Container19 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#8a8a99] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          待收款
        </p>
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[30px] relative shrink-0 w-[134px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold',sans-serif] font-extrabold leading-[28px] relative shrink-0 text-[#fe9a00] text-[20px] whitespace-nowrap">₹780</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[#fe9a00] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          3 笔
        </p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[21px] relative shrink-0 w-[134px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[4px] relative size-full">
        <Text4 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bg-[#f0ede8] content-stretch flex flex-col h-[91px] items-start left-0 p-[12px] rounded-[16px] top-[101px] w-[158px]" data-name="Container">
      <Paragraph7 />
      <Paragraph8 />
      <Container21 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#8a8a99] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          库存预警
        </p>
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[30px] relative shrink-0 w-[134px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_JP:Black',sans-serif] font-extrabold leading-[28px] relative shrink-0 text-[#fb2c36] text-[20px] whitespace-nowrap">2 种</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[#fe9a00] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          告急
        </p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[21px] relative shrink-0 w-[134px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[4px] relative size-full">
        <Text5 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute bg-[#f0ede8] content-stretch flex flex-col h-[91px] items-start left-[168px] p-[12px] rounded-[16px] top-[101px] w-[158px]" data-name="Container">
      <Paragraph9 />
      <Paragraph10 />
      <Container23 />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[192px] relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container18 />
      <Container20 />
      <Container22 />
    </div>
  );
}

function ContainerMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container15 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-white drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Paragraph2 />
        <ContainerMargin1 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g clipPath="url(#clip0_64_1039)" id="Icon">
          <path d={svgPaths.p3ecc6900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M10.8333 1.625V3.79167" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M11.9167 2.70833H9.75" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M2.16667 9.20833V10.2917" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M2.70833 9.75H1.625" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
        <defs>
          <clipPath id="clip0_64_1039">
            <rect fill="white" height="13" width="13" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[12px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_JP:Black','Noto_Sans_SC:Black',sans-serif] font-extrabold leading-[20px] relative shrink-0 text-[14px] text-white whitespace-nowrap">AI 今日建议</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container26 />
        <Text6 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.9)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          📈 今天是周五，历史数据显示周末销量比平日高 40%。
        </p>
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[26px] relative shrink-0 w-[326px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.9)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          💡 建议发一条 TWS 耳机促销文案，趁周末冲量！
        </p>
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[26px] relative shrink-0 w-[326px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.9)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          💰 Ravi 的 ₹500 欠款已逾期，建议今日催收。
        </p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[82px] relative shrink-0 w-[326px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <Paragraph11 />
        <Paragraph12 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] relative rounded-[24px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(158.92deg, rgb(255, 107, 53) 0%, rgb(255, 111, 56) 7.6923%, rgb(255, 115, 60) 15.385%, rgb(255, 119, 63) 23.077%, rgb(255, 122, 66) 30.769%, rgb(255, 126, 69) 38.462%, rgb(255, 130, 72) 46.154%, rgb(255, 133, 75) 53.846%, rgb(255, 137, 78) 61.538%, rgb(255, 140, 81) 69.231%, rgb(255, 144, 84) 76.923%, rgb(255, 147, 86) 84.615%, rgb(255, 151, 89) 92.308%, rgb(255, 154, 92) 100%)" }} data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Container25 />
        <Container27 />
      </div>
    </div>
  );
}

function ContainerMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_JP:Black','Noto_Sans_SC:Black',sans-serif] font-extrabold leading-[20px] relative shrink-0 text-[#1a1a2e] text-[14px] whitespace-nowrap">今日待办</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[33554400px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[8px] py-[2px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[#fb2c36] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          4 项
        </p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Paragraph14 />
        <Text7 />
      </div>
    </div>
  );
}

function Container32() {
  return <div className="bg-[#fb2c36] relative rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text8() {
  return (
    <div className="flex-[241_0_0] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#1a1a2e] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Ravi 欠款 ₹500 已逾期 3 天
        </p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[#ff6b35] text-[11px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          发提醒
        </p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-[#f0ede8] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center p-[10px] relative size-full">
          <Container32 />
          <Text8 />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return <div className="bg-[#fb2c36] relative rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text9() {
  return (
    <div className="flex-[252_0_0] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#1a1a2e] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Type-C 数据线仅剩 3 条
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[#ff6b35] text-[11px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          补货
        </p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="bg-[#f0ede8] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[10px] relative size-full">
          <Container34 />
          <Text9 />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function ContainerMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[8px] relative size-full">
        <Container33 />
      </div>
    </div>
  );
}

function Container36() {
  return <div className="bg-[#ffb900] relative rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text10() {
  return (
    <div className="flex-[252_0_0] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#1a1a2e] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Kevin 的耳机订单待确认
        </p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[#ff6b35] text-[11px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          处理
        </p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-[#f0ede8] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[10px] relative size-full">
          <Container36 />
          <Text10 />
          <Button3 />
        </div>
      </div>
    </div>
  );
}

function ContainerMargin5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[8px] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Container38() {
  return <div className="bg-[#ffb900] relative rounded-[33554400px] shrink-0 size-[8px]" data-name="Container" />;
}

function Text11() {
  return (
    <div className="flex-[252_0_0] min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#1a1a2e] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Priya 欠款 ₹280，已 5 天
        </p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[#ff6b35] text-[11px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          提醒
        </p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#f0ede8] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[10px] relative size-full">
          <Container38 />
          <Text11 />
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function ContainerMargin6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[8px] relative size-full">
        <Container37 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[184px] relative shrink-0 w-[326px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container31 />
        <ContainerMargin4 />
        <ContainerMargin5 />
        <ContainerMargin6 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="bg-white drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Container29 />
        <Container30 />
      </div>
    </div>
  );
}

function ContainerMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container28 />
      </div>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Nunito:ExtraBold','Noto_Sans_JP:Black','Noto_Sans_SC:Black',sans-serif] font-extrabold leading-[20px] relative shrink-0 text-[#1a1a2e] text-[14px] whitespace-nowrap">卖货工具</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#faf5ff] content-stretch flex flex-col gap-[6px] items-center left-0 p-[12px] rounded-[16px] text-[#9810fa] top-0 w-[103.328px]" data-name="Button">
      <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        🎨
      </p>
      <p className="font-['DM_Sans:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[11px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        海报生成
      </p>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex flex-col gap-[6px] items-center left-[111.33px] p-[12px] rounded-[16px] text-[#155dfc] top-0 w-[103.328px]" data-name="Button">
      <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        ✍️
      </p>
      <p className="font-['DM_Sans:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[11px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        文案生成
      </p>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#fffbeb] content-stretch flex flex-col gap-[6px] items-center left-[222.66px] p-[12px] rounded-[16px] text-[#e17100] top-0 w-[103.344px]" data-name="Button">
      <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        🗂️
      </p>
      <p className="font-['DM_Sans:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[11px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        素材库
      </p>
    </div>
  );
}

function Container40() {
  return (
    <div className="[word-break:break-word] h-[78.5px] relative shrink-0 text-center w-full whitespace-nowrap" data-name="Container">
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function ContainerMargin8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container40 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="bg-white drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <Paragraph15 />
        <ContainerMargin8 />
      </div>
    </div>
  );
}

function ContainerMargin7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Container39 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex flex-col h-[825.5px] items-start left-0 pb-[24px] px-[16px] top-[-24px] w-[390px]" data-name="Container">
      <Container14 />
      <ContainerMargin2 />
      <ContainerMargin3 />
      <ContainerMargin7 />
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="h-[801.5px] relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container13 />
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="flex-[735_0_0] min-h-px relative w-full" data-name="HomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container10 />
        <ContainerMargin />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[735_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <HomeScreen />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p275d2400} id="Vector" stroke="var(--stroke-0, #FF6B35)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
          <path d={svgPaths.p21a7e80} id="Vector_2" stroke="var(--stroke-0, #FF6B35)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.08333" />
        </g>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[10px] relative shrink-0 text-[#ff6b35] text-[10px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          首页
        </p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center left-[20.98px] px-[10px] py-[6px] rounded-[16px] top-[9px]" data-name="Button">
      <Icon4 />
      <Text12 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3c797180} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3ac0b600} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Text13() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[10px] relative shrink-0 text-[#99a1af] text-[10px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          生意
        </p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center left-[94.95px] px-[10px] py-[6px] rounded-[16px] top-[9px]" data-name="Button">
      <Icon5 />
      <Text13 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p383b2000} id="Vector" stroke="var(--stroke-0, #FF6B35)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Text14() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[10px] relative shrink-0 text-[#ff6b35] text-[10px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          AI 助手
        </p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-[rgba(255,107,53,0.1)] content-stretch flex flex-col gap-[2px] items-center left-[168.92px] px-[10px] py-[6px] rounded-[16px] top-[9px]" data-name="Button">
      <Icon6 />
      <Text14 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p20f4ecf0} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M10 18.3333V10" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p2eca8c80} id="Vector_3" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6.25 3.55833L13.75 7.85" id="Vector_4" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Text15() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-semibold leading-[10px] relative shrink-0 text-[#99a1af] text-[10px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          库存
        </p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center left-[255.05px] px-[10px] py-[6px] rounded-[16px] top-[9px]" data-name="Button">
      <Icon7 />
      <Text15 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2026e800} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p32ab0300} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[10px] relative shrink-0 text-[#99a1af] text-[10px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          我
        </p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center left-[329.02px] px-[10px] py-[6px] rounded-[16px] top-[9px]" data-name="Button">
      <Icon8 />
      <Text16 />
    </div>
  );
}

function BottomNav() {
  return (
    <div className="bg-white h-[73px] relative shrink-0 w-full" data-name="BottomNav">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0.08)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button8 />
        <Button9 />
        <Button10 />
        <Button11 />
        <Button12 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#f8f5f0] h-[844px] relative rounded-[44px] shadow-[0px_48px_120px_0px_rgba(0,0,0,0.35),0px_0px_0px_4px_rgba(255,255,255,0.15)] shrink-0 w-[390px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <StatusBar />
        <Container9 />
        <BottomNav />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-[862px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(150.096deg, rgb(255, 107, 53) 0%, rgb(255, 154, 92) 40%, rgb(255, 214, 10) 100%)" }} data-name="App">
      <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center min-h-[inherit] p-[24px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="h-[862px] relative shrink-0 w-[1551px]" data-name="Body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <App />
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f8f5f0] content-stretch flex flex-col items-start relative size-full" data-name="生成应用程序">
      <Body />
    </div>
  );
}