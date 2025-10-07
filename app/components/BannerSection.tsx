interface BannerSectionProps {
  bannerText: string;
  sloganText: string;
}

export default function BannerSection({ bannerText, sloganText }: BannerSectionProps) {
  return (
    <section className="text-center py-50 px-4 relative z-10">
      <h1 className="text-5xl md:text-5xl font-bold text-white mb-8 leading-tight">
        {bannerText}
      </h1>
      <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
        {sloganText}
      </p>
    </section>
  );
}