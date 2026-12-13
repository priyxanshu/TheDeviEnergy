/* Tiny component runtime: base class + template renderer (uses morphdom). */
var DC_RENDER;
class DCLogic{
  constructor(){this.props={};this.state={};}
  setState(p){var n=typeof p==='function'?p(this.state):p;this.state=Object.assign({},this.state,n);DC_RENDER();}
}
