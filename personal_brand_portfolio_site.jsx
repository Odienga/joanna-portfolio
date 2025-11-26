import React from "react";
import { motion } from "framer-motion";

export default function PortfolioSite() {
  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-800 font-sans">
      {/* HERO SECTION */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 bg-white">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-4"
        >
          Joanna Caesar
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl max-w-2xl mx-auto"
        >
          Writer • Journalist • Humanitarian • Creative Storyteller
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 px-8 py-4 bg-black text-white rounded-2xl shadow-md hover:bg-gray-800"
        >
          View My Portfolio
        </motion.button>
      </section>

      {/* ABOUT ME */}
      <section className="py-24 bg-gray-100 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg leading-relaxed">
            I'm a Mass Communication graduate from Bingham University with a passion for storytelling, humanitarian work,
            and digital creativity. I’ve served as a presenter, news editor, and journalist at Politics and Business TV,
            interned at Silverbird Communications, volunteered at Gidan Bege Orphanage, and written across multiple
            platforms. I’m currently expanding into digital art and cartoon creation.
          </p>
        </motion.div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-24 px-6 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Portfolio
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full h-60 bg-gray-200 rounded-2xl shadow-md flex items-center justify-center text-xl"
            >
              Project {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="py-24 px-6 bg-gray-100">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Blog
        </motion.h2>

        <div className="max-w-4xl mx-auto grid gap-10">
          {[1, 2, 3].map((post) => (
            <motion.div
              key={post}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-md"
            >
              <h3 className="text-2xl font-semibold mb-3">Blog Post Title {post}</h3>
              <p className="text-gray-700">
                Short preview of what this article is about... a few lines to draw the reader in.
              </p>
              <button className="mt-4 text-black font-semibold">Read More →</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-24 px-6 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Contact Me
        </motion.h2>

        <div className="max-w-3xl mx-auto">
          <form className="grid gap-6 bg-gray-100 p-10 rounded-2xl shadow-md">
            <input type="text" placeholder="Full Name" className="p-4 rounded-xl border w-full" />
            <input type="email" placeholder="Email Address" className="p-4 rounded-xl border w-full" />
            <textarea placeholder="Message" rows="5" className="p-4 rounded-xl border w-full" />
            <button className="px-8 py-4 bg-black text-white rounded-xl w-max">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-600 bg-gray-50">
        © {new Date().getFullYear()} Joanna Caesar — All Rights Reserved
      </footer>
    </div>
  );
}
