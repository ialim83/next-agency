import { useState } from 'react';
import React from 'react';
import Loader from 'react-loaders';
import Head from 'next/head';
import Intro from '../components/Intro';
import Testimonials from '../components/Testimonials';
import Navbar from '../components/Navbar';
import Menu from '../components/Menu';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';
import CallToAction from '../components/CallToAction';
import FunFacts from '../components/FunFacts';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div>
      <Head>
        <title>developer</title>
        <meta
          name="description"
          content="Web designer, web developer, website designer, WordPress website designer and developer, web application, web app, reactjs, nextjs"
        />
        <link rel="icon" href="/logo.png" />
      </Head>

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <Intro />
      <About />
      <Portfolio />
      <CallToAction />
      <Testimonials />
      <Contact />
      <FunFacts />
    </div>
  );
}
