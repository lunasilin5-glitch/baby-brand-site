"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";

export default function ProductScroll() {
  return (
    <div className="relative">

      {products.map((p, i) => (
        <section
          key={p.id}
          className={`h-screen flex items-center justify-center sticky top-0 bg-gradient-to-b ${p.color}`}
        >
          <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl px-10">

            {/* 左文字 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold">
                {p.title}
              </h2>

              <p className="mt-4 text-white/70 text-lg">
                {p.desc}
              </p>

              <ul className="mt-6 space-y-2 text-white/80">
                {p.feature.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>

              <button className="mt-8 px-6 py-3 rounded-full bg-white text-black hover:scale-105 transition">
                查看详情
              </button>
            </motion.div>

            {/* 右侧“产品展示块”（先用UI占位，后面可换真实图） */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="w-[300px] h-[500px] rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl" />
            </motion.div>

          </div>
        </section>
      ))}

    </div>
  );
}