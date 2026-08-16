// @flow strict
"use client";

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div id="about" className="my-12 lg:my-16 relative" ref={containerRef}>
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16"
      >
        <div className="order-2 lg:order-1">
          <p className="text-gray-200 text-sm lg:text-lg leading-relaxed lg:leading-[1.7] mb-6">
            I am a Final Year Computer Science (AI & ML) student at PES College of Engineering, specializing in building intelligent applications using Python, SQL, Machine Learning, and Data Analytics. My background spans developing AI systems, database architectures, and full-stack projects that solve complex real-world problems. I am deeply interested in NLP, Retrieval-Augmented Generation (RAG), and modern software development practices.
          </p>
          <p className="text-gray-200 text-sm lg:text-lg leading-relaxed lg:leading-[1.7]">
            Beyond coding, I enjoy photography and video editing, bringing creativity to everything I do. I am actively seeking opportunities to contribute to impactful projects, learn from top engineers, and grow as an AI & ML professional.
          </p>
        </div>
        <motion.div 
          style={{ y }}
          className="flex justify-center order-1 lg:order-2"
        >
          <Image
            src={personalData.profile}
            width={280}
            height={280}
            alt={personalData.name}
            className="object-cover rounded-lg transition-all duration-1000 grayscale hover:grayscale-0 hover:scale-110 cursor-pointer"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutSection;