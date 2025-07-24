import { motion } from "framer-motion";
import Title from "../common/Title";
import useAboutUsData from "@/hooks/useAboutUsData";
import SkeletonBanner from "../contactComponents/SkeletonBanner";
import DOMPurify from "dompurify";

const AboutBanner = () => {
  const { data: aboutUsData, isLoading, isError, error } = useAboutUsData();

  if (isLoading) {
    return (
      <div>
        <SkeletonBanner />
      </div>
    );
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { sectionTitle, sectionSubtitle, backgroundContent } =
    aboutUsData || {};

  const MotionTitle = motion(Title);

  return (
    <section className="relative w-full section-padding-x h-[350px] md:h-screen overflow-hidden">
      <img
        src={backgroundContent}
        alt="Banner"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Optional Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      {/* Overlay Content */}
      <div className="relative z-20 flex flex-col justify-center h-full  text-white px-4">
        <div className="max-w-[1315px]  mx-auto text-center w-full">
          <MotionTitle
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.5,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 1 },
              ease: "easeOut",
            }}
            animate={{ opacity: 1 }}
            className="leading-custom"
            level="title64"
            viewport={{ once: true }}
          >
            {sectionTitle}
          </MotionTitle>

          <MotionTitle
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            // viewport={{ once: true }}
            transition={{
              delay: 0.3,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 0.6 },
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="leading-custom md:mt-6 max-w-[970px] w-full  text-center mx-auto md:text-2xl font-opensans"
          >
            <p
              className=""
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(sectionSubtitle),
              }}
            />
          </MotionTitle>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
