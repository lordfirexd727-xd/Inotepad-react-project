"use client";
import React from 'react';
import Addnote from '@/components/Addnote';
import Notes from '@/components/Notes';

const Home = () => {
  return (
    <div className="container my-3">
      <Addnote />
      <Notes />
    </div>
  );
};

export default Home;