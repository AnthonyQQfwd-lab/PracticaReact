import React from 'react';
import Sign from '../components/Sign';
import RightSite from '../components/RightSite';
import LeftSide from '../components/LeftSide';
import "../styles/SegundaPagina/SegundaPagina.css"; 

function SegundaPagina() {
  return (
    <div id="segundaPagina">
      <LeftSide />
      <RightSite />
    </div>
  );
}

export default SegundaPagina;