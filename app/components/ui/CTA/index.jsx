'use client'
import SectionWrapper from "../../SectionWrapper"
import NavLink from "../NavLink"
import ctaImage from "../../../../public/cta-image.jpg"
import Image from "next/image"
import { m } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

const CTA = () => {
    const features = [
        "មេរៀនបច្ចុប្បន្នភាព",
        "ការបង្រៀនមានស្តង់ដារ",
        "ធនធានមនុស្សពិតប្រាកដ"
    ]

    return (
        <SectionWrapper id="cta" className="py-16 md:py-24">
            <div className="custom-screen relative">
                <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
                <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
                <div className="relative items-center gap-x-12 lg:flex">
                    <m.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative sm:hidden lg:block lg:w-5/12 lg:flex-none"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-tr from-brand-blue/30 to-brand-orange/30 rounded-3xl blur-2xl opacity-50"></div>
                        <Image 
                            src={ctaImage} 
                            className="relative z-10 rounded-[10px] border border-white/20 shadow-2xl" 
                            alt="Khmer GRS Academy Training"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            quality={80}
                        />
                    </m.div>
                    <m.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mt-10 max-w-xl lg:mt-0 lg:max-w-none lg:flex-1"
                    >
                        <h2 className="text-2xl md:text-4xl font-display font-900 leading-[1.5] mb-6 text-white">
                            មិនគ្រាន់តែបង្រៀន <span className="text-brand-orange">យើងតែងតែឈឺឆ្អាល</span> និងរិះរកវិធីបង្រៀនដ៏ល្អបំផុត
                        </h2>
                        <p className="text-base md:text-lg text-white/75 font-body mb-8 leading-relaxed">
                            យើងផ្តោតលើគុណភាពមេរៀននីមួយៗ ដោយធ្វើកំណែទម្រង់លើមាតិកា និងតែងតែធ្វើបច្ចុប្បន្នភាពមេរៀន ដើម្បីឲ្យគុណភាពអប់រំកាន់តែមានស្តង់ដារ។
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            {features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/90 font-body transition-colors group">
                                    <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <NavLink
                            href="https://t.me/khmergrsacademy"
                            className="inline-flex items-center gap-2 rounded-sm bg-brand-orange px-10 py-3.5 font-display font-700 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                        >
                            ចូលរៀនឥឡូវនេះ
                        </NavLink>
                    </m.div>
                </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

export default CTA