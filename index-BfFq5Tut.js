var Pg=Object.defineProperty;var Lf=i=>{throw TypeError(i)};var Ug=(i,t,e)=>t in i?Pg(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var C=(i,t,e)=>Ug(i,typeof t!="symbol"?t+"":t,e),Nf=(i,t,e)=>t.has(i)||Lf("Cannot "+e);var pa=(i,t,e)=>(Nf(i,t,"read from private field"),e?e.call(i):t.get(i)),Of=(i,t,e)=>t.has(i)?Lf("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e),Ff=(i,t,e,n)=>(Nf(i,t,"write to private field"),n?n.call(i,e):t.set(i,e),e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xc="170",Dg=0,zf=1,Ig=2,p0=1,m0=2,Ii=3,_s=0,on=1,Se=2,Bi=0,Or=1,zn=2,Bf=3,kf=4,Lg=5,Ns=100,Ng=101,Og=102,Fg=103,zg=104,Bg=200,kg=201,Vg=202,Hg=203,Sh=204,Eh=205,Gg=206,Wg=207,$g=208,Xg=209,jg=210,qg=211,Yg=212,Jg=213,Zg=214,Th=0,Ah=1,Ch=2,Xr=3,Rh=4,Ph=5,Uh=6,Dh=7,g0=0,Kg=1,Qg=2,gs=0,v0=1,_0=2,y0=3,jc=4,tv=5,x0=6,M0=7,Vf="attached",ev="detached",w0=300,jr=301,qr=302,Yo=303,Ih=304,qc=306,qs=1e3,Bs=1001,Lh=1002,Cn=1003,nv=1004,ma=1005,fi=1006,ul=1007,ks=1008,Hi=1009,b0=1010,S0=1011,Jo=1012,Bu=1013,Ys=1014,di=1015,ei=1016,ku=1017,Vu=1018,Yr=1020,E0=35902,T0=1021,A0=1022,Qn=1023,C0=1024,R0=1025,Fr=1026,Jr=1027,Hu=1028,Gu=1029,P0=1030,Wu=1031,$u=1033,cc=33776,lc=33777,hc=33778,uc=33779,Nh=35840,Oh=35841,Fh=35842,zh=35843,Bh=36196,kh=37492,Vh=37496,Hh=37808,Gh=37809,Wh=37810,$h=37811,Xh=37812,jh=37813,qh=37814,Yh=37815,Jh=37816,Zh=37817,Kh=37818,Qh=37819,tu=37820,eu=37821,fc=36492,nu=36494,iu=36495,U0=36283,su=36284,ru=36285,ou=36286,iv=3200,sv=3201,D0=0,rv=1,us="",Fe="srgb",oo="srgb-linear",Yc="linear",ue="srgb",nr=7680,Hf=519,ov=512,av=513,cv=514,I0=515,lv=516,hv=517,uv=518,fv=519,au=35044,Gf=35048,Wf="300 es",zi=2e3,Ec=2001;class ao{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $f=1234567;const Vo=Math.PI/180,Zo=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function dv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pv(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function mv(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function gv(i,t=1){return t-Math.abs(Xu(i,t*2)-t)}function vv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _v(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xv(i,t){return i+Math.random()*(t-i)}function Mv(i){return i*(.5-Math.random())}function wv(i){i!==void 0&&($f=i);let t=$f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bv(i){return i*Vo}function Sv(i){return i*Zo}function Ev(i){return(i&i-1)===0&&i!==0}function Tv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Av(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cv(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ie={DEG2RAD:Vo,RAD2DEG:Zo,generateUUID:pi,clamp:ze,euclideanModulo:Xu,mapLinear:dv,inverseLerp:pv,lerp:Ho,damp:mv,pingpong:gv,smoothstep:vv,smootherstep:_v,randInt:yv,randFloat:xv,randFloatSpread:Mv,seededRandom:wv,degToRad:bv,radToDeg:Sv,isPowerOfTwo:Ev,ceilPowerOfTwo:Tv,floorPowerOfTwo:Av,setQuaternionFromProperEuler:Cv,normalize:fe,denormalize:Zn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],_=s[4],y=s[7],E=s[2],b=s[5],S=s[8];return r[0]=o*v+a*x+c*E,r[3]=o*p+a*_+c*b,r[6]=o*m+a*y+c*S,r[1]=l*v+h*x+u*E,r[4]=l*p+h*_+u*b,r[7]=l*m+h*y+u*S,r[2]=f*v+d*x+g*E,r[5]=f*p+d*_+g*b,r[8]=f*m+d*y+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fl.makeScale(t,e)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fl=new jt;function L0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rv(){const i=Tc("canvas");return i.style.display="block",i}const Xf={};function Fo(i){i in Xf||(Xf[i]=!0,console.warn(i))}function Pv(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Uv(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dv(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Yc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const jf=[.64,.33,.3,.6,.15,.06],qf=[.2126,.7152,.0722],Yf=[.3127,.329],Jf=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[oo]:{primaries:jf,whitePoint:Yf,transfer:Yc,toXYZ:Jf,fromXYZ:Zf,luminanceCoefficients:qf,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:jf,whitePoint:Yf,transfer:ue,toXYZ:Jf,fromXYZ:Zf,luminanceCoefficients:qf,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});let ir;class Iv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=Tc("canvas")),ir.width=t.width,ir.height=t.height;const n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tc("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lv=0;class N0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nv=0;class an extends ao{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Bs,s=Bs,r=fi,o=ks,a=Qn,c=Hi,l=an.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=pi(),this.name="",this.source=new N0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==w0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case Lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case Lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=w0;an.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(d+1)/2,E=(m+1)/2,b=(h+f)/4,S=(u+v)/4,T=(g+p)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=S/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ov extends ao{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new N0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Ov{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class O0 extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fv extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const E=Math.sqrt(_),b=Math.atan2(E,m*x);p=Math.sin(p*b)/E,a=Math.sin(a*b)/E}const y=a*x;if(c=c*p+f*y,l=l*p+d*y,h=h*p+g*y,u=u*p+v*y,p===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new D,Kf=new mi;class ji{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),va.subVectors(this.max,mo),sr.subVectors(t.a,mo),rr.subVectors(t.b,mo),or.subVectors(t.c,mo),Zi.subVectors(rr,sr),Ki.subVectors(or,rr),Es.subVectors(sr,or);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-Es.z,Es.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,Es.z,0,-Es.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-Es.y,Es.x,0];return!ml(e,sr,rr,or,va)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,sr,rr,or,va))?!1:(_a.crossVectors(Zi,Ki),e=[_a.x,_a.y,_a.z],ml(e,sr,rr,or,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wi=[new D,new D,new D,new D,new D,new D,new D,new D],Hn=new D,ga=new ji,sr=new D,rr=new D,or=new D,Zi=new D,Ki=new D,Es=new D,mo=new D,va=new D,_a=new D,Ts=new D;function ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);const a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const zv=new ji,go=new D,gl=new D;class qi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);const e=go.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(gl)),this.expandByPoint(go.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new D,vl=new D,ya=new D,Qi=new D,_l=new D,xa=new D,yl=new D;class ju{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(vl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=Qi.dot(this.direction),c=-Qi.dot(ya),l=Qi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vl).addScaledVector(ya,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){_l.subVectors(e,t),xa.subVectors(n,t),yl.crossVectors(_l,xa);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);const c=a*this.direction.dot(xa.crossVectors(Qi,xa));if(c<0)return null;const l=a*this.direction.dot(_l.cross(Qi));if(l<0||c+l>o)return null;const h=-a*Qi.dot(yl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bv,t,kv)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ts.crossVectors(n,bn),ts.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ts.crossVectors(n,bn)),ts.normalize(),Ma.crossVectors(bn,ts),s[0]=ts.x,s[4]=Ma.x,s[8]=bn.x,s[1]=ts.y,s[5]=Ma.y,s[9]=bn.y,s[2]=ts.z,s[6]=Ma.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],_=n[7],y=n[11],E=n[15],b=s[0],S=s[4],T=s[8],M=s[12],w=s[1],A=s[5],U=s[9],N=s[13],z=s[2],k=s[6],V=s[10],B=s[14],F=s[3],L=s[7],j=s[11],J=s[15];return r[0]=o*b+a*w+c*z+l*F,r[4]=o*S+a*A+c*k+l*L,r[8]=o*T+a*U+c*V+l*j,r[12]=o*M+a*N+c*B+l*J,r[1]=h*b+u*w+f*z+d*F,r[5]=h*S+u*A+f*k+d*L,r[9]=h*T+u*U+f*V+d*j,r[13]=h*M+u*N+f*B+d*J,r[2]=g*b+v*w+p*z+m*F,r[6]=g*S+v*A+p*k+m*L,r[10]=g*T+v*U+p*V+m*j,r[14]=g*M+v*N+p*B+m*J,r[3]=x*b+_*w+y*z+E*F,r[7]=x*S+_*A+y*k+E*L,r[11]=x*T+_*U+y*V+E*j,r[15]=x*M+_*N+y*B+E*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*l-v*f*l+v*c*d-a*p*d-u*c*m+a*f*m,_=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,y=h*v*l-g*u*l+g*a*d-o*v*d-h*a*m+o*u*m,E=g*u*c-h*v*c-g*a*f+o*v*f+h*a*p-o*u*p,b=e*x+n*_+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/b;return t[0]=x*S,t[1]=(v*f*r-u*p*r-v*s*d+n*p*d+u*s*m-n*f*m)*S,t[2]=(a*p*r-v*c*r+v*s*l-n*p*l-a*s*m+n*c*m)*S,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*S,t[4]=_*S,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*S,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*S,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*S,t[8]=y*S,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*m-e*u*m)*S,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*S,t[12]=E*S,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*p+e*u*p)*S,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*p-e*a*p)*S,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,x=c*l,_=c*h,y=c*u,E=n.x,b=n.y,S=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+m))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(g+_)*S,s[9]=(p-x)*S,s[10]=(1-(f+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ar.set(s[0],s[1],s[2]).length();const o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zi){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===zi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ec)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zi){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let g,v;if(a===zi)g=(o+r)*u,v=-2*u;else if(a===Ec)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ar=new D,Gn=new qt,Bv=new D(0,0,0),kv=new D(1,1,1),ts=new D,Ma=new D,bn=new D,Qf=new qt,td=new mi;class Bn{constructor(t=0,e=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class F0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vv=0;const ed=new D,cr=new mi,Si=new qt,wa=new D,vo=new D,Hv=new D,Gv=new mi,nd=new D(1,0,0),id=new D(0,1,0),sd=new D(0,0,1),rd={type:"added"},Wv={type:"removed"},lr={type:"childadded",child:null},xl={type:"childremoved",child:null};class pe extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new D,e=new Bn,n=new mi,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new jt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new F0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(vo,wa,this.up):Si.lookAt(wa,vo,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Si),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wv),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Hv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Gv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}pe.DEFAULT_UP=new D(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new D,Ei=new D,Ml=new D,Ti=new D,hr=new D,ur=new D,od=new D,wl=new D,bl=new D,Sl=new D,El=new ie,Tl=new ie,Al=new ie;class Fn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),Ei.subVectors(n,e),Ml.subVectors(t,e);const o=Wn.dot(Wn),a=Wn.dot(Ei),c=Wn.dot(Ml),l=Ei.dot(Ei),h=Ei.dot(Ml),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return El.setScalar(0),Tl.setScalar(0),Al.setScalar(0),El.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),Al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),Ei.subVectors(t,e),Wn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Wn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;hr.subVectors(s,n),ur.subVectors(r,n),wl.subVectors(t,n);const c=hr.dot(wl),l=ur.dot(wl);if(c<=0&&l<=0)return e.copy(n);bl.subVectors(t,s);const h=hr.dot(bl),u=ur.dot(bl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hr,o);Sl.subVectors(t,r);const d=hr.dot(Sl),g=ur.dot(Sl);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ur,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return od.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(od,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Cl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Xu(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cl(o,r,t+1/3),this.g=Cl(o,r,t),this.b=Cl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ne.fromWorkingColorSpace(Ke.copy(this),t),Math.round(ze(Ke.r*255,0,255))*65536+Math.round(ze(Ke.g*255,0,255))*256+Math.round(ze(Ke.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ke.copy(this),e);const n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Fe){ne.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,s=Ke.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(ba);const n=Ho(es.h,ba.h,e),s=Ho(es.s,ba.s,e),r=Ho(es.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new bt;bt.NAMES=z0;let $v=0;class Qs extends ao{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=pi(),this.name="",this.blending=Or,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Eh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sh&&(n.blendSrc=this.blendSrc),this.blendDst!==Eh&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Le extends Qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=g0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new D,Sa=new st;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==au&&(t.usage=this.usage),t}}class B0 extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class k0 extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class zt extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xv=0;const Dn=new qt,Rl=new pe,fr=new D,Sn=new ji,_o=new ji,Ge=new D;class le extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(L0(t)?k0:B0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Sn.min,_o.min),Sn.expandByPoint(Ge),Ge.addVectors(Sn.max,_o.max),Sn.expandByPoint(Ge)):(Sn.expandByPoint(_o.min),Sn.expandByPoint(_o.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(fr.fromBufferAttribute(t,l),Ge.add(fr)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new D,c[T]=new D;const l=new D,h=new D,u=new D,f=new st,d=new st,g=new st,v=new D,p=new D;function m(T,M,w){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(v),a[M].add(v),a[w].add(v),c[T].add(p),c[M].add(p),c[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,M=x.length;T<M;++T){const w=x[T],A=w.start,U=w.count;for(let N=A,z=A+U;N<z;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new D,y=new D,E=new D,b=new D;function S(T){E.fromBufferAttribute(s,T),b.copy(E);const M=a[T];_.copy(M),_.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(b,M);const A=y.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,A)}for(let T=0,M=x.length;T<M;++T){const w=x[T],A=w.start,U=w.count;for(let N=A,z=A+U;N<z;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ad=new qt,As=new ju,Ea=new qi,cd=new D,Ta=new D,Aa=new D,Ca=new D,Pl=new D,Ra=new D,ld=new D,Pa=new D;class Qt extends pe{constructor(t=new le,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Pl.fromBufferAttribute(u,t),o?Ra.addScaledVector(Pl,h):Ra.addScaledVector(Pl.sub(e),h))}e.add(Ra)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Ea.containsPoint(As.origin)===!1&&(As.intersectSphere(Ea,cd)===null||As.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ad.copy(r).invert(),As.copy(t.ray).applyMatrix4(ad),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=_;y<E;y+=3){const b=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);s=Ua(this,m,t,n,l,h,u,b,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=Ua(this,o,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=_;y<E;y+=3){const b=y,S=y+1,T=y+2;s=Ua(this,m,t,n,l,h,u,b,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=p,_=p+1,y=p+2;s=Ua(this,o,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function jv(i,t,e,n,s,r,o,a){let c;if(t.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_s,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ta),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ca);const h=jv(i,t,e,n,Ta,Aa,Ca,ld);if(h){const u=new D;Fn.getBarycoord(ld,Ta,Aa,Ca,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,u,new st)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,u,new st)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Fn.getNormal(Ta,Aa,Ca,f.normal),h.face=f,h.barycoord=u}return h}class ti extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(v,p,m,x,_,y,E,b,S,T,M){const w=y/S,A=E/T,U=y/2,N=E/2,z=b/2,k=S+1,V=T+1;let B=0,F=0;const L=new D;for(let j=0;j<V;j++){const J=j*A-N;for(let nt=0;nt<k;nt++){const vt=nt*w-U;L[v]=vt*x,L[p]=J*_,L[m]=z,l.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[m]=b>0?1:-1,h.push(L.x,L.y,L.z),u.push(nt/S),u.push(1-j/T),B+=1}}for(let j=0;j<T;j++)for(let J=0;J<S;J++){const nt=f+J+k*j,vt=f+J+k*(j+1),$=f+(J+1)+k*(j+1),Q=f+(J+1)+k*j;c.push(nt,vt,Q),c.push(vt,$,Q),F+=6}a.addGroup(d,F,M),d+=F,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Zr(i[e]);for(const s in n)t[s]=n[s]}return t}function qv(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function V0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Kr={clone:Zr,merge:ln};var Yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yv,this.fragmentShader=Jv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=qv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class H0 extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new D,hd=new st,ud=new st;class vn extends H0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const dr=-90,pr=1;class Zv extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(dr,pr,t,e);s.layers=this.layers,this.add(s);const r=new vn(dr,pr,t,e);r.layers=this.layers,this.add(r);const o=new vn(dr,pr,t,e);o.layers=this.layers,this.add(o);const a=new vn(dr,pr,t,e);a.layers=this.layers,this.add(a);const c=new vn(dr,pr,t,e);c.layers=this.layers,this.add(c);const l=new vn(dr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ec)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class G0 extends an{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:jr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kv extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new G0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ti(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Bi});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===ks&&(e.minFilter=fi),new Zv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Ul=new D,Qv=new D,t_=new jt;class ls{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ul.subVectors(n,e).cross(Qv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||t_.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new qi,Da=new D;class qu{constructor(t=new ls,e=new ls,n=new ls,s=new ls,r=new ls,o=new ls){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-d,y-m).normalize(),n[1].setComponents(c+r,f+l,p+d,y+m).normalize(),n[2].setComponents(c+o,f+h,p+g,y+x).normalize(),n[3].setComponents(c-o,f-h,p-g,y-x).normalize(),n[4].setComponents(c-a,f-u,p-v,y-_).normalize(),e===zi)n[5].setComponents(c+a,f+u,p+v,y+_).normalize();else if(e===Ec)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function W0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e_(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class xn extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*f-o;for(let _=0;_<l;_++){const y=_*u-r;g.push(y,-x,0),v.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const _=x+l*m,y=x+l*(m+1),E=x+1+l*(m+1),b=x+1+l*m;d.push(_,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,m_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,g_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,E_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,T_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,q_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,t1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,B1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,k1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ly=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,py=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,by=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ty=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Iy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ly=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:o_,alphatest_pars_fragment:a_,aomap_fragment:c_,aomap_pars_fragment:l_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:f_,beginnormal_vertex:d_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:y_,clipping_planes_vertex:x_,color_fragment:M_,color_pars_fragment:w_,color_pars_vertex:b_,color_vertex:S_,common:E_,cube_uv_reflection_fragment:T_,defaultnormal_vertex:A_,displacementmap_pars_vertex:C_,displacementmap_vertex:R_,emissivemap_fragment:P_,emissivemap_pars_fragment:U_,colorspace_fragment:D_,colorspace_pars_fragment:I_,envmap_fragment:L_,envmap_common_pars_fragment:N_,envmap_pars_fragment:O_,envmap_pars_vertex:F_,envmap_physical_pars_fragment:q_,envmap_vertex:z_,fog_vertex:B_,fog_pars_vertex:k_,fog_fragment:V_,fog_pars_fragment:H_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:W_,lights_lambert_fragment:$_,lights_lambert_pars_fragment:X_,lights_pars_begin:j_,lights_toon_fragment:Y_,lights_toon_pars_fragment:J_,lights_phong_fragment:Z_,lights_phong_pars_fragment:K_,lights_physical_fragment:Q_,lights_physical_pars_fragment:t1,lights_fragment_begin:e1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:c1,map_pars_fragment:l1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:d1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:v1,morphtarget_vertex:_1,normal_fragment_begin:y1,normal_fragment_maps:x1,normal_pars_fragment:M1,normal_pars_vertex:w1,normal_vertex:b1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:C1,opaque_fragment:R1,packing:P1,premultiplied_alpha_fragment:U1,project_vertex:D1,dithering_fragment:I1,dithering_pars_fragment:L1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:F1,shadowmap_pars_vertex:z1,shadowmap_vertex:B1,shadowmask_pars_fragment:k1,skinbase_vertex:V1,skinning_pars_vertex:H1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:$1,specularmap_pars_fragment:X1,tonemapping_fragment:j1,tonemapping_pars_fragment:q1,transmission_fragment:Y1,transmission_pars_fragment:J1,uv_pars_fragment:Z1,uv_pars_vertex:K1,uv_vertex:Q1,worldpos_vertex:ty,background_vert:ey,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:cy,distanceRGBA_vert:ly,distanceRGBA_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:vy,meshlambert_frag:_y,meshmatcap_vert:yy,meshmatcap_frag:xy,meshnormal_vert:My,meshnormal_frag:wy,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Cy,points_vert:Ry,points_frag:Py,shadow_vert:Uy,shadow_frag:Dy,sprite_vert:Iy,sprite_frag:Ly},pt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},hi={basic:{uniforms:ln([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ln([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ln([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ln([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ln([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ln([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ln([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ln([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ln([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ln([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ln([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ln([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ln([pt.lights,pt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};hi.physical={uniforms:ln([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Ia={r:0,b:0,g:0},Rs=new Bn,Ny=new qt;function Oy(i,t,e,n,s,r,o){const a=new bt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const y=g(x);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===qc)?(h===void 0&&(h=new Qt(new ti(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Zr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(Rs)),h.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qt(new xn(2,2),new $e({name:"BackgroundMaterial",uniforms:Zr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Ia,V0(i)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:p}}function Fy(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,A,U,N,z){let k=!1;const V=u(N,U,A);r!==V&&(r=V,l(r.object)),k=d(w,N,U,z),k&&g(w,N,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(w,A,U,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,A,U){const N=U.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let k=z[A.id];k===void 0&&(k={},z[A.id]=k);let V=k[N];return V===void 0&&(V=f(c()),k[N]=V),V}function f(w){const A=[],U=[],N=[];for(let z=0;z<e;z++)A[z]=0,U[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,A,U,N){const z=r.attributes,k=A.attributes;let V=0;const B=U.getAttributes();for(const F in B)if(B[F].location>=0){const j=z[F];let J=k[F];if(J===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),j===void 0||j.attribute!==J||J&&j.data!==J.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function g(w,A,U,N){const z={},k=A.attributes;let V=0;const B=U.getAttributes();for(const F in B)if(B[F].location>=0){let j=k[F];j===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const J={};J.attribute=j,j&&j.data&&(J.data=j.data),z[F]=J,V++}r.attributes=z,r.attributesNum=V,r.index=N}function v(){const w=r.newAttributes;for(let A=0,U=w.length;A<U;A++)w[A]=0}function p(w){m(w,0)}function m(w,A){const U=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;U[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),z[w]!==A&&(i.vertexAttribDivisor(w,A),z[w]=A)}function x(){const w=r.newAttributes,A=r.enabledAttributes;for(let U=0,N=A.length;U<N;U++)A[U]!==w[U]&&(i.disableVertexAttribArray(U),A[U]=0)}function _(w,A,U,N,z,k,V){V===!0?i.vertexAttribIPointer(w,A,U,z,k):i.vertexAttribPointer(w,A,U,N,z,k)}function y(w,A,U,N){v();const z=N.attributes,k=U.getAttributes(),V=A.defaultAttributeValues;for(const B in k){const F=k[B];if(F.location>=0){let L=z[B];if(L===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(L=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(L=w.instanceColor)),L!==void 0){const j=L.normalized,J=L.itemSize,nt=t.get(L);if(nt===void 0)continue;const vt=nt.buffer,$=nt.type,Q=nt.bytesPerElement,dt=$===i.INT||$===i.UNSIGNED_INT||L.gpuType===Bu;if(L.isInterleavedBufferAttribute){const it=L.data,Tt=it.stride,wt=L.offset;if(it.isInstancedInterleavedBuffer){for(let Lt=0;Lt<F.locationSize;Lt++)m(F.location+Lt,it.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Lt=0;Lt<F.locationSize;Lt++)p(F.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Lt=0;Lt<F.locationSize;Lt++)_(F.location+Lt,J/F.locationSize,$,j,Tt*Q,(wt+J/F.locationSize*Lt)*Q,dt)}else{if(L.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)m(F.location+it,L.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let it=0;it<F.locationSize;it++)p(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let it=0;it<F.locationSize;it++)_(F.location+it,J/F.locationSize,$,j,J*Q,J/F.locationSize*it*Q,dt)}}else if(V!==void 0){const j=V[B];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}x()}function E(){T();for(const w in n){const A=n[w];for(const U in A){const N=A[U];for(const z in N)h(N[z].object),delete N[z];delete A[U]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const A=n[w.id];for(const U in A){const N=A[U];for(const z in N)h(N[z].object),delete N[z];delete A[U]}delete n[w.id]}function S(w){for(const A in n){const U=n[A];if(U[w.id]===void 0)continue;const N=U[w.id];for(const z in N)h(N[z].object),delete N[z];delete U[w.id]}}function T(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function zy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function By(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const T=S===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Hi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==di&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function ky(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ls,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,_=x*4;let y=m.clippingState||null;c.value=y,y=h(g,f,_,d);for(let E=0;E!==_;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Vy(i){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=jr:a===Ih&&(o.mapping=qr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yo||a===Ih)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Kv(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Jc extends H0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pr=4,fd=[.125,.215,.35,.446,.526,.582],Os=20,Dl=new Jc,dd=new bt;let Il=null,Ll=0,Nl=0,Ol=!1;const Ds=(1+Math.sqrt(5))/2,mr=1/Ds,pd=[new D(-Ds,mr,0),new D(Ds,mr,0),new D(-mr,0,Ds),new D(mr,0,Ds),new D(0,Ds,-mr),new D(0,Ds,mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class cu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Ll,Nl),this._renderer.xr.enabled=Ol,t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:ei,format:Qn,colorSpace:oo,depthBuffer:!1},s=md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hy(r)),this._blurMaterial=Gy(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,n,s){const a=new vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(dd),h.toneMapping=gs,h.autoClear=!1;const d=new Le({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Qt(new ti,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(dd),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const _=this._cubeSize;La(s,x*_,m>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===jr||t.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;La(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Dl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pd[(s-r-1)%pd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Os;p>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Os}`);const m=[];let x=0;for(let S=0;S<Os;++S){const T=S/v,M=Math.exp(-T*T/2);m.push(M),S===0?x+=M:S<p&&(x+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const y=this._sizeLods[s],E=3*y*(s>_-Pr?s-_+Pr:0),b=4*(this._cubeSize-y);La(e,E,b,3*y,2*y),c.setRenderTarget(e),c.render(u,Dl)}}function Hy(i){const t=[],e=[],n=[];let s=i;const r=i-Pr+1+fd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Pr?c=fd[o-i+Pr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*d),_=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let b=0;b<d;b++){const S=b%3*2/3-1,T=b>2?0:-1,M=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];x.set(M,v*g*b),_.set(f,p*g*b);const w=[b,b,b,b,b,b];y.set(w,m*g*b)}const E=new le;E.setAttribute("position",new fn(x,v)),E.setAttribute("uv",new fn(_,p)),E.setAttribute("faceIndex",new fn(y,m)),t.push(E),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function md(i,t,e){const n=new Rn(i,t,e);return n.texture.mapping=qc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gy(i,t,e){const n=new Float32Array(Os),s=new D(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function gd(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function vd(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Yo||c===Ih,h=c===jr||c===qr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new cu(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new cu(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $y(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){const E=x[_+0],b=x[_+1],S=x[_+2];f.push(E,b,b,S,S,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const E=_+0,b=_+1,S=_+2;f.push(E,b,b,S,S,E)}}else return;const p=new(L0(f)?k0:B0)(f,1);p.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x]*v[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qy(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,t,e){const n=new WeakMap,s=new ie;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const b=new Float32Array(y*E*4*u),S=new O0(b,y,E,u);S.type=di,S.needsUpdate=!0;const T=_*4;for(let w=0;w<u;w++){const A=p[w],U=m[w],N=x[w],z=y*E*4*w;for(let k=0;k<A.count;k++){const V=k*T;d===!0&&(s.fromBufferAttribute(A,k),b[z+V+0]=s.x,b[z+V+1]=s.y,b[z+V+2]=s.z,b[z+V+3]=0),g===!0&&(s.fromBufferAttribute(U,k),b[z+V+4]=s.x,b[z+V+5]=s.y,b[z+V+6]=s.z,b[z+V+7]=0),v===!0&&(s.fromBufferAttribute(N,k),b[z+V+8]=s.x,b[z+V+9]=s.y,b[z+V+10]=s.z,b[z+V+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new st(y,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jy(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class $0 extends an{constructor(t,e,n,s,r,o,a,c,l,h=Fr){if(h!==Fr&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fr&&(n=Ys),n===void 0&&h===Jr&&(n=Yr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const X0=new an,_d=new $0(1,1),j0=new O0,q0=new Fv,Y0=new G0,yd=[],xd=[],Md=new Float32Array(16),wd=new Float32Array(9),bd=new Float32Array(4);function co(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ky(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Qy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),He(e,n)}}function nx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),He(e,n)}}function ix(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),He(e,n)}}function sx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function cx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=I0,r=_d):r=X0,e.setTexture2D(t||r,s)}function dx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}function px(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Y0,s)}function mx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||j0,s)}function gx(i){switch(i){case 5126:return Zy;case 35664:return Ky;case 35665:return Qy;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function vx(i,t){i.uniform1fv(this.addr,t)}function _x(i,t){const e=co(t,this.size,2);i.uniform2fv(this.addr,e)}function yx(i,t){const e=co(t,this.size,3);i.uniform3fv(this.addr,e)}function xx(i,t){const e=co(t,this.size,4);i.uniform4fv(this.addr,e)}function Mx(i,t){const e=co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wx(i,t){const e=co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bx(i,t){const e=co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function Ex(i,t){i.uniform2iv(this.addr,t)}function Tx(i,t){i.uniform3iv(this.addr,t)}function Ax(i,t){i.uniform4iv(this.addr,t)}function Cx(i,t){i.uniform1uiv(this.addr,t)}function Rx(i,t){i.uniform2uiv(this.addr,t)}function Px(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Dx(i,t,e){const n=this.cache,s=t.length,r=Zc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||X0,r[o])}function Ix(i,t,e){const n=this.cache,s=t.length,r=Zc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}function Lx(i,t,e){const n=this.cache,s=t.length,r=Zc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Y0,r[o])}function Nx(i,t,e){const n=this.cache,s=t.length,r=Zc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||j0,r[o])}function Ox(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return xx;case 35674:return Mx;case 35675:return wx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Cx;case 36294:return Rx;case 36295:return Px;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Nx}}class Fx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}}class zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ox(e.type)}}class Bx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fl=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function kx(i,t,e){const n=i.name,s=n.length;for(Fl.lastIndex=0;;){const r=Fl.exec(n),o=Fl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(e,l===void 0?new Fx(a,i,t):new zx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Bx(a),Sd(e,u)),e=u}}}class dc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ed(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vx=37297;let Hx=0;function Gx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Td=new jt;function Wx(i){ne._getMatrix(Td,ne.workingColorSpace,i);const t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Yc:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gx(i.getShaderSource(t),o)}else return s}function $x(i,t){const e=Wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xx(i,t){let e;switch(t){case v0:e="Linear";break;case _0:e="Reinhard";break;case y0:e="Cineon";break;case jc:e="ACESFilmic";break;case x0:e="AgX";break;case M0:e="Neutral";break;case tv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Na=new D;function jx(){ne.getLuminanceCoefficients(Na);const i=Na.x.toFixed(4),t=Na.y.toFixed(4),e=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Yx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zo(i){return i!==""}function Cd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(Zx,Qx)}const Kx=new Map;function Qx(i,t){let e=Jt[t];if(e===void 0){const n=Kx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lu(e)}const tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(i){return i.replace(tM,eM)}function eM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===p0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===m0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function iM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case qr:t="ENVMAP_TYPE_CUBE";break;case qc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qr:t="ENVMAP_MODE_REFRACTION";break}return t}function rM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case g0:t="ENVMAP_BLENDING_MULTIPLY";break;case Kg:t="ENVMAP_BLENDING_MIX";break;case Qg:t="ENVMAP_BLENDING_ADD";break}return t}function oM(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function aM(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=nM(e),l=iM(e),h=sM(e),u=rM(e),f=oM(e),d=qx(e),g=Yx(r),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(p=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gs?"#define TONE_MAPPING":"",e.toneMapping!==gs?Jt.tonemapping_pars_fragment:"",e.toneMapping!==gs?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=lu(o),o=Cd(o,e),o=Rd(o,e),a=lu(a),a=Cd(a,e),a=Rd(a,e),o=Pd(o),a=Pd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+p+o,y=x+m+a,E=Ed(s,s.VERTEX_SHADER,_),b=Ed(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(A){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(b).trim();let k=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,b);else{const B=Ad(s,E,"vertex"),F=Ad(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+B+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||z==="")&&(V=!1);V&&(A.diagnostics={runnable:k,programLog:U,vertexShader:{log:N,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(E),s.deleteShader(b),T=new dc(s,v),M=Jx(s,v)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Vx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let cM=0;class lM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hM(t),e.set(t,n)),n}}class hM{constructor(t){this.id=cM++,this.code=t,this.usedTimes=0}}function uM(i,t,e,n,s,r,o){const a=new F0,c=new lM,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,A,U,N){const z=U.fog,k=N.geometry,V=M.isMeshStandardMaterial?U.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),F=B&&B.mapping===qc?B.image.height:null,L=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,J=j!==void 0?j.length:0;let nt=0;k.morphAttributes.position!==void 0&&(nt=1),k.morphAttributes.normal!==void 0&&(nt=2),k.morphAttributes.color!==void 0&&(nt=3);let vt,$,Q,dt;if(L){const he=hi[L];vt=he.vertexShader,$=he.fragmentShader}else vt=M.vertexShader,$=M.fragmentShader,c.update(M),Q=c.getVertexShaderID(M),dt=c.getFragmentShaderID(M);const it=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),wt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,Ot=!!M.map,Z=!!M.matcap,at=!!B,O=!!M.aoMap,Rt=!!M.lightMap,lt=!!M.bumpMap,xt=!!M.normalMap,ft=!!M.displacementMap,Bt=!!M.emissiveMap,St=!!M.metalnessMap,I=!!M.roughnessMap,R=M.anisotropy>0,X=M.clearcoat>0,tt=M.dispersion>0,ct=M.iridescence>0,et=M.sheen>0,Pt=M.transmission>0,mt=R&&!!M.anisotropyMap,Et=X&&!!M.clearcoatMap,Kt=X&&!!M.clearcoatNormalMap,ht=X&&!!M.clearcoatRoughnessMap,At=ct&&!!M.iridescenceMap,kt=ct&&!!M.iridescenceThicknessMap,Vt=et&&!!M.sheenColorMap,Ct=et&&!!M.sheenRoughnessMap,ee=!!M.specularMap,Yt=!!M.specularColorMap,ve=!!M.specularIntensityMap,H=Pt&&!!M.transmissionMap,gt=Pt&&!!M.thicknessMap,K=!!M.gradientMap,rt=!!M.alphaMap,Mt=M.alphaTest>0,_t=!!M.alphaHash,$t=!!M.extensions;let Ue=gs;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const Je={shaderID:L,shaderType:M.type,shaderName:M.name,vertexShader:vt,fragmentShader:$,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:wt,instancingColor:wt&&N.instanceColor!==null,instancingMorph:wt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:oo,alphaToCoverage:!!M.alphaToCoverage,map:Ot,matcap:Z,envMap:at,envMapMode:at&&B.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:Rt,bumpMap:lt,normalMap:xt,displacementMap:f&&ft,emissiveMap:Bt,normalMapObjectSpace:xt&&M.normalMapType===rv,normalMapTangentSpace:xt&&M.normalMapType===D0,metalnessMap:St,roughnessMap:I,anisotropy:R,anisotropyMap:mt,clearcoat:X,clearcoatMap:Et,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ht,dispersion:tt,iridescence:ct,iridescenceMap:At,iridescenceThicknessMap:kt,sheen:et,sheenColorMap:Vt,sheenRoughnessMap:Ct,specularMap:ee,specularColorMap:Yt,specularIntensityMap:ve,transmission:Pt,transmissionMap:H,thicknessMap:gt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Or&&M.alphaToCoverage===!1,alphaMap:rt,alphaTest:Mt,alphaHash:_t,combine:M.combine,mapUv:Ot&&v(M.map.channel),aoMapUv:O&&v(M.aoMap.channel),lightMapUv:Rt&&v(M.lightMap.channel),bumpMapUv:lt&&v(M.bumpMap.channel),normalMapUv:xt&&v(M.normalMap.channel),displacementMapUv:ft&&v(M.displacementMap.channel),emissiveMapUv:Bt&&v(M.emissiveMap.channel),metalnessMapUv:St&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:mt&&v(M.anisotropyMap.channel),clearcoatMapUv:Et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(M.sheenRoughnessMap.channel),specularMapUv:ee&&v(M.specularMap.channel),specularColorMapUv:Yt&&v(M.specularColorMap.channel),specularIntensityMapUv:ve&&v(M.specularIntensityMap.channel),transmissionMapUv:H&&v(M.transmissionMap.channel),thicknessMapUv:gt&&v(M.thicknessMap.channel),alphaMapUv:rt&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(xt||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ot||rt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function m(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(x(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const w=g[M.type];let A;if(w){const U=hi[w];A=Kr.clone(U.uniforms)}else A=M.uniforms;return A}function E(M,w){let A;for(let U=0,N=h.length;U<N;U++){const z=h[U];if(z.cacheKey===w){A=z,++A.usedTimes;break}}return A===void 0&&(A=new aM(i,w,M,r),h.push(A)),A}function b(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:T}}function fM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||dM),n.length>1&&n.sort(f||Dd),s.length>1&&s.sort(f||Dd)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pM(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function gM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vM=0;function _M(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yM(i){const t=new mM,e=gM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new qt,o=new qt;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,x=0,_=0,y=0,E=0,b=0,S=0;l.sort(_M);for(let M=0,w=l.length;M<w;M++){const A=l[M],U=A.color,N=A.intensity,z=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],N);S++}else if(A.isDirectionalLight){const V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const B=A.shadow,F=e.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=V,d++}else if(A.isSpotLight){const V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(U).multiplyScalar(N),V.distance=z,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[v]=V;const B=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,B.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[v]=B.matrix,A.castShadow){const F=e.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=k,y++}v++}else if(A.isRectAreaLight){const V=t.get(A);V.color.copy(U).multiplyScalar(N),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=V,p++}else if(A.isPointLight){const V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){const B=A.shadow,F=e.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=V,g++}else if(A.isHemisphereLight){const V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(N),V.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==E||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=E,T.numLightProbes=S,n.version=vM++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const _=l[m];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Ld(i){const t=new yM(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xM(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ld(i),t.set(s,[a])):r>=o.length?(a=new Ld(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class MM extends Qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wM extends Qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function EM(i,t,e){let n=new qu;const s=new st,r=new st,o=new ie,a=new MM({depthPacking:sv}),c=new wM,l={},h=e.maxTextureSize,u={[_s]:on,[on]:_s,[Se]:Se},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:bM,fragmentShader:SM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new le;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=p0;let m=this.type;this.render=function(b,S,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=m!==Ii&&this.type===Ii,z=m===Ii&&this.type!==Ii;for(let k=0,V=b.length;k<V;k++){const B=b[k],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const L=F.getFrameExtents();if(s.multiply(L),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,F.mapSize.y=r.y)),F.map===null||N===!0||z===!0){const J=this.type!==Ii?{minFilter:Cn,magFilter:Cn}:{};F.map!==null&&F.map.dispose(),F.map=new Rn(s.x,s.y,J),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const j=F.getViewportCount();for(let J=0;J<j;J++){const nt=F.getViewport(J);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(o),F.updateMatrices(B,J),n=F.getFrustum(),y(S,T,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Ii&&x(F,T),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,w,A)};function x(b,S){const T=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,T,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,T,d,v,null)}function _(b,S,T,M){let w=null;const A=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const U=w.uuid,N=S.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let k=z[N];k===void 0&&(k=w.clone(),z[N]=k,S.addEventListener("dispose",E)),w=k}if(w.visible=S.visible,w.wireframe=S.wireframe,M===Ii?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=i.properties.get(w);U.light=T}return w}function y(b,S,T,M,w){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const N=t.update(b),z=b.material;if(Array.isArray(z)){const k=N.groups;for(let V=0,B=k.length;V<B;V++){const F=k[V],L=z[F.materialIndex];if(L&&L.visible){const j=_(b,L,M,w);b.onBeforeShadow(i,b,S,T,N,j,F),i.renderBufferDirect(T,null,N,j,b,F),b.onAfterShadow(i,b,S,T,N,j,F)}}}else if(z.visible){const k=_(b,z,M,w);b.onBeforeShadow(i,b,S,T,N,k,null),i.renderBufferDirect(T,null,N,k,b,null),b.onAfterShadow(i,b,S,T,N,k,null)}}const U=b.children;for(let N=0,z=U.length;N<z;N++)y(U[N],S,T,M,w)}function E(b){b.target.removeEventListener("dispose",E);for(const T in l){const M=l[T],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const TM={[Th]:Ah,[Ch]:Uh,[Rh]:Dh,[Xr]:Ph,[Ah]:Th,[Uh]:Ch,[Dh]:Rh,[Ph]:Xr};function AM(i,t){function e(){let H=!1;const gt=new ie;let K=null;const rt=new ie(0,0,0,0);return{setMask:function(Mt){K!==Mt&&!H&&(i.colorMask(Mt,Mt,Mt,Mt),K=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,_t,$t,Ue,Je){Je===!0&&(Mt*=Ue,_t*=Ue,$t*=Ue),gt.set(Mt,_t,$t,Ue),rt.equals(gt)===!1&&(i.clearColor(Mt,_t,$t,Ue),rt.copy(gt))},reset:function(){H=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,K=null,rt=null,Mt=null;return{setReversed:function(_t){if(gt!==_t){const $t=t.get("EXT_clip_control");gt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ue=Mt;Mt=null,this.setClear(Ue)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?it(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(_t){K!==_t&&!H&&(i.depthMask(_t),K=_t)},setFunc:function(_t){if(gt&&(_t=TM[_t]),rt!==_t){switch(_t){case Th:i.depthFunc(i.NEVER);break;case Ah:i.depthFunc(i.ALWAYS);break;case Ch:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Rh:i.depthFunc(i.EQUAL);break;case Ph:i.depthFunc(i.GEQUAL);break;case Uh:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){Mt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),Mt=_t)},reset:function(){H=!1,K=null,rt=null,Mt=null,gt=!1}}}function s(){let H=!1,gt=null,K=null,rt=null,Mt=null,_t=null,$t=null,Ue=null,Je=null;return{setTest:function(he){H||(he?it(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(he){gt!==he&&!H&&(i.stencilMask(he),gt=he)},setFunc:function(he,kn,xi){(K!==he||rt!==kn||Mt!==xi)&&(i.stencilFunc(he,kn,xi),K=he,rt=kn,Mt=xi)},setOp:function(he,kn,xi){(_t!==he||$t!==kn||Ue!==xi)&&(i.stencilOp(he,kn,xi),_t=he,$t=kn,Ue=xi)},setLocked:function(he){H=he},setClear:function(he){Je!==he&&(i.clearStencil(he),Je=he)},reset:function(){H=!1,gt=null,K=null,rt=null,Mt=null,_t=null,$t=null,Ue=null,Je=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,E=null,b=null,S=new bt(0,0,0),T=0,M=!1,w=null,A=null,U=null,N=null,z=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,B=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=B>=2);let L=null,j={};const J=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),vt=new ie().fromArray(J),$=new ie().fromArray(nt);function Q(H,gt,K,rt){const Mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(H,_t),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<K;$t++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return _t}const dt={};dt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Xr),lt(!1),xt(zf),it(i.CULL_FACE),O(Bi);function it(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Tt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function wt(H,gt){return u[H]!==gt?(i.bindFramebuffer(H,gt),u[H]=gt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Lt(H,gt){let K=d,rt=!1;if(H){K=f.get(gt),K===void 0&&(K=[],f.set(gt,K));const Mt=H.textures;if(K.length!==Mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,$t=Mt.length;_t<$t;_t++)K[_t]=i.COLOR_ATTACHMENT0+_t;K.length=Mt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function Ot(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const Z={[Ns]:i.FUNC_ADD,[Ng]:i.FUNC_SUBTRACT,[Og]:i.FUNC_REVERSE_SUBTRACT};Z[Fg]=i.MIN,Z[zg]=i.MAX;const at={[Bg]:i.ZERO,[kg]:i.ONE,[Vg]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[jg]:i.SRC_ALPHA_SATURATE,[$g]:i.DST_COLOR,[Gg]:i.DST_ALPHA,[Hg]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Xg]:i.ONE_MINUS_DST_COLOR,[Wg]:i.ONE_MINUS_DST_ALPHA,[qg]:i.CONSTANT_COLOR,[Yg]:i.ONE_MINUS_CONSTANT_COLOR,[Jg]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function O(H,gt,K,rt,Mt,_t,$t,Ue,Je,he){if(H===Bi){v===!0&&(Tt(i.BLEND),v=!1);return}if(v===!1&&(it(i.BLEND),v=!0),H!==Lg){if(H!==p||he!==M){if((m!==Ns||y!==Ns)&&(i.blendEquation(i.FUNC_ADD),m=Ns,y=Ns),he)switch(H){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,_=null,E=null,b=null,S.set(0,0,0),T=0,p=H,M=he}return}Mt=Mt||gt,_t=_t||K,$t=$t||rt,(gt!==m||Mt!==y)&&(i.blendEquationSeparate(Z[gt],Z[Mt]),m=gt,y=Mt),(K!==x||rt!==_||_t!==E||$t!==b)&&(i.blendFuncSeparate(at[K],at[rt],at[_t],at[$t]),x=K,_=rt,E=_t,b=$t),(Ue.equals(S)===!1||Je!==T)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Je),S.copy(Ue),T=Je),p=H,M=!1}function Rt(H,gt){H.side===Se?Tt(i.CULL_FACE):it(i.CULL_FACE);let K=H.side===on;gt&&(K=!K),lt(K),H.blending===Or&&H.transparent===!1?O(Bi):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const rt=H.stencilWrite;a.setTest(rt),rt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){w!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),w=H)}function xt(H){H!==Dg?(it(i.CULL_FACE),H!==A&&(H===zf?i.cullFace(i.BACK):H===Ig?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),A=H}function ft(H){H!==U&&(V&&i.lineWidth(H),U=H)}function Bt(H,gt,K){H?(it(i.POLYGON_OFFSET_FILL),(N!==gt||z!==K)&&(i.polygonOffset(gt,K),N=gt,z=K)):Tt(i.POLYGON_OFFSET_FILL)}function St(H){H?it(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+k-1),L!==H&&(i.activeTexture(H),L=H)}function R(H,gt,K){K===void 0&&(L===null?K=i.TEXTURE0+k-1:K=L);let rt=j[K];rt===void 0&&(rt={type:void 0,texture:void 0},j[K]=rt),(rt.type!==H||rt.texture!==gt)&&(L!==K&&(i.activeTexture(K),L=K),i.bindTexture(H,gt||dt[H]),rt.type=H,rt.texture=gt)}function X(){const H=j[L];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(H){vt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),vt.copy(H))}function Ct(H){$.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function ee(H,gt){let K=l.get(gt);K===void 0&&(K=new WeakMap,l.set(gt,K));let rt=K.get(H);rt===void 0&&(rt=i.getUniformBlockIndex(gt,H.name),K.set(H,rt))}function Yt(H,gt){const rt=l.get(gt).get(H);c.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,H.__bindingPointIndex),c.set(gt,rt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,j={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,E=null,b=null,S=new bt(0,0,0),T=0,M=!1,w=null,A=null,U=null,N=null,z=null,vt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Tt,bindFramebuffer:wt,drawBuffers:Lt,useProgram:Ot,setBlending:O,setMaterial:Rt,setFlipSided:lt,setCullFace:xt,setLineWidth:ft,setPolygonOffset:Bt,setScissorTest:St,activeTexture:I,bindTexture:R,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:ct,texImage2D:At,texImage3D:kt,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:ht,texSubImage2D:et,texSubImage3D:Pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Et,scissor:Vt,viewport:Ct,reset:ve}}function Nd(i,t,e,n){const s=CM(n);switch(e){case T0:return i*t;case C0:return i*t;case R0:return i*t*2;case Hu:return i*t/s.components*s.byteLength;case Gu:return i*t/s.components*s.byteLength;case P0:return i*t*2/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case A0:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case $u:return i*t*4/s.components*s.byteLength;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oh:case zh:return Math.max(i,16)*Math.max(t,8)/4;case Nh:case Fh:return Math.max(i,8)*Math.max(t,8)/2;case Bh:case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fc:case nu:case iu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case U0:case su:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ru:case ou:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function CM(i){switch(i){case Hi:case b0:return{byteLength:1,components:1};case Jo:case S0:case ei:return{byteLength:2,components:1};case ku:case Vu:return{byteLength:2,components:4};case Ys:case Bu:case di:return{byteLength:4,components:1};case E0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function RM(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return d?new OffscreenCanvas(I,R):Tc("canvas")}function v(I,R,X){let tt=1;const ct=St(I);if((ct.width>X||ct.height>X)&&(tt=X/Math.max(ct.width,ct.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const et=Math.floor(tt*ct.width),Pt=Math.floor(tt*ct.height);u===void 0&&(u=g(et,Pt));const mt=R?g(et,Pt):u;return mt.width=et,mt.height=Pt,mt.getContext("2d").drawImage(I,0,0,et,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+et+"x"+Pt+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,R,X,tt,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let et=R;if(R===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8)),R===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),R===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8)),R===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),R===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),R===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),R===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),R===i.RGBA){const Pt=ct?Yc:ne.getTransfer(tt);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=Pt===ue?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(I,R){let X;return I?R===null||R===Ys||R===Yr?X=i.DEPTH24_STENCIL8:R===di?X=i.DEPTH32F_STENCIL8:R===Jo&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ys||R===Yr?X=i.DEPTH_COMPONENT24:R===di?X=i.DEPTH_COMPONENT32F:R===Jo&&(X=i.DEPTH_COMPONENT16),X}function E(I,R){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Cn&&I.minFilter!==fi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function b(I){const R=I.target;R.removeEventListener("dispose",b),T(R),R.isVideoTexture&&h.delete(R)}function S(I){const R=I.target;R.removeEventListener("dispose",S),w(R)}function T(I){const R=n.get(I);if(R.__webglInit===void 0)return;const X=I.source,tt=f.get(X);if(tt){const ct=tt[R.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&M(I),Object.keys(tt).length===0&&f.delete(X)}n.remove(I)}function M(I){const R=n.get(I);i.deleteTexture(R.__webglTexture);const X=I.source,tt=f.get(X);delete tt[R.__cacheKey],o.memory.textures--}function w(I){const R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let ct=0;ct<R.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(R.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)i.deleteFramebuffer(R.__webglFramebuffer[tt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=I.textures;for(let tt=0,ct=X.length;tt<ct;tt++){const et=n.get(X[tt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(I)}let A=0;function U(){A=0}function N(){const I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function z(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function k(I,R){const X=n.get(I);if(I.isVideoTexture&&ft(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,I,R);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+R)}function V(I,R){const X=n.get(I);if(I.version>0&&X.__version!==I.version){$(X,I,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+R)}function B(I,R){const X=n.get(I);if(I.version>0&&X.__version!==I.version){$(X,I,R);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+R)}function F(I,R){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Q(X,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+R)}const L={[qs]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[Lh]:i.MIRRORED_REPEAT},j={[Cn]:i.NEAREST,[nv]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[ks]:i.LINEAR_MIPMAP_LINEAR},J={[ov]:i.NEVER,[fv]:i.ALWAYS,[av]:i.LESS,[I0]:i.LEQUAL,[cv]:i.EQUAL,[uv]:i.GEQUAL,[lv]:i.GREATER,[hv]:i.NOTEQUAL};function nt(I,R){if(R.type===di&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===fi||R.magFilter===ul||R.magFilter===ma||R.magFilter===ks||R.minFilter===fi||R.minFilter===ul||R.minFilter===ma||R.minFilter===ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,L[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,L[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,L[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Cn||R.minFilter!==ma&&R.minFilter!==ks||R.type===di&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function vt(I,R){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",b));const tt=R.source;let ct=f.get(tt);ct===void 0&&(ct={},f.set(tt,ct));const et=z(R);if(et!==I.__cacheKey){ct[et]===void 0&&(ct[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ct[et].usedTimes++;const Pt=ct[I.__cacheKey];Pt!==void 0&&(ct[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(R)),I.__cacheKey=et,I.__webglTexture=ct[et].texture}return X}function $(I,R,X){let tt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=i.TEXTURE_3D);const ct=vt(I,R),et=R.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+X);const Pt=n.get(et);if(et.version!==Pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);const mt=ne.getPrimaries(ne.workingColorSpace),Et=R.colorSpace===us?null:ne.getPrimaries(R.colorSpace),Kt=R.colorSpace===us||mt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ht=v(R.image,!1,s.maxTextureSize);ht=Bt(R,ht);const At=r.convert(R.format,R.colorSpace),kt=r.convert(R.type);let Vt=_(R.internalFormat,At,kt,R.colorSpace,R.isVideoTexture);nt(tt,R);let Ct;const ee=R.mipmaps,Yt=R.isVideoTexture!==!0,ve=Pt.__version===void 0||ct===!0,H=et.dataReady,gt=E(R,ht);if(R.isDepthTexture)Vt=y(R.format===Jr,R.type),ve&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Vt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ht.width,ht.height,0,At,kt,null));else if(R.isDataTexture)if(ee.length>0){Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,ee[0].width,ee[0].height);for(let K=0,rt=ee.length;K<rt;K++)Ct=ee[K],Yt?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,kt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,At,kt,Ct.data);R.generateMipmaps=!1}else Yt?(ve&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,ht.width,ht.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,At,kt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ht.width,ht.height,0,At,kt,ht.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,ee[0].width,ee[0].height,ht.depth);for(let K=0,rt=ee.length;K<rt;K++)if(Ct=ee[K],R.format!==Qn)if(At!==null)if(Yt){if(H)if(R.layerUpdates.size>0){const Mt=Nd(Ct.width,Ct.height,R.format,R.type);for(const _t of R.layerUpdates){const $t=Ct.data.subarray(_t*Mt/Ct.data.BYTES_PER_ELEMENT,(_t+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,_t,Ct.width,Ct.height,1,At,$t)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ht.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Ct.width,Ct.height,ht.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ht.depth,At,kt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Ct.width,Ct.height,ht.depth,0,At,kt,Ct.data)}else{Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,ee[0].width,ee[0].height);for(let K=0,rt=ee.length;K<rt;K++)Ct=ee[K],R.format!==Qn?At!==null?Yt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,kt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Ct.width,Ct.height,0,At,kt,Ct.data)}else if(R.isDataArrayTexture)if(Yt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,ht.width,ht.height,ht.depth),H)if(R.layerUpdates.size>0){const K=Nd(ht.width,ht.height,R.format,R.type);for(const rt of R.layerUpdates){const Mt=ht.data.subarray(rt*K/ht.data.BYTES_PER_ELEMENT,(rt+1)*K/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ht.width,ht.height,1,At,kt,Mt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,kt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ht.width,ht.height,ht.depth,0,At,kt,ht.data);else if(R.isData3DTexture)Yt?(ve&&e.texStorage3D(i.TEXTURE_3D,gt,Vt,ht.width,ht.height,ht.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,kt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ht.width,ht.height,ht.depth,0,At,kt,ht.data);else if(R.isFramebufferTexture){if(ve)if(Yt)e.texStorage2D(i.TEXTURE_2D,gt,Vt,ht.width,ht.height);else{let K=ht.width,rt=ht.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Vt,K,rt,0,At,kt,null),K>>=1,rt>>=1}}else if(ee.length>0){if(Yt&&ve){const K=St(ee[0]);e.texStorage2D(i.TEXTURE_2D,gt,Vt,K.width,K.height)}for(let K=0,rt=ee.length;K<rt;K++)Ct=ee[K],Yt?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At,kt,Ct):e.texImage2D(i.TEXTURE_2D,K,Vt,At,kt,Ct);R.generateMipmaps=!1}else if(Yt){if(ve){const K=St(ht);e.texStorage2D(i.TEXTURE_2D,gt,Vt,K.width,K.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,kt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Vt,At,kt,ht);p(R)&&m(tt),Pt.__version=et.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Q(I,R,X){if(R.image.length!==6)return;const tt=vt(I,R),ct=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);const et=n.get(ct);if(ct.version!==et.__version||tt===!0){e.activeTexture(i.TEXTURE0+X);const Pt=ne.getPrimaries(ne.workingColorSpace),mt=R.colorSpace===us?null:ne.getPrimaries(R.colorSpace),Et=R.colorSpace===us||Pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Kt=R.isCompressedTexture||R.image[0].isCompressedTexture,ht=R.image[0]&&R.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!Kt&&!ht?At[rt]=v(R.image[rt],!0,s.maxCubemapSize):At[rt]=ht?R.image[rt].image:R.image[rt],At[rt]=Bt(R,At[rt]);const kt=At[0],Vt=r.convert(R.format,R.colorSpace),Ct=r.convert(R.type),ee=_(R.internalFormat,Vt,Ct,R.colorSpace),Yt=R.isVideoTexture!==!0,ve=et.__version===void 0||tt===!0,H=ct.dataReady;let gt=E(R,kt);nt(i.TEXTURE_CUBE_MAP,R);let K;if(Kt){Yt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ee,kt.width,kt.height);for(let rt=0;rt<6;rt++){K=At[rt].mipmaps;for(let Mt=0;Mt<K.length;Mt++){const _t=K[Mt];R.format!==Qn?Vt!==null?Yt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,ee,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,_t.width,_t.height,Vt,Ct,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,ee,_t.width,_t.height,0,Vt,Ct,_t.data)}}}else{if(K=R.mipmaps,Yt&&ve){K.length>0&&gt++;const rt=St(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ee,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ht){Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Vt,Ct,At[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,At[rt].width,At[rt].height,0,Vt,Ct,At[rt].data);for(let Mt=0;Mt<K.length;Mt++){const $t=K[Mt].image[rt].image;Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,$t.width,$t.height,Vt,Ct,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,ee,$t.width,$t.height,0,Vt,Ct,$t.data)}}else{Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Vt,Ct,At[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,Vt,Ct,At[rt]);for(let Mt=0;Mt<K.length;Mt++){const _t=K[Mt];Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,Vt,Ct,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,ee,Vt,Ct,_t.image[rt])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),et.__version=ct.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function dt(I,R,X,tt,ct,et){const Pt=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),Et=_(X.internalFormat,Pt,mt,X.colorSpace),Kt=n.get(R),ht=n.get(X);if(ht.__renderTarget=R,!Kt.__hasExternalTextures){const At=Math.max(1,R.width>>et),kt=Math.max(1,R.height>>et);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,et,Et,At,kt,R.depth,0,Pt,mt,null):e.texImage2D(ct,et,Et,At,kt,0,Pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ct,ht.__webglTexture,0,lt(R)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ct,ht.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,R,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){const tt=R.depthTexture,ct=tt&&tt.isDepthTexture?tt.type:null,et=y(R.stencilBuffer,ct),Pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=lt(R);xt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,et,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,I)}else{const tt=R.textures;for(let ct=0;ct<tt.length;ct++){const et=tt[ct],Pt=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),Et=_(et.internalFormat,Pt,mt,et.colorSpace),Kt=lt(R);X&&xt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Et,R.width,R.height):xt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Et,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);const ct=tt.__webglTexture,et=lt(R);if(R.depthTexture.format===Fr)xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(R.depthTexture.format===Jr)xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function wt(I){const R=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){const ct=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",ct)};tt.addEventListener("dispose",ct),R.__depthDisposeCallback=ct}R.__boundDepthTexture=tt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Tt(R.__webglFramebuffer,I)}else if(X){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=i.createRenderbuffer(),it(R.__webglDepthbuffer[tt],I,!1);else{const ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=R.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),it(R.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(I,R,X){const tt=n.get(I);R!==void 0&&dt(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&wt(I)}function Ot(I){const R=I.texture,X=n.get(I),tt=n.get(R);I.addEventListener("dispose",S);const ct=I.textures,et=I.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=R.version,o.memory.textures++),et){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let Et=0;Et<R.mipmaps.length;Et++)X.__webglFramebuffer[mt][Et]=i.createFramebuffer()}else X.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)X.__webglFramebuffer[mt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let mt=0,Et=ct.length;mt<Et;mt++){const Kt=n.get(ct[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let mt=0;mt<ct.length;mt++){const Et=ct[mt];X.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[mt]);const Kt=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),At=_(Et.internalFormat,Kt,ht,Et.colorSpace,I.isXRRenderTarget===!0),kt=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,At,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,X.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),it(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)dt(X.__webglFramebuffer[mt][Et],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else dt(X.__webglFramebuffer[mt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let mt=0,Et=ct.length;mt<Et;mt++){const Kt=ct[mt],ht=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),nt(i.TEXTURE_2D,Kt),dt(X.__webglFramebuffer,I,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),p(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,tt.__webglTexture),nt(mt,R),R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)dt(X.__webglFramebuffer[Et],I,R,i.COLOR_ATTACHMENT0,mt,Et);else dt(X.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,mt,0);p(R)&&m(mt),e.unbindTexture()}I.depthBuffer&&wt(I)}function Z(I){const R=I.textures;for(let X=0,tt=R.length;X<tt;X++){const ct=R[X];if(p(ct)){const et=x(I),Pt=n.get(ct).__webglTexture;e.bindTexture(et,Pt),m(et),e.unbindTexture()}}}const at=[],O=[];function Rt(I){if(I.samples>0){if(xt(I)===!1){const R=I.textures,X=I.width,tt=I.height;let ct=i.COLOR_BUFFER_BIT;const et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(I),mt=R.length>1;if(mt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);const Kt=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,X,tt,0,0,X,tt,ct,i.NEAREST),c===!0&&(at.length=0,O.length=0,at.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(at.push(et),O.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);const Kt=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function lt(I){return Math.min(s.maxSamples,I.samples)}function xt(I){const R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ft(I){const R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Bt(I,R){const X=I.colorSpace,tt=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==oo&&X!==us&&(ne.getTransfer(X)===ue?(tt!==Qn||ct!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function St(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=Lt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=xt}function PM(i,t){function e(n,s=us){let r;const o=ne.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===E0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===b0)return i.BYTE;if(n===S0)return i.SHORT;if(n===Jo)return i.UNSIGNED_SHORT;if(n===Bu)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===T0)return i.ALPHA;if(n===A0)return i.RGB;if(n===Qn)return i.RGBA;if(n===C0)return i.LUMINANCE;if(n===R0)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Hu)return i.RED;if(n===Gu)return i.RED_INTEGER;if(n===P0)return i.RG;if(n===Wu)return i.RG_INTEGER;if(n===$u)return i.RGBA_INTEGER;if(n===cc||n===lc||n===hc||n===uc)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nh||n===Oh||n===Fh||n===zh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bh||n===kh||n===Vh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bh||n===kh)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hh||n===Gh||n===Wh||n===$h||n===Xh||n===jh||n===qh||n===Yh||n===Jh||n===Zh||n===Kh||n===Qh||n===tu||n===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$h)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===nu||n===iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===U0||n===su||n===ru||n===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class UM extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ye extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const DM={type:"move"};class zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(DM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const IM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class NM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:IM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OM extends ao{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new NM,p=e.getContextAttributes();let m=null,x=null;const _=[],y=[],E=new st;let b=null;const S=new vn;S.viewport=new ie;const T=new vn;T.viewport=new ie;const M=[S,T],w=new UM;let A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=_[$];return Q===void 0&&(Q=new zl,_[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=_[$];return Q===void 0&&(Q=new zl,_[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=_[$];return Q===void 0&&(Q=new zl,_[$]=Q),Q.getHandSpace()};function N($){const Q=y.indexOf($.inputSource);if(Q===-1)return;const dt=_[Q];dt!==void 0&&(dt.update($.inputSource,$.frame,l||o),dt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let $=0;$<_.length;$++){const Q=y[$];Q!==null&&(y[$]=null,_[$].disconnect(Q))}A=null,U=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,x=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,dt=null,it=null;p.depth&&(it=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?Jr:Fr,dt=p.stencil?Yr:Ys);const Tt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Rn(f.textureWidth,f.textureHeight,{format:Qn,type:Hi,depthTexture:new $0(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k($){for(let Q=0;Q<$.removed.length;Q++){const dt=$.removed[Q],it=y.indexOf(dt);it>=0&&(y[it]=null,_[it].disconnect(dt))}for(let Q=0;Q<$.added.length;Q++){const dt=$.added[Q];let it=y.indexOf(dt);if(it===-1){for(let wt=0;wt<_.length;wt++)if(wt>=y.length){y.push(dt),it=wt;break}else if(y[wt]===null){y[wt]=dt,it=wt;break}if(it===-1)break}const Tt=_[it];Tt&&Tt.connect(dt)}}const V=new D,B=new D;function F($,Q,dt){V.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(dt.matrixWorld);const it=V.distanceTo(B),Tt=Q.projectionMatrix.elements,wt=dt.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),Ot=Tt[14]/(Tt[10]+1),Z=(Tt[9]+1)/Tt[5],at=(Tt[9]-1)/Tt[5],O=(Tt[8]-1)/Tt[0],Rt=(wt[8]+1)/wt[0],lt=Lt*O,xt=Lt*Rt,ft=it/(-O+Rt),Bt=ft*-O;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Bt),$.translateZ(ft),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const St=Lt+ft,I=Ot+ft,R=lt-Bt,X=xt+(it-Bt),tt=Z*Ot/I*St,ct=at*Ot/I*St;$.projectionMatrix.makePerspective(R,X,tt,ct,St,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function L($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,dt=$.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),w.near=T.near=S.near=Q,w.far=T.far=S.far=dt,(A!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),A=w.near,U=w.far),S.layers.mask=$.layers.mask|2,T.layers.mask=$.layers.mask|4,w.layers.mask=S.layers.mask|T.layers.mask;const it=$.parent,Tt=w.cameras;L(w,it);for(let wt=0;wt<Tt.length;wt++)L(Tt[wt],it);Tt.length===2?F(w,S,T):w.projectionMatrix.copy(S.projectionMatrix),j($,w,it)};function j($,Q,dt){dt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(dt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let J=null;function nt($,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let it=!1;dt.length!==w.cameras.length&&(w.cameras.length=0,it=!0);for(let wt=0;wt<dt.length;wt++){const Lt=dt[wt];let Ot=null;if(d!==null)Ot=d.getViewport(Lt);else{const at=u.getViewSubImage(f,Lt);Ot=at.viewport,wt===0&&(t.setRenderTargetTextures(x,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let Z=M[wt];Z===void 0&&(Z=new vn,Z.layers.enable(wt),Z.viewport=new ie,M[wt]=Z),Z.matrix.fromArray(Lt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Lt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),wt===0&&(w.matrix.copy(Z.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),it===!0&&w.cameras.push(Z)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const wt=u.getDepthInformation(dt[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,s.renderState)}}for(let dt=0;dt<_.length;dt++){const it=y[dt],Tt=_[dt];it!==null&&Tt!==void 0&&Tt.update(it,Q,l||o)}J&&J($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const vt=new W0;vt.setAnimationLoop(nt),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}}const Ps=new Bn,FM=new qt;function zM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,V0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,Ps.copy(y),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),p.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(Ps)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function BM(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));const E=_.program;n.updateUBOMapping(x,E);const b=t.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){const _=u();x.__bindingPointIndex=_;const y=i.createBuffer(),E=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const _=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,S=y.length;b<S;b++){const T=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,w=T.length;M<w;M++){const A=T[M];if(d(A,b,M,E)===!0){const U=A.__offset,N=Array.isArray(A.value)?A.value:[A.value];let z=0;for(let k=0;k<N.length;k++){const V=N[k],B=v(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+z,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,z),z+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,y,E){const b=x.value,S=_+"_"+y;if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:E[S]=b.clone(),!0;{const T=E[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[S]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(x){const _=x.uniforms;let y=0;const E=16;for(let S=0,T=_.length;S<T;S++){const M=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,A=M.length;w<A;w++){const U=M[w],N=Array.isArray(U.value)?U.value:[U.value];for(let z=0,k=N.length;z<k;z++){const V=N[z],B=v(V),F=y%E,L=F%B.boundary,j=F+L;y+=L,j!==0&&E-j<B.storage&&(y+=E-j),U.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=B.storage}}}const b=y%E;return b>0&&(y+=E-b),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){const _=x.target;_.removeEventListener("dispose",p);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class J0{constructor(t={}){const{canvas:e=Rv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=gs,this.toneMappingExposure=1;const y=this;let E=!1,b=0,S=0,T=null,M=-1,w=null;const A=new ie,U=new ie;let N=null;const z=new bt(0);let k=0,V=e.width,B=e.height,F=1,L=null,j=null;const J=new ie(0,0,V,B),nt=new ie(0,0,V,B);let vt=!1;const $=new qu;let Q=!1,dt=!1;const it=new qt,Tt=new qt,wt=new D,Lt=new ie,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function at(){return T===null?F:1}let O=n;function Rt(P,G){return e.getContext(P,G)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xc}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){const G="webgl2";if(O=Rt(G,P),O===null)throw Rt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let lt,xt,ft,Bt,St,I,R,X,tt,ct,et,Pt,mt,Et,Kt,ht,At,kt,Vt,Ct,ee,Yt,ve,H;function gt(){lt=new $y(O),lt.init(),Yt=new PM(O,lt),xt=new By(O,lt,t,Yt),ft=new AM(O,lt),xt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Bt=new qy(O),St=new fM,I=new RM(O,lt,ft,St,xt,Yt,Bt),R=new Vy(y),X=new Wy(y),tt=new e_(O),ve=new Fy(O,tt),ct=new Xy(O,tt,Bt,ve),et=new Jy(O,ct,tt,Bt),Vt=new Yy(O,xt,I),ht=new ky(St),Pt=new uM(y,R,X,lt,xt,ve,ht),mt=new zM(y,St),Et=new pM,Kt=new xM(lt),kt=new Oy(y,R,X,ft,et,d,c),At=new EM(y,et,xt),H=new BM(O,Bt,xt,ft),Ct=new zy(O,lt,Bt),ee=new jy(O,lt,Bt),Bt.programs=Pt.programs,y.capabilities=xt,y.extensions=lt,y.properties=St,y.renderLists=Et,y.shadowMap=At,y.state=ft,y.info=Bt}gt();const K=new OM(y,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(V,B,!1))},this.getSize=function(P){return P.set(V,B)},this.setSize=function(P,G,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=P,B=G,e.width=Math.floor(P*F),e.height=Math.floor(G*F),q===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(V*F,B*F).floor()},this.setDrawingBufferSize=function(P,G,q){V=P,B=G,F=q,e.width=Math.floor(P*q),e.height=Math.floor(G*q),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,G,q,Y){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,G,q,Y),ft.viewport(A.copy(J).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(nt)},this.setScissor=function(P,G,q,Y){P.isVector4?nt.set(P.x,P.y,P.z,P.w):nt.set(P,G,q,Y),ft.scissor(U.copy(nt).multiplyScalar(F).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(P){ft.setScissorTest(vt=P)},this.setOpaqueSort=function(P){L=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(P=!0,G=!0,q=!0){let Y=0;if(P){let W=!1;if(T!==null){const ut=T.texture.format;W=ut===$u||ut===Wu||ut===Gu}if(W){const ut=T.texture.type,yt=ut===Hi||ut===Ys||ut===Jo||ut===Yr||ut===ku||ut===Vu,Ut=kt.getClearColor(),Dt=kt.getClearAlpha(),Gt=Ut.r,Xt=Ut.g,It=Ut.b;yt?(g[0]=Gt,g[1]=Xt,g[2]=It,g[3]=Dt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Gt,v[1]=Xt,v[2]=It,v[3]=Dt,O.clearBufferiv(O.COLOR,0,v))}else Y|=O.COLOR_BUFFER_BIT}G&&(Y|=O.DEPTH_BUFFER_BIT),q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Et.dispose(),Kt.dispose(),St.dispose(),R.dispose(),X.dispose(),et.dispose(),ve.dispose(),H.dispose(),Pt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Tf),K.removeEventListener("sessionend",Af),Ss.stop()};function rt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=Bt.autoReset,G=At.enabled,q=At.autoUpdate,Y=At.needsUpdate,W=At.type;gt(),Bt.autoReset=P,At.enabled=G,At.autoUpdate=q,At.needsUpdate=Y,At.type=W}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function $t(P){const G=P.target;G.removeEventListener("dispose",$t),Ue(G)}function Ue(P){Je(P),St.remove(P)}function Je(P){const G=St.get(P).programs;G!==void 0&&(G.forEach(function(q){Pt.releaseProgram(q)}),P.isShaderMaterial&&Pt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,q,Y,W,ut){G===null&&(G=Ot);const yt=W.isMesh&&W.matrixWorld.determinant()<0,Ut=Ag(P,G,q,Y,W);ft.setMaterial(Y,yt);let Dt=q.index,Gt=1;if(Y.wireframe===!0){if(Dt=ct.getWireframeAttribute(q),Dt===void 0)return;Gt=2}const Xt=q.drawRange,It=q.attributes.position;let re=Xt.start*Gt,_e=(Xt.start+Xt.count)*Gt;ut!==null&&(re=Math.max(re,ut.start*Gt),_e=Math.min(_e,(ut.start+ut.count)*Gt)),Dt!==null?(re=Math.max(re,0),_e=Math.min(_e,Dt.count)):It!=null&&(re=Math.max(re,0),_e=Math.min(_e,It.count));const Me=_e-re;if(Me<0||Me===1/0)return;ve.setup(W,Y,Ut,q,Dt);let dn,ae=Ct;if(Dt!==null&&(dn=tt.get(Dt),ae=ee,ae.setIndex(dn)),W.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*at()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(W.isLine){let Nt=Y.linewidth;Nt===void 0&&(Nt=1),ft.setLineWidth(Nt*at()),W.isLineSegments?ae.setMode(O.LINES):W.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else W.isPoints?ae.setMode(O.POINTS):W.isSprite&&ae.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ae.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ae.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Nt=W._multiDrawStarts,Mi=W._multiDrawCounts,ce=W._multiDrawCount,Vn=Dt?tt.get(Dt).bytesPerElement:1,er=St.get(Y).currentProgram.getUniforms();for(let wn=0;wn<ce;wn++)er.setValue(O,"_gl_DrawID",wn),ae.render(Nt[wn]/Vn,Mi[wn])}else if(W.isInstancedMesh)ae.renderInstances(re,Me,W.count);else if(q.isInstancedBufferGeometry){const Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Mi=Math.min(q.instanceCount,Nt);ae.renderInstances(re,Me,Mi)}else ae.render(re,Me)};function he(P,G,q){P.transparent===!0&&P.side===Se&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,da(P,G,q),P.side=_s,P.needsUpdate=!0,da(P,G,q),P.side=Se):da(P,G,q)}this.compile=function(P,G,q=null){q===null&&(q=P),m=Kt.get(q),m.init(G),_.push(m),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),P!==q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const Y=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ut=W.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){const Ut=ut[yt];he(Ut,q,W),Y.add(Ut)}else he(ut,q,W),Y.add(ut)}),_.pop(),m=null,Y},this.compileAsync=function(P,G,q=null){const Y=this.compile(P,G,q);return new Promise(W=>{function ut(){if(Y.forEach(function(yt){St.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){W(P);return}setTimeout(ut,10)}lt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let kn=null;function xi(P){kn&&kn(P)}function Tf(){Ss.stop()}function Af(){Ss.start()}const Ss=new W0;Ss.setAnimationLoop(xi),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(P){kn=P,K.setAnimationLoop(P),P===null?Ss.stop():Ss.start()},K.addEventListener("sessionstart",Tf),K.addEventListener("sessionend",Af),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,G,T),m=Kt.get(P,_.length),m.init(G),_.push(m),Tt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(Tt),dt=this.localClippingEnabled,Q=ht.init(this.clippingPlanes,dt),p=Et.get(P,x.length),p.init(),x.push(p),K.enabled===!0&&K.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&hl(ut,G,-1/0,y.sortObjects)}hl(P,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(L,j),Z=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Z&&kt.addToRenderList(p,P),this.info.render.frame++,Q===!0&&ht.beginShadows();const q=m.state.shadowsArray;At.render(q,P,G),Q===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,W=p.transmissive;if(m.setupLights(),G.isArrayCamera){const ut=G.cameras;if(W.length>0)for(let yt=0,Ut=ut.length;yt<Ut;yt++){const Dt=ut[yt];Rf(Y,W,P,Dt)}Z&&kt.render(P);for(let yt=0,Ut=ut.length;yt<Ut;yt++){const Dt=ut[yt];Cf(p,P,Dt,Dt.viewport)}}else W.length>0&&Rf(Y,W,P,G),Z&&kt.render(P),Cf(p,P,G);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(y,P,G),ve.resetDefaultState(),M=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],Q===!0&&ht.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function hl(P,G,q,Y){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||$.intersectsSprite(P)){Y&&Lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Tt);const yt=et.update(P),Ut=P.material;Ut.visible&&p.push(P,yt,Ut,q,Lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||$.intersectsObject(P))){const yt=et.update(P),Ut=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Lt.copy(P.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(P.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ut)){const Dt=yt.groups;for(let Gt=0,Xt=Dt.length;Gt<Xt;Gt++){const It=Dt[Gt],re=Ut[It.materialIndex];re&&re.visible&&p.push(P,yt,re,q,Lt.z,It)}}else Ut.visible&&p.push(P,yt,Ut,q,Lt.z,null)}}const ut=P.children;for(let yt=0,Ut=ut.length;yt<Ut;yt++)hl(ut[yt],G,q,Y)}function Cf(P,G,q,Y){const W=P.opaque,ut=P.transmissive,yt=P.transparent;m.setupLightsView(q),Q===!0&&ht.setGlobalState(y.clippingPlanes,q),Y&&ft.viewport(A.copy(Y)),W.length>0&&fa(W,G,q),ut.length>0&&fa(ut,G,q),yt.length>0&&fa(yt,G,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Rf(P,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ei:Hi,minFilter:ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ut=m.state.transmissionRenderTarget[Y.id],yt=Y.viewport||A;ut.setSize(yt.z,yt.w);const Ut=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(z),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Z&&kt.render(q);const Dt=y.toneMapping;y.toneMapping=gs;const Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Q===!0&&ht.setGlobalState(y.clippingPlanes,Y),fa(P,q,Y),I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let It=0,re=G.length;It<re;It++){const _e=G[It],Me=_e.object,dn=_e.geometry,ae=_e.material,Nt=_e.group;if(ae.side===Se&&Me.layers.test(Y.layers)){const Mi=ae.side;ae.side=on,ae.needsUpdate=!0,Pf(Me,q,Y,dn,ae,Nt),ae.side=Mi,ae.needsUpdate=!0,Xt=!0}}Xt===!0&&(I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut))}y.setRenderTarget(Ut),y.setClearColor(z,k),Gt!==void 0&&(Y.viewport=Gt),y.toneMapping=Dt}function fa(P,G,q){const Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=P.length;W<ut;W++){const yt=P[W],Ut=yt.object,Dt=yt.geometry,Gt=Y===null?yt.material:Y,Xt=yt.group;Ut.layers.test(q.layers)&&Pf(Ut,G,q,Dt,Gt,Xt)}}function Pf(P,G,q,Y,W,ut){P.onBeforeRender(y,G,q,Y,W,ut),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(y,G,q,Y,P,ut),W.transparent===!0&&W.side===Se&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,y.renderBufferDirect(q,G,Y,W,P,ut),W.side=_s,W.needsUpdate=!0,y.renderBufferDirect(q,G,Y,W,P,ut),W.side=Se):y.renderBufferDirect(q,G,Y,W,P,ut),P.onAfterRender(y,G,q,Y,W,ut)}function da(P,G,q){G.isScene!==!0&&(G=Ot);const Y=St.get(P),W=m.state.lights,ut=m.state.shadowsArray,yt=W.state.version,Ut=Pt.getParameters(P,W.state,ut,G,q),Dt=Pt.getProgramCacheKey(Ut);let Gt=Y.programs;Y.environment=P.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(P.isMeshStandardMaterial?X:R).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Gt===void 0&&(P.addEventListener("dispose",$t),Gt=new Map,Y.programs=Gt);let Xt=Gt.get(Dt);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===yt)return Df(P,Ut),Xt}else Ut.uniforms=Pt.getUniforms(P),P.onBeforeCompile(Ut,y),Xt=Pt.acquireProgram(Ut,Dt),Gt.set(Dt,Xt),Y.uniforms=Ut.uniforms;const It=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=ht.uniform),Df(P,Ut),Y.needsLights=Rg(P),Y.lightsStateVersion=yt,Y.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.lightProbe.value=W.state.probe,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.directionalShadowMap.value=W.state.directionalShadowMap,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotShadowMap.value=W.state.spotShadowMap,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMap.value=W.state.pointShadowMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function Uf(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=dc.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Df(P,G){const q=St.get(P);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Ag(P,G,q,Y,W){G.isScene!==!0&&(G=Ot),I.resetTextureUnits();const ut=G.fog,yt=Y.isMeshStandardMaterial?G.environment:null,Ut=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oo,Dt=(Y.isMeshStandardMaterial?X:R).get(Y.envMap||yt),Gt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,_e=!!q.morphAttributes.color;let Me=gs;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Me=y.toneMapping);const dn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ae=dn!==void 0?dn.length:0,Nt=St.get(Y),Mi=m.state.lights;if(Q===!0&&(dt===!0||P!==w)){const Un=P===w&&Y.id===M;ht.setState(Y,P,Un)}let ce=!1;Y.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Mi.state.version||Nt.outputColorSpace!==Ut||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Dt||Y.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Xt||Nt.morphTargets!==It||Nt.morphNormals!==re||Nt.morphColors!==_e||Nt.toneMapping!==Me||Nt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Nt.__version=Y.version);let Vn=Nt.currentProgram;ce===!0&&(Vn=da(Y,G,W));let er=!1,wn=!1,fo=!1;const we=Vn.getUniforms(),si=Nt.uniforms;if(ft.useProgram(Vn.program)&&(er=!0,wn=!0,fo=!0),Y.id!==M&&(M=Y.id,wn=!0),er||w!==P){ft.buffers.depth.getReversed()?(it.copy(P.projectionMatrix),Uv(it),Dv(it),we.setValue(O,"projectionMatrix",it)):we.setValue(O,"projectionMatrix",P.projectionMatrix),we.setValue(O,"viewMatrix",P.matrixWorldInverse);const Yi=we.map.cameraPosition;Yi!==void 0&&Yi.setValue(O,wt.setFromMatrixPosition(P.matrixWorld)),xt.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,wn=!0,fo=!0)}if(W.isSkinnedMesh){we.setOptional(O,W,"bindMatrix"),we.setOptional(O,W,"bindMatrixInverse");const Un=W.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),we.setValue(O,"boneTexture",Un.boneTexture,I))}W.isBatchedMesh&&(we.setOptional(O,W,"batchingTexture"),we.setValue(O,"batchingTexture",W._matricesTexture,I),we.setOptional(O,W,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",W._indirectTexture,I),we.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",W._colorsTexture,I));const po=q.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&Vt.update(W,q,Vn),(wn||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,we.setValue(O,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(si.envMap.value=Dt,si.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(si.envMapIntensity.value=G.environmentIntensity),wn&&(we.setValue(O,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Cg(si,fo),ut&&Y.fog===!0&&mt.refreshFogUniforms(si,ut),mt.refreshMaterialUniforms(si,Y,F,B,m.state.transmissionRenderTarget[P.id]),dc.upload(O,Uf(Nt),si,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dc.upload(O,Uf(Nt),si,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(O,"center",W.center),we.setValue(O,"modelViewMatrix",W.modelViewMatrix),we.setValue(O,"normalMatrix",W.normalMatrix),we.setValue(O,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Un=Y.uniformsGroups;for(let Yi=0,Ji=Un.length;Yi<Ji;Yi++){const If=Un[Yi];H.update(If,Vn),H.bind(If,Vn)}}return Vn}function Cg(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Rg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,G,q){St.get(P.texture).__webglTexture=G,St.get(P.depthTexture).__webglTexture=q;const Y=St.get(P);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){const q=St.get(P);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,q=0){T=P,b=G,S=q;let Y=!0,W=null,ut=!1,yt=!1;if(P){const Dt=St.get(P);if(Dt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Dt.__hasExternalTextures)I.rebindTextures(P,St.get(P.texture).__webglTexture,St.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const It=P.depthTexture;if(Dt.__boundDepthTexture!==It){if(It!==null&&St.has(It)&&(P.width!==It.image.width||P.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const Gt=P.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);const Xt=St.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[G])?W=Xt[G][q]:W=Xt[G],ut=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?W=St.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[q]:W=Xt,A.copy(P.viewport),U.copy(P.scissor),N=P.scissorTest}else A.copy(J).multiplyScalar(F).floor(),U.copy(nt).multiplyScalar(F).floor(),N=vt;if(ft.bindFramebuffer(O.FRAMEBUFFER,W)&&Y&&ft.drawBuffers(P,W),ft.viewport(A),ft.scissor(U),ft.setScissorTest(N),ut){const Dt=St.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,q)}else if(yt){const Dt=St.get(P.texture),Gt=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,q||0,Gt)}M=-1},this.readRenderTargetPixels=function(P,G,q,Y,W,ut,yt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&yt!==void 0&&(Ut=Ut[yt]),Ut){ft.bindFramebuffer(O.FRAMEBUFFER,Ut);try{const Dt=P.texture,Gt=Dt.format,Xt=Dt.type;if(!xt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Y&&q>=0&&q<=P.height-W&&O.readPixels(G,q,Y,W,Yt.convert(Gt),Yt.convert(Xt),ut)}finally{const Dt=T!==null?St.get(T).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(P,G,q,Y,W,ut,yt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&yt!==void 0&&(Ut=Ut[yt]),Ut){const Dt=P.texture,Gt=Dt.format,Xt=Dt.type;if(!xt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-Y&&q>=0&&q<=P.height-W){ft.bindFramebuffer(O.FRAMEBUFFER,Ut);const It=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(G,q,Y,W,Yt.convert(Gt),Yt.convert(Xt),0);const re=T!==null?St.get(T).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,re);const _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Pv(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.deleteBuffer(It),O.deleteSync(_e),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,q=0){P.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);const Y=Math.pow(2,-q),W=Math.floor(P.image.width*Y),ut=Math.floor(P.image.height*Y),yt=G!==null?G.x:0,Ut=G!==null?G.y:0;I.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,yt,Ut,W,ut),ft.unbindTexture()},this.copyTextureToTexture=function(P,G,q=null,Y=null,W=0){P.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1],G=arguments[2],W=arguments[3]||0,q=null);let ut,yt,Ut,Dt,Gt,Xt,It,re,_e;const Me=P.isCompressedTexture?P.mipmaps[W]:P.image;q!==null?(ut=q.max.x-q.min.x,yt=q.max.y-q.min.y,Ut=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Gt=q.min.y,Xt=q.isBox3?q.min.z:0):(ut=Me.width,yt=Me.height,Ut=Me.depth||1,Dt=0,Gt=0,Xt=0),Y!==null?(It=Y.x,re=Y.y,_e=Y.z):(It=0,re=0,_e=0);const dn=Yt.convert(G.format),ae=Yt.convert(G.type);let Nt;G.isData3DTexture?(I.setTexture3D(G,0),Nt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Nt=O.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Nt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const Mi=O.getParameter(O.UNPACK_ROW_LENGTH),ce=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Vn=O.getParameter(O.UNPACK_SKIP_PIXELS),er=O.getParameter(O.UNPACK_SKIP_ROWS),wn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const fo=P.isDataArrayTexture||P.isData3DTexture,we=G.isDataArrayTexture||G.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const si=St.get(P),po=St.get(G),Un=St.get(si.__renderTarget),Yi=St.get(po.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Un.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let Ji=0;Ji<Ut;Ji++)fo&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(P).__webglTexture,W,Xt+Ji),P.isDepthTexture?(we&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(G).__webglTexture,W,_e+Ji),O.blitFramebuffer(Dt,Gt,ut,yt,It,re,ut,yt,O.DEPTH_BUFFER_BIT,O.NEAREST)):we?O.copyTexSubImage3D(Nt,W,It,re,_e+Ji,Dt,Gt,ut,yt):O.copyTexSubImage2D(Nt,W,It,re,_e+Ji,Dt,Gt,ut,yt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Nt,W,It,re,_e,ut,yt,Ut,dn,ae,Me.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,W,It,re,_e,ut,yt,Ut,dn,Me.data):O.texSubImage3D(Nt,W,It,re,_e,ut,yt,Ut,dn,ae,Me):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,W,It,re,ut,yt,dn,ae,Me.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,W,It,re,Me.width,Me.height,dn,Me.data):O.texSubImage2D(O.TEXTURE_2D,W,It,re,ut,yt,dn,ae,Me);O.pixelStorei(O.UNPACK_ROW_LENGTH,Mi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Vn),O.pixelStorei(O.UNPACK_SKIP_ROWS,er),O.pixelStorei(O.UNPACK_SKIP_IMAGES,wn),W===0&&G.generateMipmaps&&O.generateMipmap(Nt),ft.unbindTexture()},this.copyTextureToTexture3D=function(P,G,q=null,Y=null,W=0){return P.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,P=arguments[2],G=arguments[3],W=arguments[4]||0),Fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,q,Y,W)},this.initRenderTarget=function(P){St.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),ft.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,ft.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Ju{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new Ju(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zu extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new D;class Ac{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ac(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ku extends Qs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let gr;const yo=new D,vr=new D,_r=new D,yr=new st,xo=new st,Z0=new qt,Oa=new D,Mo=new D,Fa=new D,Od=new st,Bl=new st,Fd=new st;class K0 extends pe{constructor(t=new Ku){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kM(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Ac(n,3,0,!1)),gr.setAttribute("uv",new Ac(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-_r.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;za(Oa.set(-.5,-.5,0),_r,o,vr,s,r),za(Mo.set(.5,-.5,0),_r,o,vr,s,r),za(Fa.set(.5,.5,0),_r,o,vr,s,r),Od.set(0,0),Bl.set(1,0),Fd.set(1,1);let a=t.ray.intersectTriangle(Oa,Mo,Fa,!1,yo);if(a===null&&(za(Mo.set(-.5,.5,0),_r,o,vr,s,r),Bl.set(0,1),a=t.ray.intersectTriangle(Oa,Fa,Mo,!1,yo),a===null))return;const c=t.ray.origin.distanceTo(yo);c<t.near||c>t.far||e.push({distance:c,point:yo.clone(),uv:Fn.getInterpolation(yo,Oa,Mo,Fa,Od,Bl,Fd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function za(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xo.x=r*yr.x-s*yr.y,xo.y=s*yr.x+r*yr.y):xo.copy(yr),i.copy(t),i.x+=xo.x,i.y+=xo.y,i.applyMatrix4(Z0)}const zd=new D,Bd=new ie,kd=new ie,VM=new D,Vd=new qt,Ba=new D,kl=new qi,Hd=new qt,Vl=new ju;class HM extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vf,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),t.ray.intersectsSphere(kl)!==!1&&(Hd.copy(s).invert(),Vl.copy(t.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ev?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,t),kd.fromBufferAttribute(s.attributes.skinWeight,t),zd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=kd.getComponent(r);if(o!==0){const a=Bd.getComponent(r);Vd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(VM.copy(zd).applyMatrix4(Vd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class GM extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,h=Cn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xr=new qt,Gd=new qt,ka=[],Wd=new ji,WM=new qt,wo=new Qt,bo=new qi;class An extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,WM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Wd.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Wd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),bo.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Gd.multiplyMatrices(n,xr),wo.matrixWorld=Gd,wo.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){const c=ka[o];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new GM(new Float32Array(s*this.count),s,this.count,Hu,di));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qu extends Qs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $d=new qt,hu=new ju,Va=new qi,Ha=new D;class Q0 extends pe{constructor(t=new le,e=new Qu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;$d.copy(s).invert(),hu.copy(t.ray).applyMatrix4($d);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const p=l.getX(g);Ha.fromBufferAttribute(u,p),Xd(Ha,p,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Ha.fromBufferAttribute(u,g),Xd(Ha,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xd(i,t,e,n,s,r,o){const a=hu.distanceSqToPoint(i);if(a<e){const c=new D;hu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pn extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new st:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],o=[],a=new D,c=new qt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tf extends _i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $M extends tf{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ef(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ga=new D,Hl=new ef,Gl=new ef,Wl=new ef;class Js extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),l=Ga);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Hl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,p),Gl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,p),Wl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Gl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Wl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Hl.calc(c),Gl.calc(c),Wl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function XM(i,t){const e=1-i;return e*e*t}function jM(i,t){return 2*(1-i)*i*t}function qM(i,t){return i*i*t}function Go(i,t,e,n){return XM(i,t)+jM(i,e)+qM(i,n)}function YM(i,t){const e=1-i;return e*e*e*t}function JM(i,t){const e=1-i;return 3*e*e*i*t}function ZM(i,t){return 3*(1-i)*i*i*t}function KM(i,t){return i*i*i*t}function Wo(i,t,e,n,s){return YM(i,t)+JM(i,e)+ZM(i,n)+KM(i,s)}class tm extends _i{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class QM extends _i{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y),Wo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class em extends _i{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tw extends _i{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nm extends _i{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class im extends _i{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y),Go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(jd(a,c.x,l.x,h.x,u.x),jd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var Rc=Object.freeze({__proto__:null,ArcCurve:$M,CatmullRomCurve3:Js,CubicBezierCurve:tm,CubicBezierCurve3:QM,EllipseCurve:tf,LineCurve:em,LineCurve3:tw,QuadraticBezierCurve:nm,QuadraticBezierCurve3:im,SplineCurve:nf});class ew extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this}}class qd extends ew{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new em(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new nm(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new tm(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new tf(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Kc extends le{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new st,d=new D,g=new D,v=new D;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){const _=n+x*h*s,y=Math.sin(_),E=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),f.x=x/e,f.y=b/(t.length-1),a.push(f.x,f.y);const S=c[3*b+0]*y,T=c[3*b+1],M=c[3*b+0]*E;l.push(S,T,M)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const y=_+x*t.length,E=y,b=y+t.length,S=y+t.length+1,T=y+1;r.push(E,b,T),r.push(S,T,b)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.points,t.segments,t.phiStart,t.phiLength)}}class Qc extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new st;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function x(){const y=new D,E=new D;let b=0;const S=(e-t)/n;for(let T=0;T<=r;T++){const M=[],w=T/r,A=w*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,z=N*c+a,k=Math.sin(z),V=Math.cos(z);E.x=A*k,E.y=-w*n+p,E.z=A*V,u.push(E.x,E.y,E.z),y.set(k,S,V).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-w),M.push(g++)}v.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){const w=v[M][T],A=v[M+1][T],U=v[M+1][T+1],N=v[M][T+1];(t>0||M!==0)&&(h.push(w,A,N),b+=3),(e>0||M!==r-1)&&(h.push(A,U,N),b+=3)}l.addGroup(m,b,0),m+=b}function _(y){const E=g,b=new st,S=new D;let T=0;const M=y===!0?t:e,w=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),g++;const A=g;for(let U=0;U<=s;U++){const z=U/s*c+a,k=Math.cos(z),V=Math.sin(z);S.x=M*V,S.y=p*w,S.z=M*k,u.push(S.x,S.y,S.z),f.push(0,w,0),b.x=k*.5+.5,b.y=V*.5*w+.5,d.push(b.x,b.y),g++}for(let U=0;U<s;U++){const N=E+U,z=A+U;y===!0?h.push(z,z+1,N):h.push(z+1,z,N),T+=3}l.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qr extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lo extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new D,y=new D,E=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],y),d(e[b+2],E),c(_,y,E,x)}function c(x,_,y,E){const b=E+1,S=[];for(let T=0;T<=b;T++){S[T]=[];const M=x.clone().lerp(y,T/b),w=_.clone().lerp(y,T/b),A=b-T;for(let U=0;U<=A;U++)U===0&&T===b?S[T][U]=M:S[T][U]=M.clone().lerp(w,U/A)}for(let T=0;T<b;T++)for(let M=0;M<2*(b-T)-1;M++){const w=Math.floor(M/2);M%2===0?(f(S[T][w+1]),f(S[T+1][w]),f(S[T][w])):(f(S[T][w+1]),f(S[T+1][w+1]),f(S[T+1][w]))}}function l(x){const _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const _=o[x+0],y=o[x+2],E=o[x+4],b=Math.max(_,y,E),S=Math.min(_,y,E);b>.9&&S<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){const y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const x=new D,_=new D,y=new D,E=new D,b=new st,S=new st,T=new st;for(let M=0,w=0;M<r.length;M+=9,w+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),b.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),E.copy(x).add(_).add(y).divideScalar(3);const A=p(E);v(b,w+0,x,A),v(S,w+2,_,A),v(T,w+4,y,A)}}function v(x,_,y,E){E<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.vertices,t.indices,t.radius,t.details)}}class sf extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sf(t.radius,t.detail)}}class Zs extends qd{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new qd().fromJSON(s))}return this}}const nw={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=sm(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=aw(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ko(r,o,e,a,c,d,0),o}};function sm(i,t,e,n,s){let r,o;if(s===_w(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Yd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Yd(r,i[r],i[r+1],o);return o&&tl(o,o.next)&&(ta(o),o=o.next),o}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tl(e,e.next)||Pe(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fw(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?sw(i,n,s,r):iw(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ta(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rw(Ks(i),t,e),Ko(i,t,e,n,s,r,2)):o===2&&ow(i,t,e,n,s,r):Ko(Ks(i),t,e,n,s,r,1);break}}}function iw(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ur(s,a,r,c,o,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sw(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=uu(d,g,t,e,n),x=uu(v,p,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ur(a,h,c,u,l,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ur(a,h,c,u,l,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ur(a,h,c,u,l,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ur(a,h,c,u,l,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rw(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!tl(s,r)&&rm(s,n,n.next,r)&&Qo(s,r)&&Qo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ta(n),ta(n.next),n=i=r),n=n.next}while(n!==i);return Ks(n)}function ow(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mw(o,a)){let c=om(o,a);o=Ks(o,o.next),c=Ks(c,c.next),Ko(o,t,e,n,s,r,0),Ko(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function aw(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=sm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(pw(l));for(s.sort(cw),r=0;r<s.length;r++)e=lw(s[r],e);return e}function cw(i,t){return i.x-t.x}function lw(i,t){const e=hw(i,t);if(!e)return t;const n=om(e,i);return Ks(n,n.next),Ks(e,e.next)}function hw(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ur(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Qo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&uw(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function uw(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function fw(i,t,e,n){let s=i;do s.z===0&&(s.z=uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dw(s)}function dw(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pw(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ur(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mw(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gw(i,t)&&(Qo(i,t)&&Qo(t,i)&&vw(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||tl(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tl(i,t){return i.x===t.x&&i.y===t.y}function rm(i,t,e,n){const s=$a(Pe(i,t,e)),r=$a(Pe(i,t,n)),o=$a(Pe(e,n,i)),a=$a(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $a(i){return i>0?1:i<0?-1:0}function gw(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qo(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function vw(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function om(i,t){const e=new fu(i.i,i.x,i.y),n=new fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yd(i,t,e,n){const s=new fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _w(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ws{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ws.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Jd(t),Zd(n,t);let o=t.length;e.forEach(Jd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Zd(n,e[c]);const a=nw.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ys extends le{constructor(t=new Zs([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:yw;let _,y=!1,E,b,S,T;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,E=m.computeFrenetFrames(h,!1),b=new D,S=new D,T=new D),f||(p=0,d=0,g=0,v=0);const M=a.extractPoints(l);let w=M.shape;const A=M.holes;if(!Ws.isClockWise(w)){w=w.reverse();for(let Z=0,at=A.length;Z<at;Z++){const O=A[Z];Ws.isClockWise(O)&&(A[Z]=O.reverse())}}const N=Ws.triangulateShape(w,A),z=w;for(let Z=0,at=A.length;Z<at;Z++){const O=A[Z];w=w.concat(O)}function k(Z,at,O){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(at,O)}const V=w.length,B=N.length;function F(Z,at,O){let Rt,lt,xt;const ft=Z.x-at.x,Bt=Z.y-at.y,St=O.x-Z.x,I=O.y-Z.y,R=ft*ft+Bt*Bt,X=ft*I-Bt*St;if(Math.abs(X)>Number.EPSILON){const tt=Math.sqrt(R),ct=Math.sqrt(St*St+I*I),et=at.x-Bt/tt,Pt=at.y+ft/tt,mt=O.x-I/ct,Et=O.y+St/ct,Kt=((mt-et)*I-(Et-Pt)*St)/(ft*I-Bt*St);Rt=et+ft*Kt-Z.x,lt=Pt+Bt*Kt-Z.y;const ht=Rt*Rt+lt*lt;if(ht<=2)return new st(Rt,lt);xt=Math.sqrt(ht/2)}else{let tt=!1;ft>Number.EPSILON?St>Number.EPSILON&&(tt=!0):ft<-Number.EPSILON?St<-Number.EPSILON&&(tt=!0):Math.sign(Bt)===Math.sign(I)&&(tt=!0),tt?(Rt=-Bt,lt=ft,xt=Math.sqrt(R)):(Rt=ft,lt=Bt,xt=Math.sqrt(R/2))}return new st(Rt/xt,lt/xt)}const L=[];for(let Z=0,at=z.length,O=at-1,Rt=Z+1;Z<at;Z++,O++,Rt++)O===at&&(O=0),Rt===at&&(Rt=0),L[Z]=F(z[Z],z[O],z[Rt]);const j=[];let J,nt=L.concat();for(let Z=0,at=A.length;Z<at;Z++){const O=A[Z];J=[];for(let Rt=0,lt=O.length,xt=lt-1,ft=Rt+1;Rt<lt;Rt++,xt++,ft++)xt===lt&&(xt=0),ft===lt&&(ft=0),J[Rt]=F(O[Rt],O[xt],O[ft]);j.push(J),nt=nt.concat(J)}for(let Z=0;Z<p;Z++){const at=Z/p,O=d*Math.cos(at*Math.PI/2),Rt=g*Math.sin(at*Math.PI/2)+v;for(let lt=0,xt=z.length;lt<xt;lt++){const ft=k(z[lt],L[lt],Rt);it(ft.x,ft.y,-O)}for(let lt=0,xt=A.length;lt<xt;lt++){const ft=A[lt];J=j[lt];for(let Bt=0,St=ft.length;Bt<St;Bt++){const I=k(ft[Bt],J[Bt],Rt);it(I.x,I.y,-O)}}}const vt=g+v;for(let Z=0;Z<V;Z++){const at=f?k(w[Z],nt[Z],vt):w[Z];y?(S.copy(E.normals[0]).multiplyScalar(at.x),b.copy(E.binormals[0]).multiplyScalar(at.y),T.copy(_[0]).add(S).add(b),it(T.x,T.y,T.z)):it(at.x,at.y,0)}for(let Z=1;Z<=h;Z++)for(let at=0;at<V;at++){const O=f?k(w[at],nt[at],vt):w[at];y?(S.copy(E.normals[Z]).multiplyScalar(O.x),b.copy(E.binormals[Z]).multiplyScalar(O.y),T.copy(_[Z]).add(S).add(b),it(T.x,T.y,T.z)):it(O.x,O.y,u/h*Z)}for(let Z=p-1;Z>=0;Z--){const at=Z/p,O=d*Math.cos(at*Math.PI/2),Rt=g*Math.sin(at*Math.PI/2)+v;for(let lt=0,xt=z.length;lt<xt;lt++){const ft=k(z[lt],L[lt],Rt);it(ft.x,ft.y,u+O)}for(let lt=0,xt=A.length;lt<xt;lt++){const ft=A[lt];J=j[lt];for(let Bt=0,St=ft.length;Bt<St;Bt++){const I=k(ft[Bt],J[Bt],Rt);y?it(I.x,I.y+_[h-1].y,_[h-1].x+O):it(I.x,I.y,u+O)}}}$(),Q();function $(){const Z=s.length/3;if(f){let at=0,O=V*at;for(let Rt=0;Rt<B;Rt++){const lt=N[Rt];Tt(lt[2]+O,lt[1]+O,lt[0]+O)}at=h+p*2,O=V*at;for(let Rt=0;Rt<B;Rt++){const lt=N[Rt];Tt(lt[0]+O,lt[1]+O,lt[2]+O)}}else{for(let at=0;at<B;at++){const O=N[at];Tt(O[2],O[1],O[0])}for(let at=0;at<B;at++){const O=N[at];Tt(O[0]+V*h,O[1]+V*h,O[2]+V*h)}}n.addGroup(Z,s.length/3-Z,0)}function Q(){const Z=s.length/3;let at=0;dt(z,at),at+=z.length;for(let O=0,Rt=A.length;O<Rt;O++){const lt=A[O];dt(lt,at),at+=lt.length}n.addGroup(Z,s.length/3-Z,1)}function dt(Z,at){let O=Z.length;for(;--O>=0;){const Rt=O;let lt=O-1;lt<0&&(lt=Z.length-1);for(let xt=0,ft=h+p*2;xt<ft;xt++){const Bt=V*xt,St=V*(xt+1),I=at+Rt+Bt,R=at+lt+Bt,X=at+lt+St,tt=at+Rt+St;wt(I,R,X,tt)}}}function it(Z,at,O){c.push(Z),c.push(at),c.push(O)}function Tt(Z,at,O){Lt(Z),Lt(at),Lt(O);const Rt=s.length/3,lt=x.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Ot(lt[0]),Ot(lt[1]),Ot(lt[2])}function wt(Z,at,O,Rt){Lt(Z),Lt(at),Lt(Rt),Lt(at),Lt(O),Lt(Rt);const lt=s.length/3,xt=x.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Ot(xt[0]),Ot(xt[1]),Ot(xt[3]),Ot(xt[1]),Ot(xt[2]),Ot(xt[3])}function Lt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ot(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xw(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rc[s.type]().fromJSON(s)),new ys(n,t.options)}}const yw={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,c),new st(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-u),new st(f,1-g),new st(v,1-m)]:[new st(a,1-c),new st(h,1-u),new st(d,1-g),new st(p,1-m)]}};function xw(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class rf extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rf(t.radius,t.detail)}}class to extends lo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new to(t.radius,t.detail)}}class el extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new D,g=new st;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,_=x,y=x+n+1,E=x+n+2,b=x+1;a.push(_,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oe extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){const b=E/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(b+y,1-_),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const _=h[m][x+1],y=h[m][x],E=h[m+1][x],b=h[m+1][x+1];(m!==0||o>0)&&d.push(_,y,b),(m!==n-1||c<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class of extends lo{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new of(t.radius,t.detail)}}class De extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(v,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xs extends le{constructor(t=new im(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new st;let h=new D;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function v(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),x(),m()}function p(_){h=t.getPointAt(_/e,h);const y=o.normals[_],E=o.binormals[_];for(let b=0;b<=s;b++){const S=b/s*Math.PI*2,T=Math.sin(S),M=-Math.cos(S);c.x=M*y.x+T*E.x,c.y=M*y.y+T*E.y,c.z=M*y.z+T*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const E=(s+1)*(_-1)+(y-1),b=(s+1)*_+(y-1),S=(s+1)*_+y,T=(s+1)*(_-1)+y;g.push(E,b,T),g.push(b,S,T)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xs(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Mw extends $e{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ce extends Qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=D0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ea extends Ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class af extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class am extends af{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $l=new qt,Kd=new D,Qd=new D;class cm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qu,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tp=new qt,So=new D,Xl=new D;class ww extends cm{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),So.setFromMatrixPosition(t.matrixWorld),n.position.copy(So),Xl.copy(n.position),Xl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xl),n.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp)}}class lm extends af{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ww}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bw extends cm{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hm extends af{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new bw}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class um{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ep(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ep();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ep(){return performance.now()}const cf="\\[\\]\\.:\\/",Sw=new RegExp("["+cf+"]","g"),lf="[^"+cf+"]",Ew="[^"+cf.replace("\\.","")+"]",Tw=/((?:WC+[\/:])*)/.source.replace("WC",lf),Aw=/(WCOD+)?/.source.replace("WCOD",Ew),Cw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),Rw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),Pw=new RegExp("^"+Tw+Aw+Cw+Rw+"$"),Uw=["material","materials","bones","map"];class Dw{constructor(t,e,n){const s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class de{constructor(t,e,n){this.path=e,this.parsedPath=n||de.parseTrackName(e),this.node=de.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new de.Composite(t,e,n):new de(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sw,"")}static parseTrackName(t){const e=Pw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Uw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=de.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}de.Composite=Dw;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xc);const $n=(i,t,e,n,s,r,o,a=0,c="",l=1)=>({name:i,icon:t,kind:e,price:n,time:s,aim:r,metal:o,splash:a,note:c,bonus:l,auto:!1}),_n=[$n("Stone axe","🪓","axe",0,2.6,.05,7828330,0,"Trusty and slow"),$n("Iron axe","🪓","axe",60,1.8,.08,9278102,0,"A solid step up"),$n("Steel axe","🪓","axe",220,1.2,.12,14147814,0,"Cuts golden bamboo"),$n("Twin war axe","⚔️","twin",450,.95,.18,10466504,1.3,"Two blades, takes neighbours too"),$n("Golden axe","👑","axe",800,.8,.18,16762941,0,"Double bamboo from every cut",2),$n("Chainsaw","🪚","saw",1400,.55,.25,14246443,0,"Loud and quick"),$n("Industrial cutter","⚙️","saw",2600,.35,.45,14725152,1.8,"Cuts black bamboo"),$n("Laser katana","🗡️","laser",5e3,.25,.5,3535103,3.2,"Slices a whole cluster"),{...$n("Auto harvester","🤖","saw",8e3,.18,.7,3525056,1.5,"Cuts whatever you look at"),auto:!0},$n("Thunder hammer","⚡","hammer",15e3,.7,.6,7310591,7,"One slam flattens a grove"),$n("Black hole cannon","🌀","cannon",35e3,.9,.8,11554303,13,"Swallows the forest")],ke=[{name:"green",color:9420618,value:4,minTool:0,from:0},{name:"golden",color:14924095,value:30,minTool:2,from:45},{name:"black",color:4932696,value:100,minTool:6,from:75}],hs={chunk:24,half:5,perChunk:70,stump:3},Kn=i=>26+Math.sin(i*.045)*9,Pc=(i,t)=>1+.092*Math.sin(.42*i+t)+.045*Math.sin(1.13*i-2*t)+.022*Math.cos(2.4*i+t);function hf(i,t){const e=i-Kn(t);return Math.abs(e)/Pc(t,Math.sign(e))}const pc=(i,t)=>hf(i,t)<3.6,je=(i,t)=>{const e=Math.sin(i*.07)*Math.cos(t*.06)*1.4+Math.sin((i+t)*.19)*.25,n=hf(i,t),s=(r,o)=>{const a=Math.min(1,Math.max(0,(n-r)/(o-r)));return a*a*(3-2*a)};return e*s(4.5,10)-1.3*(1-s(0,5.5))},fm="bamboo-tycoon-v1",Wt={money:0,bag:[0,0,0],tool:0,cut:[],owned:void 0};try{/[?&](host|room)\b/.test(location.search)||Object.assign(Wt,JSON.parse(localStorage.getItem(fm)??"{}"))}catch{}if(!Wt.owned){const i=[0,1,2,5,6,8];Wt.owned=i.slice(0,Wt.tool+1),Wt.tool=i[Wt.tool]??0}const ds={on:!1,cut:i=>{},sell:()=>{},pick:i=>{}},uf=()=>{if(!ds.on)try{localStorage.setItem(fm,JSON.stringify(Wt))}catch{}};let np=0;const la=()=>{np||(np=window.setTimeout(()=>{np=0,uf()},300))};addEventListener("pagehide",uf);const dm=i=>{Wt.cut.push(i),ds.cut(i),la()},Iw=()=>{Object.assign(Wt,{money:0,bag:[0,0,0],tool:0,cut:[],owned:[0]}),uf()},pm=(i,t)=>{Wt.bag[i]+=t,la()},Lw=i=>{Wt.money+=i,la()},mm=()=>Wt.bag.reduce((i,t,e)=>i+t*ke[e].value,0);function Nw(){const i=mm();return Wt.money+=i,Wt.bag=[0,0,0],i&&ds.sell(),la(),i}function Ow(i){if(!Wt.owned.includes(i)){if(Wt.money<_n[i].price)return!1;Wt.money-=_n[i].price,Wt.owned.push(i)}return Wt.tool=i,ds.pick(i),la(),!0}const Xe=32e3,On=(i,t)=>i+Math.random()*(t-i);function rn(i,t,e,n,s,r=0){const o=t*Xe|0,a=Math.min(i.length-o,n*5*Xe|0),c=e*On(.97,1.03);let l=0;for(let h=0;h<a;h++){const u=h/Xe;l+=6.2832*c*(1+r*Math.exp(-u*30))/Xe,i[o+h]+=Math.sin(l)*Math.exp(-u/n)*s*Math.min(1,h/24)}}function Te(i,t,e,n,s,r,o,a=.05){const c=t*Xe|0,l=Math.min(i.length-c,e*Xe|0);let h=0,u=0;for(let f=0;f<l;f++){const d=f/l,g=2*Math.sin(3.1416*Math.min(Xe/7,n*(s/n)**d)/Xe);h+=g*u;const v=Math.random()*2-1-h-u/r;u+=g*v;const p=d<a?d/a:((1-d)/(1-a))**2;i[c+f]+=u*p*o/Math.sqrt(r)}}function En(i,t,e,n,s,r=.7){for(let o=0;o<n;o++){const a=(t+Math.random()**1.6*e)*Xe|0,c=On(.001,.008)*Xe|0,l=s*On(.2,1);let h=0;for(let u=0;u<c&&a+u<i.length;u++){const f=Math.random()*2-1;i[a+u]+=(f-h*r)*l*(1-u/c),h=f}}}function ui(i,t,e,n,s,r,o=.6){const a=t*Xe|0,c=Math.min(i.length-a,e*Xe|0);let l=0,h=0,u=0;for(let f=0;f<c;f++){const d=f/c,g=n+(s-n)*Math.sin(d*3.1416);l=(l+g/Xe)%1,h=(h+g*.5/Xe)%1,u+=((l*2-1)*(1-o*h)+(Math.random()-.5)*.5-u)*.35,i[a+f]+=u*r*Math.min(1,d*12,(1-d)*6)}}function tn(i,t,e){Te(i,t,.035,3500,1200,.8,1.3*e),rn(i,t,190,.05,.6*e,.5),rn(i,t,430,.09,.5*e),rn(i,t,1010,.05,.28*e),rn(i,t,1720,.03,.16*e),En(i,t+.012,.22,28,.35*e)}const Li=(i,t,e,n,s)=>[1,2.76,5.4,8.93].forEach((r,o)=>rn(i,t,e*r,n/(1+o*.7),s/(1+o))),Dr=(i,t,e,n,s)=>{rn(i,t,e,n,s,1.5),Te(i,t,n*3,400,60,.7,s)},Uc=(i,t,e,n)=>[1047,1319,1568,2093,2637].forEach((s,r)=>{rn(i,t+r*e,s,.35,n),rn(i,t+r*e,s*2.01,.15,n*.4)}),jl=(i,t,e)=>[.34,n=>Te(n,0,.34,i,t,2.2,e,.6)],Fw=[jl(300,1500,.8),jl(350,1700,.85),jl(500,2600,.9),[.45,i=>{Te(i,0,.3,250,1300,2.5,.9,.6),Te(i,.13,.3,400,2e3,2.5,.8,.5)}],[.6,i=>{Te(i,0,.34,400,2200,2.5,.8,.6),Uc(i,.08,.03,.06)}],[.55,i=>{ui(i,0,.55,55,135,.9),Te(i,0,.55,900,2e3,1,.15,.5)}],[.55,i=>{ui(i,0,.55,140,260,.45,.3),rn(i,.05,2350,.25,.1),Te(i,0,.5,2500,5e3,4,.3,.5)}],[.45,i=>{ui(i,0,.4,110,230,.3,.1),Te(i,.05,.3,900,5200,5,.8,.6),rn(i,.12,1800,.12,.12,-.5)}],[.35,i=>{ui(i,0,.3,190,520,.35,0),En(i,.05,.2,10,.2)}],[.5,i=>{Te(i,0,.5,120,700,2,1.2,.7),En(i,.1,.3,40,.25,.95)}],[.6,i=>{for(const t of[1,1.5,2.02])ui(i,0,.6,60*t,380*t,.18,0);Te(i,0,.6,200,4e3,4,.5,.95)}]],zw=[[.4,i=>{tn(i,0,.9),Te(i,0,.06,900,400,1,.6)}],[.6,i=>{tn(i,0,1),Li(i,0,620,.12,.22)}],[.9,i=>{tn(i,0,1),Li(i,0,910,.32,.2)}],[.8,i=>{tn(i,0,1),tn(i,.07,.7),Li(i,0,520,.25,.25),Li(i,.07,780,.2,.15)}],[1.1,i=>{tn(i,0,.9),Li(i,0,1050,.4,.14),Uc(i,.02,.025,.07)}],[.55,i=>{tn(i,0,.6),ui(i,0,.5,118,82,1,.8),En(i,0,.45,150,.35)}],[.6,i=>{tn(i,0,.7),Te(i,0,.45,4200,2600,7,1.1,.1),ui(i,0,.45,230,170,.35,.3),En(i,0,.35,90,.3)}],[.8,i=>{Te(i,0,.16,6e3,1400,2,1.6,.15),Li(i,.02,1250,.25,.18),tn(i,.05,.7),rn(i,0,140,.2,.3,2)}],[.5,i=>{tn(i,0,.7),tn(i,.09,.6),Li(i,0,1500,.07,.15),En(i,0,.3,30,.3,.95)}],[1.2,i=>{tn(i,0,1),Dr(i,0,58,.35,1.3),Li(i,0,260,.3,.3),En(i,0,.3,120,.55,.95)}],[.9,i=>{Dr(i,0,75,.2,1.2),Te(i,0,.4,3e3,200,1.5,.9),rn(i,0,520,.2,.3,-.7)}]],Bw=[[.1,()=>{}],[.9,i=>{Dr(i,0,90,.18,.8),Te(i,.02,.8,1200,150,2,.9,.15),En(i,.1,.5,40,.25)}],[.9,i=>{Te(i,0,.5,500,4500,3,1.1,.4),Li(i,.2,1400,.3,.1);for(let t=0;t<4;t++)tn(i,.18+t*.07,.35)}],[1.3,i=>{for(let t=0;t<4;t++)Te(i,t*.2,.3,300+t*150,2200,3,.9,.5),tn(i,.15+t*.2,.4)}],[1.6,i=>{Dr(i,0,70,.2,.6),Uc(i,0,.07,.16);for(let t=0;t<16;t++)rn(i,On(.3,1.1),On(2600,5200),.07,.08)}],[1.2,i=>{ui(i,0,1.1,90,170,.8,.7),En(i,0,.9,260,.3);for(let t=0;t<6;t++)tn(i,.1+t*.13,.3)}],[1.1,i=>{for(let t=0;t<6;t++)Te(i,t*.09,.45,5200,1500,8,.6,.3),tn(i,.25+t*.09,.3)}],[1.4,i=>{ui(i,0,.9,700,90,.25,0),rn(i,0,200,.4,.5,4),Te(i,0,1.2,7e3,500,4,1,.1),En(i,0,.8,70,.25,.95)}],[.8,i=>{for(let t=0;t<9;t++){const e=t*.055+On(0,.02);Te(i,e,.07,On(3e3,7e3),On(600,1500),5,.9),rn(i,e,On(900,2200),.03,.15,1)}}],[2.6,i=>{En(i,0,.12,300,.9,.95),Te(i,0,.2,8e3,2e3,.8,1.6),Dr(i,.03,48,.7,1.4);for(let t=0;t<7;t++)Te(i,.2+t*.25+On(0,.15),.8,On(200,500),60,1,On(.3,.8),.25);En(i,.1,1.2,120,.3)}],[3.6,i=>{Te(i,0,2.2,80,2600,3,.9,.97);for(const t of[1,1.5])ui(i,0,2.2,30*t,150*t,.22,.9);rn(i,0,42,1.4,.5),Dr(i,2.22,40,.6,1.6),En(i,2.22,.6,200,.5),Uc(i,2.35,.08,.05)}]];function kw([i,t],e,n=e*.16){const s=new Float32Array(Math.ceil(i*Xe));t(s);let r=0;for(const u of s)r=Math.max(r,Math.abs(u));let o=0,a=0;for(const u of s)Math.abs(u)>r*.05&&(o+=u*u,a++);const c=r?Math.min(e/r,n/Math.sqrt(o/a)):0,l=Xe*.004,h=Xe*.05;for(let u=0;u<s.length;u++)s[u]*=c*Math.min(1,u/l,(s.length-u)/h);return s}let Zt,na=!0,mc;function Vw(i,t,e,n,s){const r=i.sampleRate,o=i.createBuffer(1,Math.ceil(r*t),r),a=o.getChannelData(0),c=m=>1-Math.exp(-6.283*m/r),l=c(550),h=c(2600);let u=0,f=0,d=0,g=0,v=.7,p=.7;for(let m=0;m<a.length;m++){const x=m/r,_=Math.random()*2-1;u+=(_-u)*l;const y=_-u;f+=(y-f)*l;const E=y-f;d+=(E-d)*h,g+=(d-g)*h,m%(r*.035|0)===0&&(p=.35+Math.random()*.65),v+=(p-v)*c(18);const b=x<e?Math.sin(x/e*1.5708)**2:Math.exp(-(x-e)*4.5/(t-e));a[m]=g*b*v*n*Math.min(1,(t-x)/.08)}for(let m=0;m<s;m++){const x=(e+Math.random()*(t-e)*.85)*r|0,_=r*(.002+Math.random()*.004)|0,y=.04+Math.random()*.1;let E=0;for(let b=0;b<_&&x+b<a.length;b++){const S=Math.random()*2-1;a[x+b]+=(S-E)*.5*y*Math.sin(3.1416*b/_),E=S}}return o}function Xa(i,t){if(!Zt||!mc)return;const e=Zt.createBufferSource(),n=Zt.createGain();e.buffer=mc[i][Math.random()*mc[i].length|0],e.playbackRate.value=.85+Math.random()*.3,n.gain.value=t,e.connect(n).connect(Zt.destination),e.start()}let ip=0;const du=[262,294,330,392,440,523,587,659,784,880];let Eo;const ql=new Map;function ja(i,t,e=!0){if(!Zt)return;if(!Eo){const o=Zt.createDynamicsCompressor(),a=Zt.createConvolver(),c=Zt.createGain(),l=Zt.createBuffer(2,Zt.sampleRate*1.1,Zt.sampleRate);for(let u=0;u<2;u++){const f=l.getChannelData(u);for(let d=0;d<f.length;d++)f[d]=(Math.random()*2-1)*(1-d/f.length)**3.5}Eo=Zt.createGain(),Eo.gain.value=.85;const h=Zt.createBiquadFilter();h.type="lowpass",h.frequency.value=3800,h.Q.value=.5,o.threshold.value=-26,o.ratio.value=6,a.buffer=l,c.gain.value=.16,Eo.connect(h),h.connect(o),h.connect(a).connect(c).connect(o),o.connect(Zt.destination)}const n=i+t;if(!ql.has(n)){const o={swing:Fw,strike:zw,ability:Bw}[i][t],a={swing:.12,strike:.32,ability:.3}[i];ql.set(n,[0,1,2].map(()=>{const c=kw(o,a),l=Zt.createBuffer(1,c.length,Xe);return l.getChannelData(0).set(c),l}))}if(!e)return;const s=Zt.createBufferSource(),r=ql.get(n);s.buffer=r[Math.random()*3|0],s.playbackRate.value=.94+Math.random()*.12,s.connect(Eo),s.start()}function Is(i,t,e,n="bandpass",s=.005){if(!Zt)return;const r=Zt.createBuffer(1,Math.ceil(Zt.sampleRate*i),Zt.sampleRate),o=r.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;const a=Zt.createBufferSource(),c=Zt.createBiquadFilter(),l=Zt.createGain(),h=Zt.currentTime;a.buffer=r,c.type=n,c.frequency.value=t,l.gain.setValueAtTime(1e-4,h),l.gain.linearRampToValueAtTime(e,h+s),l.gain.exponentialRampToValueAtTime(1e-4,h+i),a.connect(c).connect(l).connect(Zt.destination),a.start()}function Ni(i,t,e=.07,n=0,s=.01,r=i){if(!Zt)return;const o=Zt.createOscillator(),a=Zt.createGain(),c=Zt.currentTime+n;o.frequency.setValueAtTime(i,c),o.frequency.exponentialRampToValueAtTime(r,c+t),a.gain.setValueAtTime(1e-4,c),a.gain.linearRampToValueAtTime(e,c+s),a.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(a).connect(Zt.destination),o.start(c),o.stop(c+t)}function Hw(){if(Zt)return Zt.resume();Zt=new AudioContext;const i=Zt,t=(e,n,s,r)=>[0,1,2,3].map(()=>Vw(i,e,n,s,r));mc={step:t(.6,.17,.8,7),splash:t(1.1,.09,1.4,35),drip:t(.9,.05,.12,14)},setInterval(()=>Is(5,420,.035,"lowpass",2),3200),setInterval(()=>{na&&Ni(du[Math.random()*du.length|0],3.5,.03,0,.4)},1700),setInterval(()=>{na&&[131,196,330].forEach(e=>Ni(e,8,.018,0,3))},7500)}const Gw=()=>na=!na,Ww=()=>na,nn={sparkle:()=>[1047,1319,1760].forEach((i,t)=>Ni(i,.9,.022,t*.16,.03)),prepare:i=>["swing","strike","ability"].forEach(t=>ja(t,i,!1)),strike:i=>ja("strike",i),ability:i=>{i&&ja("ability",i)},swing:i=>ja("swing",i),splash:()=>Xa("splash",.6),wade:()=>Xa("step",.4),drip:()=>Xa("drip",.5),step:i=>{const t=.85+Math.random()*.3;i?Xa("step",.4):(Is(.13,420*t,.3,"lowpass"),Is(.09,3600*t,.035,"bandpass",.02))},chop:i=>{i<3?(Ni(190,.14,.18,0,.003,120),Is(.08,1400,.18)):Is(.22,260+i*50,.2)},creak:()=>{Ni(150,.7,.05,0,.1,85),Is(1.2,3200,.07,"bandpass",.6)},thud:()=>{Ni(95,.4,.13,0,.01,45),Is(.7,2e3,.04,"bandpass",.03),[392,330,262].forEach((i,t)=>Ni(i,.2,.025,t*.09))},plink:i=>{Zt&&Zt.currentTime-ip>.12&&(ip=Zt.currentTime,Ni(du[2+i%6],.35,.012,0,.03))},money:()=>[523,659,784,1047].forEach((i,t)=>Ni(i,.7,.07,t*.1))};function pu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new le;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=sp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const g=sp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function sp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new fn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ls=(i,t)=>{const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Re(i,t,e,n=e){const s=i*e,r=t*n,o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=c*c*(3-2*c),u=l*l*(3-2*l),f=(d,g)=>Ls((o+d)%e,(a+g)%n);return(f(0,0)*(1-h)+f(1,0)*h)*(1-u)+(f(0,1)*(1-h)+f(1,1)*h)*u}const ii=(i,t,e)=>Re(i,t,e)*.55+Re(i,t,e*4)*.3+Re(i,t,e*16)*.15;function Br(i,t=!1){const e=new Pn(i);return e.wrapS=e.wrapT=qs,e.anisotropy=8,t&&(e.colorSpace=Fe),e}function Gi(i,t,e){const n=()=>{const l=document.createElement("canvas");l.width=l.height=i;const h=l.getContext("2d");return{c:l,g:h,d:h.createImageData(i,i)}},s=n(),r=n(),o=n(),a=new Float32Array(i*i);for(let l=0;l<i;l++)for(let h=0;h<i;h++){const[u,f,d,g,v]=e(h/i,1-l/i),p=l*i+h;a[p]=g,s.d.data.set([u,f,d,255],p*4),o.d.data.set([v*255,v*255,v*255,255],p*4)}const c=(l,h)=>a[(h+i)%i*i+(l+i)%i];for(let l=0;l<i;l++)for(let h=0;h<i;h++){const u=new D((c(h-1,l)-c(h+1,l))*t,(c(h,l+1)-c(h,l-1))*t,1).normalize();r.d.data.set([u.x*127+128,u.y*127+128,u.z*127+128,255],(l*i+h)*4)}for(const l of[s,r,o])l.g.putImageData(l.d,0,0);return{map:Br(s.c,!0),normalMap:Br(r.c),roughnessMap:Br(o.c)}}const $o=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*Math.max(0,Math.min(1,e))),Wi=Gi(512,3,(i,t)=>{const e=Re(i,t,96,3),n=ii(i,t,4),s=Math.exp(-(((t-.03)/.018)**2)),r=Math.exp(-(((t-.075)/.008)**2));let o=$o([185,196,140],[238,232,170],n*1.8-.5);return o=o.map(a=>a*(.82+e*.3)),o=$o(o,[110,96,70],s),o=$o(o,[240,236,205],r+(t>.08&&t<.2?(.2-t)*3*Re(i,t,24):0)),Re(i,t,64)>.83&&(o=o.map(a=>a*.7)),[...o,e*.25+s*1.5-r,.38+n*.3]});function $w(){const t=()=>{const p=document.createElement("canvas");return p.width=p.height=1024,[p,p.getContext("2d",{willReadFrequently:!0})]},[e,n]=t(),[s,r]=t(),o=Math.random;n.fillStyle="#6b4c30",n.fillRect(0,0,1024,1024),r.fillStyle="#505050",r.fillRect(0,0,1024,1024);const a=(p,m,x,_)=>{for(const y of[-1024,0,1024])for(const E of[-1024,0,1024])p+y>-x&&p+y<1024+x&&m+E>-x&&m+E<1024+x&&_(p+y,m+E)},c=(p,m,x,_,y)=>{const E=p.createRadialGradient(m,x,0,m,x,_);E.addColorStop(0,y),E.addColorStop(1,y.slice(0,7)+"00"),p.fillStyle=E,p.beginPath(),p.arc(m,x,_,0,7),p.fill()},l=(p,m,x,_,y,E,b)=>{p.fillStyle=b,p.beginPath(),p.ellipse(m,x,_,y,E,0,7),p.fill()},h=p=>p[o()*p.length|0];for(let p=0;p<500;p++){const m=o()*1024,x=o()*1024,_=30+o()*80,y=h(["#4a331fcc","#86633ecc","#5d5a2acc"]);a(m,x,_,(E,b)=>c(n,E,b,_,y))}for(let p=0;p<9e3;p++){const m=o()*1024,x=o()*1024,_=1+o()*2.5,y=h(["#3b2817","#8d6a45","#a98a5c"]);a(m,x,_,(E,b)=>l(n,E,b,_,_,0,y))}for(let p=0;p<65;p++){const m=o()*1024,x=o()*1024,_=35+o()*75;a(m,x,_*1.3,(y,E)=>{c(n,y,E,_*1.2,"#47652aee"),c(r,y,E,_,"#a0a0a0cc")});for(let y=0;y<_*7;y++){const E=o()*7,b=Math.sqrt(o())*_,S=m+Math.cos(E)*b,T=x+Math.sin(E)*b,M=1.5+o()*3,w=h(["#56752f","#668537","#7c9444","#425f27"]);a(S,T,M,(A,U)=>{l(n,A,U,M,M,0,w),l(r,A,U,M,M,0,"#b4b4b455")})}}for(let p=0;p<420;p++){const m=o()*1024,x=o()*1024,_=3+o()*o()*16,y=o()*3,E=h(["#8f8a7c","#a59d8a","#73736a"]);a(m,x,_*2,(b,S)=>{l(n,b+3,S+4,_,_*.75,y,"#1d140c99"),l(n,b,S,_,_*.75,y,E),c(n,b-_*.3,S-_*.3,_*.6,"#e6dfcbaa"),c(r,b,S,_*1.2,"#ffffffee")})}for(let p=0;p<260;p++){const m=o()*1024,x=o()*1024,_=14+o()*24,y=o()*7,E=h(["#c9a552","#b5843c","#d8bf6e","#8f9a3c"]);a(m,x,_,(b,S)=>{l(n,b+2,S+3,_,_*.14,y,"#1d140c66"),l(n,b,S,_,_*.14,y,E),l(n,b,S,_*.9,.7,y,"#6d5524"),l(r,b,S,_,_*.14,y,"#c8c8c899")})}const u=r.getImageData(0,0,1024,1024).data,[f,d]=t(),g=d.createImageData(1024,1024),v=(p,m)=>u[((m+1024)%1024*1024+(p+1024)%1024)*4]/255;for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){const x=new D((v(m-2,p)-v(m+2,p))*2.2,(v(m,p+2)-v(m,p-2))*2.2,1).normalize();g.data.set([x.x*127+128,x.y*127+128,x.z*127+128,255],(p*1024+m)*4)}return d.putImageData(g,0,0),{map:Br(e,!0),normalMap:Br(f)}}const rp=$w(),ia=Gi(256,6,(i,t)=>{const e=ii(i,t,5),n=1-Math.min(1,Math.abs(ii(t,i,4)-.5)*25);return[...$o($o([72,74,68],[150,148,134],e),[70,96,34],(Re(i,t,6)-.55)*5).map(r=>r*(1-n*.5)),e*1.5-n*.5,.9]}),Xw=Gi(512,6,(i,t)=>{const e=t+.048*Re(i,t,6,4);return[0,0,0,.52*Re(i,e,9,21)+.32*Re(i,e,23,55)+.16*Re(i,t,69,101),0]}).normalMap;function gm(i,t,e,n,s){const r=document.createElement("canvas");r.width=r.height=512;const o=r.getContext("2d");for(let a=0;a<i;a++){const c=-Math.PI/2+(Ls(a,1)-.5)*n,l=t*(.6+Ls(a,2)*.4),h=e*(.7+Ls(a,3)*.6);o.save(),o.translate(s[0]+(Ls(a,4)-.5)*90,s[1]-Ls(a,5)*60),o.rotate(c);const u=o.createLinearGradient(0,-h,0,h),f=72+Ls(a,6)*30;u.addColorStop(0,`hsl(${f} 55% 24%)`),u.addColorStop(.5,`hsl(${f} 58% 42%)`),u.addColorStop(1,`hsl(${f} 55% 30%)`),o.fillStyle=u,o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(l*.35,-h,l,0),o.quadraticCurveTo(l*.35,h,0,0),o.fill(),o.strokeStyle=`hsl(${f} 50% 58%)`,o.lineWidth=1.5,o.beginPath(),o.moveTo(0,0),o.lineTo(l*.95,0),o.stroke(),o.restore()}return Br(r,!0)}const ff={value:0};function vm(i,t=!1){return i.onBeforeCompile=e=>{e.uniforms.uTime=ff,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace("#include <project_vertex>",`vec4 wp = modelMatrix * instanceMatrix * vec4(transformed,1.);
       float ph = instanceMatrix[3].x*.31 + instanceMatrix[3].z*.23, k = max(position.y,0.);
       float gust = .5 + pow(.5+.5*sin(uTime*.37 - wp.x*.05 - wp.z*.03), 3.) * 1.6;
       float bend = k*k*gust;
       wp.x += (sin(uTime*1.3+ph)*.22 + .12)*bend; wp.z += cos(uTime*1.05+ph*1.7)*.12*bend;
       ${t?"wp.y += sin(uTime*5.+wp.x*7.+wp.z*5.)*.035*gust; wp.x += sin(uTime*3.7+wp.y*6.)*.03*gust;":""}
       vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;`)},i.customProgramCacheKey=()=>`sway${t}`,i}const tr=[0,1,2].map(i=>{const t=[],e=[];let n=0;for(let a=0;n<.999;a++){const c=Math.min(1-n,(.055+.035*Math.sin(Math.min(a,12)/12*3))*(.85+Math.random()*.3));for(const[l,h]of[[0,1.13],[.05,1.16],[.1,.98],[.5,.94],[.96,.99],[1,1.13]]){const u=n+l*c;t.push(new st(h*(1-u*.35),u)),e.push(a+l)}n+=c}const s=new Kc(t,12),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){o.setY(a,e[a%t.length]);const c=r.getY(a);r.setX(a,r.getX(a)+(i-.7)*1.6*c*c)}return s.computeVertexNormals(),s}),nl=[0,1,2].map(i=>pu(Array.from({length:20+i*5},(t,e)=>{const n=.48+Math.random()*.5,s=1.1+Math.random()*.7,r=new xn(s,s,1,1).translate(0,s*.45,0);return r.rotateX(-.9-Math.random()*.8),r.rotateY(e*2.4+Math.random()),r.scale(1,1/8,1),r.translate((i-.7)*.15*n*n,n-.04,0)}))),op=gm(34,250,22,2.6,[256,450]),jw=vm(new Ce({...Wi,roughness:1})),il=new Ce({map:op,alphaTest:.4,side:Se,roughness:.65,emissive:5269536,emissiveMap:op,emissiveIntensity:.25,color:12898472}),_m=vm(il.clone(),!0),qw=i=>{il.emissiveIntensity=_m.emissiveIntensity=.02+.23*i},Yl=new qt,Jl=new mi,Zl=new D,qa=new D,Yw=new Bn;class Jw{constructor(t,e){C(this,"chunks",new Map);C(this,"stumps",[]);C(this,"total",0);C(this,"onGone");let n=7;const s=()=>(n=n*16807%2147483647)/2147483647,{chunk:r,half:o,perChunk:a}=hs;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){const h={cx:c,cz:l,stalks:[],v:(c+l+20)%3};for(let u=0;u<a;u++){const f=(c+s()-.5)*r,d=(l+s()-.5)*r,g=Math.hypot(f,d);if(g<9||Math.abs(f-Kn(d))<5)continue;const v=g>ke[2].from&&s()<.3?2:g>ke[1].from&&s()<.3?1:0;h.stalks.push({x:f,z:d,y:je(f,d)-.1,h:5+s()*7,r:.09+s()*.11,species:v,i:h.stalks.length,chunk:h,cutAt:0,id:this.total++,rot:s()*7})}h.trunks=new An(tr[h.v],jw,h.stalks.length),h.leaves=new An(nl[h.v],_m,h.stalks.length);for(const u of h.stalks)this.place(u,!0),h.trunks.setColorAt(u.i,new bt(ke[u.species].color).offsetHSL((s()-.5)*.07,0,(s()-.35)*.16));for(const u of[h.trunks,h.leaves])u.computeBoundingSphere(),u.boundingSphere.radius+=3,u.receiveShadow=!0,t.add(u);h.trunks.castShadow=h.leaves.castShadow=!0;for(const u of h.stalks)e.has(u.id)&&(u.cutAt=-1,this.remove(u));this.chunks.set(`${c},${l}`,h)}}place(t,e,n=0){Zl.set(t.x,t.y,t.z),Jl.setFromEuler(Yw.set(n,t.rot,n*.5)),t.chunk.trunks.setMatrixAt(t.i,Yl.compose(Zl,Jl,e?qa.set(t.r,t.h,t.r):qa.set(t.r,.5,t.r))),t.chunk.leaves.setMatrixAt(t.i,Yl.compose(Zl,Jl,e?qa.set(1.3,t.h,1.3):qa.setScalar(0)));for(const s of[t.chunk.trunks,t.chunk.leaves])s.instanceMatrix.addUpdateRange(t.i*16,16),s.instanceMatrix.needsUpdate=!0}target(t,e,n,s){var f;let r,o=s;const a=Math.hypot(e.x,e.z)||1e-6,c=e.x/a,l=e.z/a,h=Math.round(t.x/hs.chunk),u=Math.round(t.z/hs.chunk);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(const v of((f=this.chunks.get(`${h+d},${u+g}`))==null?void 0:f.stalks)??[]){if(v.cutAt)continue;const p=v.x-t.x,m=v.z-t.z,x=p*c+m*l;if(x<=0||x>=o||Math.abs(p*l-m*c)>v.r+n)continue;const _=t.y+1.7+e.y/a*x;_>=v.y&&_<=v.y+v.h&&(r=v,o=x)}return r}around(t,e,n){return[...this.chunks.values()].flatMap(s=>s.stalks.filter(r=>!r.cutAt&&Math.hypot(r.x-t,r.z-e)<n))}harvest(t,e){t.cutAt=e,this.stumps.push(t),this.place(t,!1)}remove(t){this.place(t,!1),t.chunk.trunks.setMatrixAt(t.i,Yl.makeScale(0,0,0))}update(t,e,n){var s;for(;this.stumps.length&&t-this.stumps[0].cutAt>hs.stump;){const r=this.stumps.shift();this.remove(r),(s=this.onGone)==null||s.call(this,r)}for(const r of this.chunks.values()){const o=Math.hypot(r.cx*hs.chunk-e.x,r.cz*hs.chunk-e.z);r.trunks.visible=o<n,r.leaves.visible=o<n*.75}}}let Mr;function ym(){if(Mr)return Mr;const i=document.createElement("canvas");i.width=1024,i.height=512;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#6f97c8"],[.45,"#d9e6ea"],[.52,"#4d5a33"],[1,"#14170d"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,1024,512),t.filter="blur(6px)";for(const[n,s,r,o,a]of[[90,60,70,220,"#ffffff"],[380,30,260,50,"#fff3da"],[700,110,34,200,"#ffffff"],[880,150,120,60,"#ffd9a0"],[240,180,18,130,"#bfe0ff"]])t.fillStyle=a,t.fillRect(n,s,r,o);return Mr=new Pn(i),Mr.mapping=Yo,Mr.colorSpace=Fe,Mr}const Dc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*Math.max(0,Math.min(1,e))),sa=(i,t)=>Math.max(0,1-Math.abs(i)/t),xm=(i,t)=>({brush:Re(i,t,4,256),scratch:sa(Re(i+t*.3,t,3,90)-.5,.012)*(Re(i,t,9)>.55?1:0),grime:ii(i,t,6)});function is(i,t,e,n,s=1){return(r,o)=>{const a=xm(r,o),c=n(r,o);return[...Dc(Dc(i,t,c*.85),t,(a.grime-.55)*1.8).map(h=>h*(.9+a.brush*.2)+a.scratch*70),a.brush*.12-c*s-a.scratch*.3,e+c*.2+(a.grime-.5)*.3-a.scratch*.15]}}function Kl(i,t){return(e,n)=>{const s=xm(e,n),r=ii(e+.37,n,9)+Re(e,n,64)*.12>.72,o=s.scratch>.3;return[...r||o?Dc([150,155,160],[90,80,70],s.grime):Dc(t(e,n)?[24,24,26]:i,[45,30,20],(s.grime-.5)*1.6),r?-.6:s.grime*.15,r?.3:.45]}}const ap=(i,t)=>Math.max(0,Re(i,t,14)-.45)*1.4,Zw=(i,t)=>Math.pow(.5+.5*Math.sin((t+ii(i,t,3)*.55)*6.283*14),3),Ya=(i,t)=>{const e=i*6.283*4,n=t*6.283*4;return Math.max(sa(Math.sin(e+Math.sin(n)*2),.18),sa(Math.sin(n+Math.sin(e)*2),.18))},cp=(i,t)=>Math.max(sa(i*4%1-.5,.025),sa(t*4%1-.5,.025)),Kw=[is([120,118,110],[60,58,52],.6,ap),is([148,154,160],[58,56,56],.36,ap),is([205,213,222],[82,90,104],.24,Zw,.25),is([96,90,100],[24,18,24],.34,Ya),is([255,204,76],[132,82,14],.2,Ya,1.4),Kl([214,78,22],()=>!1),Kl([232,180,20],(i,t)=>(i+t)*6%1<.4&&t%.5<.14),is([70,82,104],[12,16,28],.28,cp),Kl([28,110,100],(i,t)=>cp(i,t)>.3),is([104,118,150],[32,38,62],.36,Ya),is([52,34,80],[10,6,20],.26,Ya)],Ql=new Map;function Qw(i){return Ql.has(i)||Ql.set(i,Gi(512,3,Kw[i])),Ql.get(i)}const Ja=16739570,tb=9051391;function eb(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#2a0566",t.fillRect(0,0,512,512);for(let n=0;n<70;n++){const s=Math.random()*512,r=Math.random()*512,o=30+Math.random()*70,a=t.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"#8b22ff88"),a.addColorStop(1,"#0000"),t.fillStyle=a,t.fillRect(s-o,r-o,o*2,o*2)}t.shadowColor="#e070ff",t.shadowBlur=9;for(let n=0;n<60;n++){let s=Math.random()*512,r=Math.random()*512,o=Math.random()*7;t.strokeStyle=n%4?"#c45cffcc":"#ffc8ff",t.lineWidth=.7+Math.random()*2,t.beginPath(),t.moveTo(s,r);for(let a=0;a<9;a++)o+=(Math.random()-.5)*1.6,s+=Math.cos(o)*17,r+=Math.sin(o)*17,t.lineTo(s,r);t.stroke()}const e=new Pn(i);return e.wrapS=e.wrapT=qs,e.colorSpace=Fe,e.repeat.set(2,1),e}function nb(i){const t=ym(),e=eb(),n=new ye,s=new ea({color:1446431,envMap:t,metalness:.75,roughness:.3,clearcoat:.6}),r=new Ce({color:15775816,envMap:t,envMapIntensity:1.2,metalness:1,roughness:.17}),o=new ea({color:5903560,envMap:t,roughness:.06,metalness:.2,clearcoat:1,emissive:16777215,emissiveMap:e,emissiveIntensity:.85}),a=new Le({color:new bt(Ja).multiplyScalar(1.25)}),c=new Le({color:new bt(11554047).multiplyScalar(1.4)}),l=(T,M)=>new Le({color:T,transparent:!0,opacity:M,blending:zn,depthWrite:!1}),h=(T,M,w)=>new D(T,M,w),u=(T,M,w=0,A=0,U=0,N=n)=>{const z=new Qt(T,M);return z.position.set(w,A,U),N.add(z),z},f=(T,M,w,A=n)=>u(new xs(new Js(T,!1,"catmullrom",.1),40,M,8),w,0,0,0,A),d=(T,M,w,A,U,N=n)=>{const z=new ye;return z.position.set(w,A,U),N.add(z),i.push({o:z,axis:T,speed:M}),z};u(new Ae(.027,.025,.4,10),s,0,-.1,.008).rotation.x=-.04;for(let T=0;T<6;T++){const M=-.27+T*.058;f(Array.from({length:9},(w,A)=>{const U=-3.6+A*.42;return h(Math.cos(U)*.0285,M+A*.0042,Math.sin(U)*.0285+.008)}),.0028,c),u(new De(.027,.004,6,10),s,0,M-.016,.008).rotation.x=1.45}u(new Ae(.033,.028,.03,8),s,0,-.3,.015);for(const T of[-.286,-.318])u(new De(.031,.0055,8,8),r,0,T,.015).rotation.x=1.5708;u(new Ae(.02,.012,.022,8),c,0,-.326,.015),u(new Ae(.04,.03,.045,8),s,0,.085,0),u(new De(.035,.007,8,8),r,0,.066,0).rotation.x=1.5708;const g=new ye;g.position.set(0,.17,0),g.rotation.x=-.08,n.add(g);const v=(T,M,w,A,U=40,N=T)=>u(new Ae(N,T,M,U).rotateX(-1.5708),A,0,0,-w,g),p=(T,M,w=r,A=.011)=>u(new De(T,A,14,48),w,0,0,-M,g);v(.082,.11,-.065,o),p(.085,-.12,r,.013),v(.074,.024,-.134,s,12),v(.048,.012,-.15,o,8);for(let T=0;T<6;T++){const M=T*1.047;f([h(Math.cos(M)*.072,Math.sin(M)*.072,.147),h(Math.cos(M)*.046,Math.sin(M)*.046,.157)],.003,c,g)}p(.078,-.005),v(.064,.05,.02,o),p(.069,.045),v(.052,.125,.11,o);for(let T=0;T<5;T++){const M=.064+T*.023;p(.057,M,a,.0052),p(.057,M,l(Ja,.22),.011)}p(.062,.181,r,.013),v(.064,.022,.203,s,10),v(.047,.045,.235,o,8,.042),v(.05,.016,.265,s,8,.03);const m=new Zs().moveTo(0,.018).lineTo(.05,.022).lineTo(.105,-.004).lineTo(.045,-.002).lineTo(.03,-.012).lineTo(0,-.008),x=new ys(m,{depth:.014,bevelSize:.003,bevelThickness:.003,bevelSegments:1}).translate(0,0,-.007).rotateY(1.5708);for(let T=0;T<4;T++){const M=new ye;M.rotation.z=T*1.5708+.5,g.add(M),u(x,s,0,.042,-.23,M)}const _=new Zs().moveTo(-.11,-.04).lineTo(-.085,-.012).lineTo(0,-.012).lineTo(.025,-.03).lineTo(.15,-.03).lineTo(.172,-.058).lineTo(.12,-.082).lineTo(-.085,-.082).closePath(),y=new ys(_,{depth:.014,bevelSize:.005,bevelThickness:.005,bevelSegments:1}).translate(0,0,-.007).rotateY(1.5708);for(const T of[-1,1])u(y,s,T*.066,0,0,g),f([h(T*.079,-.055,.075),h(T*.079,-.055,.015),h(T*.079,-.04,-.01),h(T*.079,-.04,-.07),h(T*.079,-.056,-.09),h(T*.079,-.056,-.135)],.0028,c,g),f([h(T*.072,-.082,.085),h(T*.072,-.083,-.11)],.004,r,g),u(new ti(.016,.022,.13),s,T*.08,.032,.045,g).rotation.x=.05;u(new ti(.05,.026,.13),s,0,.09,.03,g),u(new ti(.056,.004,.11),c,0,.092,.03,g),u(new ti(.034,.02,.045),s,0,.083,-.05,g).rotation.x=-.5;const E=new ye;E.position.set(0,.325,.025),n.add(E),u(new oe(.06,48,32),o,0,0,0,d("y",.8,0,0,0,E)),u(new oe(.075,32,20),l(tb,.25),0,0,0,E);for(const[T,M,w,A]of[[.108,.16,-.022,1.1],[.098,-.2,.018,-1.4],[.115,.05,.03,.8]]){const U=d("x",A,0,0,0,E);u(new De(T,.0065,12,72).rotateY(1.5708),r,0,0,w*.4,U).rotation.set(0,M*1.8,M)}for(const[T,M,w]of[[.55,.35,2.2],[-.6,-.3,-1.7]]){const A=d("y",w*.35,0,-.035,0,E),U=u(new De(.105,.0085,10,72),a,0,0,0,A);U.rotation.set(T,1.2,M),U.scale.set(.72,1.35,1);const N=u(new De(.105,.018,10,72),l(Ja,.18),0,0,0,A);N.rotation.copy(U.rotation),N.scale.copy(U.scale)}for(const[T,M,w,A,U]of[[.32,.02,.165,3,1.45],[.17,-.2,.14,-2.4,1.75],[.16,-.12,.19,1.8,1.6]]){const N=new ye;N.position.set(0,T,M),N.rotation.x=U-1.5708,n.add(N);const z=d("y",A,0,0,0,N);for(const[k,V,B]of[[0,2.4,.5],[3.3,1.7,.3]])u(new De(w,.0022,6,64,V).rotateZ(k).rotateX(1.5708),l(Ja,B),0,0,0,z);for(let k=0;k<10;k++)u(new oe(.0028+k%3*.0012,6,5),a,Math.cos(k*2.1)*w*(.9+k%4*.07),(k%5-2)*.012,Math.sin(k*2.1)*w,z)}const b=new Le({color:16754424,transparent:!0,opacity:.85}),S=d("z",.9,0,.17,-.31);for(let T=0;T<9;T++){const M=T*.72,w=.085+T%3*.022,A=u(new to(.018-T%3*.003),b,Math.cos(M)*w,Math.sin(M)*w,(T%4-1.5)*.028,S);A.scale.set(1,.55,1.5),A.rotation.set(T,T*2,T*3)}return n.scale.setScalar(.9),n}const To=new D;function In(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;To.copy(t),To[n]=0,To.normalize();const l=.5*o/(o+a),h=1-To.angleTo(i)/c;return Math.sign(To[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ib extends ti{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,c=new D,l=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new D,v=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=In(g,c,"z","y",r,n),f[m+1]=1-In(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[m+0]=1-In(g,c,"z","y",r,n),f[m+1]=1-In(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[m+0]=1-In(g,c,"x","z",r,t),f[m+1]=In(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-In(g,c,"x","z",r,t),f[m+1]=1-In(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-In(g,c,"x","y",r,t),f[m+1]=1-In(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[m+0]=In(g,c,"x","y",r,t),f[m+1]=1-In(g,c,"y","x",r,e);break}}}const Xn=(i,t,e,n,s,r,o)=>({name:i,shape:t,reach:e,size:n,max:s,color:r,text:o}),Ms=[Xn("None","circle",3.4,0,1,16777215,"Cuts one stalk"),Xn("Ripple","circle",4,2.2,5,12571878,"A shockwave fells neighbours"),Xn("Cleave","cone",5,6,8,15267583,"A wide sweep in front of you"),Xn("Whirlwind","around",5.5,5,14,16734780,"Cuts everything around you"),Xn("Midas burst","circle",6.5,4.5,18,16765514,"Golden blast, double bamboo"),Xn("Buzz line","line",8,11,20,16747050,"Rips a straight path"),Xn("Sawstorm","cone",9,11,30,16766976,"Flings saws across a wide cone"),Xn("Plasma wave","line",11,20,45,3535103,"A long energy slash"),Xn("Drone swarm","nearest",12,13,12,4849616,"Auto-cuts, drones zap nearby stalks"),Xn("Chain lightning","chain",13,6,55,9416959,"Lightning leaps stalk to stalk"),Xn("Singularity","circle",14,15,120,12868863,"A black hole swallows the grove")];function sb(i,t,e,n,s){const{shape:r,size:o,max:a}=Ms[i],c=(h,u)=>Math.hypot(h.x-u.x,h.z-u.z),l=t.filter(h=>h!==e);if(r==="chain"){const h=[];let u=e;for(;h.length<a;){let f,d=o;for(const g of l){const v=c(g,u);v<d&&!h.includes(g)&&(d=v,f=g)}if(!f)break;h.push(f),u=f}return h}return l.filter(h=>{const u=h.x-n.x,f=h.z-n.z,d=u*s.x+f*s.z,g=Math.abs(u*s.z-f*s.x);return r==="circle"?c(h,e)<o:r==="around"||r==="nearest"?c(h,n)<o:r==="line"?d>0&&d<o&&g<(i===7?2.6:1.3):d>0&&d<o&&g<d*.75+.8}).sort((h,u)=>c(h,n)-c(u,n)).slice(0,a)}function lp(i){const t=document.createElement("canvas");t.width=t.height=256;let e=11;i(t.getContext("2d"),()=>(e=e*16807%2147483647)/2147483647);const n=new Pn(t);return n.colorSpace=Fe,n.wrapS=n.wrapT=qs,n.anisotropy=8,n}function ss(i,t,e,n,s,r){i.strokeStyle=n,i.lineWidth=r;for(let o=0;o<e;o++){const a=t()*256,c=t()*256,l=t()*7;i.beginPath(),i.moveTo(a,c),i.lineTo(a+Math.cos(l)*s*t(),c+Math.sin(l)*s*t()),i.stroke()}}const jn=(i,t)=>{i.fillStyle=t,i.fillRect(0,0,256,256)};function hp(i,t,e){i.strokeStyle=e,i.lineWidth=5,i.shadowColor=e,i.shadowBlur=10;for(let n=20;n<256;n+=44)for(let s=20;s<256;s+=60){i.beginPath(),i.moveTo(n,s);for(let r=0;r<4;r++)i.lineTo(n+t()*26,s+t()*38);i.stroke()}}const rb=[()=>{},(i,t)=>{jn(i,"#767d84");for(let e=0;e<260;e++)i.fillStyle=t()<.15?"#8a5a3588":t()<.5?"#9aa2aa55":"#4a505655",i.beginPath(),i.arc(t()*256,t()*256,3+t()*10,0,7),i.fill();ss(i,t,200,"#d5dbe0",24,1)},(i,t)=>{jn(i,"#aeb8c0");for(let e=-40;e<300;e+=11){i.strokeStyle=e%22?"#5d6973":"#eef4f8",i.lineWidth=3,i.beginPath();for(let n=0;n<=256;n+=8)i.lineTo(n,e+Math.sin(n/22+e)*9+Math.sin(n/61)*14);i.stroke()}},(i,t)=>{jn(i,"#2c2a30"),ss(i,t,500,"#6a6670",18,1),hp(i,t,"#ff4a2a")},(i,t)=>{jn(i,"#e6ac24"),i.strokeStyle="#fff0a8",i.lineWidth=4;for(let e=16;e<256;e+=48)for(let n=16;n<256;n+=48){i.beginPath();for(let s=0;s<14;s+=.3)i.lineTo(e+Math.cos(s)*s*1.7,n+Math.sin(s)*s*1.7);i.stroke()}ss(i,t,200,"#9a6a08",10,1)},(i,t)=>{jn(i,"#d9571d"),ss(i,t,250,"#f3a070",20,1),ss(i,t,120,"#3a2014",14,2),i.fillStyle="#fff",i.font="bold 52px sans-serif",i.fillText("RIPPER",40,140)},(i,t)=>{jn(i,"#f2bd12"),i.fillStyle="#1c1c1e";for(let e=-256;e<256;e+=64)i.beginPath(),i.moveTo(e,0),i.lineTo(e+32,0),i.lineTo(e+288,256),i.lineTo(e+256,256),i.fill();ss(i,t,250,"#8a8578",14,1)},(i,t)=>{jn(i,"#161b26");for(let e=0;e<60;e++){i.fillStyle="#35f0ff";const n=t()*256,s=t()*256;i.fillRect(n,s,4+t()*36,3),i.fillRect(n,s,6,6)}},(i,t)=>{jn(i,"#13443f"),ss(i,t,90,"#49ffd0",46,2);for(let e=0;e<40;e++)i.strokeStyle="#bffff0",i.strokeRect(t()*256,t()*256,12,12)},(i,t)=>{jn(i,"#39425c"),ss(i,t,500,"#6b779c",14,2),hp(i,t,"#9fd0ff")},(i,t)=>{jn(i,"#0c0716");for(let e=0;e<40;e++){const n=t()*256,s=t()*256,r=10+t()*50,o=i.createRadialGradient(n,s,0,n,s,r);o.addColorStop(0,t()<.5?"#a03cffaa":"#3c6cff88"),o.addColorStop(1,"#0000"),i.fillStyle=o,i.fillRect(n-r,s-r,r*2,r*2)}for(let e=0;e<250;e++)i.fillStyle="#fff",i.fillRect(t()*256,t()*256,2,2)}],gc=[];let Ir;function Ai(i,t,e,n,s=8){const r=new nf(i.map(x=>new st(x[0],x[1]))).getPoints(i.length*s),o=Math.sign(Ws.area(r))||1,a=r.length,c=r.map(x=>Ie.smoothstep((x.x-e)/(n-e),.42,.75)),l=r.map((x,_)=>{const y=r[(_+1)%a].clone().sub(r[(_+a-1)%a]).normalize();return x.clone().add(new st(-y.y,y.x).multiplyScalar(o*c[_]*(n-e)*.16))}),h=[],u=[],f=(...x)=>{for(const[_,y,E]of x)h.push(_,y,-E),u.push(E*4,y*4)},d=t/2,g=(x,_)=>[_*d,l[x].y,l[x].x],v=(x,_)=>[_*d*(1-c[x])*.9,r[x].y,r[x].x];for(const x of Ws.triangulateShape(l.map(_=>_.clone()),[]))for(const _ of[1,-1])f(...x.map(y=>g(y,_)));const p=h.length/3;for(let x=0;x<a;x++){const _=(x+1)%a;for(const y of[1,-1])f(g(x,y),v(x,y),v(_,y),g(x,y),v(_,y),g(_,y));f(v(x,1),v(x,-1),v(_,-1),v(x,1),v(_,-1),v(_,1))}const m=new le;return m.setAttribute("position",new zt(h,3)),m.setAttribute("uv",new zt(u,2)),m.addGroup(0,p,0),m.addGroup(p,h.length/3-p,1),m.computeVertexNormals(),m}function Mm(i){if(gc.length=0,Ir=void 0,i===10)return nb(gc);const t=lp(rb[i]),e=Qw(i),n=ym(),{color:s}=Ms[i],r=[3,7,9,10].includes(i),o=new Ce({...e,envMap:n,roughness:1,metalness:i===5||i===6||i===8?.4:.92,side:Se,emissive:r?s:0,emissiveMap:r?t:null,emissiveIntensity:i===10?.7:i===3?.1:i===10?.2:.45}),a=new Ce({color:i===4?16770976:15265522,envMap:n,envMapIntensity:1.3,metalness:1,roughness:.09,roughnessMap:e.roughnessMap,side:Se});i===7&&(a.color.set(12582143),a.emissive.set(s),a.emissiveIntensity=1.3);const c=new Ce({color:s,emissive:s,emissiveIntensity:2}),l=(M,w,A)=>new Ce({color:M,envMap:n,metalness:w,roughness:A}),h=l(12173768,1,.22),u=l(1513757,.5,.45),f=l(5264990,.9,.38),d=l(13673800,1,.24);h.side=Se;const g=new ye,v=(M,w,A)=>new D(M,w,A),p=(M,w,A=0,U=0,N=0,z=g)=>{const k=new Qt(M,w);return k.position.set(A,U,N),z.add(k),k},m=(M,w,A,U,N,z,k,V=g)=>p(new ib(M,w,A,3,Math.min(M,w,A)*.18),U,N,z,k,V),x=(M,w,A,U,N,z,k,V=24,B=g)=>p(new Ae(M,w,A,V),U,N,z,k,B),_=(M,w,A)=>{for(const U of[M[0],M[M.length-1]])p(new oe(w,10,8),A).position.copy(U);return p(new xs(new Js(M),40,w,10),A)},y=(M,w,A,U,N)=>{const z=new ye;return z.position.set(A,U,N),g.add(z),gc.push({o:z,axis:M,speed:w}),z},E=(M,w,A,U=.022)=>p(new to(U),c,M,w,A),b=(M,w,A)=>M.forEach(U=>x(w,w,.018,A,0,U,0));_([v(0,-.3,.035),v(0,-.14,0),v(0,.08,-.008),v(0,i<5?.36:.08,0)],.024,i<4?l(7226404,0,.6):u);for(const M of[1,-1])_(Array.from({length:33},(w,A)=>v(Math.cos(A*.8*M)*.027,-.27+A*.006,Math.sin(A*.8*M)*.027+Math.max(0,-.14-(-.27+A*.006))*.25)),.0045,i===4?d:u);i>=5&&(x(.034,.028,.06,f,0,.095,0),x(.028,.028,.07,u,0,.14,0)),x(.032,.026,.035,i===4?o:f,0,-.3,.035,8);const S=(M,w=.27,A=o,U=!1)=>{const N=p(M,[A,a],0,w,0);return U&&(N.rotation.y=Math.PI),N},T=()=>{m(.052,.1,.075,f,0,.27,0);for(const M of[-.028,.028])x(.011,.011,.008,d,M,.27,.01).rotation.z=1.57};if(i===1)S(Ai([[0,.045],[.08,.04],[.16,.09],[.19,0],[.15,-.1],[.09,-.045],[0,-.04]],.042,.06,.19)),m(.04,.075,.05,o,0,.27,.055),T();else if(i===2)S(Ai([[0,.045],[.09,.055],[.2,.13],[.235,.02],[.2,-.13],[.13,-.17],[.12,-.07],[.07,-.035],[0,-.04]],.032,.08,.235)),S(Ai([[0,.035],[.07,.012],[.17,0],[.07,-.012],[0,-.035]],.028,.02,.17),.27,h,!0),T(),x(0,.016,.1,h,0,.42,0,4);else if(i===3){for(const M of[!1,!0])S(Ai([[0,.035],[.06,.055],[.14,.13],[.18,.05],[.155,0],[.18,-.05],[.14,-.13],[.06,-.055],[0,-.035]],.032,.055,.18),.27,o,M);T(),x(0,.022,.16,h,0,.45,0,4),E(-.032,.27,0),E(.032,.27,0),b([.14,.19],.031,d)}else if(i===4){S(Ai([[0,.05],[.08,.08],[.13,.2],[.23,.11],[.25,-.02],[.2,-.14],[.11,-.19],[.13,-.09],[.07,-.05],[0,-.045]],.03,.09,.25,16)),S(Ai([[0,.03],[.06,.09],[.14,.06],[.09,.02],[.12,-.04],[.05,-.03],[0,-.035]],.024,.03,.14),.27,o,!0),T();for(const M of[-.034,.034])E(M,.27,-.01,.028);E(0,.41,0,.035),b([-.11,.11,.18],.031,o)}else if(i===5){m(.11,.14,.19,o,0,.155,.03),m(.12,.065,.1,u,0,.1,.06),m(.085,.04,.13,u,0,.235,.04);for(let M=0;M<6;M++)m(.118,.008,.012,u,0,.13+M*.016,.1);x(.038,.038,.012,u,-.061,.155,.02).rotation.z=1.57,x(.018,.018,.03,f,.065,.13,.07).rotation.z=1.57,_([v(-.06,.1,-.05),v(-.1,.19,-.06),v(-.06,.29,-.06),v(.03,.29,-.06),v(.06,.2,-.05)],.012,u),S(Ai([[.05,.072],[.32,.07],[.45,.055],[.5,0],[.45,-.055],[.32,-.07],[.05,-.072]],.022,.6,.7),.15,h),Ir=lp(M=>{jn(M,"#1c1c1c"),M.fillStyle="#e8eef2";for(let w=0;w<256;w+=32)M.fillRect(w,0,14,256)}),Ir.repeat.set(14,1),_([v(0,.222,-.05),v(0,.22,-.32),v(0,.205,-.455),v(0,.15,-.505),v(0,.095,-.455),v(0,.08,-.32),v(0,.078,-.05)],.015,new Ce({map:Ir,metalness:.9,roughness:.3}));for(const M of[-.12,-.2])for(const w of[-.01,.01])x(.008,.008,.005,u,w,.15,M).rotation.z=1.57}else if(i===6){m(.1,.12,.2,o,0,.14,.02),m(.07,.05,.12,u,0,.215,.03),_([v(0,.15,-.06),v(0,.2,-.16),v(0,.2,-.27)],.024,f);const M=y("x",16,0,.2,-.29),w=new Zs;for(let A=0;A<=48;A++){const U=A/48*6.2832,N=A%2?.17:.138;A?w.lineTo(Math.cos(U)*N,Math.sin(U)*N):w.moveTo(N,0)}p(new ys(w,{depth:.008,bevelSize:.002,bevelThickness:.002,bevelSegments:1}).rotateY(1.5708),h,-.004,0,0,M),x(.05,.05,.03,f,0,0,0,6,M).rotation.z=1.57,p(new De(.175,.018,8,32,2.6),o,0,.2,-.29).rotation.set(0,1.5708,.25)}else if(i===7)x(.062,.062,.018,o,0,.1,0,8),m(.036,.06,.05,d,0,.14,0),S(Ai([[-.035,0],[-.05,.22],[-.068,.42],[-.11,.62],[-.045,.55],[.022,.36],[.045,.18],[.045,0]],.018,-.05,.045,24),.17,h);else if(i===8){x(.085,.085,.12,o,0,.17,0).rotation.x=1.5708,p(new De(.087,.012,10,32),f,0,.17,.045),x(.04,.05,.03,u,0,.17,.07).rotation.x=1.5708,E(0,.17,.095,.028);const M=new Zs;for(let A=0;A<=36;A++){const U=A/36*6.2832,N=A%2?.1:.076;A?M.lineTo(Math.cos(U)*N,Math.sin(U)*N):M.moveTo(N,0)}const w=new ys(M,{depth:.008,bevelSize:.002,bevelThickness:.002,bevelSegments:1});for(const A of[-1,1]){_([v(A*.06,.18,-.01),v(A*.12,.23,-.04),v(A*.125,.3,-.07)],.02,f);const U=y("z",A*14,A*.125,.3,-.05);p(w,a,0,0,0,U),x(.03,.03,.03,o,0,0,.012,8,U).rotation.x=1.5708,E(A*.085,.17,.03,.012)}}else if(i===9){x(.085,.085,.2,o,0,.3,0,8).rotation.x=1.5708;for(const M of[-1,1])x(.1,.1,.045,f,0,.3,M*.13,8).rotation.x=1.5708,x(M<0?.06:.085,M<0?.085:.06,.035,h,0,.3,M*.17,8).rotation.x=1.5708,p(new De(.095,.006,6,8),c,0,.3,M*.1);m(.06,.07,.07,d,0,.19,0),x(0,.03,.09,h,0,.44,0,4),b([.08,.13],.034,d)}else{const M=[[0,-.14],[.05,-.14],[.072,-.1],[.072,.02],[.045,.04],[.045,.19],[.066,.21],[.066,.25],[.05,.27],[.03,.27]].map(U=>new st(U[0],U[1]));p(new Kc(M,10).rotateX(-1.5708),o,0,.14,0);for(let U=0;U<4;U++)p(new De(.058,.008,8,32),c,0,.14,-.07-U*.033);for(const U of[.12,.02,-.04,-.2])p(new De(U>0?.074:.062,.01,8,10),d,0,.14,U);for(const U of[-1.3,1.3])m(.012,.07,.11,f,Math.sin(U)*.09,.14+Math.cos(U)*.09,.07).rotation.z=-U;m(.02,.03,.18,f,0,.23,0),m(.035,.035,.08,u,0,.262,.02);const w=y("z",3,0,.14,-.27);for(let U=0;U<3;U++){const N=new ye;N.rotation.z=U*2.094,w.add(N),p(Ai([[0,.012],[.08,.02],[.15,-.035],[.07,-.006],[0,-.012]],.016,0,.15),a,0,.062,0,N)}p(new oe(.028,24,16),new Le({color:0}),0,.14,-.33),p(new De(.045,.004,6,32),c,0,0,0,y("x",7,0,.14,-.33)),p(new oe(.048,32,20),new Le({color:0}),0,.3,.02),p(new oe(.064,32,20),new Le({color:s,transparent:!0,opacity:.28,blending:zn,depthWrite:!1}),0,.3,.02);for(const[U,N,z]of[["x",4,.085],["y",-5.5,.1],["z",7,.115]]){const k=y(U,N,0,.3,.02);p(new De(z,.0055,8,48),z>.09&&z<.11?c:d,0,0,0,k).rotation.set(U==="z"?1.1:0,U==="x"?1.57:0,0),E(z,0,0,.011),k.add(g.children.pop())}for(const U of[-1,1])_([v(U*.05,.1,.1),v(U*.11,.2,.08),v(U*.075,.27,.03)],.012,c),m(.025,.05,.2,f,U*.075,.1,-.06);const A=y("z",-2.5,0,.14,-.3);for(let U=0;U<7;U++)p(new to(.016),c,Math.cos(U*.898)*.13,Math.sin(U*.898)*.13,U%2*.04,A).scale.z=2.6}return i>=9&&g.scale.setScalar(.86),g}function ob(i,t){for(const e of gc)e.o.rotation[e.axis]+=e.speed*i*(t?2.5:1);Ir&&(Ir.offset.x-=i*(t?9:.6))}const Ic=i=>[i,0,0,0,0,0,0],$i=(i,t)=>{const e=(n,s,r=1)=>[n,...s.map(o=>o*r)];return[Ic(0),e(.1,i,-.12),e(.32,i,.92),e(.45,i,1.08),e(.53,i.map((n,s)=>(n+t[s])/2)),e(.6,t),e(.65,t,.88),e(.7,t,1.02),e(.82,t,.6),e(.94,i,.06),Ic(1)]},th=[$i([.07,.09,.08,.85,-.2,-.3],[-.2,-.07,-.14,-1.35,.15,.6]),$i([-.3,.07,.05,.6,.6,.9],[.02,-.08,-.14,-1.2,-.3,-.55])],up=[$i([.16,.05,.02,.15,-.8,-1.15],[-.4,-.02,-.12,-.55,.85,1.35]),$i([-.38,.03,0,.1,.9,1.25],[.12,-.04,-.1,-.5,-.7,-1])],ab=[$i([.14,.15,.06,.6,-.4,-.95],[-.46,-.18,-.12,-1.25,.65,1.6]),$i([-.42,.14,.02,.55,.7,1.2],[.1,-.2,-.12,-1.2,-.45,-.9])],cb=[$i([0,.17,.13,1.3,0,-.2],[-.18,-.17,-.18,-1.8,.05,.42])],fp=[$i([.1,.02,.1,-.35,-.5,-.5],[-.34,0,-.2,-1.05,.65,.75])],lb=[$i([.04,.02,.16,.15,-.2,0],[-.14,.03,-.26,-.95,.2,.15])],hb=[[Ic(0),[.4,-.02,-.02,-.08,-.5,.1,0],[.57,-.03,-.03,-.1,-.55,.12,0],[.6,.03,.09,.24,.5,.1,-.2],[.72,0,.02,.08,.12,0,-.05],Ic(1)]],ub=[th,th,up,up,th,fp,fp,ab,lb,cb,hb],fb=[1.3,1.6,1.6,1.9,1.8,1.4,1.8,2.2,2.6,1.1,1],wm=[0,0,0,0,0,.75,.55,.95,.25,0,.5],dp=i=>fb[i],db=i=>_n[i].kind==="saw";function bm(i,t){const e=ub[i],n=e[Math.floor(Math.max(0,t))%e.length],s=(t%1+1)%1;let r=0;for(;r<n.length-2&&s>n[r+1][0];)r++;const o=n[r],a=n[r+1],c=n[Math.max(0,r-1)],l=n[Math.min(n.length-1,r+2)],h=a[0]-o[0],u=(s-o[0])/h,f=u*u,d=f*u;return[1,2,3,4,5,6].map(g=>{const v=(a[g]-c[g])/(a[0]-c[0]||1)*h,p=(l[g]-o[g])/(l[0]-o[0]||1)*h;return o[g]*(2*d-3*f+1)+v*(d-2*f+u)+a[g]*(-2*d+3*f)+p*(d-f)})}const pb=[[[0,.2,-.1],[0,.35,-.13]],[[0,.18,-.14],[0,.38,-.15]],[[0,.11,-.17],[0,.41,-.18]],[[0,.12,-.2],[0,.43,-.17]],[[0,.1,-.18],[0,.46,-.16]],[[0,.15,-.2],[0,.15,-.49]],[[0,.2,-.2],[0,.34,-.36]],[[0,.26,0],[0,.77,.08]],[[-.11,.3,-.16],[.11,.3,-.16]],[[0,.24,-.16],[0,.42,-.12]],[[0,0,0],[0,0,0]]],Ao=28;function mb(i,t){const e=new le,n=new Float32Array(Ao*6),s=new Float32Array(Ao*6),r=[];for(let h=0;h<Ao-1;h++)r.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);e.setIndex(r),e.setAttribute("position",new fn(n,3)),e.setAttribute("color",new fn(s,3));const o=new Qt(e,new Le({vertexColors:!0,transparent:!0,blending:zn,depthWrite:!1,side:Se}));o.frustumCulled=!1,o.renderOrder=13,i.add(o);const a=new pe,c=new D,l=new bt;return(h,u)=>{const f=u%1,d=u?Ie.smoothstep(f,.46,.55)*(1-Ie.smoothstep(f,.66,.8)):0;if(o.visible=d>.01&&h!==10,!!o.visible){l.set(h?Ms[h].color:10132122);for(let g=0;g<Ao;g++){const v=Math.max(Math.floor(u)+.45,u-g*.006);t(a,bm(h,v)),a.updateMatrix();for(let p=0;p<2;p++){c.fromArray(pb[h][p]).applyAxisAngle(pe.DEFAULT_UP,wm[h]).applyMatrix4(a.matrix).toArray(n,(g*2+p)*3);const m=d*(1-g/Ao)**2*(p?.9:.08);s.set([l.r*m,l.g*m,l.b*m],(g*2+p)*3)}}e.attributes.position.needsUpdate=e.attributes.color.needsUpdate=!0}}}const Xo=-.55,vc=Array.from({length:16},()=>new ie(0,0,99,0));function pp(i){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);for(const[s,r]of i)n.addColorStop(s,`rgba(255,255,255,${r})`);return e.fillStyle=n,e.fillRect(0,0,64,64),new Pn(t)}function gb(i){const t=(u,f,d)=>{const g=new An(new xn(1,1),new Le({map:f,color:14479342,transparent:!0,opacity:d,depthWrite:!1}),u);return g.frustumCulled=!1,g.renderOrder=12,i.add(g),{mesh:g,next:0,list:Array.from({length:u},()=>({p:new D(0,-99,0),v:new D,size:0,age:9,life:1}))}},e=t(500,pp([[0,1],[.45,.7],[1,0]]),.6),n=t(40,pp([[0,.6],[1,0]]),.22),s=(u,f,d,g,v,p,m,x)=>{const _=u.list[u.next++%u.list.length];_.p.set(f,Xo,d),_.v.set(g,v,p),_.size=m,_.life=x,_.age=0},r=new D,o=new D,a=new D,c=new qt;let l=0;const h=(u,f,d)=>vc[l++%vc.length].set(u,f,0,d);return{ripple:h,burst(u,f,d,g){for(let v=0;v<d;v++){const p=Math.random()*6.283,m=Math.random()**.6*g*.4,x=Math.random()*.22;s(e,u+Math.cos(p)*x,f+Math.sin(p)*x,Math.cos(p)*m,(.25+Math.random()**2)*g,Math.sin(p)*m,.008+Math.random()**3*.022,1.4)}if(g>3)for(let v=0;v<10;v++)s(n,u+Math.random()*.5-.25,f+Math.random()*.5-.25,0,.3+Math.random()*.8,0,.25+Math.random()*.3,.7);h(u,f,Math.min(1,g*.3))},update(u,f){for(const d of vc)d.z+=u;for(const d of[e,n])d.list.forEach((g,v)=>{if(g.age+=u,g.v.y-=(d===e?8:1.2)*u,g.p.addScaledVector(g.v,u),g.age>g.life||g.p.y<Xo-.03)c.makeScale(0,0,0),g.age=9;else{a.subVectors(f.position,g.p).normalize(),r.copy(d===e?g.v:f.up).normalize(),o.crossVectors(r,a).normalize(),r.crossVectors(a,o);const p=d===e?1+g.v.length()*.7:1,m=d===e?g.size:g.size*(.6+g.age/g.life);c.makeBasis(o.multiplyScalar(m),r.multiplyScalar(m*p*(d===e?1:1-g.age/g.life)),a).setPosition(g.p)}d.mesh.setMatrixAt(v,c)}),d.mesh.instanceMatrix.needsUpdate=!0}}}function vb(i){const t={value:0},e=new oe(1,24,16),n=e.attributes.position,s=[];for(let T=0;T<n.count;T++){const M=n.getX(T),w=n.getY(T),A=n.getZ(T),U=A<0?1+A*.72:1;n.setXYZ(T,M*.085*U,w*.05*U,A*.27)}const r=T=>{const M=new le;return M.setAttribute("position",new zt(T.flat(),3)),M.setIndex([0,1,2,0,2,3]),M.computeVertexNormals(),M.setAttribute("uv",new zt(new Array(8).fill(0),2)),M},o=[r([[0,0,-.24],[.11,0,-.42],[0,0,-.34],[-.11,0,-.42]]),r([[.06,0,.09],[.19,0,-.04],[.14,0,-.07],[.05,0,.01]]),r([[-.06,0,.09],[-.05,0,.01],[-.14,0,-.07],[-.19,0,-.04]])],a=new Ce({vertexColors:!0,roughness:.3,side:Se,transparent:!0,opacity:.88,depthWrite:!1});a.onBeforeCompile=T=>{T.uniforms.swim=t,T.vertexShader=`uniform float swim;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.x += sin(swim*7. + position.z*11. + instanceMatrix[3].x*3.) * .05 * smoothstep(.15,-.4,position.z);`)};const c=[e.toNonIndexed(),...o.map(T=>T.toNonIndexed())],l=[],h=[];for(const T of c)l.push(...T.attributes.position.array),h.push(...T.attributes.normal.array);const u=[[16738836,16773860],[16773860,14694928],[16758062,16767354],[16773860,1842210]],f=36,d=u.map((T,M)=>{const w=new le;w.setAttribute("position",new zt(l,3)),w.setAttribute("normal",new zt(h,3));const A=new bt;s.length=0;for(let N=0;N<l.length;N+=3){const z=Math.sin(l[N]*55+M)+Math.sin(l[N+2]*26+M*2)>.45;A.set(T[z?1:0]),s.push(A.r,A.g,A.b)}w.setAttribute("color",new zt(s,3));const U=new An(w,a,f/4);return U.frustumCulled=!1,U.renderOrder=3,i.add(U),U}),g=Array.from({length:f},(T,M)=>({z:-125+M/f*250+Math.random()*4,off:(Math.random()-.5)*3,phase:Math.random()*7,speed:.35+Math.random()*.4,dir:M%3?1:-1,flee:0,size:.8+Math.random()*.7})),v=new oe(.1,10,8).scale(.45,.16,1).translate(0,0,.09),p=new Ce({color:16752580,emissive:4198432,roughness:.6}),m=new Ce({color:16765773}),x=new Ce({color:4160812,roughness:.45,side:Se}),_=26,y=new pe,E=new An(v,p,_*14),b=new An(new Qc(.32,28,.3,5.9).rotateX(-Math.PI/2),x,_),S=new An(new oe(.035,10,8),m,_);for(let T=0;T<_;T++){const M=-120+T*9.4+Math.random()*3,w=Kn(M)+(T%2?1:-1)*(1.4+Math.random()*.9);y.position.set(w,-.525,M),y.rotation.set(0,T,0),y.updateMatrix(),b.setMatrixAt(T,y.matrix),y.position.y=-.47,y.updateMatrix(),S.setMatrixAt(T,y.matrix);for(let A=0;A<14;A++){const U=A>=8;y.position.set(w,-.5,M),y.rotation.set(U?-.95:-.4,A*(U?1.047:.785),0,"YXZ"),y.scale.setScalar(U?.75:1),y.updateMatrix(),E.setMatrixAt(T*14+A,y.matrix),y.scale.setScalar(1)}}return i.add(E,b,S),(T,M,w)=>{t.value=M,g.forEach((A,U)=>{Math.hypot(Kn(A.z)+A.off-w.x,A.z-w.z)<2.6&&(A.flee=1,A.dir=A.z>w.z?1:-1),A.flee*=Math.exp(-T*1.2),A.z+=A.dir*(A.speed+A.flee*3)*T,Math.abs(A.z)>128&&(A.dir*=-1);const z=A.off+Math.sin(M*.5+A.phase)*.8,k=Kn(A.z)+Ie.clamp(z,-2,2),V=Kn(A.z+A.dir*.5)-Kn(A.z)+Math.cos(M*.5+A.phase)*.4*.5/(A.speed+A.flee*3);y.position.set(k,-.535,A.z),y.rotation.set(0,Math.atan2(V,A.dir*.5),0),y.scale.set(A.size,A.size*.4,A.size),y.updateMatrix(),d[U%4].setMatrixAt(Math.floor(U/4),y.matrix)});for(const A of d)A.instanceMatrix.needsUpdate=!0}}class ot extends Error{constructor(e,n,s){super(`${e}: ${n}`,(s==null?void 0:s.cause)===void 0?void 0:{cause:s.cause});C(this,"code");C(this,"at");C(this,"trace");C(this,"reason");C(this,"output");this.name="PurrError",this.code=e,s!=null&&s.at&&(this.at=s.at),s!=null&&s.trace&&(this.trace=s.trace),(s==null?void 0:s.reason)!==void 0&&(this.reason=s.reason),s!=null&&s.output&&(this.output=s.output)}}function se(i){var t;if(i===null)return"null";if(i===void 0)return"undefined";if(typeof i=="string")return i.length>40?"a string":JSON.stringify(i);if(typeof i=="function")return`a function${i.name?` (${i.name})`:""}`;if(typeof i=="object"){const e=(t=i.constructor)==null?void 0:t.name;return e&&e!=="Object"?`${/^[AEIOU]/.test(e)?"an":"a"} ${e}`:"an object"}return String(i)}const pn=class pn{constructor(t=0,e=0){C(this,"x");C(this,"y");this.x=t,this.y=e,Object.freeze(this)}add(t){return new pn(this.x+t.x,this.y+t.y)}sub(t){return new pn(this.x-t.x,this.y-t.y)}mul(t){return new pn(this.x*t.x,this.y*t.y)}scale(t){return new pn(this.x*t,this.y*t)}div(t){return new pn(this.x/t,this.y/t)}neg(){return new pn(-this.x,-this.y)}dot(t){return this.x*t.x+this.y*t.y}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(t){return this.sub(t).length()}normalized(){const t=this.dot(this);return t<=11754943508222875e-54||t!==t?pn.zero:this.scale(1/Math.sqrt(t))}lerp(t,e){return new pn(this.x+(t.x-this.x)*e,this.y+(t.y-this.y)*e)}equals(t){return this.x===t.x&&this.y===t.y}toString(){return`(${this.x}, ${this.y})`}};C(pn,"zero",new pn(0,0)),C(pn,"one",new pn(1,1));let kr=pn;const me=class me{constructor(t=0,e=0,n=0){C(this,"x");C(this,"y");C(this,"z");this.x=t,this.y=e,this.z=n,Object.freeze(this)}add(t){return new me(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new me(this.x-t.x,this.y-t.y,this.z-t.z)}mul(t){return new me(this.x*t.x,this.y*t.y,this.z*t.z)}scale(t){return new me(this.x*t,this.y*t,this.z*t)}div(t){return new me(this.x/t,this.y/t,this.z/t)}neg(){return new me(-this.x,-this.y,-this.z)}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){return new me(this.y*t.z-this.z*t.y,this.z*t.x-this.x*t.z,this.x*t.y-this.y*t.x)}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(t){return this.sub(t).length()}normalized(){const t=this.dot(this);return t<=11754943508222875e-54||t!==t?me.zero:this.scale(1/Math.sqrt(t))}lerp(t,e){return new me(this.x+(t.x-this.x)*e,this.y+(t.y-this.y)*e,this.z+(t.z-this.z)*e)}moveTowards(t,e){const n=t.sub(this),s=n.length();return s<=e||s===0?t:this.add(n.scale(e/s))}equals(t){return this.x===t.x&&this.y===t.y&&this.z===t.z}toString(){return`(${this.x}, ${this.y}, ${this.z})`}};C(me,"zero",new me(0,0,0)),C(me,"one",new me(1,1,1)),C(me,"up",new me(0,1,0)),C(me,"down",new me(0,-1,0)),C(me,"right",new me(1,0,0)),C(me,"left",new me(-1,0,0)),C(me,"forward",new me(0,0,1)),C(me,"back",new me(0,0,-1));let Ft=me;const Qe=class Qe{constructor(t=0,e=0,n=0,s=1){C(this,"x");C(this,"y");C(this,"z");C(this,"w");this.x=t,this.y=e,this.z=n,this.w=s,Object.freeze(this)}static axisAngle(t,e){const n=t.normalized(),s=Math.sin(e/2);return new Qe(n.x*s,n.y*s,n.z*s,Math.cos(e/2))}static euler(t,e,n){return Qe.axisAngle(Ft.up,e).mul(Qe.axisAngle(Ft.right,t)).mul(Qe.axisAngle(Ft.forward,n))}static lookRotation(t,e=Ft.up){const n=t.normalized();if(n.lengthSq()===0)return Qe.identity;let s=e.cross(n);s.length()<1e-5&&(s=Math.abs(n.y)<.9?Ft.up.cross(n):Ft.right.cross(n)),s=s.normalized();const r=n.cross(s),o=s.x,a=r.x,c=n.x,l=s.y,h=r.y,u=n.y,f=s.z,d=r.z,g=n.z,v=o+h+g;if(v>0){const m=Math.sqrt(v+1)*2;return new Qe((d-u)/m,(c-f)/m,(l-a)/m,m/4)}if(o>h&&o>g){const m=Math.sqrt(1+o-h-g)*2;return new Qe(m/4,(a+l)/m,(c+f)/m,(d-u)/m)}if(h>g){const m=Math.sqrt(1+h-o-g)*2;return new Qe((a+l)/m,m/4,(u+d)/m,(c-f)/m)}const p=Math.sqrt(1+g-o-h)*2;return new Qe((c+f)/p,(u+d)/p,p/4,(l-a)/p)}mul(t){return new Qe(this.w*t.x+this.x*t.w+this.y*t.z-this.z*t.y,this.w*t.y-this.x*t.z+this.y*t.w+this.z*t.x,this.w*t.z+this.x*t.y-this.y*t.x+this.z*t.w,this.w*t.w-this.x*t.x-this.y*t.y-this.z*t.z)}rotate(t){const e=new Ft(this.x,this.y,this.z).cross(t).scale(2);return t.add(e.scale(this.w)).add(new Ft(this.x,this.y,this.z).cross(e))}inverse(){const t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t===0?Qe.identity:new Qe(-this.x/t,-this.y/t,-this.z/t,this.w/t)}forward(){return this.rotate(Ft.forward)}equals(t){return this.x===t.x&&this.y===t.y&&this.z===t.z&&this.w===t.w}toString(){return`(${this.x}, ${this.y}, ${this.z}, ${this.w})`}};C(Qe,"identity",new Qe(0,0,0,1));let Be=Qe;var mp;(function(i){class t{}i.Started=t;class e{}i.EarlySpawned=e;class n{}i.Spawned=n;class s{}i.Destroyed=s;class r{}i.PlayerJoined=r;class o{}i.PlayerLeft=o;class a{}i.Shown=a;class c{}i.Hidden=c})(mp||(mp={}));class Sm{}var gp;(function(i){function t(e,n,...s){const r=typeof e=="function"?e[Am]:void 0;if(!r)throw new ot("PWB0013",`Workers.start's first value must be a class's @worker method, as in Workers.start(Terrain.buildHeights, { priority: "urgent" }, seed, 32), not ${se(e)}. A @worker is a \`static async\` method of a class that extends Simulated, in a project built with purr() of @purrnet/vite.`);if(n===null||typeof n!="object")throw new ot("PWB0013",`Workers.start's second value must be its options, { priority: "urgent" } or {}, not ${se(n)}. The worker's own values come after it: Workers.start(worker, {}, ...values).`);const o=n.priority===void 0?-1:Tm(n.priority,"Workers.start's priority");return new _b(r,s,o)}i.start=t})(gp||(gp={}));const Em=["normal","urgent","background"];function Tm(i,t){const e=Em.indexOf(i);if(e<0)throw new ot("PWB0013",`${t} must be "normal", "urgent" or "background", not ${se(i)}`);return e}const Am=Symbol("purr.beginWork");let Yn=null;function Lc(i,t,e,n){if(i.serial!==t||!i.pending)return e(n);let s=null;queueMicrotask(()=>{s=Yn,Yn=i});const r=Yn;Yn=i;try{return e(n)}finally{Yn=r,queueMicrotask(()=>{Yn=s})}}class _b{constructor(t,e,n){C(this,"promise");C(this,"host",null);C(this,"work",null);C(this,"awaited",[]);this.promise=new Promise((s,r)=>{const o=t(e,n,a=>{this.over(),s(a)},a=>{this.over(),r(a)});this.host=o.host,this.work=o.work}),this.work||this.over()}over(){this.host=null,this.work=null,this.awaited=null}get then(){const t=this.promise,e=Yn;if(!e)return(r,o)=>t.then(r,o);const n=e.serial,s=this.awaited;return s&&!s.some(r=>r.wait===e&&r.serial===n)&&s.push({wait:e,serial:n}),(r,o)=>t.then(r&&(a=>Lc(e,n,r,a)),o&&(a=>Lc(e,n,o,a)))}catch(t){return this.then(void 0,t)}finally(t){return t?this.then(e=>Promise.resolve(t()).then(()=>e),e=>Promise.resolve(t()).then(()=>{throw e})):this.then()}cancel(){const{host:t,work:e,awaited:n}=this;if(!(!t||!e)){this.over(),t.endWork(e);for(const{wait:s,serial:r}of n??[])s.serial===r&&s.pending&&s.forget()}}setPriority(t){const e=Tm(t,"A task's priority");this.host&&this.work&&this.host.workPriority(this.work,e)}}var vp;(function(i){i.Tick=Object.freeze({}),i.Physics=Object.freeze({})})(vp||(vp={}));function yb(i,t,e){for(const{method:n,worker:s,values:r,priority:o}of t.workers??[]){const a=Object.keys(r),c=Object.values(r),l=`${t.name}.${n}`,h=o?Em.indexOf(o):0,u={};a.forEach((g,v)=>{c[v]!==g&&(u[c[v]]=g)});const f=(g,v,p,m)=>{const x=no.find(y=>y.matchesGame(t.game))??e;if(!x)throw new ot("PWB0018",`${l} needs a compiled worker. Rebuild the Cheetah game and reload the page.`);const _={};for(let y=0;y<a.length;y++){if(g[y]===void 0)throw new ot("PWB0013",`${l} needs ${a[y]}. It takes ${a.join(", ")}.`);_[c[y]]=g[y]}if(g.length>a.length)throw new ot("PWB0013",`${l} takes ${a.length?a.join(", "):"nothing"}, not ${g.length} values`);return{host:x,work:x.startWork(s,l,_,u,v<0?h:v,p,m)}},d=(...g)=>new Promise((v,p)=>{const m=Yn;if(!m){f(g,-1,v,p);return}const x=m.serial,_=y=>{Lc(m,x,p,y)};try{f(g,-1,y=>{Lc(m,x,v,y)},_)}catch(y){_(y)}});Object.defineProperty(d,Am,{value:f}),Object.defineProperty(d,"name",{value:n}),Object.defineProperty(i,n,{configurable:!0,writable:!0,value:d})}}const rs=Symbol("purr.physicsComponent"),eo=Symbol("purr.simulated"),xb=Symbol("purr.definedEntity"),Mb=Symbol("purr.isDefinedEntity"),wb=Symbol("purr.event"),bb=Symbol("purr.input"),en=Symbol("purr.entity"),mn=Symbol("purr.host");let mu=!1,no=[];class ha{constructor(){if(!mu){const t=new.target?ai(new.target):"A simulated class";throw new ot("PWB0015",`${t} is an entity, so it can't be made with new. Use ${t}.spawn({ ... }) in simulated code, and sim.entities(${t}) on the page.`)}}get parent(){return this[mn].parentOf(this[en])}setParent(t,e=!0){throw gn("setParent(...)")}get localPosition(){return this[mn].localPositionOf(this[en])??Ft.zero}set localPosition(t){throw Tr(this,"localPosition")}get localRotation(){return this[mn].localRotationOf(this[en])??Be.identity}set localRotation(t){throw Tr(this,"localRotation")}get localScale(){return this[mn].localScaleOf(this[en])??Ft.one}set localScale(t){throw Tr(this,"localScale")}get position(){return this[mn].positionOf(this[en])??Ft.zero}set position(t){throw Tr(this,"position")}get rotation(){return this[mn].rotationOf(this[en])??Be.identity}set rotation(t){throw Tr(this,"rotation")}get owner(){return this[mn].ownerOf(this[en])}get isOwner(){return this[mn].isOwner(this[en])}get alive(){return this[mn].isAlive(this[en])}get local(){return!1}send(t,e){throw gn(`${ai(this.constructor)}.send(...)`)}giveOwnership(t){throw gn(`${ai(this.constructor)}.giveOwnership(...)`)}removeOwnership(){throw gn(`${ai(this.constructor)}.removeOwnership()`)}snap(){throw gn(`${ai(this.constructor)}.snap()`)}destroy(){throw gn(`${ai(this.constructor)}.destroy()`)}static spawn(t){throw gn(`${ai(this)}.spawn(...)`)}static findAll(){throw gn(`${ai(this)}.findAll()`,`On the page, use sim.entities(${ai(this)}).`)}}function ai(i){var e,n;const t=i;return((e=t[eo])==null?void 0:e.name)??((n=t[wb])==null?void 0:n.name)??i.name}function gn(i,t="Send a @command from the page instead."){return new ot("PWB0015",`${i} only works in simulated code. ${t}`)}function Tr(i,t){const e=ai(i.constructor);return new ot("PWB0015",`The page can't set ${e}'s ${t}. Change it in a @command method the page calls.`+(/osition|otation|Scale/.test(t)?" To move only the model, move a child of it.":""))}function Lr(i,t){if(typeof i!="function"||!(i.prototype instanceof ha))return null;const e=i[eo];if(!e)throw new ot("PWB0016",`${t}: ${i.name} isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return e}function gu(i){let t=_p.get(i);if(t)return t;const e=[];for(let n=i;typeof n=="function";n=Object.getPrototypeOf(n))Object.hasOwn(n,eo)&&e.unshift(n[eo]);return t=new Map(e.flatMap(n=>Object.entries(n.fields).map(([s,r])=>[s,{component:n.component,purr:r}]))),_p.set(i,t),t}const _p=new WeakMap;function Sb(i){let t=yp.get(i);if(t===void 0){const{component:e}=i[eo];t=[...gu(i)].every(([n,s])=>s.component===e&&s.purr===n),yp.set(i,t)}return t}const yp=new WeakMap;function Eb(i,t,e){mu=!0;try{const n=new i;return Object.defineProperty(n,en,{value:t}),Object.defineProperty(n,mn,{value:e}),n}finally{mu=!1}}function df(i){if(i instanceof ha||i&&typeof i=="object"&&en in i)return i[en]}const $s=[];function Nr(i,t){if(!i||typeof i!="object"||!(Mb in i))return null;const e=i[xb];if(!e)throw new ot("PWB0016",`${t}: this defineEntity isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return e}function Tb(i,t,e){const n={[en]:t,[mn]:e,get parent(){return e.parentOf(t)},setParent(){throw gn("setParent(...)")},get localPosition(){return e.localPositionOf(t)??Ft.zero},get localRotation(){return e.localRotationOf(t)??Be.identity},get localScale(){return e.localScaleOf(t)??Ft.one},get position(){return e.positionOf(t)??Ft.zero},get rotation(){return e.rotationOf(t)??Be.identity},get owner(){return e.ownerOf(t)},get isOwner(){return e.isOwner(t)},get alive(){return e.isAlive(t)},get local(){return!1},send(){throw gn(`${i.name}.send(...)`)},giveOwnership(){throw gn(`${i.name}.giveOwnership(...)`)},removeOwnership(){throw gn(`${i.name}.removeOwnership()`)},snap(){throw gn(`${i.name}.snap()`)},destroy(){throw gn(`${i.name}.destroy()`)}};for(const s of i.slots)if(s.kind==="simulated"&&s.simulated){const r=s.simulated;Object.defineProperty(n,s.key,{enumerable:!0,get:()=>e.simulatedFor(r,t)})}else if(s.kind==="component"&&s.componentName){const{componentName:r,part:o,key:a}=s;Object.defineProperty(n,a,o===null?{get(){throw new ot("PWB0016",`${i.name}.${a} is a collider of its own that no TypeScript of the game names, so the match doesn't keep which it is. Add the file that reads it to tsconfig.json.`)}}:{enumerable:!0,get:()=>e.componentOf(t,r,o)})}return n}const li=[],Ab=new Map;function Cb(i){return i instanceof Sm?i.constructor[bb]??null:null}function Rb(i){const t=function(){};return t.prototype=i.prototype,e=>{const n=new t;return e(n),Object.freeze(n)}}function Pb(i){no.push(i)}function Ub(i){no=no.filter(t=>t!==i)}function Cm(i,t,e,n){let s,r=-1,o=null;Object.defineProperty(i,t,{configurable:!0,get(){const a=this[mn];return(a!==s||a.schemaGen!==r)&&(o=a.fieldAt(e,n),s=a,r=a.schemaGen),a.fieldOf(this[en],o)},set(a){throw Tr(this,t)}})}function Rm(i,t){var n,s;Object.defineProperty(i,eo,{value:Object.freeze(t)}),li.push({type:i,info:t});const e=i.prototype;for(const[r,o]of Object.entries(t.fields))Cm(e,r,t.component,o);for(const[r,o]of Object.entries(t.staticFields)){const a=i[r];Object.defineProperty(i,r,{configurable:!0,get(){var h;const c=no.find(u=>u.matchesGame(t.game)),l=c&&t.statics?(h=c.singleValues(t.statics))==null?void 0:h[o]:void 0;return l!==void 0?l:a},set(c){throw new ot("PWB0015",`The page can't set ${t.name}.${r}. Change it in a @command method the page calls.`)}})}for(const[r,{command:o,values:a}]of Object.entries(t.commands)){const c=Object.keys(a),l=Object.values(a);Object.defineProperty(e,r,{configurable:!0,writable:!0,value(...h){if(!(this instanceof ha)||!this[mn])throw new ot("PWB0013",`${t.name}.${r} must be called on an entity from sim.entities(${t.name}), not ${se(this)}`);if(h.length>c.length)throw new ot("PWB0013",`${t.name}.${r} takes ${c.length?c.join(", "):"nothing"}, not ${h.length} values. Pass entity references explicitly. Omit physics components, PurrAnimator and the final sender?: Sender. The match supplies them.`);const u={};l.forEach((f,d)=>{h[d]!==void 0&&(u[f]=h[d])}),this[mn].sendCommand(o,u,this[en])}})}(n=t.workers)!=null&&n.length&&yb(i,t,t.workerHost);for(const r of t.waits??[]){const o=(s=Object.getOwnPropertyDescriptor(e,r))==null?void 0:s.value;if(typeof o!="function")continue;const a=new Pm,c=function(l){if(a.waiting(this))return;const h=a.enter(this);let u;try{u=o.call(this,l)}finally{a.leave(h,u)}};Object.defineProperty(c,"length",{value:o.length}),Object.defineProperty(e,r,{configurable:!0,writable:!0,value:c})}}class Pm{constructor(){C(this,"states",new WeakMap)}waiting(t){var e;return((e=this.states.get(t))==null?void 0:e.pending)===!0}enter(t){let e=this.states.get(t);if(!e){const n=this.states,s={pending:!1,serial:0,before:null,forget:()=>{s.pending=!1,n.get(t)===s&&n.delete(t)},done:()=>{s.pending=!1},failed:r=>{s.pending=!1,Db(r)}};this.states.set(t,e=s)}return e.pending=!0,e.serial++,e.before=Yn,Yn=e,e}leave(t,e){if(Yn=t.before,t.before=null,!e||typeof e.then!="function"){t.pending=!1;return}e.then(t.done,t.failed)}}function Db(i){if(i instanceof ot&&(i.code==="PWB0019"||i.code==="PWB0005"))return;const t=globalThis.reportError;typeof t=="function"?t(i):setTimeout(()=>{throw i})}function Ib(i,t){var e;for(const{type:n,info:s}of li){if(!i.matchesGame(s.game))continue;const r=t.find(c=>c.name===s.component.name);if(r){const c=n.prototype;for(const l of r.fields)l.name.startsWith("_")||l.name in c||Cm(c,l.name,s.component,l.name)}const o=((e=s.statics)==null?void 0:e.name)??`${s.name}Statics`,a=t.find(c=>c.name===o);if(a)for(const c of a.fields){if(c.name.startsWith("_")||c.name in n)continue;const l=c.name;Object.defineProperty(n,l,{configurable:!0,get(){var u;const h=no.find(f=>f.matchesGame(s.game));return h?(u=h.singleValuesByName(o))==null?void 0:u[l]:void 0},set(h){throw new ot("PWB0015",`The page can't set ${s.name}.${l}. Change it in a @command method the page calls.`)}})}}}function qe(i){return new ot("PWB0015",`${i} only works in simulated code. Call it in a @simulate, @on or @command method.`)}var vu;(function(i){var w,A,U,N,z,k,V,B;i.gravity=new Ft(0,-10,0),i.substeps=4,i.hitSpeed=1,i.bounceSpeed=1,i.sleeping=!0,w=rs;class t{constructor(L={}){C(this,w,"Box3D.Body");C(this,"type");C(this,"position");C(this,"rotation");C(this,"velocity");C(this,"angularVelocity");C(this,"impulse");C(this,"angularImpulse");C(this,"gravityScale");C(this,"linearDamping");C(this,"angularDamping");C(this,"bullet");C(this,"asleep");C(this,"rewind");C(this,"mass");C(this,"layer");C(this,"mask");C(this,"group");C(this,"force");C(this,"torque");C(this,"lockPositionX");C(this,"lockPositionY");C(this,"lockPositionZ");C(this,"lockRotationX");C(this,"lockRotationY");C(this,"lockRotationZ");C(this,"sleepSpeed");C(this,"enabled");C(this,"sleeping");this.type=L.type??"dynamic",this.position=L.position??Ft.zero,this.rotation=L.rotation??Be.identity,this.velocity=L.velocity??Ft.zero,this.angularVelocity=L.angularVelocity??Ft.zero,this.impulse=Ft.zero,this.angularImpulse=Ft.zero,this.gravityScale=L.gravityScale??1,this.linearDamping=L.linearDamping??0,this.angularDamping=L.angularDamping??0,this.bullet=L.bullet??!1,this.asleep=L.asleep??!1,this.rewind=L.rewind??!1,this.mass=L.mass??0,this.layer=L.layer??1,this.mask=L.mask??-1,this.group=L.group??0,this.force=Ft.zero,this.torque=Ft.zero,this.lockPositionX=L.lockPositionX??!1,this.lockPositionY=L.lockPositionY??!1,this.lockPositionZ=L.lockPositionZ??!1,this.lockRotationX=L.lockRotationX??!1,this.lockRotationY=L.lockRotationY??!1,this.lockRotationZ=L.lockRotationZ??!1,this.sleepSpeed=L.sleepSpeed??.05,this.enabled=L.enabled??!0,this.sleeping=L.sleeping??!0}}i.Body=t,A=rs;class e{constructor(L={}){C(this,A,"Box3D.Box");C(this,"size");C(this,"offset");C(this,"rotation");C(this,"density");C(this,"friction");C(this,"bounce");C(this,"trigger");this.size=L.size??Ft.one,this.offset=L.offset??Ft.zero,this.rotation=L.rotation??Be.identity,this.density=L.density??1e3,this.friction=L.friction??.6,this.bounce=L.bounce??0,this.trigger=L.trigger??!1}}i.BoxCollider=e,U=rs;class n{constructor(L={}){C(this,U,"Box3D.Sphere");C(this,"radius");C(this,"offset");C(this,"density");C(this,"friction");C(this,"bounce");C(this,"trigger");this.radius=L.radius??.5,this.offset=L.offset??Ft.zero,this.density=L.density??1e3,this.friction=L.friction??.6,this.bounce=L.bounce??0,this.trigger=L.trigger??!1}}i.SphereCollider=n,N=rs;class s{constructor(L={}){C(this,N,"Box3D.Capsule");C(this,"radius");C(this,"height");C(this,"offset");C(this,"rotation");C(this,"density");C(this,"friction");C(this,"bounce");C(this,"trigger");this.radius=L.radius??.5,this.height=L.height??2,this.offset=L.offset??Ft.zero,this.rotation=L.rotation??Be.identity,this.density=L.density??1e3,this.friction=L.friction??.6,this.bounce=L.bounce??0,this.trigger=L.trigger??!1}}i.CapsuleCollider=s,z=rs;class r{constructor(L={}){C(this,z,"Box3D.HullCollider");C(this,"vertices");C(this,"scale");C(this,"offset");C(this,"rotation");C(this,"density");C(this,"friction");C(this,"bounce");C(this,"trigger");this.vertices=[...L.vertices??[]],this.scale=L.scale??Ft.one,this.offset=L.offset??Ft.zero,this.rotation=L.rotation??Be.identity,this.density=L.density??1e3,this.friction=L.friction??.6,this.bounce=L.bounce??0,this.trigger=L.trigger??!1}}i.HullCollider=r,k=rs;class o{constructor(L={}){C(this,k,"Box3D.MeshCollider");C(this,"vertices");C(this,"indices");C(this,"scale");C(this,"offset");C(this,"rotation");C(this,"friction");C(this,"bounce");this.vertices=[...L.vertices??[]],this.indices=[...L.indices??[]],this.scale=L.scale??Ft.one,this.offset=L.offset??Ft.zero,this.rotation=L.rotation??Be.identity,this.friction=L.friction??.6,this.bounce=L.bounce??0}}i.MeshCollider=o,V=rs;class a{constructor(L={}){C(this,V,"Box3D.CharacterController");C(this,"radius");C(this,"height");C(this,"offset");C(this,"slopeLimit");C(this,"stepOffset");C(this,"skinWidth");C(this,"minMoveDistance");C(this,"enabled");C(this,"detectCollisions");C(this,"velocity");C(this,"collisionFlags");this.radius=L.radius??.5,this.height=L.height??2,this.offset=L.offset??Ft.zero,this.slopeLimit=L.slopeLimit??45,this.stepOffset=L.stepOffset??.3,this.skinWidth=L.skinWidth??.08,this.minMoveDistance=L.minMoveDistance??.001,this.enabled=L.enabled??!0,this.detectCollisions=L.detectCollisions??!0,this.velocity=Ft.zero,this.collisionFlags=0}get isGrounded(){return(this.collisionFlags&4)!==0}move(L){throw qe("Physics3D.CharacterController.move(...)")}simpleMove(L){throw qe("Physics3D.CharacterController.simpleMove(...)")}}i.CharacterController=a,B=rs;class c{constructor(L={}){C(this,B,"Box3D.Wheel");C(this,"center");C(this,"rotation");C(this,"radius");C(this,"mesh");C(this,"mass");C(this,"wheelDampingRate");C(this,"suspensionDistance");C(this,"suspensionSpring");C(this,"forceAppPointDistance");C(this,"forwardFriction");C(this,"sidewaysFriction");C(this,"suspensionExpansionLimited");C(this,"motorTorque");C(this,"brakeTorque");C(this,"steerAngle");C(this,"enabled");C(this,"layer");C(this,"mask");C(this,"sprungMass");C(this,"rotationSpeed");C(this,"rpm");C(this,"isGrounded");this.center=L.center??Ft.zero,this.rotation=L.rotation??Be.identity,this.radius=L.radius??.5,this.mesh=L.mesh,this.mass=L.mass??20,this.wheelDampingRate=L.wheelDampingRate??.25,this.suspensionDistance=L.suspensionDistance??.3,this.suspensionSpring={spring:35e3,damper:4500,targetPosition:.5,...L.suspensionSpring},this.forceAppPointDistance=L.forceAppPointDistance??0,this.forwardFriction={extremumSlip:.4,extremumValue:1,asymptoteSlip:.8,asymptoteValue:.5,stiffness:1,...L.forwardFriction},this.sidewaysFriction={extremumSlip:.2,extremumValue:1,asymptoteSlip:.5,asymptoteValue:.75,stiffness:1,...L.sidewaysFriction},this.suspensionExpansionLimited=L.suspensionExpansionLimited??!1,this.motorTorque=L.motorTorque??0,this.brakeTorque=L.brakeTorque??0,this.steerAngle=L.steerAngle??0,this.enabled=L.enabled??!0,this.layer=L.layer??1,this.mask=L.mask??-1,this.sprungMass=L.sprungMass??0,this.rotationSpeed=L.rotationSpeed??0,this.rpm=this.rotationSpeed/6,this.isGrounded=!1}groundHit(){throw this.unbound("groundHit()")}worldPose(){throw this.unbound("worldPose()")}configureVehicleSubsteps(L,j,J){throw qe("Physics3D.WheelCollider.configureVehicleSubsteps(...)")}resetSprungMasses(){throw qe("Physics3D.WheelCollider.resetSprungMasses()")}unbound(L){return new ot("PWB0015",`This wheel is defineEntity's description of one, which is nowhere, so ${L} has no answer. Ask a car's own: car.frontLeft.`+L)}}i.WheelCollider=c;class l{}i.Touched=l;class h{}i.Parted=h;class u{}i.Hit=u;class f{}i.JointBroke=f;function d(F,L,j){throw qe("Physics3D.raycast(...)")}i.raycast=d;function g(F,L,j){throw qe("Physics3D.raycastAll(...)")}i.raycastAll=g;function v(F,L,j,J){throw qe("Physics3D.cast(...)")}i.cast=v;function p(F,L,j,J){throw qe("Physics3D.castAll(...)")}i.castAll=p;function m(F,L,j){throw qe("Physics3D.overlap(...)")}i.overlap=m;function x(F){throw qe("Physics3D.inside(...)")}i.inside=x;function _(F,L,j){throw qe("Physics3D.distanceJoint(...)")}i.distanceJoint=_;function y(F,L,j){throw qe("Physics3D.hingeJoint(...)")}i.hingeJoint=y;function E(F,L,j){throw qe("Physics3D.sliderJoint(...)")}i.sliderJoint=E;function b(F,L,j){throw qe("Physics3D.ballJoint(...)")}i.ballJoint=b;function S(F,L,j){throw qe("Physics3D.fixedJoint(...)")}i.fixedJoint=S;function T(F,L,j){throw qe("Physics3D.wheelJoint(...)")}i.wheelJoint=T;function M(F,L,j){throw qe("Physics3D.ignoreCollision(...)")}i.ignoreCollision=M})(vu||(vu={}));const xp={layer:["category",1],mask:["mask",-1],group:["group",0]},Lb={force:["force",Ft.zero],torque:["torque",Ft.zero],sleepSpeed:["sleepSpeed",.05],enabled:["enabled",!0],sleeping:["sleeping",!0],lockPositionX:["lockPositionX",!1],lockPositionY:["lockPositionY",!1],lockPositionZ:["lockPositionZ",!1],lockRotationX:["lockRotationX",!1],lockRotationY:["lockRotationY",!1],lockRotationZ:["lockRotationZ",!1]},Um={"Box3D.Body":[{component:"Box3D.CollisionFilter",members:xp},{component:"Box3D.BodySettings",members:Lb}],"Box2D.Body":[{component:"Box2D.CollisionFilter",members:xp}],"Box3D.CharacterController":[{component:"Box3D.Capsule",members:{radius:["radius",.5],height:["height",2],offset:["offset",Ft.zero]}}]};function Nb(i){return[i,...(Um[i]??[]).map(t=>t.component)]}const Mp=new WeakMap;function Dm(i,t,e){const n=i.valuesByName(t,e);if(!n)return e.endsWith("D.Body")?Object.freeze({}):void 0;const s=Um[e];if(!s&&!("sensor"in n))return n;let r=Mp.get(n);if(r)return r;const o={...n};typeof o.type=="string"&&(o.type=o.type.toLowerCase()),"sensor"in n&&(o.trigger=n.sensor),"collisionFlags"in n&&(o.isGrounded=(Number(n.collisionFlags)&4)!==0);for(const{component:a,members:c}of s??[]){const l=i.valuesByName(t,a);for(const[h,[u,f]]of Object.entries(c)){const d=l?l[u]:f;o[h]=typeof d=="bigint"?Number(d):d}}return Mp.set(n,r=Object.freeze(o)),r}function Ob(i,t,e,n){var o;i.valuesByName(t,n);const s=(o=i.valuesByName(t,e))==null?void 0:o.of;if(!s)return;if(n!==_c)return Dm(i,s,n);let r=wp.get(s);return r||(r=Object.create(zb,{[Ar]:{value:{host:i,car:t,part:s,kept:e}}}),wp.set(s,r)),r}const _c="Box3D.Wheel",Ar=Symbol("purr.wheel"),wp=new WeakMap,Fb={center:i=>i.center,rotation:i=>i.rotation,radius:i=>i.radius,mass:i=>i.mass,wheelDampingRate:i=>i.dampingRate,suspensionDistance:i=>i.suspensionDistance,suspensionSpring:i=>Object.freeze({spring:i.spring,damper:i.damper,targetPosition:i.targetPosition}),forceAppPointDistance:i=>i.forceAppPointDistance,forwardFriction:i=>i.forwardFriction,sidewaysFriction:i=>i.sidewaysFriction,suspensionExpansionLimited:i=>i.expansionLimited,motorTorque:i=>i.motorTorque,brakeTorque:i=>i.brakeTorque,steerAngle:i=>i.steerAngle,enabled:i=>i.enabled,layer:i=>Number(i.category),mask:i=>Number(i.mask),sprungMass:i=>i.sprungMass,rotationSpeed:i=>Number(i.spin)*(180/Math.PI),rpm:i=>Number(i.spin)*9.549296,isGrounded:i=>i.grounded},zb=Object.create(vu.WheelCollider.prototype,{...Object.fromEntries(Object.entries(Fb).map(([i,t])=>[i,{enumerable:!0,get(){const{host:e,part:n}=this[Ar],s=e.valuesByName(n,_c);return s&&t(s)},set(){const{kept:e}=this[Ar];throw new ot("PWB0015",`The page can't set ${e.slice(e.indexOf("_")+1)}.${i}: the wheel is the match's. Change it in a @simulate or @command method that asks for the wheel.`)}}])),mesh:{enumerable:!0,get(){const{host:i,car:t,kept:e}=this[Ar];for(const{def:n,info:s}of $s){const r=s.slots.find(o=>o.part===e);if(r&&i.matchesGame(s.game)&&i.valuesByName(t,s.component.name))return n.components[r.key].mesh}}},groundHit:{value(){var a;const{host:i,part:t}=this[Ar];i.valuesByName(t,"Box3D.Part");const e=i.valuesByName(t,_c),n=e!=null&&e.grounded?e.ground:null;if(!e||!n)return null;const s=e.normal,r=e.forward,o=(a=i.valuesByName(df(n)??n,"Box3D.Part"))==null?void 0:a.of;return Object.freeze({entity:o??n,part:n,point:e.point,normal:s,forwardDir:r,sidewaysDir:s.cross(r),force:e.force,forwardSlip:e.forwardSlip,sidewaysSlip:e.sidewaysSlip})}},worldPose:{value(){const{host:i,car:t,part:e}=this[Ar],n=i.valuesByName(e,_c),s=i.positionOf(t),r=i.rotationOf(t);if(!n||!s||!r)return{position:Ft.zero,rotation:Be.identity};const o=n.center.add(n.rotation.rotate(Ft.up).scale(Bb(n))),a=Number(n.steerAngle)*(Math.PI/360),c=n.turned.angle/2,l=new Be(0,Math.sin(a),0,Math.cos(a)).mul(new Be(Math.sin(c),0,0,Math.cos(c)));return{position:s.add(r.rotate(o)),rotation:r.mul(n.rotation).mul(l)}}}});function Bb(i){const t=Math.min(Math.max(Number(i.targetPosition),0),1);return Number(i.compression)-Number(i.suspensionDistance)*(1-t)}class Vr{constructor(t,e,n){C(this,"accepted");C(this,"account");C(this,"message");this.accepted=t,this.account=e,this.message=n}static accept(t){if(typeof t!="string"||!t)throw new ot("PWB0017",`AuthenticationResult.accept needs the player's account, like a login ID, not ${se(t)}. If the check found no one, return AuthenticationResult.deny("why")`);return new Vr(!0,t,"")}static deny(t){return new Vr(!1,"",String(t??""))}}const yc=new WeakMap;function kb(i,t){const e=yc.get(i);e&&!yc.has(t)&&yc.set(t,e)}function Vb(i){var t;return((t=yc.get(i))==null?void 0:t())??null}const Hb="The host couldn't check this player. Try again.";async function Gb(i,t,e){let n;try{n=JSON.parse(t)}catch{return Vr.deny("The server couldn't read this player's login data.")}try{const s=await i.validateClientPayload(n);if(s instanceof Vr)return s;throw new ot("PWB0017",`${i.constructor.name}.validateClientPayload must return AuthenticationResult.accept(account) or AuthenticationResult.deny("why"), not ${se(s)}`)}catch(s){return console.error(s),Vr.deny(e)}}class Wb{constructor(t,e){C(this,"authenticator");C(this,"page");C(this,"answers",[]);C(this,"proof",0);this.authenticator=t,this.page=e;const n=e.exports();if(!(n!=null&&n.purr_page_authenticates))throw new ot("PWB0003","this build of the game can't check who joins. Build it again with this version's purr (purr web)");n.purr_page_authenticates(1)}frame(){const t=this.page.exports(),e=this.page.memory();if(!(!t||!e)){t.purr_page_proof_wanted()&&this.prove(++this.proof);for(let n=t.purr_page_check_next();n;n=t.purr_page_check_next()){const s=t.purr_page_check_proof(),r=new Uint8Array(e.buffer).slice(s,s+t.purr_page_check_size());this.check(n,new TextDecoder().decode(r))}for(const n of this.answers.splice(0))n(t)}}async prove(t){let e;try{const n=await this.authenticator.getClientPayload(),s=JSON.stringify(n);if(s===void 0)throw new ot("PWB0017",`${this.authenticator.constructor.name}.getClientPayload must return proof of who the player is (text, a number, or an object of those), not ${se(n)}`);e=r=>this.handed(s,r,(o,a)=>r.purr_page_prove(o,a))}catch(n){console.error(n);const s=n instanceof Error&&n.message?n.message:String(n);e=r=>this.handed(s,r,o=>r.purr_page_prove_failed(o))}t===this.proof&&this.answers.push(e)}async check(t,e){const n=await Gb(this.authenticator,e,Hb);this.answers.push(s=>this.handed(n.accepted?n.account:n.message,s,(r,o)=>n.accepted?s.purr_page_check_answer(t,r,o,0):s.purr_page_check_answer(t,0,0,r)))}handed(t,e,n){const s=new TextEncoder().encode(t),r=e.purr_page_buffer(s.length+1),o=new Uint8Array(this.page.memory().buffer,r,s.length+1);o.set(s),o[s.length]=0,n(r,s.length)}}class $b{constructor(){C(this,"lines",[])}heard(t){this.lines.push(t),this.lines.length>64&&this.lines.splice(0,32)}all(){return this.lines}}const Xb=8;function bp(i,t,e,n){const s=[...t],r=i instanceof Error&&i.stack||String(i);n===void 0&&s.length&&s[s.length-1]===`purr: ${r}`&&s.pop();let o=s.length;for(;o>0&&/^\s/.test(s[o-1]);)o--;let a;o>0&&s[o-1].startsWith("purr: ")?(o--,a=[s[o].slice(6),...s.slice(o+1)].join(`
`)):(o=s.length,a=n!==void 0?`it ended with exit code ${n}`:i instanceof Error?i.message==="unreachable"?"it stopped without a reason (wasm trap `unreachable`)":i.name==="RuntimeError"?`the browser stopped it: ${i.message}`:i.message:String(i));const c=s.slice(Math.max(0,o-Xb),o);let l=n===void 0&&e?qb(r,e):null;const h=/^assertion failed at (.+):(\d+): /.exec(a);!(l!=null&&l.length)&&h&&(l=[{file:h[1],line:Number(h[2]),column:0}]);const u=l==null?void 0:l[0],f=v=>`${v.file}:${v.line}${v.column?`:${v.column}`:""}`,d=u&&a.includes(`${u.file}:${u.line}`);let g=n===void 0?`the game's program failed${u&&!d?` at ${f(u)}`:""}: ${Sp(a)}`:`the game's program ended: ${Sp(a)}`;return l&&l.length>1&&(g+=`
Called from ${l.slice(1,4).map(f).join(", from ")}.`),c.length&&(g+=`
What it printed last:
${c.map(v=>`  ${v}`).join(`
`)}`),g+=`
`+(u?`Fix ${u.file.replace(/^.*[\\/]/,"")}:${u.line}, then build again and reload the page.`:n!==void 0?"Call Simulation.load to start again.":e&&!jb(e)?"Build without --distribution to see which line it stopped at.":"It stopped outside the game's own code. Call Simulation.load to start again."),{message:g,...u?{at:u,trace:l}:{},reason:a,output:c}}function Sp(i){return i.replace(/\n/g,`
  `)}function jb(i){return WebAssembly.Module.customSections(i.module,".debug_line").length>0}function qb(i,t){const e=[];for(const r of i.matchAll(/wasm-function\[\d+\]:0x([0-9a-f]+)/gi)){const o=parseInt(r[1],16)-t.code;o>=0&&e.push(o)}if(!e.length)return[];const n=Yb(t,e),s=[];for(const r of n){if(!r||!/\.purr$/i.test(r.file))continue;const o=s[s.length-1];(!o||o.file!==r.file||o.line!==r.line||o.column!==r.column)&&s.push(r)}return s}function Yb(i,t){const e=E=>WebAssembly.Module.customSections(i.module,E),[n]=e(".debug_line"),s=t.map(()=>null);if(!n)return s;const r=E=>{const[b]=e(E);return b?new Uint8Array(b):null},o=r(".debug_str"),a=r(".debug_line_str"),c=new Uint8Array(n),l=new DataView(n),h=new TextDecoder;let u=0;const f=()=>c[u++],d=()=>(u+=2,l.getUint16(u-2,!0)),g=()=>(u+=4,l.getUint32(u-4,!0)),v=()=>(u+=8,l.getUint32(u-8,!0)+l.getUint32(u-4,!0)*2**32),p=()=>{let E=0,b=1,S;do S=f(),E+=(S&127)*b,b*=128;while(S&128);return E},m=()=>{let E=0,b=1,S;do S=f(),E+=(S&127)*b,b*=128;while(S&128);return S&64?E-b:E},x=(E,b)=>{if(!E)return"";let S=b;for(;S<E.length&&E[S];)S++;return h.decode(E.subarray(b,S))},_=()=>{const E=x(c,u);return u+=new TextEncoder().encode(E).length+1,E},y=(E,b)=>!E||/^([a-z]:)?[\\/]/i.test(b)?b:`${E.replace(/[\\/]$/,"")}/${b}`;for(;u<c.length;){let E=g(),b=4;E===4294967295&&(E=v(),b=8);const S=u+E,T=d();let M=4;T>=5&&(M=f(),f());const w=b===8?v():g(),A=u+w,U=f();T>=4&&f(),f();const N=f()<<24>>24,z=f(),k=f(),V=[0];for(let $=1;$<k;$++)V.push(f());const B=[];if(T>=5){const $=it=>{switch(it){case 8:return _();case 14:return x(o,b===8?v():g());case 31:return x(a,b===8?v():g());case 11:return f();case 5:return d();case 6:return g();case 7:return v();case 15:return p();case 30:return u+=16,0;case 9:return u+=p(),0;default:throw new Error(`a line table's form ${it}`)}},Q=()=>{const it=[];for(let wt=f();wt>0;wt--)it.push([p(),p()]);const Tt=[];for(let wt=p();wt>0;wt--){let Lt="",Ot=0;for(const[Z,at]of it){const O=$(at);Z===1?Lt=String(O):Z===2&&(Ot=Number(O))}Tt.push({path:Lt,dir:Ot})}return Tt},dt=Q().map(it=>it.path);for(const it of Q())B.push(y(dt[it.dir]??"",it.path))}else{const $=[""];for(let Q=_();Q;Q=_())$.push(Q);B.push("");for(let Q=_();Q;Q=_()){const dt=p();p(),p(),B.push(y($[dt]??"",Q))}}u=A;let F=0,L=1,j=1,J=0,nt=null;const vt=()=>{if(nt)for(let $=0;$<t.length;$++){const Q=t[$];nt.address<=Q&&Q<F&&(s[$]=nt.line?{file:B[nt.file]??"",line:nt.line,column:nt.column}:null)}nt={address:F,file:L,line:j,column:J}};for(;u<S;){const $=f();if($>=k){const Q=$-k;F+=Math.floor(Q/z)*U,j+=N+Q%z,vt()}else if($===0){const Q=p(),dt=u+Q,it=f();it===1?(vt(),nt=null,F=0,L=1,j=1,J=0):it===2?F=M===8?v():g():it===3&&B.push(_()),u=dt}else if($===1)vt();else if($===2)F+=p()*U;else if($===3)j+=m();else if($===4)L=p();else if($===5)J=p();else if($===8)F+=Math.floor((255-k)/z)*U;else if($===9)F+=d();else for(let Q=V[$]??0;Q>0;Q--)p()}u=S}return s}function Jb(i){typeof window>"u"||typeof CustomEvent>"u"||window.dispatchEvent(new CustomEvent("purr:failure",{detail:i}))}const Zb=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(i=>`Key${i}`),..."0123456789".split("").map(i=>`Digit${i}`),"Space","Enter","Escape","Tab","Backspace","Insert","Delete","Home","End","PageUp","PageDown","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","CapsLock","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","Minus","Equal","BracketLeft","BracketRight","Backslash","Semicolon","Quote","Comma","Period","Slash","Backquote",..."0123456789".split("").map(i=>`Numpad${i}`),"NumpadEnter","NumpadAdd","NumpadSubtract","NumpadMultiply","NumpadDivide","NumpadDecimal"],Kb=new Map(Zb.map((i,t)=>[i,t])),Ep=[0,2,1,3,4],Qb=[0,1,2,3,4,5,10,11,9,8,12,13,14,15],Tp=724,tS=32,eS=32,nS=0,iS=1,sS=2,rS=3;function oS(i){const t=i.target;return!t||typeof t.tagName!="string"?!1:t.isContentEditable||t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"}class aS{constructor(t,e){C(this,"target");C(this,"canvas");C(this,"captured",!1);C(this,"keys",new Uint8Array(16));C(this,"presses",new Uint8Array(17));C(this,"mouseX",0);C(this,"mouseY",0);C(this,"wheelX",0);C(this,"wheelY",0);C(this,"movedX",0);C(this,"movedY",0);C(this,"mouseButtons",0);C(this,"text",[]);C(this,"touches",[]);C(this,"touchscreen",typeof navigator<"u"&&navigator.maxTouchPoints>0);C(this,"listening",[]);this.target=t,this.canvas=e;const n=e??t,s=(o,a,c)=>{const l=c;o.addEventListener(a,l,{passive:!0}),this.listening.push([o,a,l])};s(t,"keydown",o=>{if(!oS(o)&&(this.key(o.code,!0),o.key.length&&[...o.key].length===1&&!o.ctrlKey&&!o.metaKey)){const a=o.key.codePointAt(0);a!==void 0&&this.text.length<tS&&this.text.push(a)}}),s(t,"keyup",o=>this.key(o.code,!1)),s(t,"blur",()=>{this.keys.fill(0),this.presses.fill(0),this.mouseButtons=0}),s(t,"mousemove",o=>{[this.mouseX,this.mouseY]=this.place(o.clientX,o.clientY),this.movedX+=o.movementX,this.movedY+=o.movementY}),s(n,"mousedown",o=>{const a=Ep[o.button];a!==void 0&&(this.mouseButtons&1<<a||(this.presses[16]|=1<<a),this.mouseButtons|=1<<a)}),s(t,"mouseup",o=>{const a=Ep[o.button];a!==void 0&&(this.mouseButtons&=~(1<<a))}),s(n,"wheel",o=>{const a=o.deltaMode===1?1:o.deltaMode===2?3:.01;this.wheelX+=o.deltaX*a,this.wheelY-=o.deltaY*a});const r=o=>a=>{for(const c of Array.from(a.changedTouches)){const[l,h]=this.place(c.clientX,c.clientY);this.touches.length<eS&&this.touches.push({phase:o,source:c.identifier,x:l,y:h})}};s(n,"touchstart",r(nS)),s(n,"touchmove",r(iS)),s(n,"touchend",r(sS)),s(n,"touchcancel",r(rS))}set capturing(t){this.captured=t,this.keys.fill(0),this.presses.fill(0),this.mouseButtons=0,this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.text.length=this.touches.length=0}size(){return this.canvas?[this.canvas.clientWidth,this.canvas.clientHeight]:[this.target.innerWidth,this.target.innerHeight]}place(t,e){if(!this.canvas)return[t,e];const n=this.canvas.getBoundingClientRect();return[t-n.left,e-n.top]}key(t,e){const n=Kb.get(t);n!==void 0&&(e?(this.keys[n>>3]&1<<(n&7)||(this.presses[n>>3]|=1<<(n&7)),this.keys[n>>3]|=1<<(n&7)):this.keys[n>>3]&=~(1<<(n&7)))}write(t,e,n){var c,l;const s=new DataView(t,e,Tp);if(new Uint8Array(t,e,Tp).fill(0),this.captured)return;const r=new Uint8Array(t,e,16);for(let h=0;h<this.presses.length;h++){const u=this.presses[h];h<16&&(r[h]=this.keys[h]|u);for(let f=u;f;f&=f-1)n(h*8+31-Math.clz32(f&-f))}s.setFloat32(16,this.mouseX,!0),s.setFloat32(20,this.mouseY,!0),s.setFloat32(24,this.wheelX,!0),s.setFloat32(28,this.wheelY,!0),s.setFloat32(32,this.movedX,!0),s.setFloat32(36,this.movedY,!0),s.setUint32(40,this.mouseButtons|this.presses[16],!0),s.setUint8(44,this.target.document.pointerLockElement?1:0),s.setUint8(46,this.touchscreen?1:0);const o=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],a=Array.from(o).find(h=>h&&h.connected&&h.mapping==="standard")??null;if(a){s.setUint8(45,1),s.setFloat32(48,a.axes[0]??0,!0),s.setFloat32(52,a.axes[1]??0,!0),s.setFloat32(56,a.axes[2]??0,!0),s.setFloat32(60,a.axes[3]??0,!0),s.setFloat32(64,((c=a.buttons[6])==null?void 0:c.value)??0,!0),s.setFloat32(68,((l=a.buttons[7])==null?void 0:l.value)??0,!0);let h=0;Qb.forEach((u,f)=>{var d;(d=a.buttons[u])!=null&&d.pressed&&(h|=1<<f)}),s.setUint32(72,h,!0)}s.setUint32(76,this.text.length,!0),this.text.forEach((h,u)=>s.setUint32(80+u*4,h,!0)),s.setUint32(208,this.touches.length,!0),this.touches.forEach((h,u)=>{const f=212+u*16;s.setUint32(f,h.phase,!0),s.setUint32(f+4,h.source,!0),s.setFloat32(f+8,h.x,!0),s.setFloat32(f+12,h.y,!0)}),this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.presses.fill(0),this.text.length=0,this.touches.length=0}close(){for(const[t,e,n]of this.listening)t.removeEventListener(e,n);this.listening.length=0}}const Ap=1447315796,Za=6,Co=48,_u=32,eh=24,cS=4294967295,Ci=_u/4,Cp=4,lS=6,hS=7,uS=44,fS=20,yu=1,Rp=4,dS=1,ri={Component:1,Singleton:2,ComponentLocal:3,SingletonLocal:4,Strings:5,Events:6};var Hs;class Vs{constructor(t,e,n){C(this,"local");C(this,"words");C(this,"row",0);C(this,"isOwner",!1);C(this,"alive",!0);C(this,"born",0);C(this,"parent",null);C(this,"pageGen",0);C(this,"pageObj");C(this,"shown");Of(this,Hs);this.local=t,this.words=e,Ff(this,Hs,n)}get localPosition(){var t;return((t=pa(this,Hs))==null?void 0:t.localPositionOf(this))??Ft.zero}get localRotation(){var t;return((t=pa(this,Hs))==null?void 0:t.localRotationOf(this))??Be.identity}get localScale(){var t;return((t=pa(this,Hs))==null?void 0:t.localScaleOf(this))??Ft.one}setParent(){throw new ot("PWB0015","setParent only works in simulated code. Send a @command from the page instead.")}}Hs=new WeakMap;class nh{constructor(){C(this,"byLineage",new Map)}add(t){const e=ih(t.words[2]),n=this.byLineage.get(e);n===void 0?this.byLineage.set(e,t):Array.isArray(n)?n.push(t):this.byLineage.set(e,[n,t])}remove(t){const e=ih(t.words[2]),n=this.byLineage.get(e);if(n===t)this.byLineage.delete(e);else if(Array.isArray(n)){const s=n.indexOf(t);s>=0&&n.splice(s,1),n.length===1&&this.byLineage.set(e,n[0])}}get(t,e,n,s){const r=this.byLineage.get(ih(n));if(r!==void 0){if(!Array.isArray(r))return Pp(r,t,e,n,s)?r:void 0;for(let o=0;o<r.length;o++)if(Pp(r[o],t,e,n,s))return r[o]}}get size(){return this.byLineage.size}clear(){this.byLineage.clear()}}const ih=i=>i&1073741823;function Pp(i,t,e,n,s){const r=i.words;return r[2]===n&&r[3]===s&&r[0]===t&&r[1]===e}const pS=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function Up(i,t,e){const n=i.byteOffset+t;if(pS&&(n&3)===0)return new Uint32Array(i.buffer,n,e);const s=new Uint32Array(e);for(let r=0;r<e;r++)s[r]=i.getUint32(t+r*4,!0);return s}function Dp(i,t,e){let n=0;for(;n<e&&i[n]===t[n];)n++;return n}function Ip(i,t){if(i.length>=t)return i;const e=new Uint32Array(Math.max(t,i.length*2));return e.set(i),e}class mS{constructor(t,e,n){C(this,"type");C(this,"verified");C(this,"at");C(this,"entity");this.type=t,this.verified=e,this.at=n}moved(t){this.at=t}get value(){return this.at+xu}target(t){if(this.entity===void 0){const e=t.view,n=this.at+16;this.entity=t.heardEntity(e.getUint32(n,!0),e.getUint32(n+4,!0),e.getUint32(n+8,!0),e.getUint32(n+12,!0))}return this.entity}}const xu=40;class Im{constructor(t){C(this,"host");C(this,"frame",0);C(this,"versions",0);C(this,"lastRead",[]);C(this,"view",null);C(this,"held",!1);C(this,"header",null);C(this,"entities",[]);C(this,"sections",new Map);C(this,"sectionByType",[]);C(this,"localSections",new Map);C(this,"strings",-1);C(this,"stringsCount",0);C(this,"stringsEntries",0);C(this,"stringsData",0);C(this,"heard",[]);C(this,"match",new nh);C(this,"own",new nh);C(this,"entitiesStamp",0);C(this,"rows",new Uint32Array(0));C(this,"before",[]);C(this,"arrangement",0);C(this,"typeRows",[]);C(this,"localTypeRows",[]);C(this,"gone",[]);C(this,"fresh",[]);C(this,"past",new nh);this.host=t}hold(t){if(this.gone.length=0,this.fresh.length=0,this.heard.length=0,this.held=t&&this.view!==null,this.forget(),this.held){const{buffer:e,byteOffset:n,byteLength:s}=this.view;this.view=new DataView(new Uint8Array(e,n,s).slice().buffer);return}this.view=null,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0}forget(){this.entitiesStamp=0,this.lastRead.length=0;for(const t of[...this.typeRows,...this.localTypeRows])t&&(t.stamp=0);for(const t of this.sections.values())t.version=++this.versions,t.cached=null}parse(t,e,n){if(this.frame++,this.held=!1,this.gone.length=0,this.fresh.length=0,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.heard.length=0,this.past.size&&this.past.clear(),!e||n<Co){if(this.view=null,this.header=null,this.entitiesStamp=0,this.entities.length){this.arrangement++;for(const c of this.entities)this.retire(c);this.entities.length=0}return null}const s=new DataView(t,e,n);if(s.getUint32(0,!0)!==Ap||s.getUint32(4,!0)!==Za)return`game.js and the game program are from different builds (view packet version ${s.getUint32(4,!0)}, expected ${Za}). Build the game again with the purr this package came with.`;this.view=s,this.header={gameHash:s.getBigUint64(8,!0),inMatch:(s.getUint32(20,!0)&yu)!==0,tick:s.getUint32(24,!0),alpha:s.getFloat32(32,!0)};const r=s.getUint32(36,!0),o=s.getUint32(40,!0),a=s.getUint32(uS,!0);return(!a||a!==this.entitiesStamp)&&this.readEntities(s,r),this.entitiesStamp=a,this.readSections(s,Co+r*_u,o,n),null}reread(t,e,n){if(!e||n<Co||!this.view)return this.parse(t,e,n);const s=new DataView(t,e,n);if(s.getUint32(0,!0)!==Ap||s.getUint32(4,!0)!==Za)return`game.js and the game program are from different builds (view packet version ${s.getUint32(4,!0)}, expected ${Za}). Build the game again with the purr this package came with.`;const r=s.getUint32(36,!0),o=s.getUint32(40,!0),a=s.getBigUint64(8,!0);return r!==this.entities.length||this.header&&this.header.gameHash!==a?this.parse(t,e,n):(this.view=s,this.header={gameHash:a,inMatch:(s.getUint32(20,!0)&yu)!==0,tick:s.getUint32(24,!0),alpha:s.getFloat32(32,!0)},this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.readSections(s,Co+r*_u,o,n),null)}readSections(t,e,n,s){let r=0,o=e;for(let a=0;a<n&&o+eh<=s;a++){o=o+7&-8;const c=t.getUint32(o,!0),l=t.getUint32(o+4,!0),h=t.getUint32(o+8,!0),u=t.getUint32(o+12,!0),f=t.getUint32(o+16,!0),d=o+eh;if(c===ri.Component||c===ri.ComponentLocal){const g=d+h*4+7&-8,v=t.getUint32(o+fS,!0),p=c===ri.Component?this.versionOf(l,v):++this.versions,m={kind:c,type:l,count:h,stride:u,rows:d,values:g,stamp:v,version:p,known:null,cached:null};c===ri.Component?(this.sections.set(l,m),this.sectionByType[l]=m):this.localSections.set(l,m)}else if(c===ri.Singleton||c===ri.SingletonLocal){const g={kind:c,type:l,count:1,stride:u,rows:0,values:d,stamp:0,version:++this.versions,known:null,cached:null};c===ri.Singleton?(this.sections.set(l,g),this.sectionByType[l]=g):this.localSections.set(l,g)}else c===ri.Strings?(this.strings=o,this.stringsCount=h,this.stringsEntries=d,this.stringsData=d+h*8):c===ri.Events&&(r=this.readHeard(t,d,h,f));o=d+f}this.heard.length=r}versionOf(t,e){var s;const n=(s=this.lastRead)[t]??(s[t]={stamp:0,version:0,arrangement:0});return(!e||e!==n.stamp||n.arrangement!==this.arrangement)&&(n.version=++this.versions),n.stamp=e,n.arrangement=this.arrangement,n.version}readHeard(t,e,n,s){let r=0,o=0;for(;o<n&&r+xu<=s;o++){const a=t.getUint32(e+r,!0);if(a<xu||(a&7)!==0||r+a>s)break;const c=e+r;o<this.heard.length?this.heard[o].moved(c):this.heard.push(new mS(t.getUint32(c+4,!0),(t.getUint32(c+8,!0)&2)!==0,c)),r+=a}return o}readEntities(t,e){const n=Up(t,Co,e*Ci),s=this.entities,r=this.rows,o=s.length,a=Math.min(e,o),c=Math.floor(Dp(n,r,a*Ci)/Ci);if(c===e&&e===o)return;this.arrangement++;const l=this.before,h=o-c;for(let f=0;f<h;f++)l[f]=s[c+f];s.length=e;let u=0;for(let f=c;f<e;f++){const d=f*Ci,g=n[d],v=n[d+1],p=n[d+2],m=n[d+3],x=n[d+Cp],_=n[d+hS],y=(x&Rp)!==0,E=f+u,b=E*Ci;let S;E>=c&&E<o&&r[b]===g&&r[b+1]===v&&r[b+2]===p&&r[b+3]===m&&((r[b+Cp]^x)&Rp)===0?S=l[E-c]:(S=(y?this.own:this.match).get(g,v,p,m),S?u=S.row-f:(S=this.meet(new Vs(y,[g,v,p,m],this.host)),u--)),S.born&&_&&S.born!==_&&(this.retire(S),S=this.meet(new Vs(y,S.words,this.host))),S.born=_||S.born,S.row=f,S.isOwner=(x&dS)!==0,S.parent=null,s[f]=S}for(let f=0;f<h;f++){const d=l[f];d.alive&&s[d.row]!==d&&this.retire(d),l[f]=void 0}this.rows=Ip(r,e*Ci),this.rows.set(n.subarray(c*Ci),c*Ci);for(let f=0;f<e;f++){const d=n[f*Ci+lS];d!==cS&&(s[f].parent=d<e?s[d]:null)}}meet(t){return(t.local?this.own:this.match).add(t),this.fresh.push(t),t}retire(t){t.alive=!1,t.parent=null,(t.local?this.own:this.match).remove(t),this.gone.push(t)}entityOf(t,e,n,s){return!t&&!e&&!n&&!s?null:this.match.get(t,e,n,s)??null}heardEntity(t,e,n,s){if(!t&&!e&&!n&&!s)return null;const r=this.match.get(t,e,n,s);if(r)return r;const o=this.past;if(!o.size)for(const c of this.gone)c.local||o.add(c);let a=o.get(t,e,n,s);return a||(a=new Vs(!1,[t,e,n,s],this.host),a.alive=!1,o.add(a)),a}entry(t){const e=this.view;if(!t||!e||this.strings<0)return null;const n=e.getUint32(this.strings+8,!0);if(t>n)return null;const s=this.strings+eh,r=e.getUint32(s+(t-1)*8,!0),o=e.getUint32(s+(t-1)*8+4,!0);return{at:s+n*8+r,length:o}}rowsOf(t,e=!1){const n=e?this.localTypeRows:this.typeRows,s=n[t]??(n[t]={rows:new Uint32Array(0),count:0,index:new Int32Array(0),version:0,stamp:0}),r=this.view?e?this.localSections.get(t):this.sectionByType[t]:void 0;if(r!=null&&r.known)return s;const o=(r==null?void 0:r.count)??0,a=this.entities.length;if(r!=null&&r.stamp&&r.stamp===s.stamp&&s.index.length>=a)return r.known=s,s;const c=o?Up(this.view,r.rows,o):null;if(o!==s.count||c&&Dp(c,s.rows,o)!==o||s.index.length<a){s.version++,s.count=o,s.index.length<a&&(s.index=new Int32Array(Math.max(a,s.index.length*2)));const l=s.index.fill(-1);if(c){s.rows=Ip(s.rows,o),s.rows.set(c);for(let h=0;h<o;h++)c[h]<a&&(l[c[h]]=h)}}return s.stamp=(r==null?void 0:r.stamp)??0,r&&(r.known=s),s}entryIndexOf(t,e){return(t.known??this.rowsOf(t.type,t.kind===ri.ComponentLocal)).index[e.row]??-1}valueOf(t,e,n=!1){const s=n?this.localSections.get(t):this.sectionByType[t];if(!s||!this.view||!e.alive)return-1;const r=this.entryIndexOf(s,e);return r<0?-1:s.values+r*s.stride}entitiesWith(t,e){const{rows:n,count:s}=this.rowsOf(t),r=this.entities;let o=0;for(let a=0;a<s;a++){const c=r[n[a]];c&&(e[o++]=c)}return e.length=o,e}}const Bo=["x","y","z","w"],Ri=Object.freeze([]),Lp=Object.freeze({}),sh=new TextDecoder,gS=new TextEncoder,rh=new Uint8Array(4096);function vS(i,t,e){const n=i.buffer;if(typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer){const s=new Uint8Array(n,t,e);return e<=rh.length?(rh.set(s),sh.decode(rh.subarray(0,e))):sh.decode(s.slice())}return sh.decode(new Uint8Array(n,t,e))}const Lm={size:1,isNumber:!1,get:(i,t)=>i.getUint8(t)!==0,set:(i,t,e)=>i.setUint8(t,e?1:0)},Nm={size:8,isNumber:!1,get:(i,t)=>i.getBigInt64(t,!0),set:(i,t,e)=>i.setBigInt64(t,BigInt(e),!0)},Om={size:8,isNumber:!1,get:(i,t)=>i.getBigUint64(t,!0),set:(i,t,e)=>i.setBigUint64(t,BigInt(e),!0)},Fm={size:8,isNumber:!0,get:(i,t)=>i.getFloat64(t,!0),set:(i,t,e)=>i.setFloat64(t,Number(e),!0)},Nc={size:4,isNumber:!0,typed:Float32Array,get:(i,t)=>i.getFloat32(t,!0),set:(i,t,e)=>i.setFloat32(t,Number(e),!0)},zm={size:1,isNumber:!0,get:(i,t)=>i.getInt8(t),set:(i,t,e)=>i.setInt8(t,Number(e))},Bm={size:1,isNumber:!0,get:(i,t)=>i.getUint8(t),set:(i,t,e)=>i.setUint8(t,Number(e))},km={size:2,isNumber:!0,get:(i,t)=>i.getInt16(t,!0),set:(i,t,e)=>i.setInt16(t,Number(e),!0)},Vm={size:2,isNumber:!0,get:(i,t)=>i.getUint16(t,!0),set:(i,t,e)=>i.setUint16(t,Number(e),!0)},Hm={size:4,isNumber:!0,typed:Int32Array,get:(i,t)=>i.getInt32(t,!0),set:(i,t,e)=>i.setInt32(t,Number(e),!0)},Gm={size:4,isNumber:!0,typed:Uint32Array,get:(i,t)=>i.getUint32(t,!0),set:(i,t,e)=>i.setUint32(t,Number(e),!0)},Wm=(i,t,e)=>t.getUint8(e)!==0,_S=(i,t,e)=>t.getBigInt64(e,!0),yS=(i,t,e)=>t.getBigUint64(e,!0),$m=(i,t,e)=>t.getFloat64(e,!0),Xm=(i,t,e)=>t.getFloat32(e,!0),xS=(i,t,e)=>t.getInt8(e),MS=(i,t,e)=>t.getUint8(e),wS=(i,t,e)=>t.getInt16(e,!0),bS=(i,t,e)=>t.getUint16(e,!0),jm=(i,t,e)=>t.getInt32(e,!0),qm=(i,t,e)=>t.getUint32(e,!0),SS=(i,t,e)=>new kr(t.getFloat32(e,!0),t.getFloat32(e+4,!0)),ES=(i,t,e)=>new Ft(t.getFloat32(e,!0),t.getFloat32(e+4,!0),t.getFloat32(e+8,!0)),TS=(i,t,e)=>new Be(t.getFloat32(e,!0),t.getFloat32(e+4,!0),t.getFloat32(e+8,!0),t.getFloat32(e+12,!0)),AS=(i,t,e)=>{const n=t.getUint32(e,!0);if(!n||i.strings<0||n>i.stringsCount)return"";const s=i.stringsEntries+(n-1)*8,r=t.getUint32(s+4,!0);if(!r)return"";const o=t.getUint32(s,!0);return vS(t,t.byteOffset+i.stringsData+o,r)},CS=(i,t,e)=>i.entityOf(t.getUint32(e,!0),t.getUint32(e+4,!0),t.getUint32(e+8,!0),t.getUint32(e+12,!0));function oh(i){if(i===Hm)return jm;if(i===Nc)return Xm;if(i===Gm)return qm;if(i===Lm)return Wm;if(i===Fm)return $m;if(i===Nm)return _S;if(i===Om)return yS;if(i===Bm)return MS;if(i===zm)return xS;if(i===km)return wS;if(i===Vm)return bS;const t=i.get;return(e,n,s)=>t(n,s)}function Fs(i,t,e){const n=t.replace(/[0-9]+$/,"");return i==="bool"||n==="bool"?Lm:i==="long"||n==="long"||n==="ulong"?n==="ulong"?Om:Nm:i==="double"||n==="double"||i==="float"&&e===8?Fm:i==="float"||n==="float"?Nc:i==="byte"||n==="byte"||e===1?n==="sbyte"?zm:Bm:e===2?i==="enum"||n==="ushort"?Vm:km:e===4?n==="uint"||n==="PlayerID"?Gm:Hm:null}function Np(i,t){const e=i.fields.find(n=>n.name===t);if(e&&/^(float|double|int|uint|byte|enum)$/.test(e.kind)){const n=Math.max(1,e.dim),s=Fs(e.kind,e.type,e.size/n);if(s!=null&&s.isNumber&&n*s.size===e.size&&e.offset>=0&&e.offset+e.size<=i.size)return{offset:e.offset,width:n,scalar:s}}throw new ot("PWB0006",`Choose a numeric field or vector of ${i.name} instead of '${t}'. Use sim.get for other values.`)}function Cr(i){const t=i.indexOf("#");return t>=0?i.slice(0,t):i}function Us(i){const t=Cr(i),e=t.indexOf("<");return e>=0&&t.endsWith(">")?t.slice(e+1,-1).trim():t}function Op(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e];if(n==="<")t++;else if(n===">")t--;else if(n===","&&t===0)return[i.slice(0,e).trim(),i.slice(e+1).trim()]}return null}function Ym(i){if(i.kind==="enum"||i.kind==="text"||i.kind==="entity"||i.type==="quaternion")return null;const t=Math.max(1,i.dim);return t>3?null:Fs(i.kind,i.type,i.size/t)}function RS(i,t,e){const n=Ym(e),s=Math.max(1,e.dim);if(!(n!=null&&n.typed)||e.size!==s*4)return!1;const r=new n.typed(i.buffer);if(s===1){for(let o=0;o<t.length;o++){const a=t[o];if(typeof a!="number"||!Number.isFinite(a))return!1;r[o]=a}return!0}for(let o=0;o<t.length;o++){const a=t[o];if(!a||typeof a!="object")return!1;for(let c=0;c<s;c++){const l=a[Bo[c]];if(typeof l!="number"||!Number.isFinite(l))return!1;r[o*s+c]=l}}return!0}var Tn;(function(i){i[i.None=0]="None",i[i.F32=1]="F32",i[i.I32=2]="I32",i[i.U32=3]="U32",i[i.Bool=4]="Bool",i[i.F64=5]="F64"})(Tn||(Tn={}));class PS{constructor(t,e,n,s,r,o){C(this,"type");C(this,"offset");C(this,"plain");C(this,"read");C(this,"copies");C(this,"fresh");C(this,"made",[]);C(this,"versions",new Uint32Array(0));this.type=t,this.offset=e,this.plain=n,this.read=s,this.copies=r,this.fresh=o}of(t,e,n){const s=t.view,r=e.values+n*e.stride+this.offset;switch(this.plain){case Tn.F32:return s.getFloat32(r,!0);case Tn.I32:return s.getInt32(r,!0);case Tn.U32:return s.getUint32(r,!0);case Tn.Bool:return s.getUint8(r)!==0;case Tn.F64:return s.getFloat64(r,!0)}if(this.fresh)return this.read(t,s,r);if(n>=this.versions.length){const a=Math.max(e.count,this.versions.length*2);this.versions=new Uint32Array(a),this.made=new Array(a)}this.versions[n]!==e.version&&(this.made[n]=this.read(t,s,r),this.versions[n]=e.version);const o=this.made[n];return this.copies===0?o:this.copies===1?new Map(o):new Set(o)}}function US(i){return i===Xm?Tn.F32:i===jm?Tn.I32:i===qm?Tn.U32:i===Wm?Tn.Bool:i===$m?Tn.F64:Tn.None}class Ka{constructor(t,e,n,s=!1){C(this,"types");C(this,"enums",new Map);C(this,"flags");C(this,"simulated");C(this,"freeze");C(this,"cloneMaps");C(this,"resolveEntity");C(this,"recordReaders");C(this,"structReaders");C(this,"compilingStructs",new Set);this.types=t;for(const r of e)this.enums.set(r.name,r);this.flags=new Set(n),typeof s=="boolean"?(this.simulated=s,this.freeze=!1,this.cloneMaps=!1,this.resolveEntity=void 0):(this.simulated=s.simulated??!1,this.freeze=s.freeze??!1,this.cloneMaps=s.cloneMaps??!1,this.resolveEntity=s.resolveEntity),this.recordReaders=new Array(t.length),this.structReaders=new Array(t.length)}typescriptEnum(t){return this.simulated&&!t.includes(".")}read(t,e,n){let s=this.recordReaders[e];return s===void 0&&(s=this.compileRecord(e,!1,this.cloneMaps),e>=0&&e<this.recordReaders.length&&(this.recordReaders[e]=s)),s(t,t.view,n)}fieldNames(t){var e;return(((e=this.types[t])==null?void 0:e.fields)??[]).filter(n=>n.kind!=="grid").map(n=>n.name)}field(t,e){var o;const n=(o=this.types[t])==null?void 0:o.fields.find(a=>a.name===e);if(!n||n.kind==="grid")return null;const s=this.compileField(n),r=!this.cloneMaps||n.kind!=="map"?0:Cr(n.type).startsWith("Set<")?2:1;return new PS(t,n.offset,US(s),s,r,!this.freeze)}reader(t,e){var o;const n=(o=this.types[t])==null?void 0:o.fields.find(a=>a.name===e);if(!n||n.kind==="grid")return null;const s=this.compileField(n),r=n.offset;return r?(a,c,l)=>s(a,c,l+r):s}structReader(t){let e=this.structReaders[t];if(e!==void 0)return e;if(this.compilingStructs.has(t))return(n,s,r)=>this.structReaders[t](n,s,r);this.compilingStructs.add(t);try{return e=this.compileRecord(t,this.freeze,!1),t>=0&&t<this.structReaders.length&&(this.structReaders[t]=e),e}finally{this.compilingStructs.delete(t)}}compileRecord(t,e,n){var u;const s=(u=this.types[t])==null?void 0:u.fields;if(!s||s.length===0)return e?()=>Lp:()=>({});const r=[],o=[],a=[],c=[];let l=!1;for(const f of s)if(f.kind!=="grid")if(r.push(f.name),o.push(f.offset),a.push(this.compileField(f)),n&&f.kind==="map"){const d=Cr(f.type).startsWith("Set<");c.push(d?2:1),l=!0}else c.push(0);const h=r.length;if(h===0)return e?()=>Lp:()=>({});if(!l){if(h===1){const f=r[0],d=o[0],g=a[0];return e?(v,p,m)=>{const x={};return x[f]=g(v,p,m+d),Object.freeze(x)}:(v,p,m)=>{const x={};return x[f]=g(v,p,m+d),x}}if(h===2){const f=r[0],d=o[0],g=a[0],v=r[1],p=o[1],m=a[1];return e?(x,_,y)=>{const E={};return E[f]=g(x,_,y+d),E[v]=m(x,_,y+p),Object.freeze(E)}:(x,_,y)=>{const E={};return E[f]=g(x,_,y+d),E[v]=m(x,_,y+p),E}}if(h===3){const f=r[0],d=o[0],g=a[0],v=r[1],p=o[1],m=a[1],x=r[2],_=o[2],y=a[2];return e?(E,b,S)=>{const T={};return T[f]=g(E,b,S+d),T[v]=m(E,b,S+p),T[x]=y(E,b,S+_),Object.freeze(T)}:(E,b,S)=>{const T={};return T[f]=g(E,b,S+d),T[v]=m(E,b,S+p),T[x]=y(E,b,S+_),T}}if(h===4){const f=r[0],d=o[0],g=a[0],v=r[1],p=o[1],m=a[1],x=r[2],_=o[2],y=a[2],E=r[3],b=o[3],S=a[3];return e?(T,M,w)=>{const A={};return A[f]=g(T,M,w+d),A[v]=m(T,M,w+p),A[x]=y(T,M,w+_),A[E]=S(T,M,w+b),Object.freeze(A)}:(T,M,w)=>{const A={};return A[f]=g(T,M,w+d),A[v]=m(T,M,w+p),A[x]=y(T,M,w+_),A[E]=S(T,M,w+b),A}}return e?(f,d,g)=>{const v={};for(let p=0;p<h;p++)v[r[p]]=a[p](f,d,g+o[p]);return Object.freeze(v)}:(f,d,g)=>{const v={};for(let p=0;p<h;p++)v[r[p]]=a[p](f,d,g+o[p]);return v}}return(f,d,g)=>{const v={};for(let p=0;p<h;p++){const m=a[p](f,d,g+o[p]),x=c[p];if(x===1){const _=m;Object.defineProperty(v,r[p],{enumerable:!0,get:()=>new Map(_)})}else if(x===2){const _=m;Object.defineProperty(v,r[p],{enumerable:!0,get:()=>new Set(_)})}else v[r[p]]=m}return e?Object.freeze(v):v}}compileField(t){const e=this.freeze;switch(t.kind){case"struct":return this.structReader(t.ref);case"text":return AS;case"list":{const n=t.element;if(!n)return e?()=>Ri:()=>[];const s=t.ref;if(s>=0){let c;return(l,h,u)=>{const f=h.getUint32(u,!0);if(!f||l.strings<0||f>l.stringsCount)return e?Ri:[];const d=l.stringsEntries+(f-1)*8,g=h.getUint32(d+4,!0),v=Math.floor(g/n);if(!v)return e?Ri:[];const p=l.stringsData+h.getUint32(d,!0),m=c??(c=this.structReader(s)),x=new Array(v);for(let _=0,y=p;_<v;_++,y+=n)x[_]=m(l,h,y);return e?Object.freeze(x):x}}const r=this.elementField(Us(t.type),n),o=Ym(r);if(o){const c=Math.max(1,r.dim),l=o.typed,h=o.get;if(c===1){const u=!!l&&n===4;return(f,d,g)=>{const v=d.getUint32(g,!0);if(!v||f.strings<0||v>f.stringsCount)return e?Ri:[];const p=f.stringsEntries+(v-1)*8,m=d.getUint32(p+4,!0),x=Math.floor(m/n);if(!x)return e?Ri:[];const _=f.stringsData+d.getUint32(p,!0),y=new Array(x),E=d.byteOffset+_;if(u&&(E&3)===0){const b=new l(d.buffer,E,x);for(let S=0;S<x;S++)y[S]=b[S]}else for(let b=0,S=_;b<x;b++,S+=n)y[b]=h(d,S);return e?Object.freeze(y):y}}if(o.isNumber){const u=o.size,f=!!l&&n===c*4;return(d,g,v)=>{const p=g.getUint32(v,!0);if(!p||d.strings<0||p>d.stringsCount)return e?Ri:[];const m=d.stringsEntries+(p-1)*8,x=g.getUint32(m+4,!0),_=Math.floor(x/n);if(!_)return e?Ri:[];const y=d.stringsData+g.getUint32(m,!0),E=new Array(_),b=g.byteOffset+y;if(f&&(b&3)===0){const S=new l(g.buffer,b,_*c);if(c===2)for(let T=0,M=0;T<_;T++,M+=2)E[T]=new kr(S[M],S[M+1]);else for(let T=0,M=0;T<_;T++,M+=3)E[T]=new Ft(S[M],S[M+1],S[M+2])}else if(c===2)for(let S=0,T=y;S<_;S++,T+=n)E[S]=new kr(h(g,T),h(g,T+u));else for(let S=0,T=y;S<_;S++,T+=n)E[S]=new Ft(h(g,T),h(g,T+u),h(g,T+2*u));return e?Object.freeze(E):E}}}const a=this.compileField(r);return(c,l,h)=>{const u=l.getUint32(h,!0);if(!u||c.strings<0||u>c.stringsCount)return e?Ri:[];const f=c.stringsEntries+(u-1)*8,d=l.getUint32(f+4,!0),g=Math.floor(d/n);if(!g)return e?Ri:[];const v=c.stringsData+l.getUint32(f,!0),p=new Array(g);for(let m=0,x=v;m<g;m++,x+=n)p[m]=a(c,l,x);return e?Object.freeze(p):p}}case"map":{const n=Cr(t.type);if(n.startsWith("Set<")&&n.endsWith(">")){const f=this.typeField(Us(n)),d=f.size;if(!d)return()=>new Set;let g;return(v,p,m)=>{const x=new Set,_=p.getUint32(m,!0);if(!_||v.strings<0||_>v.stringsCount)return x;const y=v.stringsEntries+(_-1)*8,E=p.getUint32(y+4,!0);if(E<8)return x;const b=v.stringsData+p.getUint32(y,!0),S=p.getUint32(b,!0);if(!S)return x;const T=g??(g=this.compileField(f)),M=Math.min(S,Math.floor((E-8)/d));for(let w=0,A=b+8;w<M;w++,A+=d)x.add(T(v,p,A));return x}}const r=Op(Us(n));if(!r)return()=>new Map;const o=this.typeField(r[0]),a=this.typeField(r[1]),c=o.size,l=a.size;if(!c||!l)return()=>new Map;let h,u;return(f,d,g)=>{const v=new Map,p=d.getUint32(g,!0);if(!p||f.strings<0||p>f.stringsCount)return v;const m=f.stringsEntries+(p-1)*8,x=d.getUint32(m+4,!0);if(x<8)return v;const _=f.stringsData+d.getUint32(m,!0),y=d.getUint32(_,!0);if(!y)return v;const E=h??(h=this.compileField(o)),b=u??(u=this.compileField(a)),S=y*c+7&-8,T=_+8+S,M=x-8-S,w=M<=0?0:Math.min(y,Math.floor(M/l));for(let A=0,U=_+8,N=T;A<w;A++,U+=c,N+=l)v.set(E(f,d,U),b(f,d,N));return v}}case"entity":{const n=this.resolveEntity;return n?(s,r,o)=>{const a=s.entityOf(r.getUint32(o,!0),r.getUint32(o+4,!0),r.getUint32(o+8,!0),r.getUint32(o+12,!0));return a?n(a):null}:CS}case"enum":{const n=Fs("enum","enum",t.size);if(this.flags.has(t.type)||this.typescriptEnum(t.type))return oh(n);const s=this.enums.get(t.type);if(!s)return oh(n);const r=n.get,o=new Map;for(let a=0;a<s.values.length;a++)o.set(s.values[a],s.members[a]);return(a,c,l)=>{const h=r(c,l);return o.get(h)??h}}default:{if(t.type==="quaternion"&&t.size===16)return TS;const n=Math.max(1,t.dim),s=Fs(t.kind,t.type,t.size/n);if(!s)return()=>{};if(n===1)return oh(s);const r=s.get,o=s.size;if(s.isNumber){if(t.type==="quaternion")return(c,l,h)=>new Be(r(l,h),r(l,h+o),r(l,h+2*o),r(l,h+3*o));if(n===2)return s===Nc?SS:(c,l,h)=>new kr(r(l,h),r(l,h+o));if(n===3)return s===Nc?ES:(c,l,h)=>new Ft(r(l,h),r(l,h+o),r(l,h+2*o))}const a=Math.min(n,4);return(c,l,h)=>{const u={};for(let f=0;f<a;f++)u[Bo[f]]=r(l,h+f*o);return Object.freeze(u)}}}}elementField(t,e){if(/^(List|Map|Set)</.test(t))return this.typeField(t);const n=/[234]$/.test(t)&&!/^u?(short|long)$/.test(t)?Number(t.slice(-1)):1,s=this.enums.has(t)?"enum":t==="string"?"text":t==="Entity"||t.startsWith("Entity<")?"entity":t.replace(/[0-9]+$/,"");return{name:"",type:t,kind:s,dim:n,ref:-1,offset:0,size:e,element:0}}typeField(t){const e=Cr(t);if(e==="string")return{name:"",type:e,kind:"text",dim:1,ref:-1,offset:0,size:8,element:0};if(e==="Entity"||e.startsWith("Entity<"))return{name:"",type:e,kind:"entity",dim:1,ref:-1,offset:0,size:16,element:0};if(e.startsWith("List<")&&e.endsWith(">")){const l=this.typeField(Us(e));return{name:"",type:e,kind:"list",dim:1,ref:l.ref,offset:0,size:8,element:l.size}}if((e.startsWith("Map<")||e.startsWith("Set<"))&&e.endsWith(">"))return{name:"",type:e,kind:"map",dim:1,ref:-1,offset:0,size:32,element:0};const n=this.enums.get(e);if(n)return{name:"",type:e,kind:"enum",dim:1,ref:-1,offset:0,size:n.size,element:0};const s=this.types.findIndex(l=>l.name===e);if(s>=0)return{name:"",type:e,kind:"struct",dim:1,ref:s,offset:0,size:this.types[s].size,element:0};if(e==="quaternion")return{name:"",type:e,kind:"float",dim:4,ref:-1,offset:0,size:16,element:0};const r=/[234]$/.test(e)&&!/^u?(short|long)$/.test(e)?Number(e.slice(-1)):1,o=e.replace(/[0-9]+$/,"");return{name:"",type:e,kind:o==="bool"?"bool":o==="byte"||o==="sbyte"?"byte":o==="long"||o==="ulong"?"long":o==="double"?"double":o==="float"?"float":"int",dim:r,ref:-1,offset:0,size:(o==="bool"||o==="byte"||o==="sbyte"?1:o==="short"||o==="ushort"?2:o==="long"||o==="ulong"||o==="double"?8:4)*r,element:0}}write(t,e,n,s,r){const o=this.types[t],a=new Uint8Array(o.size);if(o.defaults)for(let p=0;p<o.size;p++)a[p]=parseInt(o.defaults.slice(p*2,p*2+2),16)||0;const c=[],l=new DataView(a.buffer),h=new Set(o.fields.map(p=>p.name));for(const p of Object.keys(n))if(!h.has(p))throw new ot("PWB0013",`${e} has no value "${p}". It takes ${[...h].join(", ")||"nothing"}.`);for(const p of o.fields){let m=n[p.name];m===void 0&&p.kind==="text"&&s[p.name]!==void 0&&(m=s[p.name]),m!==void 0&&this.writeField(l,p,p.offset,m,`${e}'s ${(r==null?void 0:r[p.name])??p.name}`,c)}if(!c.length)return a;let u=0;const f=c.map(p=>{const m=u;return u+=p.length+7&-8,m}),d=new Uint8Array(a.length+4+c.length*8+u);d.set(a);const g=new DataView(d.buffer);let v=a.length;return g.setUint32(v,c.length,!0),v+=4,c.forEach((p,m)=>{g.setUint32(v+m*8,f[m],!0),g.setUint32(v+m*8+4,p.length,!0)}),v+=c.length*8,c.forEach((p,m)=>d.set(p,v+f[m])),d}writeInput(t,e,n,s,r){new Uint8Array(r.buffer,r.byteOffset,r.byteLength).fill(0);const o=this.types[t];for(const a in s){const c=o.fields.find(l=>l.name===s[a]);if(!c)throw new ot("PWB0007",`${e}.${a} isn't in the running game. Build the game again and reload the page.`);this.writeField(r,c,c.offset,n[a],`${e}.${a}`,[])}}writeField(t,e,n,s,r,o){const a=c=>new ot("PWB0013",`${r} must be ${c}, not ${se(s)}`);switch(e.kind){case"struct":{if(!s||typeof s!="object")throw a(`an object with ${e.type}'s fields`);const c=this.types[e.ref];for(const l of(c==null?void 0:c.fields)??[]){const h=s[l.name];h!==void 0&&this.writeField(t,l,n+l.offset,h,`${r}.${l.name}`,o)}return}case"text":{if(typeof s!="string")throw a("a string");s.length&&(o.push(gS.encode(s)),t.setUint32(n,o.length,!0));return}case"list":{if(!Array.isArray(s))throw a(`an array (${e.type})`);if(!s.length)return;const c=new Uint8Array(s.length*e.element),l=new DataView(c.buffer),h=e.ref>=0?{...e,kind:"struct",offset:0,size:e.element}:this.elementField(Us(e.type),e.element);(e.ref>=0||!RS(c,s,h))&&s.forEach((u,f)=>this.writeField(l,h,f*e.element,u,`${r}[${f}]`,o)),o.push(c),t.setUint32(n,o.length,!0);return}case"map":{const c=Cr(e.type),l=c.startsWith("Set<");if(!(l?s instanceof Set:s instanceof Map))throw a(`a ${l?"Set":"Map"} (${c})`);const h=s;if(!h.size)return;const u=l?null:Op(Us(c)),f=this.typeField(l?Us(c):(u==null?void 0:u[0])??""),d=u?this.typeField(u[1]):null;if(!f.size||!l&&!(d!=null&&d.size))throw new ot("PWB0013",`${r} is a ${c}, which the page can't send`);const g=h.size*f.size+7&-8,v=new Uint8Array(8+g+(d?h.size*d.size:0)),p=new DataView(v.buffer);p.setUint32(0,h.size,!0);let m=0;for(const[x,_]of h.entries())this.writeField(p,f,8+m*f.size,x,`a key of ${r} (${se(x)})`,o),d&&this.writeField(p,d,8+g+m*d.size,_,`${r}.get(${se(x)})`,o),m++;o.push(v),t.setUint32(n,o.length,!0);return}case"entity":{if(s===null)return;const c=df(s)??s,l=c.words;if(!l||c.local)throw a("an entity from sim.entities or sim.get, or null");l.forEach((h,u)=>t.setUint32(n+u*4,h,!0));return}case"enum":{const c=Fs("enum","enum",e.size);if(this.flags.has(e.type)){if(typeof s!="number")throw a(`a number, because ${e.type} is a flags enum`);c.set(t,n,s);return}if(this.typescriptEnum(e.type)){if(typeof s!="number"||!Number.isInteger(s)||s<-2147483648||s>2147483647)throw a(`a 32-bit integer for ${e.type}`);c.set(t,n,s);return}const l=this.enums.get(e.type),h=l?l.members.indexOf(s):-1;if(!l||h<0)throw a(`one of ${l?l.members.map(u=>JSON.stringify(u)).join(", "):e.type}`);c.set(t,n,l.values[h]);return}default:{const c=e.type==="quaternion"&&e.size===16,l=c?4:Math.max(1,e.dim),h=c?Fs("float","float",4):Fs(e.kind,e.type,e.size/l);if(!h)throw new ot("PWB0013",`${r} is a ${e.type}, which the page can't send`);const u=(f,d,g)=>{const v=typeof h.get(t,d);if(typeof f!==v||v==="number"&&!Number.isFinite(f))throw new ot("PWB0013",`${r}${g} must be a ${v==="bigint"?"bigint":v==="boolean"?"boolean":"finite number"}, not ${se(f)}`);h.set(t,d,f)};if(l===1){u(s,n,"");return}if(!s||typeof s!="object")throw a(`an object with ${Bo.slice(0,l).join(", ")}${l>3?"":`, like a THREE.Vector${l}`}`);for(let f=0;f<l&&f<4;f++)u(s[Bo[f]],n+f*h.size,`.${Bo[f]}`)}}}}const DS=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function IS(i,t,e,n){for(let s=0,r=0;s<n;++s,r+=e)i[3*s]=t[r],i[3*s+1]=t[r+1],i[3*s+2]=t[r+2]}class LS{constructor(t,e,n,s){C(this,"packet");C(this,"type");C(this,"layout");C(this,"refresh");C(this,"frame");this.packet=t,this.type=e,this.layout=n,this.refresh=s,this.frame=t.frame}section(){if(this.refresh(),this.packet.frame!==this.frame)throw new ot("PWB0012","These rows belong to an earlier frame. Call sim.findAll again.");const t=this.packet.sectionByType[this.type];if(t&&(t.stride<this.layout.size||!this.packet.view||t.values+t.count*t.stride>this.packet.view.byteLength))throw new ot("PWB0007","The component rows do not match the game. Rebuild and reload the page.");return t}get count(){var t;return((t=this.section())==null?void 0:t.count)??0}copyTo(t,e){const n=this.section(),{offset:s,width:r,scalar:o}=Np(this.layout,e);if(!n)return 0;const{count:a,stride:c,values:l}=n;if(t.length<a*r)throw new RangeError(`Pass room for ${a*r} numbers to copy ${a} rows of ${e}.`);const h=this.packet.view,u=h.byteOffset+l+s;if(DS&&o.typed===Float32Array&&t instanceof Float32Array&&((u|c)&3)===0){if(c===r*4)return t.set(new Float32Array(h.buffer,u,a*r)),a;if(r===3&&a>0){const d=c/4;return IS(t,new Float32Array(h.buffer,u,(a-1)*d+3),d,a),a}}let f=0;for(let d=0,g=l+s;d<a;d++,g+=c)for(let v=0;v<r;v++)t[f++]=o.get(h,g+v*o.size);return a}read(t){const e=this.section(),n=(e==null?void 0:e.count)??0,s=this.packet,r=this.type,o=s.view;let a=!0;try{t({count:n,field:c=>{const{offset:l,width:h,scalar:u}=Np(this.layout,c);return(f,d=0)=>{if(!a||s.view!==o||s.sectionByType[r]!==e)throw new ot("PWB0012","Read these fields inside read(), before requesting another packet.");if(!Number.isInteger(f)||f<0||f>=n||!Number.isInteger(d)||d<0||d>=h)throw new RangeError(`Choose a row in [0, ${n}) and an axis in [0, ${h}) for ${c}.`);return u.get(o,e.values+f*e.stride+l+d*u.size)}}})}finally{a=!1}}}const NS=["left","timed-out","wrong-build","server-left","failed","ended","kicked","banned","full","closed","denied"],Mu=new Set,OS=384,FS=2,zS=3,BS=Object.freeze({}),Qa="The page's bundle and the game were built from different code. Build the game again (`purr web`, or let the dev server finish), then reload the page without its cache.",kS={position:null,rotation:null,scale:null,body3dPosition:null,body3dRotation:null,body2dPosition:null,body2dAngle:null,owner:null},Fp=new Uint8Array(1);class VS{constructor(){C(this,"page");C(this,"schema");C(this,"boundValues");C(this,"workerOf",new Map);C(this,"works",new Map);C(this,"workPacket",null)}bind(t,e,n){var s;this.page=t,this.schema=e,this.boundValues=n,this.workerOf.clear(),(s=e.workers)==null||s.forEach((r,o)=>this.workerOf.set(r.name,o))}get pending(){return this.works.size!==0}startWork(t,e,n,s,r,o,a){const c=this.page.exports(),l=this.page.memory(),h=this.workerOf.get(t);if(!(c!=null&&c.purr_page_work)||!c.purr_page_work_next||!l||h===void 0)throw new ot("PWB0018",`${e} can't start: the running game has no worker ${t}. ${Qa}`);const{inputs:u,result:f}=this.schema.workers[h];let d=0,g=0;if(u>=0){const x=this.boundValues.write(u,e,n,BS,s);if(g=x.length,d=c.purr_page_buffer(g),!d)throw new ot("PWB0013",`${e} was passed ${g} bytes of values, and a worker takes 64 MiB at most. Pass less.`);new Uint8Array(l.buffer,d,g).set(x)}const v=c.purr_page_work(h,r,d,g)>>>0,p=c.purr_page_work_high()>>>0;if(!v&&!p)throw new ot("PWB0018",`${e} can't start: the running game didn't take the worker ${t}. ${Qa}`);const m={resolve:o,reject:a,asking:e,result:f,low:v,high:p};return this.works.set(p*4294967296+v,m),m}endWork(t){var n,s;const e=this.awaitedWork(t);e&&(this.works.delete(e.high*4294967296+e.low),(s=(n=this.page.exports())==null?void 0:n.purr_page_work_end)==null||s.call(n,e.low,e.high))}workPriority(t,e){var s,r;const n=this.awaitedWork(t);n&&((r=(s=this.page.exports())==null?void 0:s.purr_page_work_priority)==null||r.call(s,n.low,n.high,e))}awaitedWork(t){const e=t;return this.works.get(e.high*4294967296+e.low)===e?e:void 0}takeWork(t){const e=t.purr_page_work_next,n=t.purr_page_work_result;if(!(!e||!n))for(;;){const s=e()>>>0,r=t.purr_page_work_high()>>>0;if(!s&&!r)return;const o=r*4294967296+s,a=this.works.get(o);if(!a){t.purr_page_work_end(s,r);continue}const c=n(s,r);this.works.delete(o);let l,h=null;if(c===FS)try{l=this.workValue(t,a)}catch(u){h=u}else c===zS?h=new ot("PWB0018",`${a.asking} was refused: its values aren't what the game's worker takes. ${Qa}`):h=new ot("PWB0019",`${a.asking} has no result: the game was built again while it ran. Start it again.`);t.purr_page_work_end(s,r),h?a.reject(h):a.resolve(l)}}workValue(t,e){if(e.result<0)return;const n=this.workPacket??(this.workPacket=new Im),s=n.parse(this.page.memory().buffer,t.purr_page_work_result_bytes(),t.purr_page_work_result_size()),r=s?void 0:n.sections.get(e.result);if(!r)throw new ot("PWB0007",`${e.asking}'s result can't be read. ${s??Qa}`);return this.boundValues.read(n,e.result,r.values).value}dropWork(t){if(!this.works.size)return;const e=[...this.works.values()];this.works.clear();for(const n of e)n.reject(t(n.asking))}}const HS=["offline","connecting","connected"],GS=["off","none","live","paused","replay"];let hn=null;var Gs;let Jm=(Gs=class{constructor(t,e,n,s){C(this,"_game");C(this,"objects",new Map);C(this,"definedObjects",new Map);C(this,"schemaGen",0);C(this,"fields",new Map);C(this,"place",kS);C(this,"singletonTypeCache",new Map);C(this,"classGen",1);C(this,"inHand",Fp);C(this,"cameraNumber",-1);C(this,"cameraToWorld",null);C(this,"cameraPlace",new Float64Array(6));C(this,"cameraMissing",0);C(this,"namedCamera",null);C(this,"givenInput",null);C(this,"cameraOffsets",[]);C(this,"cameraNowNumber",-1);C(this,"cameraNowOffsets",[]);C(this,"sentCamera",new Int32Array(wu.length));C(this,"page");C(this,"options");C(this,"previousHashes",new Set);C(this,"desyncCheckOn",!1);C(this,"timeTravelKeepSeconds",0);C(this,"devices");C(this,"detachConsole");C(this,"packet",new Im(this));C(this,"typeOf",new Map);C(this,"schema");C(this,"classOfEntity",new WeakMap);C(this,"bundled",new Set);C(this,"hearers",new Map);C(this,"verifiedHearers",new Map);C(this,"hearersOf",-1);C(this,"staticViews",[]);C(this,"viewWaits",new Map);C(this,"workQueue",new VS);C(this,"classes",[]);C(this,"values");C(this,"boundValues");C(this,"pageValues");C(this,"classValues");C(this,"asked",new Map);C(this,"listeners",[]);C(this,"wanted",new Uint32Array(0));C(this,"sent",new Uint32Array(0));C(this,"wantedNames",new Set);C(this,"wantedDirty",!1);C(this,"wantedSent",!1);C(this,"sentAll",!0);C(this,"viewWantEnabled",!0);C(this,"lastGameHash",null);C(this,"closed",!1);C(this,"reloadNumber",0);C(this,"pendingHotReload",null);C(this,"failure",null);C(this,"lastStatus",null);C(this,"statusFrame",-1);C(this,"heldUntil",0);C(this,"sharing",null);C(this,"registers",null);C(this,"registering","");C(this,"authentication",null);C(this,"disconnects",0);C(this,"lastHeard",null);C(this,"lastValues",{});C(this,"refreshRows",()=>{this.check(),this.atHand()});var r;this._game=t,this.page=e,this.options=s,this.devices=new aS(window,s.canvas??null),this.namedCamera=s.camera??null,this.applySchema(n),this.authenticate(),s.desyncCheck&&this.setDesyncCheck(!0),s.checkpoint&&s.checkpoint.byteLength>0&&this.loadCheckpoint(s.checkpoint),(r=s.timeTravel)!=null&&r.keepSeconds&&s.timeTravel.keepSeconds>0&&this.setTimeTravel(s.timeTravel.keepSeconds),Pb(this)}get game(){return this._game}authenticate(){const t=Vb(this._game);this.authentication=t?new Wb(t,{exports:()=>this.page.exports(),memory:()=>this.page.memory()}):null,this.disconnects=0}setDesyncCheck(t){var e,n;this.check(),this.desyncCheckOn=t,(n=(e=this.page.exports())==null?void 0:e.purr_page_desync_check)==null||n.call(e,t?1:0)}setTimeTravel(t){var e,n;this.check(),this.timeTravelKeepSeconds=t,(n=(e=this.page.exports())==null?void 0:e.purr_page_travel_keep)==null||n.call(e,t)}pause(){var t,e;return this.check(),(((e=(t=this.page.exports())==null?void 0:t.purr_page_pause)==null?void 0:e.call(t,1))??0)!==0}resume(){var t,e;return this.check(),(((e=(t=this.page.exports())==null?void 0:t.purr_page_pause)==null?void 0:e.call(t,0))??0)!==0}step(){var t,e;return this.check(),(((e=(t=this.page.exports())==null?void 0:t.purr_page_step)==null?void 0:e.call(t))??0)!==0}showTick(t){var e,n;return this.check(),(((n=(e=this.page.exports())==null?void 0:e.purr_page_show)==null?void 0:n.call(e,t>>>0))??0)!==0}continueFromHere(){var t,e;return this.check(),(((e=(t=this.page.exports())==null?void 0:t.purr_page_continue)==null?void 0:e.call(t))??0)!==0}recording(){this.check();const t=this.page.exports(),e=this.page.memory();if(!(t!=null&&t.purr_page_recording)||!t.purr_page_recording_size||!e)return null;const n=t.purr_page_recording(),s=t.purr_page_recording_size();return!n||!s?null:new Uint8Array(e.buffer).slice(n,n+s)}replay(t){this.check();const e=this.page.exports(),n=this.page.memory();if(!(e!=null&&e.purr_page_replay)||!n||t.byteLength===0)return!1;const s=e.purr_page_buffer(t.byteLength);return s?(new Uint8Array(this.page.memory().buffer,s,t.byteLength).set(t),e.purr_page_replay(s,t.byteLength)!==0):!1}endReplay(){var t,e;this.check(),(e=(t=this.page.exports())==null?void 0:t.purr_page_replay_end)==null||e.call(t)}inspect(){this.check();const t=this.page.exports(),e=this.page.memory();if(!(t!=null&&t.purr_page_inspect)||!t.purr_page_inspect_size||!e)return null;const n=t.purr_page_inspect(),s=t.purr_page_inspect_size();return!n||!s?null:new Uint8Array(e.buffer).slice(n,n+s)}saveCheckpoint(){this.check();const t=this.page.exports(),e=this.page.memory();if(!(t!=null&&t.purr_page_checkpoint_save)||!t.purr_page_checkpoint_size||!e)return null;const n=t.purr_page_checkpoint_save(),s=t.purr_page_checkpoint_size();return!n||!s?null:new Uint8Array(e.buffer).slice(n,n+s)}loadCheckpoint(t){this.check();const e=this.page.exports(),n=this.page.memory();if(!(e!=null&&e.purr_page_checkpoint_load)||!n||t.byteLength===0)return!1;const s=e.purr_page_buffer(t.byteLength);return s?(new Uint8Array(this.page.memory().buffer,s,t.byteLength).set(t),this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),e.purr_page_checkpoint_load(s,t.byteLength)!==0):!1}async reload(t,e){var d,g,v,p,m,x,_,y,E;this.check(),ch(t);const n=++this.reloadNumber;let s,r;if(e){s=e;const b=s.exports(),S=s.memory();if(!b||!S)throw new ot("PWB0003","Can't reload. The new build isn't ready.");const T=b.purr_page_schema(),M=b.purr_page_schema_size();if(r=JSON.parse(new TextDecoder().decode(new Uint8Array(S.buffer).slice(T,T+M))),r.typesHash!==t.typesHash)throw new ot("PWB0007",`game.js and the game program are from different builds (${t.typesHash} and ${r.typesHash}). Run \`purr web\` again, then reload the page without its cache.`)}else{if(typeof window>"u"||typeof document>"u")throw new ot("PWB0001","Simulation.reload only works in a web page");let b=null;const S=await bu(t,this.options,()=>b&&this.page===b?this:null,!!this.page.room);if(b=S.page,s=S.page,r=S.schema,this.closed||n!==this.reloadNumber)return(d=s.dispose)==null||d.call(s),!1}if(this.hostless){for(window.dispatchEvent(new CustomEvent("purr:waits"));this.hostless&&n===this.reloadNumber;)await new Promise(b=>setTimeout(b,100));if(this.closed||n!==this.reloadNumber)return(g=s.dispose)==null||g.call(s),!1}const{server:o,state:a}=this.status;let c,l;try{c=this.saveCheckpoint(),l=this.page.room?this.bytesOf(b=>{var S;return(S=b.purr_page_carry)==null?void 0:S.call(b)},b=>{var S;return(S=b.purr_page_carry_size)==null?void 0:S.call(b)}):null}catch(b){throw e||(v=s.dispose)==null||v.call(s),b}this._game.name===t.name&&this.previousHashes.add(this._game.typesHash);const h=l!==null&&s!==this.page&&((p=s.exports())==null?void 0:p.purr_page_carried)!==void 0&&(((m=s.takeRoom)==null?void 0:m.call(s,this.page))??!1);s!==this.page&&(this.workQueue.dropWork(b=>new ot("PWB0019",`${b} has no result: the game was built again while it ran. Start it again.`)),(_=(x=this.page).dispose)==null||_.call(x)),kb(this._game,t),this._game=t,this.page=s,this.packet.hold(r.typesHash===this.schema.typesHash),this.takeInHand(),this.applySchema(r),this.authenticate(),this.desyncCheckOn&&this.setDesyncCheck(!0);const u=h&&this.pass(l,(b,S)=>s.exports().purr_page_carried(b,S)!==0);h&&!u&&((y=s.leaveRoom)==null||y.call(s)),this.heldUntil=u&&!o?performance.now()+5e3:0;let f=u&&!o;return!f&&c!==null&&c.byteLength>0?f=this.loadCheckpoint(c):!f&&a==="offline"&&((E=s.exports())!=null&&E.purr_page_request)&&(this.request(Ln.LEAVE,"reload"),f=!0),this.sharing&&this.share(this.sharing.machine,this.sharing.answer,this.sharing.heard),this.registers&&this.registered(this.registers),this.timeTravelKeepSeconds>0&&this.setTimeTravel(this.timeTravelKeepSeconds),this.lastGameHash=null,this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),this.onLayoutReload(this.schema),Ib(this,this.schema.types),this.viewWantEnabled&&this.sendWant(),typeof window<"u"&&window.dispatchEvent(new CustomEvent("purr:reloaded",{detail:{typesHash:t.typesHash,restored:f}})),f}async prepare(t){this.check(),ch(t);let e=null;return e=(await bu(t,this.options,()=>e&&this.page===e?this:null,!!this.page.room)).page,{game:t,page:e}}pass(t,e){var r;const n=((r=this.page.exports())==null?void 0:r.purr_page_buffer(t.byteLength+1))??0;if(!n)return!1;const s=new Uint8Array(this.page.memory().buffer);return s.set(t,n),s[n+t.byteLength]=0,e(n,t.byteLength)}bytesOf(t,e){const n=this.page.exports(),s=(n&&t(n))??0,r=(n&&e(n))??0;return s&&r?new Uint8Array(this.page.memory().buffer).slice(s,s+r):null}share(t,e,n){var s;return(s=this.page.exports())!=null&&s.purr_page_share?(this.sharing={machine:t,answer:e,heard:n},this.pass(new TextEncoder().encode(t),r=>(this.page.exports().purr_page_share(r,e),!0))):!1}shareSay(t,e=new Uint8Array){return this.closed||!this.sharing?!1:((t===1||t===2)&&(this.sharing.answer=t),this.pass(e,(n,s)=>this.page.exports().purr_page_share_say(t,n,s)!==0))}registered(t){var e,n;this.registers=t,(n=(e=this.page.exports())==null?void 0:e.purr_page_consensus_registers)==null||n.call(e,1)}get hostless(){var e;const t=this.closed?0:((e=this.page.exports())==null?void 0:e.purr_page_status())??0;return t!==0&&new Uint8Array(this.page.memory().buffer)[t+58]!==0}askToRegister(t){var a,c;const e=((c=(a=this.page.exports())==null?void 0:a.purr_page_consensus_unregistered)==null?void 0:c.call(a))??0;if(!e){this.registering="";return}const n=this.page.memory().buffer,s=[...new Uint8Array(n,e,32)].map(l=>l.toString(16).padStart(2,"0")).join("");if(this.registering===s)return;this.registering=s;const r=this.page,o=l=>{this.closed||this.page!==r||this.registering!==s||(this.registering="",this.pass(new TextEncoder().encode(l),h=>(r.exports().purr_page_consensus_registered(h),!0)))};t(this.options.projectKey??"",s,new DataView(n).getUint32(e+32,!0)).then(o,l=>o(`The dev server didn't register the build (${(l==null?void 0:l.message)??l}). Try again.`))}hearShare(){var t,e;for(let n=0;n<64&&this.sharing;n++){const s=((e=(t=this.page.exports())==null?void 0:t.purr_page_share_next)==null?void 0:e.call(t))??0;if(!s)return;this.sharing.heard(s,this.bytesOf(r=>{var o;return(o=r.purr_page_share_told)==null?void 0:o.call(r)},r=>{var o;return(o=r.purr_page_share_size)==null?void 0:o.call(r)})??new Uint8Array)}}static async hotReload(t,e){if(!hn||hn==="loading")return!1;const n=hn,s=()=>n.reload(t,e),r=n.pendingHotReload?n.pendingHotReload.then(s,s):s();n.pendingHotReload=r;try{return await r}finally{n.pendingHotReload===r&&(n.pendingHotReload=null)}}get travel(){this.check();const t=this.page.exports(),e=this.page.memory();if(!(t!=null&&t.purr_page_travel)||!e)return{state:"off",first:0,kept:0,last:0,shown:0,tickRate:0,paused:!1,replaying:!1,playing:!1,checked:0,differs:0,unreadable:0,otherBuild:0,background:!1,followed:0,hash:"0000000000000000",expected:"0000000000000000",got:"0000000000000000",why:"",refused:"",fieldsReset:0,entitiesDropped:0,tasksDropped:0};const n=t.purr_page_travel(),s=new Uint8Array(e.buffer).slice(n,n+336),r=new DataView(s.buffer),o=(u,f)=>{const d=s.indexOf(0,u);return new TextDecoder().decode(s.subarray(u,d<0||d>u+f?u+f:d))},a=u=>r.getBigUint64(u,!0).toString(16).padStart(16,"0"),c=r.getUint32(0,!0),l=GS[c]??"off",h=s[36]!==0;return{state:l,first:r.getUint32(4,!0),kept:r.getUint32(8,!0),last:r.getUint32(12,!0),shown:r.getUint32(16,!0),tickRate:r.getUint32(20,!0),paused:l==="paused"||l==="replay"&&!h,replaying:l==="replay",playing:h,checked:r.getUint32(24,!0),differs:r.getUint32(28,!0),unreadable:r.getUint32(32,!0),otherBuild:s[37],background:s[38]!==0,followed:s[39],hash:a(40),expected:a(48),got:a(56),why:o(64,128),refused:o(192,128),fieldsReset:r.getUint32(320,!0),entitiesDropped:r.getUint32(324,!0),tasksDropped:r.getUint32(328,!0)}}static async load(t,e){const n=e??{};if(ch(t),WS(n,this.optionNames),this.checkOwnOptions(n),typeof window>"u"||typeof document>"u")throw new ot("PWB0001","Simulation.load only works in a web page. Call it from the page's own script, not on a server or in a worker.");if(hn)throw new ot("PWB0002","This page already has a simulation. Call close() on it before loading another.");hn="loading";try{const s=await qS(t,n,(r,o)=>this.create(t,r,o,n));return hn=s,window.dispatchEvent(new CustomEvent("purr:loaded",{detail:s})),s}catch(s){throw hn=null,s}}static checkOwnOptions(t){}static create(t,e,n,s){return new Gs(t,e,n,s)}frame(){this.check();const t=this.page.exports(),e=this.page.memory();if(!t||!e)return;this.hearersOf!==li.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant(),this.devices.write(this.page.memory().buffer,t.purr_page_input(),t.purr_page_press);const[n,s]=this.devices.size();if(t.purr_page_frame_info(0,n,s),this.namedCamera&&(this.cameraNumber>=0||this.cameraNowNumber>=0)&&this.askNamedCamera(this.namedCamera),this.cameraNumber>=0&&this.writeCamera(t,n,s),this.cameraNowNumber>=0&&this.writeCameraNow(t),this.page.frame(),this.failure)throw this.failure;this.syncPacket()}pageCamera(t,e,n,s){s&&this.takeCamera(s),this.cameraToWorld??(this.cameraToWorld=new Float64Array(16));for(let o=0;o<16;o++)this.cameraToWorld[o]=t[o]??0;const r=this.cameraPlace;r[0]=e.x,r[1]=e.y,r[2]=e.z,r[3]=n.x,r[4]=n.y,r[5]=n.z}camera(t){this.check(),Zm(t,"sim.camera(camera)"),this.namedCamera=t}setInput(t){var o;this.check();const e=Cb(t),n=(o=this.schema.types[this.schema.input??-1])==null?void 0:o.name;if(!e)throw t instanceof Sm?new ot("PWB0016",`sim.setInput was given ${se(t)}, whose class isn't part of the game. Declare the class in a file that @purrnet/vite builds, as \`export class Controls extends Input { ... }\`.`):new ot("PWB0013",`sim.setInput needs an object of the game's input class, like ${n?`sim.setInput(new ${n}())`:"sim.setInput(new Controls())"}, not ${se(t)}`);if(!this.isOurGame(e.game))throw new ot("PWB0008",`${e.name} is another game's input. Pass ${n?`this game's, ${n}`:"the input of the game this page loaded"}.`);if(n!==e.name)throw new ot("PWB0013",n?`${e.name} isn't this game's input, so sim.setInput can't send it. Pass a ${n}.`:`This game takes no input, so sim.setInput can't send ${e.name}. Read it in simulated code: @simulate move(controls: ${e.name}).`);const s=this.givenInput??(this.givenInput={info:e,values:{}});s.info=e;const r=t;for(const a in e.fields)s.values[a]=r[a];this.giveInput(s.info,s.values)}giveInput(t,e){var a;const n=this.schema.input??-1,s=this.schema.types[n].size,r=this.page.exports(),o=r==null?void 0:r.purr_page_buffer(s);if(!(!r||!o)&&(this.values.writeInput(n,t.name,e,t.fields,new DataView(this.page.memory().buffer,o,s)),!((a=r.purr_page_local_value)!=null&&a.call(r,n,0,0,0,0,o,s))))throw new ot("PWB0007",`The running game can't take ${t.name} from sim.setInput, as it's from another build. Build the game again and reload the page.`)}giveInputAgain(){var e;const t=this.givenInput;if(t)try{if(((e=this.schema.types[this.schema.input??-1])==null?void 0:e.name)!==t.info.name)throw new ot("PWB0013",`${t.info.name} is no longer this game's input, so the one sim.setInput set is gone. Set the new one.`);this.giveInput(t.info,t.values)}catch(n){this.givenInput=null,console.warn(n.message)}}askNamedCamera(t){const e=t.matrixWorld.elements,n=t.projectionMatrixInverse.elements,s=this.cameraToWorld??(this.cameraToWorld=new Float64Array(16));for(let a=0;a<4;a++)for(let c=0;c<4;c++)s[a*4+c]=e[c]*n[a*4]+e[4+c]*n[a*4+1]+e[8+c]*n[a*4+2]+e[12+c]*n[a*4+3];const r=this.cameraPlace;r[0]=e[12],r[1]=e[13],r[2]=e[14];const o=Math.hypot(e[8],e[9],e[10])||1;r[3]=-e[8]/o,r[4]=-e[9]/o,r[5]=-e[10]/o,this.takeCamera(t)}takeCamera(t){const e=t.matrixWorld.elements,n=this.sentCamera;n[0]=os(e[12],1e4),n[1]=os(e[13],1e4),n[2]=os(e[14],1e4);let s=Math.hypot(e[0],e[1],e[2]);const r=Math.hypot(e[4],e[5],e[6]),o=Math.hypot(e[8],e[9],e[10]),a=e[0]*(e[5]*e[10]-e[9]*e[6])-e[4]*(e[1]*e[10]-e[9]*e[2])+e[8]*(e[1]*e[6]-e[5]*e[2]);if(a<0&&(s=-s),s&&r&&o&&Number.isFinite(a)){const v=-e[0]/s,p=-e[1]/s,m=-e[2]/s,x=e[5]/r,_=-e[8]/o,y=-e[9]/o,E=-e[10]/o,b=Math.asin(-Math.min(Math.max(y,-1),1)),S=Math.abs(y)<.9999999;n[3]=lh(n[3],b),n[4]=lh(n[4],S?Math.atan2(_,E):Math.atan2(-m,v)),n[5]=lh(n[5],S?Math.atan2(p,x):0)}const c=t;let l=0,h=0,u=0,f=0,d=0,g=!1;if(c.isPerspectiveCamera===!0)l=c.fov??0,h=c.aspect??0,u=c.near??0,f=c.far??0;else if(c.isOrthographicCamera===!0){g=!0;const v=c.zoom||1,p=(c.top??0)-(c.bottom??0);d=p/2/v,h=p?((c.right??0)-(c.left??0))/p:0,u=c.near??0,f=c.far??0}else{const v=t.projectionMatrixInverse.elements,p=v[15]-v[11],m=v[15]+v[11];u=-(v[14]-v[10])/p,f=-(v[14]+v[10])/m;const x=(v[5]+v[13]-v[9])/(v[7]+p)-(v[13]-v[9])/p,_=(v[0]+v[12]-v[8])/(v[3]+p)-(v[12]-v[8])/p;g=Math.abs(v[11])<1e-12,h=x?_/x:0,g?d=x:l=2*Math.atan(x/u)*(180/Math.PI)}n[6]=os(Math.min(Math.max(l,0),180),100),n[7]=os(Math.min(Math.max(h,0),1e5),1e4),n[8]=os(u,1e3),n[9]=os(f,1e3),n[10]=os(d,1e3),n[11]=g?1:0}writeCameraNow(t){var a;const e=((a=this.schema.types[this.cameraNowNumber])==null?void 0:a.size)??0;if(!e||!t.purr_page_local_value)return;const n=t.purr_page_buffer(e);if(!n)return;const s=this.page.memory().buffer;new Uint8Array(s,n,e).fill(0);const r=new DataView(s,n,e),o=this.cameraNowOffsets;for(let c=0;c<o.length;c++)o[c]<0||(c===wu.length-1?r.setUint8(o[c],this.sentCamera[c]):r.setInt32(o[c],this.sentCamera[c],!0));t.purr_page_local_value(this.cameraNowNumber,0,0,0,0,n,e)}writeCamera(t,e,n){var h;const s=((h=this.schema.types[this.cameraNumber])==null?void 0:h.size)??0;if(!s||!t.purr_page_local_value)return;!this.cameraToWorld&&++this.cameraMissing===120&&console.warn("The game's input reads devices.camera, but the page hasn't said which camera it draws with, so the camera's answers are zero. Name it: Simulation.load(game, { canvas, camera }), or sim.camera(camera) (again to switch cameras). With @purrnet/three's Simulation, drawing its scene with renderer.render(scene, camera) is enough.");const r=t.purr_page_buffer(s);if(!r)return;const o=this.page.memory().buffer;new Uint8Array(o,r,s).fill(0);const a=new DataView(o,r,s),c=this.cameraOffsets,l=this.cameraToWorld;if(l){for(let u=0;u<4;u++)if(!(c[u]<0))for(let f=0;f<4;f++)a.setFloat32(c[u]+f*4,l[u*4+f],!0);for(let u=0;u<2;u++)if(!(c[4+u]<0))for(let f=0;f<3;f++)a.setFloat32(c[4+u]+f*4,this.cameraPlace[u*3+f],!0)}c[6]>=0&&(a.setFloat32(c[6],e,!0),a.setFloat32(c[6]+4,n,!0)),t.purr_page_local_value(this.cameraNumber,0,0,0,0,r,s)}backgroundFrame(){this.closed||this.failure||(this.hearersOf!==li.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant(),this.syncPacket())}syncPacket(){var o,a,c;const t=this.page.exports(),e=this.page.memory();if(!t||!e||this.closed)return;const n=e.buffer;if(this.packet.held&&performance.now()<this.heldUntil){const l=t.purr_page_view();if(!l||(new DataView(n,l).getUint32(20,!0)&yu)===0){this.workQueue.pending&&this.workQueue.takeWork(t),(o=this.authentication)==null||o.frame(),this.sharing&&this.hearShare(),this.registers&&this.askToRegister(this.registers);return}}const s=this.packet.parse(n,t.purr_page_view(),t.purr_page_view_size());if(s)throw this.fail(new ot("PWB0007",s));this.takeInHand();const r=((a=this.packet.header)==null?void 0:a.gameHash)??null;r!==null&&this.lastGameHash!==null&&r!==this.lastGameHash?(this.lastGameHash=r,this.reloadLayout(t)):(r!==null&&(this.lastGameHash=r),this.takeSent()),this.workQueue.pending&&this.workQueue.takeWork(t),(c=this.authentication)==null||c.frame(),this.hear(),this.hearDisconnects();for(const l of this.staticViews)this.atHand(),l();this.atHand();for(const l of this.listeners)l(this.packet);this.sharing&&this.hearShare(),this.registers&&this.askToRegister(this.registers)}hearDisconnects(){const t=this.page.exports().purr_page_status()+OS,e=new DataView(this.page.memory().buffer).getUint32(t,!0);if(e===this.disconnects)return;const n=Math.max(1,e-this.disconnects);if(this.disconnects=e,!e)return;const{state:s,server:r,reason:o,message:a}=this.status,c=s==="offline"||s==="connected"&&r&&o==="denied";for(let l=1;l<=n;l++){const h=l<n||!c?{reason:"left",message:""}:{reason:o,message:a};for(const u of[...Mu])u(h)}}takeInHand(){const t=this.packet.view;this.inHand=t?new Uint8Array(t.buffer,t.byteOffset,1):Fp}atHand(){if(this.inHand[0]!==void 0)return;const t=this.page.exports(),e=this.page.memory();if(!t||!e)return;const n=this.packet.reread(e.buffer,t.purr_page_view(),t.purr_page_view_size());if(n)throw this.fail(new ot("PWB0007",n));this.takeInHand()}hear(){this.hearersOf!==li.length&&(this.bindHearers(),this.syncWantAfterBind());for(const t of this.packet.fresh)this.classify(t);if(!(!this.packet.heard.length||!this.hearers.size&&!this.verifiedHearers.size)){for(let t=0;t<this.packet.heard.length;t++){const e=this.packet.heard[t],n=(e.verified?this.verifiedHearers:this.hearers).get(e.type);if(n)for(const s of n)this.atHand(),s(e)}this.lastHeard=null}}valuesHeard(t){return this.lastHeard!==t&&(this.lastHeard=t,this.lastValues=this.pageValues.read(this.packet,t.type,t.value)),this.lastValues}classify(t){let e;for(const n of this.classes)if(!(this.packet.valueOf(n.component,t)<0)){if(e)Array.isArray(e)?e.push(n.type):e.prototype instanceof n.type||(e=[e,n.type]);else if(e=n.type,!this.bundled.has(n.type))break}return e&&this.classOfEntity.set(t,e),e}classOf(t,e){let n=this.classOfEntity.get(t);if(!n&&t.alive&&(this.hearersOf!==li.length&&(this.bindHearers(),this.syncWantAfterBind()),n=this.classify(t)),Array.isArray(n)){if(!e)return n[0];for(const s of n)if(s===e||s.prototype instanceof e)return s;return}return!e||n===e||(n==null?void 0:n.prototype)instanceof e?n:void 0}bindHearers(){var s;this.hearersOf=li.length,this.classGen++,this.hearers=new Map,this.verifiedHearers=new Map,this.classes=[],this.staticViews.length=0;const t=r=>this.isOurGame(r);this.bundled.clear();for(const{info:r}of $s){if(!t(r.game))continue;const o=r.slots.filter(a=>a.simulated);if(o.length>1)for(const a of o)this.bundled.add(a.simulated)}for(const{type:r,info:o}of li){if(!t(o.game))continue;const a=this.typeOf.get(o.component.name);a!==void 0&&(this.classes.push({type:r,info:o,component:a}),this.markWanted(a))}const e=r=>{let o=0;for(let a=Object.getPrototypeOf(r);a&&a!==Function.prototype;a=Object.getPrototypeOf(a))o++;return o};this.classes.sort((r,o)=>e(o.type)-e(r.type));const n=(r,o,a)=>{const c=this.typeOf.get(r);if(c===void 0)return;this.markWanted(c);const l=o?this.verifiedHearers:this.hearers,h=l.get(c)??[];h.push(a),l.set(c,h)};for(const{type:r,info:o,component:a}of this.classes){const c=r,l=(h,u,f=null)=>{const d=u.map(m=>{const[x,_]=typeof m=="string"?[m,void 0]:[m.of,m.part],y=this.typeOf.get(_??x)??-1;for(const b of[..._?[_]:[],...Nb(x)])this.markWanted(this.typeOf.get(b)??-1);const E=this.classes.find(b=>b.component===y);return{index:y,script:E,name:x,part:_}}),g=[],v=[],p=(m,x)=>{if(f!=null&&f.waiting(m))return;for(const E of d)if(m.alive?this.packet.valueOf(E.index,m)<0:!E.script||!this.classOf(m,E.script.type))return;v.length=0;for(const E of x)v.push(E);for(const E of d){const b=E.script?this.objectOf(E.script.type,m):this.componentOf(m,E.name,E.part);if(!b)return;v.push(b)}if(!f){c[h].apply(r,v);return}const _=f.enter(m);let y;try{y=c[h].apply(r,v)}finally{f.leave(_,y)}};return(m,x)=>{if(x)p(x,m);else for(const _ of this.packet.entitiesWith(d[0].index,g))p(_,m)}};for(const h of o.staticViews??[]){let u=null;if(h.waits){const g=`${o.name}.${h.method}`;u=this.viewWaits.get(g)??null,u||this.viewWaits.set(g,u=new Pm)}const f=l(h.method,h.components,u),d=[];this.staticViews.push(()=>f(d))}for(const h of o.heard){const u=Ab.get(h.event),f=h.changedParams===0?()=>[]:h.changedParams===1?g=>[this.valuesHeard(g).value]:h.changedParams!==void 0?g=>{const v=this.valuesHeard(g);return[v.old,v.value]}:u&&t(u.info.game)?this.eventsOf(u.type,u.info,h.event):g=>[Object.freeze({...this.valuesHeard(g)})];if(h.components){const g=l(h.method,h.components),v=h.eventParam||h.changedParams!==void 0;n(h.event,h.verified,p=>g(v?f(p):[],p.target(this.packet)??void 0));continue}const d=r.prototype[h.method];n(h.event,h.verified,h.isStatic?g=>c[h.method].apply(r,f(g)):g=>{const v=g.target(this.packet);if(!v||(v.alive?this.packet.valueOf(a,v)<0:!this.classOf(v,r)))return;const p=this.objectOf(r,v);p[h.method]===d&&p[h.method].apply(p,f(g))})}for(const h of o.shown){const u=((s=this.schema.types[this.typeOf.get(h.event)??-1])==null?void 0:s.fields)??[],f=u.find(g=>g.name==="self"),d=u.filter(g=>g.name!=="self"&&g.name!=="line"&&g.kind!=="grid").map(g=>g.name);n(h.event,h.verified,g=>{const v=this.valuesHeard(g),p=h.args===void 0?null:Array.from({length:h.args},(b,S)=>v[`a${S}`]);let m=null;if(!p){const b={};for(let S=0;S<d.length;S++){const T=d[S];b[T]=v[T]}m=Object.freeze(b)}if(h.isStatic){p?c[h.method].apply(r,p):c[h.method].call(r,m);return}const x=this.packet.view,_=g.value+((f==null?void 0:f.offset)??0),y=f&&this.packet.heardEntity(x.getUint32(_,!0),x.getUint32(_+4,!0),x.getUint32(_+8,!0),x.getUint32(_+12,!0));if(!y)return;const E=this.objectOf(r,y);if(p){E[h.method].apply(E,p);return}r.prototype[h.method].call(E,m)})}}}eventsOf(t,e,n){const s=this.typeOf.get(n)??-1,r=Object.entries(e.fields).map(([a,c])=>({field:a,read:this.pageValues.reader(s,c)})),o=Rb(t);return a=>[o(c=>{const l=this.packet;for(let h=0;h<r.length;h++){const{field:u,read:f}=r[h];c[u]=f==null?void 0:f(l,l.view,a.value)}})]}entityObject(t){if(t.pageGen===this.classGen&&this.hearersOf===li.length)return t.pageObj;const e=this.classOf(t);if(!e)return t;const n=this.madeObject(e,t);return t.pageGen=this.classGen,t.pageObj=n,n}pageValue(t){if(t===null||typeof t!="object")return t;if(Array.isArray(t))return Object.isFrozen(t)?t:Object.freeze(t.map(e=>this.pageValue(e)));if(t instanceof Map){const e=new Map;for(const[n,s]of t)e.set(this.pageValue(n),this.pageValue(s));return e}if(t instanceof Set){const e=new Set;for(const n of t)e.add(this.pageValue(n));return e}if(t instanceof Vs)return this.entityObject(t);if(t.constructor===Object&&!Object.isFrozen(t)){const e=t;for(const n in e)e[n]=this.pageValue(e[n]);Object.freeze(e)}return t}get status(){if(this.check(),this.atHand(),this.lastStatus&&this.statusFrame===this.packet.frame)return this.lastStatus;const e=this.page.exports().purr_page_status(),n=new Uint8Array(this.page.memory().buffer).slice(e,e+392),s=new DataView(n.buffer),r=(o,a)=>{const c=n.indexOf(0,o);return new TextDecoder().decode(n.subarray(o,c<0||c>o+a?o+a:c))};return this.lastStatus={state:HS[s.getUint32(0,!0)]??"offline",player:s.getUint32(8,!0),ping:s.getUint32(12,!0),server:n[56]!==0,room:r(60,64),message:r(124,256),reason:NS[s.getUint32(4,!0)]??"failed"},this.statusFrame=this.packet.frame,this.lastStatus}entities(t){const e=Nr(t,"entities"),n=this.typeNumber(t,"entities","component");this.atHand(),this.wantType(n);const s=this.packet.entitiesWith(n,[]);if(e)for(let r=0;r<s.length;r++)s[r]=this.definedObjectOf(e,s[r]);else if(typeof t=="function")for(let r=0;r<s.length;r++)s[r]=this.objectOf(t,s[r]);return s}findAll(t){const e=this.typeNumber(t,"findAll","component");return this.atHand(),this.wantType(e),new LS(this.packet,e,this.schema.types[e],this.refreshRows)}definedObjectOf(t,e){let n=this.definedObjects.get(t);n||this.definedObjects.set(t,n=new WeakMap);let s=n.get(e);return s||n.set(e,s=Tb(t,e,this)),s}objectOf(t,e){const n=this.entityObject(e);return n instanceof t?n:this.madeObject(this.classOf(e,t)??t,e)}madeObject(t,e){let n=this.objects.get(t);n||this.objects.set(t,n=new WeakMap);let s=n.get(e);return s||n.set(e,s=Eb(t,e,this)),s}get(t,e,n){var a;if(n!==void 0){const c=((a=this.asked.get(e))==null?void 0:a.get(n))??this.askField(e,n);return this.fieldOf(t instanceof Vs?t:this.entity(t,`get(entity, ${ah(e)}, "${n}")`),c)}const s=this.typeNumber(e,"get","component"),r=t instanceof Vs?t:this.entity(t,`get(entity, ${ah(e)})`);if(this.atHand(),this.wantType(s),typeof e=="function")return this.classValue(e,s,r);const o=this.packet.valueOf(s,r);return o<0?void 0:this.values.read(this.packet,s,o)}classValue(t,e,n){const s=this.packet.valueOf(e,n);if(s<0)return;if(Sb(t))return this.classValues.read(this.packet,e,s);const r={};let o,a;for(const[c,{component:l,purr:h}]of gu(t)){if(l!==o){const u=this.typeNumber(o=l,"get","component");this.wantType(u);const f=this.packet.valueOf(u,n);a=f<0?void 0:this.classValues.read(this.packet,u,f)}a&&h in a&&(r[c]=a[h])}return r}askField(t,e){const n=this.typeNumber(t,"get","component"),s=ah(t);let r,o;if(typeof t=="function"){const c=gu(t),l=c.get(e);r=l?this.fieldAt(l.component,l.purr):null,o=[...c].filter(([,h])=>this.fieldAt(h.component,h.purr)).map(([h])=>h)}else r=this.values.field(n,e),o=this.values.fieldNames(n);if(!r)throw new ot("PWB0006",`get(entity, ${s}, ${typeof e=="string"?`"${e}"`:se(e)}): ${s} has no such field the page can read. `+(o.length?`It has ${o.join(", ")}.`:Nr(t,"get")?"Name one of its parts' classes, which have the fields.":"It has none.")+(typeof t=="function"?` What isn't the match's is on its object, from sim.entities(${s}).`:""));let a=this.asked.get(t);return a||this.asked.set(t,a=new Map),a.set(e,r),r}single(t){const e=this.typeNumber(t,"single","singleton");this.atHand(),this.wantType(e);const n=this.packet.sections.get(e);return n?this.values.read(this.packet,e,n.values):void 0}send(t,...[e,n]){this.sendValues(t,e,n,this.values)}sendValues(t,e,n,s){const r=this.typeNumber(t,"send","command"),o=`send(${t.name}, ...)`;if(e!==void 0&&(e===null||typeof e!="object"))throw new ot("PWB0013",`${o} needs its values in an object, like sim.send(${t.name}, { ... }), not ${se(e)}`);let a=[0,0,0,0];if(t.perEntity){if(n===void 0)throw new ot("PWB0013",`${t.name} runs on an entity. Pass one: sim.send(${t.name}, { ... }, entity).`);const u=this.entity(n,o);if(u.local)throw new ot("PWB0013",`${o} needs an entity of the match, not one of this machine's local entities`);a=u.words}else if(n!==void 0)throw new ot("PWB0013",`${t.name} isn't for an entity, so leave the entity out: sim.send(${t.name}, { ... })`);const c=s.write(r,t.name,e??{},t.texts??{}),l=this.page.exports(),h=l.purr_page_buffer(c.length);if(!h)throw new ot("PWB0014",`${o} has ${c.length} bytes of values, and the limit is 1024. Send less, like a URL of a big file.`);if(new Uint8Array(this.page.memory().buffer,h,c.length).set(c),!l.purr_page_command(r,a[0],a[1],a[2],a[3],h,c.length))throw new ot("PWB0014",`${o} wasn't sent. `+(this.status.state!=="connected"?`This page isn't in a match (sim.status.state is "${this.status.state}"). Wait until it's "connected".`:"Check the 1024-byte limit and UTF-8 strings. If 32 commands are already waiting on this channel, let the match send them before trying again."))}close(){var t,e,n;this.closed||(this.closed=!0,this.workQueue.dropWork(s=>new ot("PWB0019",`${s} has no result: the simulation was closed while it ran.`)),(e=(t=this.page).dispose)==null||e.call(t),(n=this.detachConsole)==null||n.call(this),this.devices.close(),this.listeners.length=0,Ub(this),hn===this&&(hn=null))}listen(t){return this.check(),this.listeners.push(t),()=>{const e=this.listeners.indexOf(t);e>=0&&this.listeners.splice(e,1)}}entity(t,e){const n=df(t);if(n)return n;if(!(t instanceof Vs))throw new ot("PWB0012",`${e} needs an entity from sim.entities or a model's function, not ${se(t)}`);return t}typeNumber(t,e,n){var a;this.check();let s;if(typeof t=="function"){const c=Lr(t,e);if(!c||n==="singleton"||n==="command"){const l=c?`${c.name}, a simulated class`:se(t);throw new ot("PWB0006",`${e} needs one of the game's ${n??"component"}s, not ${l}`)}s=c.component}else if(typeof t=="object"&&t!==null&&Nr(t,e)){const c=Nr(t,e);if(n==="singleton"||n==="command")throw new ot("PWB0006",`${e} needs one of the game's ${n}s, not ${c.name}, a defined entity`);s=c.component}else s=t;if(typeof s!="string"){if(!s||!(n?[n]:["component","singleton","command"]).includes(s.kind)||typeof s.name!="string"){const l=n==="singleton"?"Tally":n==="command"?"Mark":"Runner",h=s&&typeof s=="object"&&"kind"in s&&typeof s.name=="string"?`${s.name}, a ${s.kind}`:se(s);throw new ot("PWB0006",`${e} needs one of the game's ${n??"component"}s, like \`import { ${l} } from "./game/game.js"\`, not ${h}`)}if(!this.isOurGame(s.game))throw new ot("PWB0008",`${e}: ${s.name} is from the game "${(a=s.game)==null?void 0:a.name}", but "${this.game.name}" is loaded. Import ${s.name} from the same game.js as the game.`)}const r=typeof s=="string"?s:s.name,o=this.typeOf.get(r);if(o===void 0)throw new ot("PWB0006",`${e}: the running game has no ${r}. Check the name, or run \`purr web\` again and reload the page.`);return o}fieldAt(t,e){let n=this.fields.get(t);n||this.fields.set(t,n=new Map);let s=n.get(e);return s===void 0&&(s=this.pageValues.field(this.typeNumber(t,"a simulated class's field","component"),e),n.set(e,s)),s}fieldOf(t,e){if(this.check(),this.atHand(),!e||!t.alive)return;const{packet:n}=this,s=e.type;let r=n.sectionByType[s];if(!r&&(this.wantType(s),!(r=n.sectionByType[s])))return;const o=n.entryIndexOf(r,t);return o<0?void 0:e.of(n,r,o)}valuesByName(t,e){const n=this.typeOf.get(e);if(n!==void 0)return this.cached(t,n)}componentOf(t,e,n){return n?Ob(this,t,n,e):Dm(this,t,e)}simulatedFor(t,e){return this.objectOf(t,e)}singleValues(t){let e=this.singletonTypeCache.get(t);return e===void 0&&(e=this.typeNumber(t,"single","singleton"),this.singletonTypeCache.set(t,e)),this.boundSingleton(e)}parentOf(t){this.check(),this.atHand();const e=t,n=e.alive&&e.parent;if(!n)return null;for(const{info:s}of $s){if(!this.isOurGame(s.game))continue;const r=this.typeOf.get(s.component.name);if(r!==void 0&&(this.wantType(r),this.packet.valueOf(r,n)>=0))return this.definedObjectOf(s,n)}return this.entityObject(n)}localPositionOf(t){return this.fieldOf(t,this.place.position)}localRotationOf(t){return this.fieldOf(t,this.place.rotation)}localScaleOf(t){return this.fieldOf(t,this.place.scale)}positionOf(t){let e=this.localPositionOf(t);if(e){for(let o=t.parent;o;o=o.parent){const a=this.localPositionOf(o);a&&(e=a.add(this.localRotationOf(o).rotate(this.localScaleOf(o).mul(e))))}return e}const{body3dPosition:n,body2dPosition:s}=this.place;if(e=this.fieldOf(t,n))return e;const r=this.fieldOf(t,s);return r&&new Ft(r.x,r.y,0)}rotationOf(t){let e=this.localRotationOf(t);if(e){for(let o=t.parent;o;o=o.parent){const a=this.localRotationOf(o);a&&(e=a.mul(e))}return e}const{body3dRotation:n,body2dAngle:s}=this.place;if(e=this.fieldOf(t,n))return e;const r=this.fieldOf(t,s);return r===void 0?void 0:Be.axisAngle(Ft.forward,r)}ownerOf(t){return Number(this.fieldOf(t,this.place.owner)??0)}isOwner(t){return t.isOwner}request(t,e,n=null,s=0){this.check();const r=this.page.exports();if(!(r!=null&&r.purr_page_request))throw new ot("PWB0003",`${e} isn't in this build. Build the game again with \`purr web\`.`);const o=this.page.initialJoin;if(o&&(this.page.initialJoin="",t===Ln.JOIN&&this.packet.frame===0&&n===o))return;let a=0;if(n!==null){const c=new TextEncoder().encode(n);if(a=r.purr_page_buffer(c.length+1),!a)throw new ot("PWB0014",`${e}: the text is too long (${c.length} bytes)`);const l=new Uint8Array(this.page.memory().buffer,a,c.length+1);l.set(c),l[c.length]=0}if(this.statusFrame=-1,!r.purr_page_request(t,a,s>>>0))throw new ot("PWB0014",`The game refused ${e}`)}isAlive(t){return t.alive}sendCommand(t,e,n){this.sendValues(t,e,n,this.boundValues)}wantType(t){if(t<0||t>=this.schema.types.length)return;const e=t>>>5,n=1<<(t&31);(this.wanted[e]&n)===0&&(this.markWanted(t),this.viewWantEnabled&&this.packet.view&&!this.sentAll&&(this.sent[e]&n)===0&&(this.sendWant(),this.reread()))}setViewWant(t){var n;if(this.check(),this.viewWantEnabled===t)return;this.viewWantEnabled=t;const e=this.page.exports();if(!t){this.wantedDirty=!1,this.wantedSent=!1,(n=e==null?void 0:e.purr_page_view_want)==null||n.call(e,0,0,0),this.packet.view?this.reread():this.sentAll=!0;return}this.wantedDirty=this.schema.types.length>0,this.wantedDirty&&this.sendWant(),this.packet.view&&this.reread()}markWanted(t){var r;if(t<0||t>=this.schema.types.length)return;const e=t>>>5,n=1<<(t&31);if((this.wanted[e]&n)!==0)return;this.wanted[e]|=n;const s=(r=this.schema.types[t])==null?void 0:r.name;s&&this.wantedNames.add(s),this.wantedDirty=!0}syncWantAfterBind(){if(!this.wantedDirty||!this.viewWantEnabled||!this.packet.view||this.sentAll)return;let t=!1;for(let e=0;e<this.wanted.length;e++)if((this.wanted[e]&~this.sent[e])!==0){t=!0;break}t&&(this.sendWant(),this.reread())}sendWant(){const t=this.page.exports(),e=this.schema.types.length;if(this.wantedDirty=!1,!(t!=null&&t.purr_page_view_want)||!e){this.wantedSent=!1;return}const n=e+63>>>6,s=n*16,r=t.purr_page_buffer(s);if(!r){t.purr_page_view_want(0,0,0),this.wantedSent=!1;return}const o=new DataView(this.page.memory().buffer,r,s);for(let a=0;a<n*2;a++)o.setUint32(a*4,this.wanted[a],!0);for(let a=n*2;a<n*4;a++)o.setUint32(a*4,0,!0);t.purr_page_view_want(r,e,0),this.wantedSent=!0}reread(){const t=this.page.exports();if(!(t!=null&&t.purr_page_view_again)||this.packet.held||!t.purr_page_view_again())return!1;const e=this.page.memory().buffer,n=this.packet.reread(e,t.purr_page_view(),t.purr_page_view_size());if(n)throw this.fail(new ot("PWB0007",n));return this.takeInHand(),this.takeSent(),!0}takeSent(){if(!this.wantedSent){this.sentAll=!0;return}this.sent.length!==this.wanted.length&&(this.sent=new Uint32Array(this.wanted.length)),this.sent.set(this.wanted),this.sentAll=!1}startWork(...t){return this.check(),this.workQueue.startWork(...t)}endWork(t){this.workQueue.endWork(t)}workPriority(t,e){this.workQueue.workPriority(t,e)}matchesGame(t){return this.isOurGame(t)}singleValuesByName(t){this.check();const e=this.typeOf.get(t);return e===void 0?void 0:this.boundSingleton(e)}boundSingleton(t){this.check(),this.atHand(),this.wantType(t);const e=this.packet.sectionByType[t];if(!e)return;let n=e.cached;if(n!==null){const r=n[0];if(r!==void 0)return r}else e.cached=n=[void 0];const s=this.pageValues.read(this.packet,t,e.values);return n[0]=s,s}isOurGame(t){return t?t===this._game||t.typesHash===this._game.typesHash||t.name===this._game.name&&this.previousHashes.has(t.typesHash):!1}applySchema(t){var o;this.schema=t,this.typeOf.clear(),t.types.forEach((a,c)=>{this.typeOf.has(a.name)||this.typeOf.set(a.name,c)}),this.values=new Ka(t.types,t.enums??[],this._game.flags??[]),this.boundValues=(o=t.enums)!=null&&o.length?new Ka(t.types,t.enums,this._game.flags??[],!0):this.values,this.workQueue.bind(this.page,t,this.boundValues),this.pageValues=new Ka(t.types,t.enums??[],this._game.flags??[],{simulated:!0,freeze:!0,cloneMaps:!0,resolveEntity:a=>this.entityObject(a)}),this.classValues=new Ka(t.types,t.enums??[],this._game.flags??[],{simulated:!0,resolveEntity:a=>this.entityObject(a)}),this.schemaGen++,this.fields.clear(),this.asked.clear(),this.singletonTypeCache.clear();const e=(a,c)=>this.pageValues.field(this.typeOf.get(a)??-1,c);this.place={position:e("Transform","localPosition"),rotation:e("Transform","localRotation"),scale:e("Transform","localScale"),body3dPosition:e("Box3D.Body","position"),body3dRotation:e("Box3D.Body","rotation"),body2dPosition:e("Box2D.Body","position"),body2dAngle:e("Box2D.Body","angle"),owner:e("Owner","player")},this.cameraNumber=this.typeOf.get("PurrPageCamera")??-1;const n=t.types[this.cameraNumber],s=a=>{var c;return((c=n==null?void 0:n.fields.find(l=>l.name===a))==null?void 0:c.offset)??-1};this.cameraOffsets=n?["toWorld0","toWorld1","toWorld2","toWorld3","position","forward","screen"].map(s):[],this.cameraNowNumber=this.typeOf.get("PurrCameraNow")??-1,this.cameraNowOffsets=$S(t.types,this.cameraNowNumber);const r=t.types.length+63>>>6;this.wanted=new Uint32Array(r*2),this.sent=new Uint32Array(r*2),this.sentAll=!0,this.wantedSent=!1,this.wantedDirty=t.types.length>0;for(const a of["Transform","Box3D.Body","Box2D.Body"])this.markWanted(this.typeOf.get(a)??-1);for(const a of this.wantedNames){const c=this.typeOf.get(a);c!==void 0&&this.markWanted(c)}this.bindHearers(),this.giveInputAgain()}reloadLayout(t){const e=t.purr_page_schema(),n=t.purr_page_schema_size();if(e&&n>0){const s=this.page.memory().buffer,r=JSON.parse(new TextDecoder().decode(new Uint8Array(s).slice(e,e+n)));this.applySchema(r)}else this.applySchema(this.schema);this.clearReadCache(),this.onLayoutReload(this.schema),this.viewWantEnabled&&this.sendWant()}onLayoutReload(t){}clearReadCache(){this.packet.forget()}cached(t,e){this.check(),this.atHand(),this.wantType(e);const n=this.packet.sectionByType[e];if(!n||!t.alive)return;const s=this.packet.entryIndexOf(n,t);if(s<0)return;let r=n.cached;if(r!==null){const a=r[s];if(a!==void 0)return a}else n.cached=r=new Array(n.count);const o=this.pageValues.read(this.packet,e,n.values+s*n.stride);return r[s]=o,o}check(){if(this.closed)throw new ot("PWB0009","This simulation is closed. Call Simulation.load to start the game again.");if(this.failure)throw this.failure}fail(t){return this.failure||(this.failure=t),this.workQueue.dropWork(()=>this.failure),this.failure}},C(Gs,"optionNames",["relay","projectKey","hosting","region","print","printErr","canvas","camera","desyncCheck","timeTravel","checkpoint"]),Gs);function ah(i){var t,e;return((t=Nr(i,"get"))==null?void 0:t.name)??((e=Lr(i,"get"))==null?void 0:e.name)??i.name}function ch(i){const t=i;if(!t||typeof t!="object"||typeof t.runtime!="string"||!t.program||typeof t.program.url!="string"||typeof t.typesHash!="string"){const e=t&&typeof t=="object"&&"kind"in t;throw new ot("PWB0003",`Simulation.load needs the game, \`import { game } from "./game/game.js"\`, not ${se(i)}`+(e?". Pass `game` itself.":""))}}function WS(i,t){if(!i||typeof i!="object")throw new ot("PWB0010",`Simulation.load's options must be an object, like { canvas: renderer.domElement }, not ${se(i)}`);for(const e of Object.keys(i)){if(e==="host"||e==="join")throw new ot("PWB0010",`Simulation.load has no \`${e}\` option. Call \`await Simulation.load(game)\`, then \`Session.${e==="host"?"open()":"join(code)"}\`.`);if(!t.includes(e))throw new ot("PWB0010",`Simulation.load has no option "${e}". Use ${t.join(", ")}.`)}if(i.canvas!==void 0&&(typeof HTMLElement>"u"||!(i.canvas instanceof HTMLElement)))throw new ot("PWB0010",`Simulation.load's \`canvas\` must be an element, like renderer.domElement, not ${se(i.canvas)}`);i.camera!==void 0&&Zm(i.camera,"Simulation.load's `camera`");for(const e of["relay","projectKey","region"])if(i[e]!==void 0&&typeof i[e]!="string")throw new ot("PWB0010",`Simulation.load's \`${e}\` must be a string, not ${se(i[e])}`);if(i.hosting!==void 0&&i.hosting!=="consensus"&&i.hosting!=="player-hosted")throw new ot("PWB0010",`Simulation.load's \`hosting\` must be "consensus" or "player-hosted", not ${se(i.hosting)}`);if(i.region&&i.hosting==="player-hosted")throw new ot("PWB0010",'Simulation.load\'s `region` is where a Consensus room opens. Remove `region`, or `hosting: "player-hosted"`.');if(i.checkpoint!==void 0&&!(i.checkpoint instanceof Uint8Array))throw new ot("PWB0010",`Simulation.load's \`checkpoint\` must be a Uint8Array from sim.saveCheckpoint(), not ${se(i.checkpoint)}`)}const wu=["position.x","position.y","position.z","angles.x","angles.y","angles.z","lens.fieldOfView","lens.aspect","lens.nearClipPlane","lens.farClipPlane","lens.orthographicSize","lens.orthographic"];function $S(i,t){var s;const e=(s=i[t])==null?void 0:s.fields.find(r=>r.name==="camera"),n=e?i[e.ref]:void 0;return wu.map(r=>{var l;const[o,a]=r.split("."),c=n==null?void 0:n.fields.find(h=>h.name===o);if(!e||!c)return-1;if(c.kind==="struct"){const h=(l=i[c.ref])==null?void 0:l.fields.find(u=>u.name===a);return h?e.offset+c.offset+h.offset:-1}return e.offset+c.offset+"xyz".indexOf(a)*4})}function os(i,t){const e=Math.round(Math.min(Math.max(i*t,-2e9),2e9));return Number.isNaN(e)?0:e}function lh(i,t){if(!Number.isFinite(t))return i;const n=((Math.round(t*(16777216/(2*Math.PI)))&16777215)-(i&16777215)+8388608&16777215)-8388608;return i+n|0}function Zm(i,t){const e=n=>{const s=i[n],r=s==null?void 0:s.elements;return!!r&&typeof r=="object"&&r.length===16&&typeof r[0]=="number"};if(!i||typeof i!="object"||!e("matrixWorld")||!e("projectionMatrixInverse"))throw new ot("PWB0010",`${t} must be the camera the page draws with, like the THREE.PerspectiveCamera it gives renderer.render(scene, camera) (anything with Three.js's matrixWorld and projectionMatrixInverse), not ${se(i)}`)}const Ln={START:1,JOIN:2,LEAVE:4,OPEN:5,CLOSE:6,KICK:7,KICK_ALL:8,END:9,BAN:13,UNBAN:14};function oi(i){if(!hn||hn==="loading")throw new ot("PWB0009",`${i} needs a running simulation. Call \`await Simulation.load(game)\` first.`);return hn}function hh(i,t){if(typeof t!="number"||!Number.isInteger(t)||t<1)throw new ot("PWB0010",`${i} needs a player number from 1, not ${se(t)}`);return t}const uh=Object.freeze({open(){oi("Session.open()").request(Ln.OPEN,"Session.open()")},join(i){const t=oi("Session.join(...)");if(typeof i!="string"||!/^[0-9a-z]+(\/[0-9]+)?$/i.test(i.trim()))throw new ot("PWB0010",`Session.join needs a room code from the host's Session.room, like "K7QF2M", not ${se(i)}`);t.request(Ln.JOIN,"Session.join(...)",i.trim())},leave(){oi("Session.leave()").request(Ln.LEAVE,"Session.leave()")},kick(i,t=""){oi("Session.kick(...)").request(Ln.KICK,"Session.kick(...)",t,hh("Session.kick(...)",i))},kickAll(i=""){oi("Session.kickAll()").request(Ln.KICK_ALL,"Session.kickAll()",i)},ban(i,t=""){oi("Session.ban(...)").request(Ln.BAN,"Session.ban(...)",t,hh("Session.ban(...)",i))},unban(i){oi("Session.unban(...)").request(Ln.UNBAN,"Session.unban(...)",null,hh("Session.unban(...)",i))},close(){oi("Session.close()").request(Ln.CLOSE,"Session.close()")},end(){oi("Session.end()").request(Ln.END,"Session.end()")},start(){oi("Session.start()").request(Ln.START,"Session.start()")},onDisconnected(i){if(typeof i!="function")throw new ot("PWB0010",`Session.onDisconnected needs a function that takes ({ reason, message }), not ${se(i)}`);const t=e=>i(e);return Mu.add(t),()=>{Mu.delete(t)}},get room(){return!hn||hn==="loading"?"":hn.status.room}});let zp=Promise.resolve();function XS(i,t,e){const n=t.purr_page_schema(),s=t.purr_page_schema_size(),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e.buffer).slice(n,n+s)));if(r.typesHash!==i.typesHash)throw new ot("PWB0007",`game.js and the game program are from different builds (${i.typesHash} and ${r.typesHash}). Run \`purr web\` again, then reload the page without its cache.`);return r}async function bu(i,t,e,n=!1){var p;const s=n||typeof location>"u"?"":(new URLSearchParams(location.search).get("join")??"").replace(/[^0-9a-z/]/gi,""),r=s?["--join",s]:[];t.hosting!=="player-hosted"&&r.push("--hosting","consensus"),t.region&&r.push("--region",t.region);let o=()=>{};const a=new Promise((m,x)=>{o=x});a.catch(()=>{});let c=!1;const l=(m,x=!0)=>{if(c)return;c=!0;const _=(e==null?void 0:e())??null;_?_.fail(m):o(m),x&&Jb(m)},h=new $b,u=t.print??(m=>console.log(m)),f=t.printErr??(m=>console.error(m)),d={wait:!0,pageFrames:!0,arguments:r,initialJoin:s,unlinked:globalThis.PURR_DEV_SERVER===!0,resumes:n,onBackgroundFrame:()=>{const m=(e==null?void 0:e())??null;m&&m.backgroundFrame()},print:m=>{h.heard(m),u(m)},printErr:m=>{h.heard(m),f(m)},onAbort:m=>{var E;const x=((E=g.program)==null?void 0:E.call(g))??null,{message:_,...y}=bp(m,h.all(),x);l(new ot("PWB0005",_,{cause:m,...y}))},onExit:m=>{const{message:x,..._}=bp(null,h.all(),null,m);l(new ot("PWB0005",x,_),m!==0)}};t.relay&&(d.relay=t.relay),t.projectKey&&(d.projectKey=t.projectKey);const g=d,v=zp.then(()=>(globalThis.Purr=d,globalThis.PURR_FILES={program:i.program,...i.pack?{pack:i.pack}:{}},YS(i.runtime)));zp=v.catch(()=>{});try{return await Promise.race([v,a]),await jS(i,g,a)}catch(m){throw(p=g.dispose)==null||p.call(g),m}}async function jS(i,t,e){for(t.start().catch(()=>{});;){const s=t.exports();if(s&&s.purr_page_ready&&s.purr_page_ready())break;if(s&&!s.purr_page_ready)throw new ot("PWB0003","This build isn't for a web page. Build the game with `purr web`, not `purr build --web` or `purr unity --web`.");await Promise.race([new Promise(r=>setTimeout(r,4)),e])}const n=XS(i,t.exports(),t.memory());return{page:t,schema:n}}async function qS(i,t,e){var o;let n=null;const{page:s,schema:r}=await bu(i,t,()=>n);try{n=e(s,r)}catch(a){throw(o=s.dispose)==null||o.call(s),a}return n}function YS(i){return new Promise((t,e)=>{const n=document.createElement("script");n.src=i,n.async=!0,n.onload=()=>{n.remove(),t()},n.onerror=()=>{n.remove(),e(new ot("PWB0004",`Couldn't download ${i}, which runs the game. Open the page from a web server, not from disk. If the file is missing, run \`purr web\` again.`))},document.head.appendChild(n)})}const wr=10,Km=new Float64Array(16);Km[15]=1;class JS{constructor(t){C(this,"model");C(this,"entities",[]);C(this,"drawn",new Uint8Array(0));C(this,"views",[]);C(this,"last",new Float32Array(0));C(this,"sizes",new Float32Array(0));C(this,"read",{arrangement:-1,rows:-1,transform:-1,body3d:-1,body2d:-1});C(this,"bounds",{min:new Float64Array(3),max:new Float64Array(3),scale:0});C(this,"place",new Float64Array(wr));C(this,"world",new Float64Array(16));C(this,"above",new Float64Array(16));this.model=t}arrange(){const t=this.entities.length;if(this.drawn.length<t&&(this.drawn=new Uint8Array(Math.max(t,this.drawn.length*2))),this.drawn.fill(1,0,t),this.last.length<t*wr){const e=new Float32Array(Math.max(t,this.drawn.length)*wr).fill(NaN);e.set(this.last),this.last=e;const n=new Float32Array(e.length/wr);n.set(this.sizes),this.sizes=n}this.model.show(t),this.forget()}forget(){this.read.arrangement=-1}put(t,e,n){var B,F;this.model.settle();const{sectionByType:s}=t,r=this.read,o=n.transform>=0?s[n.transform]:void 0,a=o?t.rowsOf(n.transform):void 0,c=(a==null?void 0:a.version)??0,l=(o==null?void 0:o.version)??0,h=n.body3d>=0?((B=s[n.body3d])==null?void 0:B.version)??0:0,u=n.body2d>=0?((F=s[n.body2d])==null?void 0:F.version)??0:0;if(r.arrangement===t.arrangement&&r.rows===c&&r.transform===l&&r.body3d===h&&r.body2d===u)return;r.arrangement=t.arrangement,r.rows=c,r.transform=l,r.body3d=h,r.body2d=u;const{entities:f,drawn:d,last:g,sizes:v,bounds:p,model:m}=this,{matrices:x}=m,{min:_,max:y}=p,E=a==null?void 0:a.index,b=o?o.values>>2:0,S=o?o.stride>>2:0;let T=f.length,M=0,w=0,A=1/0,U=1/0,N=1/0,z=-1/0,k=-1/0,V=-1/0;for(let L=0,j=0,J=0;L<f.length;L++,j+=16,J+=wr){const nt=f[L],vt=d[L]&&E&&!nt.parent?E[nt.row]:-1;let $=!1;if(vt>=0){const wt=b+vt*S;if($=g[J]!==e[wt]||g[J+1]!==e[wt+1]||g[J+2]!==e[wt+2]||g[J+3]!==e[wt+3]||g[J+4]!==e[wt+4]||g[J+5]!==e[wt+5]||g[J+6]!==e[wt+6]||g[J+7]!==e[wt+7]||g[J+8]!==e[wt+8]||g[J+9]!==e[wt+9],$){for(let Lt=0;Lt<wr;Lt++)g[J+Lt]=e[wt+Lt];fh(g,J,x,j),v[L]=Bp(x,j)}}else g[J]=NaN,d[L]&&this.placeUnder(t,nt,e,n),$=KS(d[L]?this.world:Km,x,j),v[L]=Bp(x,j);if($&&(L<T&&(T=L),M=L+1),!d[L])continue;const Q=x[j+12],dt=x[j+13],it=x[j+14],Tt=v[L];Q<A&&(A=Q),Q>z&&(z=Q),dt<U&&(U=dt),dt>k&&(k=dt),it<N&&(N=it),it>V&&(V=it),Tt>w&&(w=Tt)}_[0]=A,_[1]=U,_[2]=N,y[0]=z,y[1]=k,y[2]=V,p.scale=Math.sqrt(w),m.moved(Math.min(T,M),M,p)}placeUnder(t,e,n,s){s.read(t,e,n,this.place),fh(this.place,0,this.world,0);for(let r=e.parent;r;r=r.parent)s.read(t,r,n,this.place),fh(this.place,0,this.above,0),ZS(this.above,this.world)}}function fh(i,t,e,n){const s=i[t+3],r=i[t+4],o=i[t+5],a=i[t+6],c=i[t+7],l=i[t+8],h=i[t+9],u=s+s,f=r+r,d=o+o,g=s*u,v=s*f,p=s*d,m=r*f,x=r*d,_=o*d,y=a*u,E=a*f,b=a*d;e[n]=(1-(m+_))*c,e[n+1]=(v+b)*c,e[n+2]=(p-E)*c,e[n+3]=0,e[n+4]=(v-b)*l,e[n+5]=(1-(g+_))*l,e[n+6]=(x+y)*l,e[n+7]=0,e[n+8]=(p+E)*h,e[n+9]=(x-y)*h,e[n+10]=(1-(g+m))*h,e[n+11]=0,e[n+12]=i[t],e[n+13]=i[t+1],e[n+14]=i[t+2],e[n+15]=1}function ZS(i,t){for(let e=0;e<16;e+=4){const n=t[e],s=t[e+1],r=t[e+2],o=e===12?1:0;for(let a=0;a<3;a++)t[e+a]=i[a]*n+i[4+a]*s+i[8+a]*r+i[12+a]*o}}function Bp(i,t){const e=i[t],n=i[t+1],s=i[t+2],r=i[t+4],o=i[t+5],a=i[t+6],c=i[t+8],l=i[t+9],h=i[t+10],u=Math.abs(e*r+n*o+s*a),f=Math.abs(r*c+o*l+a*h),d=Math.abs(c*e+l*n+h*s);return Math.max(e*e+n*n+s*s+u+d,r*r+o*o+a*a+u+f,c*c+l*l+h*h+f+d)}function KS(i,t,e){let n=!1;for(let s=0;s<16;s++){const r=Math.fround(i[s]);t[e+s]!==r&&(t[e+s]=r,n=!0)}return n}class QS extends Jm{constructor(e,n,s,r){super(e,n,s,r);C(this,"factories",[]);C(this,"shown",[]);C(this,"viewed",[]);C(this,"instancing",[]);C(this,"instancedIn",new Int32Array(0));C(this,"arrangement",-1);C(this,"under",null);C(this,"standing",new WeakSet);C(this,"parts");C(this,"transformType",-1);C(this,"body3dType",-1);C(this,"body3dPosOffset",-1);C(this,"body3dRotOffset",-1);C(this,"body2dType",-1);C(this,"body2dPosOffset",-1);C(this,"body2dAngleOffset",-1);C(this,"animatedType",-1);C(this,"animatedLocalType",-1);C(this,"animPoseOffset",-1);C(this,"animPoseElem",0);C(this,"animBonesOffset",-1);C(this,"animBonesElem",0);C(this,"textDecoder",new TextDecoder);C(this,"with",[]);C(this,"passes",0);C(this,"places",{transform:-1,body3d:-1,body2d:-1,read:()=>{}});C(this,"flat",{view:new Float64Array(16),lens:new Float64Array(16),toWorld:new Float64Array(16)});C(this,"instanceViews",new Map);this.parts=this.makeParts({want:o=>this.wantType(o),isOurs:o=>this.matchesGame(o),isModel:o=>this.standsForEntity(o)}),this.cachePoseOffsets(s),this.listen(o=>this.show(o))}discard(e){this.detach(e)}bonesOf(e){return new Map}makeParts(e){return null}standsForEntity(e){return this.standing.has(e)}flatCamera(e,n,s,r,o,a){const c=Math.hypot(s-e,r-n),l=Math.hypot(o-e,a-n);if(this.namedCamera||!(c>0&&l>0))return;const{view:h,lens:u,toWorld:f}=this.flat,d=(s-e)/c,g=(r-n)/c;h.set([d,g,0,0,-g,d,0,0,0,0,1,0,e,n,10,1]),u.set([c,0,0,0,0,l,0,0,0,0,-10,0,0,0,-10,1]),f.set([s-e,r-n,0,0,o-e,a-n,0,0,0,0,-10,0,e,n,0,1]),this.pageCamera(f,{x:e,y:n,z:10},{x:0,y:0,z:-1},{matrixWorld:{elements:h},projectionMatrixInverse:{elements:u}})}onLayoutReload(e){this.cachePoseOffsets(e);for(const n of this.factories)n.type=e.types.findIndex(s=>s.name===n.name);this.factories.length&&this.wantShown();for(const n of this.instancing)n.forget();this.arrangement=-1}wantShown(){var e;for(const n of this.factories)this.wantType(n.type);for(const n of[this.body3dType,this.body2dType,this.animatedType,this.animatedLocalType])this.wantType(n);(e=this.parts)==null||e.ready()}cachePoseOffsets(e){var l,h,u,f,d;(l=this.parts)==null||l.layout(e),this.transformType=e.types.findIndex(g=>g.name==="Transform"),this.body3dType=e.types.findIndex(g=>g.name==="Box3D.Body");const n=this.body3dType>=0?e.types[this.body3dType]:void 0;this.body3dPosOffset=((h=n==null?void 0:n.fields.find(g=>g.name==="position"))==null?void 0:h.offset)??-1,this.body3dRotOffset=((u=n==null?void 0:n.fields.find(g=>g.name==="rotation"))==null?void 0:u.offset)??-1,this.body2dType=e.types.findIndex(g=>g.name==="Box2D.Body");const s=this.body2dType>=0?e.types[this.body2dType]:void 0;this.body2dPosOffset=((f=s==null?void 0:s.fields.find(g=>g.name==="position"))==null?void 0:f.offset)??-1,this.body2dAngleOffset=((d=s==null?void 0:s.fields.find(g=>g.name==="angle"))==null?void 0:d.offset)??-1,this.animatedType=e.types.findIndex(g=>g.name==="Animator.Animated");const r=this.animatedType>=0?e.types[this.animatedType]:void 0;this.animatedLocalType=typeof(r==null?void 0:r.local)=="number"?r.local:-1;const o=this.animatedLocalType>=0?e.types[this.animatedLocalType]:void 0,a=o==null?void 0:o.fields.find(g=>g.name==="pose"),c=o==null?void 0:o.fields.find(g=>g.name==="boneNames");this.animPoseOffset=(a==null?void 0:a.offset)??-1,this.animPoseElem=(a==null?void 0:a.element)??0,this.animBonesOffset=(c==null?void 0:c.offset)??-1,this.animBonesElem=(c==null?void 0:c.element)??0,this.places={transform:this.transformType,body3d:this.body3dType,body2d:this.body2dType,read:(g,v,p,m)=>this.readPlace(g,v,p,m)}}models(e,n){const s=this.kindOf(e,"models");if(typeof n!="function")throw new ot("PWB0011",`models(${s.name}, ...) needs a function that makes a model, like \`() => model.clone()\`, not ${se(n)}`);this.factories.push({...s,create:n,instances:null,version:-1}),this.wantShown(),!this.parts&&s.defined&&this.sayUnmoved(s.defined)}instanced(e,n){var a;const s=this.kindOf(e,"instances");s.simulated&&this.checkViews(s.simulated,s.name);for(const{simulated:c}of((a=s.defined)==null?void 0:a.views)??[])this.checkViews(c,s.name);const r=s.defined?Vp(s.defined)[0]:void 0;if(r)throw new ot("PWB0011",`instances(${s.name}, ...): ${s.name}.${r.key} moves "${r.mesh}" of its car's model, and an instance has no parts to move. Show it with sim.models(${s.name}, ...).`);const o=new JS(n(s.name));this.factories.push({...s,create:null,instances:o,version:-1}),this.instancing.push(o),this.wantShown()}kindOf(e,n){const s=Nr(e,n),r=s?null:Lr(e,n),o=s?s.component:r?r.component:e,a=this.typeNumber(o,n),c=o.name;if(o.kind!=="component")throw new ot("PWB0011",`${n} needs a component, and ${c} is a ${o.kind}. `+(o.kind==="singleton"?"A singleton has no entities to show.":"Send a command with sim.send."));const l=this.factories.find(h=>h.type===a);if(l){const h=l.create?"models":"instances";throw new ot("PWB0011",h===n&&n==="models"?`models was called twice for ${c}. Use one function and pick the model by its entity.`:h===n?`instances was called twice for ${c}. The first call draws its entities.`:`${n}(${c}, ...): ${h}(${c}, ...) shows its entities already. Keep the one of the two you want.`)}return{type:a,name:c,simulated:r?e:null,defined:s}}checkViews(e,n){const{name:s,views:r}=Lr(e,"instances"),o=e.prototype,a=r.find(c=>o[c].length>0);if(a!==void 0)throw new ot("PWB0011",`instances(${n}, ...): ${s}.${a} is a @view that takes the model, and instances are one object for every ${n}, so there is no model of each to give it. Show them with sim.models(${n}, ...), or take the parameter out of ${s}.${a} and leave to it what isn't the model's.`)}sayUnmoved(e){for(const{key:n,mesh:s}of Vp(e))console.error(new ot("PWB0011",`${e.name}.${n} moves "${s}", and this renderer's binding moves no wheels. Leave \`mesh\` out and place the wheel in a @view by its worldPose(), or give the binding a makeParts, as @purrnet/three has.`).message)}modelOf(e){const n=this.entity(e,"modelOf").shown;return n!=null&&n.model?n.object:void 0}close(){for(const e of this.shown)this.drop(e);this.shown.length=this.viewed.length=0;for(const{model:e}of this.instancing)this.detach(e.object),e.dispose();this.instancing.length=0,super.close()}show(e){var s;if(this.factories.length&&((s=this.parts)==null||s.ready()),this.rearranged(e)){this.collectModels(e),this.attachParents(),this.dropUnseen(),this.arrangement=e.arrangement,this.under=this.root;for(const r of this.factories)r.version=e.rowsOf(r.type).version}else for(const r of this.shown)if(this.modelParent(r.object)!==r.under){this.attachParents();break}this.placeModels(e),this.instancing.length&&this.placeInstances(e);const n=this.viewed;for(let r=0;r<n.length;r++){const{views:o,object:a}=n[r];for(const c of o){const l=c.of;for(const h of c.names)l[h].call(l,a)}}for(const{views:r}of this.instancing)for(let o=0;o<r.length;o++){const a=r[o].of;for(const c of r[o].names)a[c].call(a)}}rearranged(e){if(e.arrangement!==this.arrangement||this.root!==this.under)return!0;for(const n of this.factories)if(e.rowsOf(n.type).version!==n.version)return!0;return!1}collectModels(e){var s;const n=++this.passes;this.instancing.length&&this.instancedIn.length<e.entities.length&&(this.instancedIn=new Int32Array(e.entities.length*2));for(const r of this.factories){if(r.instances){this.collectInstances(e,r,r.instances);continue}const o=e.entitiesWith(r.type,this.with);for(let a=0;a<o.length;a++){const c=o[a];if(this.instancedIn[c.row]===n)continue;let l=c.shown;if(!l){const h=r.defined?this.definedObjectOf(r.defined,c):null,u=r.simulated?this.objectOf(r.simulated,c):null,f=r.create(h??u??c);if(this.atHand(),!this.isModel(f))throw new ot("PWB0011",`models(${r.name}, ...) must return ${this.modelKind}, not ${se(f)}`);const d=[];if(u){const g=((s=Lr(u.constructor,"models"))==null?void 0:s.views)??[];g.length&&d.push({of:u,names:g})}else if(r.defined)for(const g of r.defined.views)g.names.length&&d.push({of:this.objectOf(g.simulated,c),names:g.names});l=this.showWith(c,f,!0,d),d.length&&this.viewed.push(l)}l.seen=n}}}collectInstances(e,n,s){var u;const r=this.passes,{views:o}=s,a=e.entitiesWith(n.type,s.entities);s.arrange(),o.length=0;const c=n.simulated,l=!!c&&li.some(f=>f.info.views.length>0&&(f.type===c||f.type.prototype instanceof c)),h=this.animatedType>=0&&e.sectionByType[this.animatedType]!==void 0;for(let f=0;f<a.length;f++){const d=a[f],g=d.shown;if(this.instancedIn[d.row]===r||g!=null&&g.model&&g.seen===r){s.drawn[f]=0;continue}if(h&&e.valueOf(this.animatedType,d)>=0)throw new ot("PWB0011",`instances(${n.name}, ...): an entity of ${n.name} has an animator, which moves the bones of a model, and an instance has none. Show it with sim.models(${n.name}, ...).`);if(this.instancedIn[d.row]=r,g!=null&&g.model&&this.takeOut(g),l){const v=this.objectOf(c,d),{names:p}=this.viewsOf(v.constructor,n.name);p.length&&o.push({of:v,names:p})}for(const v of((u=n.defined)==null?void 0:u.views)??[])v.names.length&&o.push({of:this.objectOf(v.simulated,d),names:v.names})}}viewsOf(e,n){let s=this.instanceViews.get(e);return s||(this.checkViews(e,n),this.instanceViews.set(e,s={names:Lr(e,"instances").views})),s}showWith(e,n,s,r){const o={entity:e,object:n,under:this.root,model:s,seen:this.passes,views:r,boneLookup:null,bones:null,boneCount:0,boneWait:0,parts:null,partsOf:-1};return this.standing.add(n),e.shown=o,this.shown.push(o),o}attachParents(){const e=this.passes,n=this.root;for(const s of this.shown){if(s.seen!==e||!s.model)continue;let r=s;for(let o=r.entity.parent;o;o=o.parent){const a=o.shown??this.showWith(o,this.makeGroup(),!1,[]);if(a.seen=e,r.under=a.object,this.modelParent(r.object)!==a.object){for(let c=this.modelParent(a.object);c;c=this.modelParent(c))if(c===r.object){this.detach(a.object);break}this.attach(a.object,r.object)}r=a}r.under=n,this.modelParent(r.object)!==n&&this.attach(n,r.object)}}dropUnseen(){const e=this.passes;let n=!1;for(const s of this.shown)s.seen!==e&&(this.drop(s),n=!0);n&&(kp(this.shown,e),kp(this.viewed,e))}takeOut(e){this.drop(e),this.shown.splice(this.shown.indexOf(e),1);const n=this.viewed.indexOf(e);n>=0&&this.viewed.splice(n,1)}drop(e){this.discard(e.object),e.entity.shown=void 0}placeModels(e){const n=e.view;if(!n)return;const s=this.transformType>=0?e.sectionByType[this.transformType]:void 0,r=s?e.rowsOf(this.transformType).index:t2,o=Hp(n),a=s?s.values>>2:0,c=s?s.stride>>2:0,l=this.animatedLocalType>=0&&e.localSections.has(this.animatedLocalType),h=this.shown,u=this.parts;for(let f=0;f<h.length;f++){const d=h[f],{entity:g,object:v}=d,p=r[g.row]??-1;if(p>=0){const m=a+p*c;this.placeAt(v,o,m,m+3,m+7)}else this.placeBody(e,g,v,o);l&&this.applyBones(e,d,o),u&&(d.partsOf!==u.version&&(d.parts=d.model?u.of(e,g):null,d.partsOf=u.version),d.parts&&u.place(e,g,v,d.parts))}}placeInstances(e){if(!e.view)return;const n=Hp(e.view),s=this.root;for(const r of this.instancing){const{object:o}=r.model;this.modelParent(o)!==s&&this.attach(s,o),r.put(e,n,this.places)}}readPlace(e,n,s,r){const o=this.transformType>=0?e.valueOf(this.transformType,n)>>2:-1;if(o>=0){for(let l=0;l<10;l++)r[l]=s[o+l];return}r.set(e2);const a=this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,n):-1,c=a<0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,n):-1;if(a>=0){for(let l=0;l<3;l++)r[l]=s[(a+this.body3dPosOffset>>2)+l];for(let l=0;l<4;l++)r[3+l]=s[(a+this.body3dRotOffset>>2)+l]}else if(c>=0){for(let h=0;h<2;h++)r[h]=s[(c+this.body2dPosOffset>>2)+h];const l=s[c+this.body2dAngleOffset>>2]*.5;r[5]=Math.sin(l),r[6]=Math.cos(l)}}placeBody(e,n,s,r){const o=this.body3dType>=0&&this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,n):-1;if(o>=0){this.placeAt(s,r,o+this.body3dPosOffset>>2,o+this.body3dRotOffset>>2,-1);return}const a=this.body2dType>=0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,n):-1;if(a>=0){const c=a+this.body2dPosOffset>>2,l=r[a+this.body2dAngleOffset>>2]*.5;this.move(s,r[c],r[c+1],0,0,0,Math.sin(l),Math.cos(l))}}placeAt(e,n,s,r,o){this.move(e,n[s],n[s+1],n[s+2],n[r],n[r+1],n[r+2],n[r+3]),o>=0&&this.resize(e,n[o],n[o+1],n[o+2])}applyBones(e,n,s){if(this.animPoseOffset<0||this.animPoseElem!==40||!e.view)return;const r=e.view,o=e.valueOf(this.animatedLocalType,n.entity,!0);if(o<0)return;const a=e.entry(r.getUint32(o+this.animPoseOffset,!0));if(!a||a.length<40)return;const c=Math.floor(a.length/40);if(n.boneWait&&--n.boneWait===0&&(n.bones=null,n.boneLookup=null),!n.bones||n.boneCount!==c){const h=n.boneLookup??(n.boneLookup=this.bonesOf(n.object)),u=new Array(c).fill(null);if(this.animBonesOffset>=0&&this.animBonesElem>0){const f=e.entry(r.getUint32(o+this.animBonesOffset,!0));if(f){const d=Math.min(c,Math.floor(f.length/this.animBonesElem));for(let g=0;g<d;g++){const v=e.entry(r.getUint32(f.at+g*this.animBonesElem,!0));if(!v)continue;const p=this.textDecoder.decode(new Uint8Array(r.buffer,r.byteOffset+v.at,v.length).slice());u[g]=h.get(p)??null}}}n.bones=u,n.boneWait=u.some(f=>f)?0:10,n.boneCount=c}const l=n.bones;for(let h=0;h<c;h++){const u=l[h],f=(a.at>>2)+h*10;u&&this.placeAt(u,s,f,f+3,f+7)}}}function kp(i,t){let e=0;for(const n of i)n.seen===t&&(i[e++]=n);i.length=e}function Vp(i){var e;const t=(e=$s.find(n=>n.info===i))==null?void 0:e.def;return i.slots.flatMap(({key:n,componentName:s})=>{var o;const r=s==="Box3D.Wheel"?(o=t==null?void 0:t.components[n])==null?void 0:o.mesh:void 0;return r===void 0?[]:[{key:n,mesh:r}]})}const t2=new Int32Array(0),e2=[0,0,0,0,0,0,1,1,1,1],n2=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function Hp(i){const t=i.byteLength>>2;if(n2&&(i.byteOffset&3)===0)return new Float32Array(i.buffer,i.byteOffset,t);const e=new Float32Array(t);for(let n=0;n<t;n++)e[n]=i.getFloat32(n*4,!0);return e}const i2=Number.parseInt(Xc)<186,Qm=new WeakSet,Gp=new WeakSet;function s2(i){if(!i2)return;Qm.add(i);const t=n=>function(...s){r2(s[0]),n.apply(this,s)};let e=t(i.onBeforeRender);Object.defineProperty(i,"onBeforeRender",{enumerable:!0,configurable:!0,get:()=>e,set:n=>{e=t(n)}})}function r2(i){const t=i._objects;if(!t||Gp.has(t))return;Gp.add(t);const e=t.createRenderObject;t.createRenderObject=function(...n){const s=e.apply(this,n),r=s.object;if(!Qm.has(r))return s;const o=()=>s.dispose(),{onDispose:a,getNodeBuilderState:c}=s;return r.addEventListener("dispose",o),s.onDispose=()=>{r.removeEventListener("dispose",o),a.call(s)},s.getNodeBuilderState=()=>{const{count:l}=r;r.count=r.instanceMatrix.count;try{return c.call(s)}finally{r.count=l}},s}}const o2=64;class a2{constructor(t,e,n){C(this,"object");C(this,"sphere",new qi);C(this,"colors",null);h2(t,e,n),this.object=new An(e,n,o2),this.object.count=0,this.object.instanceMatrix.setUsage(Gf),this.object.boundingSphere=this.sphere.makeEmpty(),s2(this.object),Object.defineProperty(this.object,"instanceColor",{enumerable:!0,configurable:!0,get:()=>this.colors,set:s=>{s!==this.colors&&(this.release(),this.colors=s)}})}get matrices(){return this.object.instanceMatrix.array}show(t){const e=this.object.instanceMatrix.count;t>e&&this.grow(Math.max(t,e*2)),this.object.count=t}grow(t){const e=this.object,{colors:n}=this;this.release();const s=new Float32Array(t*16);if(s.set(e.instanceMatrix.array),e.instanceMatrix=new Cc(s,16).setUsage(Gf),!n)return;const{itemSize:r}=n,o=new Float32Array(t*r).fill(1);o.set(n.array),this.colors=new Cc(o,r).setUsage(n.usage)}release(){const t=this.object,{morphTexture:e}=t;t.morphTexture=null,t.dispose(),t.morphTexture=e}moved(t,e,{min:n,max:s,scale:r}){const o=this.object,a=o.instanceMatrix;if(e>t){for(const h of a.updateRanges)t=Math.min(t,h.start/16),e=Math.max(e,(h.start+h.count)/16);a.clearUpdateRanges(),a.addUpdateRange(t*16,(e-t)*16),a.needsUpdate=!0}if(o.boundingBox=null,o.boundingSphere=this.sphere,n[0]>s[0]){this.sphere.makeEmpty();return}o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const{center:c,radius:l}=o.geometry.boundingSphere;this.sphere.center.set((n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2),this.sphere.radius=Math.hypot(s[0]-n[0],s[1]-n[1],s[2]-n[2])/2+(c.length()+l)*r}settle(){const{position:t,quaternion:e,scale:n}=this.object;t.equals(c2)||t.set(0,0,0),(e.x||e.y||e.z||e.w!==1)&&e.set(0,0,0,1),n.equals(l2)||n.set(1,1,1)}dispose(){this.object.dispose()}}const c2=new D,l2=new D(1,1,1);function h2(i,t,e){const n=`instances(${i}, geometry, material)`;if(!(t!=null&&t.isBufferGeometry)){const o=t==null?void 0:t.isMesh;throw new ot("PWB0011",`${n} needs a Three.js BufferGeometry, not ${se(t)}. `+(o?"Pass the mesh's parts: mesh.geometry, mesh.material.":typeof t=="function"?"Every instance is drawn with the same one, so pass it and not a function that makes it.":`Like \`sim.instances(${i}, new BoxGeometry(), new MeshStandardMaterial())\`.`))}const s=Array.isArray(e)?e:[e],r=s.find(o=>!(o!=null&&o.isMaterial));if(r!==void 0||!s.length||e===void 0)throw new ot("PWB0011",`${n} needs a Three.js Material, or an array of them for the geometry's groups, not ${se(Array.isArray(e)?r:e)}`)}const Pi="Box3D.Wheel";function pf(i,t,e){for(const n of i.children)t(n)||(e(n),pf(n,t,e))}class u2{constructor(t){C(this,"host");C(this,"version",0);C(this,"bound",-1);C(this,"schema",{typesHash:"",types:[],enums:[]});C(this,"wheelType",-1);C(this,"center",0);C(this,"rotation",0);C(this,"distance",0);C(this,"target",0);C(this,"steer",0);C(this,"compression",0);C(this,"angle",0);C(this,"cars",[]);C(this,"turns",new WeakMap);C(this,"said",new Set);C(this,"at",new D);C(this,"turned",new mi);C(this,"by",new mi);this.host=t}layout(t){var n,s,r;this.schema=t,this.bound=-1,this.wheelType=this.typeOf(Pi),this.center=this.offset(Pi,"center"),this.rotation=this.offset(Pi,"rotation"),this.distance=this.offset(Pi,"suspensionDistance"),this.target=this.offset(Pi,"targetPosition"),this.steer=this.offset(Pi,"steerAngle"),this.compression=this.offset(Pi,"compression");const e=(n=t.types[this.wheelType])==null?void 0:n.fields.find(o=>o.name==="turned");this.angle=this.offset(Pi,"turned")+(((r=(s=t.types[(e==null?void 0:e.ref)??-1])==null?void 0:s.fields.find(o=>o.name==="angle"))==null?void 0:r.offset)??0)}typeOf(t){return this.schema.types.findIndex(e=>e.name===t)}offset(t,e){var n,s;return((s=(n=this.schema.types[this.typeOf(t)])==null?void 0:n.fields.find(r=>r.name===e))==null?void 0:s.offset)??0}ready(){if(!(this.bound===$s.length||this.wheelType<0)){this.bound=$s.length,this.version++,this.cars=[];for(const{def:t,info:e}of[...$s].reverse()){const n=this.host.isOurs(e.game)?this.typeOf(e.component.name):-1;if(n<0||this.cars.some(r=>r.type===n))continue;const s=[];for(const{key:r,componentName:o,part:a}of e.slots){const c=o===Pi?t.components[r].mesh:void 0;c!==void 0&&a&&s.push({car:e.name,key:r,mesh:c,kept:this.typeOf(a),of:this.offset(a,"of")})}if(this.cars.push({type:n,wheels:s}),!!s.length)for(const r of[n,this.wheelType,...s.map(o=>o.kept)])this.host.want(r)}}}of(t,e){const n=this.cars.find(s=>s.wheels.length&&t.valueOf(s.type,e)>=0);return(n==null?void 0:n.wheels.map(s=>({wheel:s,entity:null,child:null,between:[],turn:new mi,searched:-1,wait:0})))??null}place(t,e,n,s){var l;const r=t.view;if(!r)return;const{at:o,turned:a,by:c}=this;for(const h of s){if(!(h.child&&f2(n,h))&&!this.find(n,h))continue;(l=h.entity)!=null&&l.alive||(h.entity=this.entityOf(t,r,e,h.wheel));const u=h.entity?t.valueOf(this.wheelType,h.entity):-1;if(u<0)continue;const f=Math.min(Math.max(r.getFloat32(u+this.target,!0),0),1),d=r.getFloat32(u+this.distance,!0)*(1-f)-r.getFloat32(u+this.compression,!0),g=u+this.rotation,v=u+this.center;a.set(r.getFloat32(g,!0),r.getFloat32(g+4,!0),r.getFloat32(g+8,!0),r.getFloat32(g+12,!0)),o.set(0,-d,0).applyQuaternion(a),o.x+=r.getFloat32(v,!0),o.y+=r.getFloat32(v+4,!0),o.z+=r.getFloat32(v+8,!0);const p=r.getFloat32(u+this.steer,!0)*(Math.PI/360),m=r.getFloat32(u+this.angle,!0)/2,x=Math.sin(p),_=Math.cos(p),y=Math.sin(m),E=Math.cos(m);a.multiply(c.set(_*y,x*E,-x*y,_*E)),Wp(n.scale,o,a);for(const b of h.between)c.copy(b.quaternion).conjugate(),o.sub(b.position).applyQuaternion(c),a.premultiply(c).multiply(b.quaternion),Wp(b.scale,o,a);h.child.position.copy(o),h.child.quaternion.multiplyQuaternions(a,h.turn)}}entityOf(t,e,n,s){const r=s.kept<0?-1:t.valueOf(s.kept,n);if(r<0)return null;const o=r+s.of;return t.entityOf(e.getUint32(o,!0),e.getUint32(o+4,!0),e.getUint32(o+8,!0),e.getUint32(o+12,!0))}find(t,e){if(e.searched===t.children.length&&e.wait-- >0)return!1;const{mesh:n,car:s,key:r}=e.wheel,o=de.sanitizeNodeName(n);let a=null,c=null,l=!1;const h=new Set;pf(t,d=>this.host.isModel(d),d=>{l=!0,d.name&&h.add(d.name),d.name===n?a??(a=d):d.name===o&&(c??(c=d))});const u=a??c;if(e.child=u,e.between.length=0,!u){if(e.searched=t.children.length,e.wait=30,(l||"isMesh"in t)&&!this.said.has(`${s}.${r}`)){this.said.add(`${s}.${r}`);const d=[...h];console.error(new ot("PWB0011",`${s}.${r} moves "${n}", and the model that models(${s}, ...) made has nothing of that name in it. `+(d.length?`It has ${d.slice(0,20).join(", ")}${d.length>20?` and ${d.length-20} more`:""}. Give \`mesh\` one of these names, or name the wheel's object so.`:`Name the wheel's object so (\`wheel.name = "${n}"\`), or leave \`mesh\` out.`)).message)}return!1}for(let d=u.parent;d&&d!==t;d=d.parent)e.between.unshift(d);let f=this.turns.get(u);return f||this.turns.set(u,f=u.quaternion.clone()),e.turn=f,!0}}function f2(i,t){let e=t.child.parent;for(let n=t.between.length-1;n>=0;n--){if(e!==t.between[n])return!1;e=e.parent}return e===i}function Wp(i,t,e){t.set(t.x/(i.x||1),t.y/(i.y||1),t.z/(i.z||1));const n=i.x<0,s=i.y<0,r=i.z<0;s!==r&&(e.x=-e.x),n!==r&&(e.y=-e.y),n!==s&&(e.z=-e.z)}const $c=class $c extends QS{constructor(e,n,s,r){super(e,n,s,r);C(this,"scene");C(this,"modelKind","a Three.js Object3D, like a Mesh, a Group or model.clone()");C(this,"drawn",null);C(this,"toWorld",new qt);C(this,"eye",new D);C(this,"look",new D);this.scene=r.scene}static checkOwnOptions(e){const n=e.scene;if(!(n instanceof pe))throw new ot("PWB0011",`Simulation.load from @purrnet/three needs a scene, \`Simulation.load(game, { scene })\`, not ${se(n)}`+(n&&typeof n=="object"&&"isObject3D"in n?" from another copy of three. Make the page and @purrnet/three share one (your bundler's dedupe).":""))}static create(e,n,s,r){return new $c(e,n,s,r)}get root(){return this.scene}isModel(e){return e instanceof pe}makeGroup(){return new ye}modelParent(e){return e.parent}attach(e,n){e.add(n)}detach(e){e.removeFromParent()}move(e,n,s,r,o,a,c,l){const h=e.position,u=e.quaternion;(h.x!==n||h.y!==s||h.z!==r)&&h.set(n,s,r),(u.x!==o||u.y!==a||u.z!==c||u.w!==l)&&u.set(o,a,c,l)}resize(e,n,s,r){const o=e.scale;(o.x!==n||o.y!==s||o.z!==r)&&o.set(n,s,r)}placeAt(e,n,s,r,o){const a=e.position,c=e.quaternion,l=e.scale;(a.x!==n[s]||a.y!==n[s+1]||a.z!==n[s+2])&&a.fromArray(n,s),(c.x!==n[r]||c.y!==n[r+1]||c.z!==n[r+2]||c.w!==n[r+3])&&c.fromArray(n,r),o>=0&&(l.x!==n[o]||l.y!==n[o+1]||l.z!==n[o+2])&&l.fromArray(n,o)}bonesOf(e){const n=new Map,s=r=>{if(r.name&&!n.has(r.name)&&n.set(r.name,r),r instanceof HM&&r.skeleton)for(const o of r.skeleton.bones)o.name&&n.set(o.name,o)};return s(e),pf(e,r=>this.standsForEntity(r),s),n}instances(e,n,s){let r;return this.instanced(e,o=>r=new a2(o,n,s)),r.object}makeParts(e){return new u2(e)}frame(){this.followDrawing(),super.frame()}followDrawing(){var s;let e=this.scene;for(;e.parent;)e=e.parent;if(!(e instanceof Zu)||((s=this.drawn)==null?void 0:s.scene)===e)return;this.stopFollowing();const n=e.onBeforeRender;this.drawn={scene:e,before:n},e.onBeforeRender=(r,o,a,...c)=>{this.drawnWith(a),n.call(e,r,o,a,...c)}}stopFollowing(){this.drawn&&(this.drawn.scene.onBeforeRender=this.drawn.before),this.drawn=null}drawnWith(e){this.namedCamera||(this.toWorld.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),e.getWorldPosition(this.eye),e.getWorldDirection(this.look),this.pageCamera(this.toWorld.elements,this.eye,this.look,e))}close(){this.stopFollowing(),super.close()}};C($c,"optionNames",[...Jm.optionNames,"scene"]);let Su=$c;const yi=Object.freeze({name:"game",typesHash:"BC6C08E128124D0C",simulation:"ddf2fcffa9ebf4043796f108a2cb0f56de900a46923837b5ec612dac827eb2f1",players:8,runtime:new URL(""+new URL("purr-6912417c1563a727-D3UNwwV4.js",import.meta.url).href,import.meta.url).href,program:Object.freeze({url:new URL(""+new URL("game-12d1df4e1d76fa39-C-5p835N.wasm",import.meta.url).href,import.meta.url).href,size:960334}),pack:null,flags:Object.freeze([])}),d2=Object.freeze({kind:"component",name:"ForestState",game:yi}),p2=Object.freeze({kind:"component",name:"Farmer",game:yi}),m2=Object.freeze({kind:"command",name:"Farmer_moveTo",perEntity:!0,game:yi}),g2=Object.freeze({kind:"command",name:"Farmer_rename",perEntity:!0,game:yi}),v2=Object.freeze({kind:"command",name:"Farmer_cutStalk",perEntity:!0,game:yi}),_2=Object.freeze({kind:"command",name:"Farmer_sell",perEntity:!0,game:yi}),y2=Object.freeze({kind:"command",name:"Farmer_pick",perEntity:!0,game:yi});class tg extends ha{}class Hr extends ha{}Rm(tg,{name:"ForestState",game:yi,component:d2,statics:null,fields:{cut:"cut",clock:"clock"},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]});Rm(Hr,{name:"Farmer",game:yi,component:p2,statics:null,fields:{nick:"nick",money:"money",green:"green",golden:"golden",black:"black",tool:"tool",owned:"owned",prices:"prices",x:"x",z:"z",yaw:"yaw"},staticFields:{},commands:{moveTo:{command:m2,values:{x:"x",z:"z",yaw:"yaw"}},rename:{command:g2,values:{nick:"nick"}},cutStalk:{command:v2,values:{id:"id",species:"species",amount:"amount"}},sell:{command:_2,values:{}},pick:{command:y2,values:{tool:"tool"}}},views:[],staticViews:[],heard:[],shown:[]});function Ro(i,t,e=.06,n=.022){const s=(_,y,E)=>i.reduce((b,[S,T,M,w,A,U])=>{const N=(Math.hypot((_-S)/w,(y-T)/A,(E-M)/U)-1)*Math.min(w,A,U),z=Math.max(e-Math.abs(b-N),0)/e;return Math.min(b,N)-z*z*e*.25},9),r=[0,1,2].map(_=>Math.min(...i.map(y=>y[_]-y[_+3]))-n*3),o=[0,1,2].map(_=>Math.ceil((Math.max(...i.map(y=>y[_]+y[_+3]))+n*3-r[_])/n)),a=(_,y,E)=>_+o[0]*(y+o[1]*E),c=new Float32Array(o[0]*o[1]*o[2]);for(let _=0;_<o[2];_++)for(let y=0;y<o[1];y++)for(let E=0;E<o[0];E++)c[a(E,y,_)]=s(r[0]+E*n,r[1]+y*n,r[2]+_*n);const l=[],h=[],u=[],f=[],d=[],g=new Map,v=new D,p=new D,m=new bt;for(let _=0;_<o[2]-1;_++)for(let y=0;y<o[1]-1;y++)for(let E=0;E<o[0]-1;E++){const b=[0,0,0];let S=0;for(let w=0;w<3;w++)for(let A=0;A<4;A++){const U=[E,y,_];U[(w+1)%3]+=A&1,U[(w+2)%3]+=A>>1;const N=[...U];N[w]++;const z=c[a(U[0],U[1],U[2])],k=c[a(N[0],N[1],N[2])];if(z<0!=k<0){for(let V=0;V<3;V++)b[V]+=U[V]+(V===w?z/(z-k):0);S++}}if(!S)continue;v.set(r[0]+b[0]/S*n,r[1]+b[1]/S*n,r[2]+b[2]/S*n),g.set(a(E,y,_),l.length/3),l.push(v.x,v.y,v.z);const T=.006;p.set(s(v.x+T,v.y,v.z)-s(v.x-T,v.y,v.z),s(v.x,v.y+T,v.z)-s(v.x,v.y-T,v.z),s(v.x,v.y,v.z+T)-s(v.x,v.y,v.z-T)).normalize(),h.push(p.x,p.y,p.z),m.set(t(v));const M=.92+Math.random()*.14;u.push(m.r*M,m.g*M,m.b*M),f.push((v.x+v.z*.7)*2.2,(v.y+v.z*.4)*2.2)}for(let _=1;_<o[2]-1;_++)for(let y=1;y<o[1]-1;y++)for(let E=1;E<o[0]-1;E++)for(let b=0;b<3;b++){const S=[E,y,_],T=[E,y,_];T[b]++;const M=c[a(E,y,_)]<0;if(M===c[a(T[0],T[1],T[2])]<0)continue;const w=[[1,1],[0,1],[0,0],[1,0]].map(([A,U])=>{const N=[...S];return N[(b+1)%3]-=A,N[(b+2)%3]-=U,g.get(a(N[0],N[1],N[2]))});M||w.reverse(),d.push(w[0],w[1],w[2],w[0],w[2],w[3])}const x=new le;x.setIndex(d);for(const[_,y,E]of[["position",l,3],["normal",h,3],["color",u,3],["uv",f,2]])x.setAttribute(_,new zt(y,E));return x}function x2(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){const s=80+Math.random()*175;t.fillStyle=`rgb(${s},${s},${s})`,t.fillRect(Math.random()*255,Math.random()*254,2,3)}const e=new Pn(i);return e.wrapS=e.wrapT=qs,e.repeat.set(2,2),Array.from({length:7},(n,s)=>{const r=new Ce({vertexColors:!0,roughness:.95,...s?{alphaMap:e,alphaTest:.2+s*.09}:{}});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${(s*.0062).toFixed(4)}; transformed.y -= ${(s*s*2e-4).toFixed(4)};`)},r.customProgramCacheKey=()=>`fur${s}`,r})}const $p=15525848,Po=1512730,M2=6968144,Xp=i=>i*i*(3-2*i);function mf(){const i=x2(),t=new ye,e=(E,b,S,T)=>{const M=new ye;return M.position.set(b,S,T),E.add(M),M},n=(E,b)=>i.forEach((S,T)=>{const M=new Qt(b,S);M.castShadow=!T,M.receiveShadow=!0,E.add(M)}),s=new ea({color:657416,roughness:.08,clearcoat:1}),r=new Le({color:16777215}),o=(E,b,S,T,M,w,A=1,U=1,N=1)=>{const z=new Qt(new oe(b,20,14),S);return z.position.set(T,M,w),z.scale.set(A,U,N),E.add(z),z},a=e(t,0,.13,0),c=e(a,0,0,0);n(c,Ro([[0,.3,0,.43,.43,.38],[0,.55,.01,.35,.29,.31],[0,.12,-.33,.1,.1,.1]],E=>E.y>.47+Math.abs(E.x)*.04&&E.y<.78?Po:$p,.14,.028));const l=e(a,0,.72,.03),h=[-1,1].map(E=>{const b=e(l,E*.22,.4,-.02);return n(b,Ro([[0,.05,0,.1,.1,.065]],()=>Po)),b}),u=E=>[-1,1].some(b=>{const S=E.x-b*.122,T=E.y-.225,M=b*.62,w=S*Math.cos(M)-T*Math.sin(M),A=S*Math.sin(M)+T*Math.cos(M);return E.z>.12&&(w/.07)**2+(A/.1)**2<1});n(l,Ro([[0,.22,0,.3,.265,.265],[-.14,.15,.07,.16,.13,.15],[.14,.15,.07,.16,.13,.15],[0,.125,.235,.125,.095,.11]],E=>u(E)?Po:$p,.09,.018));const f=[-1,1].map(E=>{const b=e(l,E*.108,.238,.266);return o(b,.031,s,0,0,0),o(b,.008,r,-.009,.011,.029),o(b,.004,r,.01,-.008,.03),b});o(l,.033,s,0,.158,.348,1.5,.95,.8);const d=e(l,0,.098,.335);for(const E of[-1,1]){const b=new Qt(new De(.027,.0045,6,16,Math.PI),s);b.position.x=E*.027,b.rotation.z=Math.PI,d.add(b)}const g=[-1,1].map(E=>{const b=e(a,E*.32,.6,.04);return n(b,Ro([[E*.01,-.08,0,.125,.17,.125],[0,-.23,.025,.105,.15,.105],[-E*.01,-.36,.055,.115,.105,.125]],()=>Po)),b}),v=[-1,1].map(E=>{const b=e(a,E*.23,.09,.02);return n(b,Ro([[0,-.08,0,.17,.19,.17],[E*.01,-.27,.07,.14,.11,.19]],S=>S.y<-.33&&S.z>.06&&Math.hypot(S.x-E*.01,S.z-.11)<.085?M2:Po)),b}),p=e(a,0,.5,.45),m=new Ce({color:9420618,roughness:.5});p.add(new Qt(new Ae(.028,.032,.66,12),m));for(const E of[-.16,.1]){const b=new Qt(new De(.031,.007,8,16),m);b.rotation.x=Math.PI/2,b.position.y=E,p.add(b)}for(let E=0;E<5;E++)o(p,.1,m,Math.cos(E*1.3)*.08,.36+E*.012,Math.sin(E*1.3)*.08,.25,.08,1).rotation.set(-.3,E*1.3,0);t.scale.setScalar(1.2);let x=1,_=0,y=1;return{g:t,head:l,animate(E,b,S,T=0){const M=1-Math.exp(-E*5);x+=((S==="walk"||S==="happy"?0:1)-x)*M,y+=((S==="eat"?1:0)-y)*M,S==="walk"&&(_+=E*6.5);const w=1-x,A=Math.sin(_),U=Math.sin(b*2.1),N=S==="happy"?Math.abs(Math.sin(b*7)):0;a.position.y=.13+w*.2+(S==="walk"?Math.abs(Math.cos(_))*.045:0)+N*.32,a.rotation.set(w*.16,0,S==="walk"?A*.11:0),c.scale.set(1+U*.012,1+U*.008-N*.04,1+U*.018),v.forEach((F,L)=>{const j=L?1:-1;F.rotation.set(-1.45*x+(S==="walk"?A*j*.6:0)+Math.sin(b*1.3+L)*.04*x,j*.22*x,0)});const z=b%4.5/4.5,k=Xp(Math.min(1,z/.2))*(1-Xp(Math.max(0,(z-.7)/.2)))*y,V=Math.sin(b*13)*k;g.forEach((F,L)=>{const j=L?1:-1;let J=-(1.25+k*.8)*y+(S==="walk"?-A*j*.55:0)-.15,nt=-j*.42*y+j*.12;S==="greet"&&L===1&&(J=-.3,nt=2.45+Math.sin(b*9)*.35),S==="happy"&&(J=-.4,nt=j*(2.3+Math.sin(b*14)*.3)),F.rotation.x+=(J-F.rotation.x)*Math.min(1,E*10),F.rotation.z+=(nt-F.rotation.z)*Math.min(1,E*10)}),p.visible=y>.3,p.position.set(0,.5+k*.33,.46-k*.05),p.rotation.set(0,0,1.25+k*.25+V*.03),l.rotation.y+=((S==="greet"||S==="happy"?T:Math.sin(b*.45)*.35*(1-k))-l.rotation.y)*M,l.rotation.x=k*.16+V*.035+U*.015,l.rotation.z=S==="greet"?Math.sin(b*1.8)*.14:S==="walk"?-A*.07:Math.sin(b*.7)*.05,d.scale.y=1+Math.max(0,V)*.8;const B=b%3.3<.13||S==="happy"?.12:1;f.forEach(F=>{F.scale.y=B}),h.forEach((F,L)=>{F.rotation.z=Math.max(0,Math.sin(b*2.3+L*2)-.92)*4*(L?-1:1)})}}}const w2=480;let vs=.36;const b2=i=>{vs=i%1},S2=()=>{vs=(vs+.25)%1},eg=()=>{const i=Math.floor(vs*24),t=Math.floor(vs*24%1*6)*10;return`${i>=6&&i<19?"☀":"☾"} ${String(i).padStart(2,"0")}:${String(t).padStart(2,"0")}`},dh=(i,t,e,n,s)=>new bt(i).lerp(new bt(t),n).lerp(new bt(e),s);function E2(i,t){vs=(vs+i/w2)%1;const e=(vs-.25)*Math.PI*2,n=Math.sin(e),s=n>=0;t.set(Math.cos(e)*(s?.75:-.75),Math.max(.18,Math.abs(n)*.85),.35).normalize();const r=Ie.smoothstep(n,-.18,.3),o=Math.max(0,1-Math.abs(n-.05)/.32);return{day:r,dusk:o,night:1-r,light:dh(11060479,16767392,16747068,r,o*.8),power:(s?1.6+2.4*r:1.9)*(.45+.55*Ie.smoothstep(Math.abs(n),0,.2)),fog:dh(1780818,12576494,15245420,r,o*.75),ambient:1.5-.7*r,tint:dh(3822992,16777215,16758920,r,o*.6)}}const gf=new URLSearchParams(location.search),Oc=gf.get("room"),T2=gf.has("host"),Fc=["localhost","127.0.0.1"].includes(location.hostname)&&gf.get("relay")||void 0;var d0;const ng=((d0=window.BAMBOO_KEY)==null?void 0:d0.trim())||void 0,jp=!!(Fc||ng);let Rr="",Eu="";function Tu(i){Rr=i,qn.toast(i),Au()}function Au(){const i=document.querySelector("#lobby");if(!i)return;const t=Oe==null?void 0:Oe.status.room,e=(Oe==null?void 0:Oe.entities(Hr))??[],n=!!t&&!Rr&&e.some(r=>r.isOwner);i.querySelector("strong").textContent=Rr||(n?"Room "+t+" · "+e.length+"/8":Oc?"Joining room…":"Opening room…"),i.querySelector("p").textContent=n?e.map(r=>r.nick).join(" · "):Rr?"Check the room and connection, then try again.":"Waiting for the relay";const s=document.querySelector("#go");if(s.disabled=!n,s.textContent=n?"Enter forest":Rr?"Unavailable":"Connecting…",i.querySelector("#share").hidden=!n,i.querySelector("#retry").hidden=!Rr,n){const r=new URL(location.pathname,location.origin);r.searchParams.set("room",t),Fc&&r.searchParams.set("relay",Fc),Eu=r.href,i.querySelector("#invite").value=Eu}}const qp=()=>{try{return localStorage.getItem("bamboo-nick")||"Farmer"}catch{return"Farmer"}};let Oe,qn,Yp=-1,Jp="",Zp=!1,Kp="",Qp=0;function ig(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="#10201688",e.beginPath(),e.roundRect(8,8,240,48,24),e.fill(),e.fillStyle="#fff",e.font="bold 28px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,33);const n=new K0(new Ku({map:new Pn(t),depthWrite:!1}));return n.scale.set(1.6,.4,1),n.position.y=2.3,n}async function A2(){Oe=await Su.load(yi,{scene:qn.scene,canvas:qn.canvas,hosting:"player-hosted",relay:Fc,projectKey:ng}),Oe.models(Hr,i=>{const t=new ye;if(i.isOwner)return t;const e=new ye,n=mf(),s=ig(i.nick);return e.add(n.g,s),t.add(e),e.position.set(i.x,0,i.z),e.userData={panda:n,nick:i.nick,tag:s,t:0},t}),uh.onDisconnected(({reason:i,message:t})=>Tu(t||`Disconnected: ${i}`)),Oc?uh.join(Oc):uh.open()}const Vi={enabled:T2||!!Oc,start(i){if(qn=i,!this.enabled)return;const t=new Map;for(const n of i.forest.chunks.values())for(const s of n.stalks)t.set(s.id,s);const e=()=>Oe==null?void 0:Oe.entities(Hr).find(n=>n.isOwner);if(ds.on=!0,ds.cut=n=>{var r;const s=t.get(n);s&&((r=e())==null||r.cutStalk(n,s.species,Math.min(10,Math.round(s.h/3)*(Wt.tool===4?2:1))))},ds.sell=()=>{var n;return(n=e())==null?void 0:n.sell()},ds.pick=n=>{var s;return(s=e())==null?void 0:s.pick(n)},this.all=t,!jp)return Tu("Add the public PurrNet key to config.js");A2().catch(n=>Tu(`Multiplayer failed: ${n.message??n}`))},update(i){if(!Oe)return;Oe.frame();const t=Oe.entities(tg)[0],e=Oe.entities(Hr),n=e.find(o=>o.isOwner);if(t&&(b2(.36+t.clock/480),t.cut.size!==Yp)){Yp=t.cut.size;const o=this.all;for(const a of t.cut){const c=o.get(a);c&&!c.cutAt&&qn.forest.harvest(c,qn.now())}Wt.cut=[...t.cut],qn.changed()}if(n){Zp||(n.rename(qp()),Zp=!0),(Qp+=i)>.066&&(Qp=0,n.moveTo(qn.player.x,qn.player.z,qn.look()));const o=`${n.money}|${n.green}|${n.golden}|${n.black}|${n.tool}|${n.owned.length}`;if(o!==Jp){const a=Wt.tool!==n.tool;Jp=o,Object.assign(Wt,{money:n.money,bag:[n.green,n.golden,n.black],tool:n.tool,owned:[...n.owned]}),qn.changed(),a&&dispatchEvent(new Event("tool-changed"))}}for(const o of e){if(o.isOwner)continue;const a=Oe.modelOf(o),c=a==null?void 0:a.children[0];if(!a||!c)continue;const l=c.userData,h=o.x-c.position.x,u=o.z-c.position.z,f=Math.hypot(h,u),d=1-Math.exp(-i*10);l.t+=i,c.position.x+=h*d,c.position.z+=u*d,a.position.set(0,0,0),a.quaternion.identity(),c.position.y=je(c.position.x,c.position.z),l.panda.g.rotation.y=o.yaw+Math.PI,l.panda.animate(i,l.t,f>.08?"walk":"greet"),l.nick!==o.nick&&(c.remove(l.tag),l.tag=ig(o.nick),c.add(l.tag),l.nick=o.nick)}const s=Oe.status.room,r=`${s} · ${e.map(o=>o.nick).join(", ")}`;if(r!==Kp){Kp=r,Au();const o=document.getElementById("room");o&&(o.hidden=!s,o.textContent=`Room ${s} · ${e.map(a=>a.nick).join(", ")}`)}},menuHTML(){const i=qp().replace(/[<>"&]/g,"");return this.enabled?`<div class="mp" id="lobby"><strong role="status"></strong><p></p>
      <div id="share" hidden><input id="rename" maxlength="14" placeholder="Your name" aria-label="Your name" value="${i}"><input id="invite" readonly aria-label="Invitation link"><button id="copy">Copy invite link</button>
      <p>Anyone with this link can join. Keep the host tab open.</p></div>
      <button id="retry" hidden>Retry</button><button id="mpleave" class="quiet">Leave and play solo</button></div>`:jp?`<div class="mp"><strong>Play with friends · up to 8</strong>
    <input id="mpname" maxlength="14" placeholder="Your name" value="${i}">
    <button id="mphost">Host a game</button><div class="duo"><input id="mpcode" maxlength="12" placeholder="Room code"><button id="mpjoin" class="quiet">Join</button></div></div>`:'<div class="mp"><strong>Play with friends</strong><p>To enable rooms, the site owner needs to add a public PurrNet key to config.js.</p></div>'},bindMenu(i){var e,n,s,r,o,a;Au(),(e=i.querySelector("#rename"))==null||e.addEventListener("change",c=>{var h;const l=c.target.value.trim()||"Farmer";(h=Oe==null?void 0:Oe.entities(Hr).find(u=>u.isOwner))==null||h.rename(l);try{localStorage.setItem("bamboo-nick",l)}catch{}}),(n=i.querySelector("#retry"))==null||n.addEventListener("click",()=>location.reload()),(s=i.querySelector("#copy"))==null||s.addEventListener("click",async c=>{const l=c.currentTarget;try{await navigator.clipboard.writeText(Eu),l.textContent="Link copied!",setTimeout(()=>l.textContent="Copy invite link",2e3)}catch{const h=i.querySelector("#invite");h.focus(),h.select(),l.textContent="Select and copy the link above"}});const t=c=>{var h;const l=new URLSearchParams(location.search);l.delete("room"),l.delete("host"),c(l);try{const u=(h=i.querySelector("#mpname"))==null?void 0:h.value.trim();u&&localStorage.setItem("bamboo-nick",u)}catch{}location.search=l.toString()};(r=i.querySelector("#mphost"))==null||r.addEventListener("click",()=>t(c=>c.set("host","1"))),(o=i.querySelector("#mpjoin"))==null||o.addEventListener("click",()=>{const c=i.querySelector("#mpcode").value.trim().toUpperCase();c&&t(l=>l.set("room",c))}),(a=i.querySelector("#mpleave"))==null||a.addEventListener("click",()=>t(()=>{}))}};function C2(i){const t=new $e({side:on,depthWrite:!1,uniforms:{time:{value:0},sun:{value:i},night:{value:0},dusk:{value:0},horizon:{value:new bt(12576494)}},vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float time, night, dusk; uniform vec3 sun, horizon; varying vec3 vDir;
      float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y); }
      float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
      void main(){
        vec3 d=normalize(vDir);
        float h=max(d.y,0.), s=max(dot(d,sun),0.);
        vec3 col=mix(vec3(.62,.82,.92), vec3(.19,.50,.90), smoothstep(0.,.28,h));
        col=mix(col, vec3(.04,.22,.68), smoothstep(.25,.9,h));
        col=mix(col, mix(vec3(.016,.032,.085), vec3(.002,.005,.022), smoothstep(0.,.7,h)), night);
        col=mix(col, mix(vec3(1.,.36,.12), vec3(.22,.14,.42), smoothstep(0.,.45,h)), dusk*.85*(1.-smoothstep(.1,.8,h)*.6));
        col+=mix(vec3(1.,.68,.34), vec3(.25,.35,.6), night)*(pow(s,6.)*.14+pow(s,80.)*.35);
        col+=mix(vec3(1.,.92,.75)*8., vec3(.75,.83,1.)*(1.1+noise(d.xz*90.)*.5), night)*smoothstep(mix(.9992,.9990,night),mix(.9996,.9992,night),s);
        // stars
        vec2 sp=d.xz/(h+.35)*170.; float star=step(.994,hash(floor(sp)));
        col+=vec3(.8,.87,1.)*star*night*smoothstep(.45,.0,length(fract(sp)-.5))*(.6+.4*sin(time*2.+hash(floor(sp)+3.)*40.))*smoothstep(.05,.3,h);
        vec2 p=d.xz/(h+.16);
        // high wisps
        float wisp=smoothstep(.45,.85,fbm(p*vec2(.7,2.6)+vec2(time*.006,0.)));
        col=mix(col, vec3(.95,.97,1.), wisp*.3*smoothstep(.1,.4,h)*(1.-night));
        // cumulus, lit from the sun side
        vec2 q=p*1.15+vec2(time*.012, time*.004);
        float warp=fbm(q*2.3);
        float dens=fbm(q+warp*.45);
        float cover=smoothstep(.48,.69,dens);
        float toward=fbm(q+sun.xz*.16+warp*.45);
        float lit=clamp(.62+(dens-toward)*3.2, 0., 1.);
        vec3 cloud=mix(vec3(.50,.62,.80), vec3(1.12,1.06,.98), lit);
        cloud+=vec3(1.,.75,.45)*pow(s,8.)*(1.-cover)*.9;
        cloud=mix(cloud*mix(vec3(1.), vec3(1.15,.66,.5), dusk), cloud*vec3(.035,.05,.1), night);
        col=mix(col, cloud, cover*smoothstep(.02,.18,h));
        col=mix(horizon, col, smoothstep(-.02,.09,d.y));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),e=new Qt(new oe(600,48,24),t);return e.frustumCulled=!1,e.renderOrder=10,{mesh:e,update(n,s){t.uniforms.time.value=n,e.position.copy(s)},setLight(n,s,r){const o=t.uniforms;o.night.value=n,o.dusk.value=s,o.horizon.value.copy(r)}}}const Ye=(i,t,e)=>new D(i,t,e),ra=(i,t)=>i.slice(1).map((e,n)=>({a:i[n],b:e,ra:t[n],rb:t[n+1]})),sg=Ye(.088,-.205,.072),oa=[0,1,2,3].map(i=>{const t=-.188+i*.033,e=[.84,.96,1,.97][i],n=(s,r,o)=>Ye(Math.cos(s*Math.PI/180)*r,t+o,-Math.sin(s*Math.PI/180)*r);return ra([n(14,.052,0),n(88,.049,.003),n(145,.046,.002),n(196-(1-e)*120,.042,0)],[.019*e,.0168*e,.0148*e,.0118*e])}),Xs=ra([Ye(.066,-.168,.05),Ye(.048,-.102,.042),Ye(.016,-.071,.042),Ye(-.018,-.062,.028)],[.029,.021,.017,.012]),R2=oa.flatMap(i=>ra([sg,i[0].a],[.031,.02])).concat(ra([Xs[1].a,oa[3][0].a],[.017,.017])),P2=ra([sg,Ye(.112,-.222,.096),Ye(.158,-.243,.136)],[.033,.033,.043]),Cu=Ye(0,0,0),tc=Ye(0,0,0);function U2(i,t){tc.subVectors(t.b,t.a);const e=Ie.clamp(Cu.subVectors(i,t.a).dot(tc)/tc.lengthSq(),0,1);return Cu.addScaledVector(tc,-e).length()-(t.ra+(t.rb-t.ra)*e)}const Ru=(i,t,e)=>{const n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},ec=(i,t,e)=>t.reduce((n,s)=>Ru(n,U2(i,s),e),1);function t0(i){const t=Ru(ec(i,R2,.022),ec(i,P2,.025),.02);let e=ec(i,Xs,.008);for(const n of oa)e=Math.min(e,ec(i,n,.006));return Ru(t,e,.014)}function D2(){const i=Ye(-.11,-.32,-.1),t=.0034,e=[101,94,88],[n,s]=e,r=(_,y,E)=>_+n*(y+s*E),o=Ye(0,0,0),a=new Float32Array(e[0]*e[1]*e[2]);for(let _=0;_<e[2];_++)for(let y=0;y<s;y++)for(let E=0;E<n;E++)a[r(E,y,_)]=t0(o.set(E,y,_).multiplyScalar(t).add(i));const c=[],l=[],h=[],u=[],f=new Map,d=[...oa.flatMap(_=>[_[0].a,_[1].a,_[2].a,_[2].b]),Xs[1].a,Xs[2].a,Xs[2].b],g=new bt(13011559),v=new bt(11558738),p=new bt,m=Ye(0,0,0);for(let _=0;_<e[2]-1;_++)for(let y=0;y<s-1;y++)for(let E=0;E<n-1;E++){const b=Ye(0,0,0);let S=0;for(let A=0;A<3;A++)for(let U=0;U<4;U++){const N=[E,y,_],z=(A+1)%3,k=(A+2)%3;N[z]+=U&1,N[k]+=U>>1;const V=[...N];V[A]++;const B=a[r(N[0],N[1],N[2])],F=a[r(V[0],V[1],V[2])];if(B<0==F<0)continue;const L=Ye(N[0],N[1],N[2]);L.setComponent(A,N[A]+B/(B-F)),b.add(L),S++}if(!S)continue;b.multiplyScalar(t/S).add(i),f.set(r(E,y,_),c.length/3),c.push(b.x,b.y,b.z);const T=(A,U,N)=>t0(o.copy(b).add(Cu.set(A,U,N))),M=.0015;m.set(T(M,0,0)-T(-M,0,0),T(0,M,0)-T(0,-M,0),T(0,0,M)-T(0,0,-M)).normalize(),l.push(m.x,m.y,m.z);const w=Math.min(...d.map(A=>A.distanceTo(b)));p.copy(g).lerp(v,Math.max(0,1-w/.028)*.55).multiplyScalar(.86+ii(b.x*6+b.z*3,b.y*6,8)*.28),h.push(p.r,p.g,p.b)}for(let _=1;_<e[2]-1;_++)for(let y=1;y<s-1;y++)for(let E=1;E<n-1;E++)for(let b=0;b<3;b++){const S=[E,y,_],T=[E,y,_];T[b]++;const M=a[r(E,y,_)]<0;if(M===a[r(T[0],T[1],T[2])]<0)continue;const w=(b+1)%3,A=(b+2)%3,U=[[1,1],[0,1],[0,0],[1,0]].map(([N,z])=>{const k=[...S];return k[w]-=N,k[A]-=z,f.get(r(k[0],k[1],k[2]))});M||U.reverse(),u.push(U[0],U[1],U[2],U[0],U[2],U[3])}const x=new le;x.setIndex(u);for(const[_,y]of[["position",c],["normal",l],["color",h]])x.setAttribute(_,new zt(y,3));return x}let br;function I2(){if(br)return br;br=new ye,br.add(new Qt(D2(),new ea({vertexColors:!0,roughness:.55,sheen:.4,sheenColor:16751232,emissive:1837573})));const i=new ea({color:13999242,roughness:.25,clearcoat:.6});for(const t of[...oa,Xs]){const{a:e,b:n,rb:s}=t[2],r=n.clone().sub(e).normalize(),o=(t===Xs?Ye(0,.8,.6):Ye(n.x,0,n.z)).normalize();o.addScaledVector(r,-o.dot(r)).normalize();const a=new Qt(new oe(1,20,12),i);a.quaternion.setFromRotationMatrix(new qt().makeBasis(r.clone().cross(o),o,r)),a.scale.set(s*.68,s*.3,s*.95),a.position.copy(n).addScaledVector(r,-s*.55).addScaledVector(o,s*.87),br.add(a)}return br}const vf=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),L2=Gi(256,3,(i,t)=>{const e=Re(i+ii(i,t,4)*.08,t,24,2),n=ii(i,t,8);return[...vf([92,52,26],[176,118,66],e*.8+n*.2),e,.45+n*.2]}),N2=Gi(256,4,(i,t)=>{const e=ii(i,t,24);return[...vf([66,40,24],[112,72,42],e),e,.7]}),O2=Gi(256,3,(i,t)=>{const e=(Re(i,t,128,8)+Re(i,t,8,128))/2;return[...vf([44,66,52],[82,112,88],e),e,.95]}),ho=i=>new Ce(i),ph=ho({...L2,roughness:1}),F2=ho({...N2,roughness:1}),mh=ho({...O2,roughness:1}),z2=ho({...ia,roughness:1}),B2=ho({...Wi,color:13215339,roughness:1}),ps=(i,t,e)=>new D(i,t,e);function ms(i,t,e,n=0,s=0,r=0){const o=new Qt(t,e);return o.position.set(n,s,r),i.add(o),o}function gh(i,t,e,n,s,r){const o=e.clone().sub(t),a=ms(i,new Ae(s,n,o.length(),20,1,!0),r);a.position.copy(t).addScaledVector(o,.5),a.quaternion.setFromUnitVectors(ps(0,1,0),o.normalize()),ms(i,new oe(n,20,12),r).position.copy(t),ms(i,new oe(s,20,12),r).position.copy(e)}const e0=(i,t,e,n,s,r)=>{for(let o=0;o<e;o++)ms(i,new De(s,n*.55,8,24).rotateX(Math.PI/2+.12),r,0,t+o*n,0)};function rg(i){const t=new ye,e=_n[i],n=new Js([ps(0,-.3,.035),ps(0,-.14,0),ps(0,.08,-.008),ps(0,.33,0)]);ms(t,new xs(n,40,.025,16),ph),ms(t,new oe(.025,16,10),ph,0,.33,0),ms(t,new oe(.033,16,10).scale(1,.7,1.15),ph,0,-.3,.035),e0(t,-.25,9,.014,.027,F2),ho({color:new bt(e.metal).multiplyScalar(.55),metalness:.9,roughness:.42,roughnessMap:ia.roughnessMap});const s=new Zs().moveTo(-.06,-.035).lineTo(.035,-.035).bezierCurveTo(.08,-.04,.11,-.08,.15,-.105).quadraticCurveTo(.21,0,.15,.085).bezierCurveTo(.11,.055,.08,.035,.035,.038).lineTo(-.06,.038).closePath(),r=new ys(s,{depth:.045,bevelThickness:.012,bevelSize:.009,bevelSegments:1,curveSegments:5});return r.translate(0,0,-.022).rotateY(Math.PI/2),ms(t,r,z2,0,.255,0),e0(t,.2,9,.013,.043,B2),t}const og=i=>i?Mm(i):rg(0);function k2(i,t){i.clear();const e=t?Mm(t):rg(0);e.rotation.y=wm[t],i.add(e),i.add(I2());const n=ps(.15,-.238,.13),s=ps(.38,-.34,.3);gh(i,n,s,.058,.09,mh),gh(i,s,ps(.62,-.78,.62),.09,.12,mh),gh(i,n,n.clone().lerp(s,.1),.065,.067,mh)}const un={x:0,z:-5,range:7};function V2(i){const t=i.x-un.x,e=i.z-un.z,n=4.05-Math.abs(t),s=e<0?e+2.9:2.75-e;n>0&&s>0&&(n<s?i.x=un.x+Math.sign(t||1)*4.05:i.z=un.z+(e<0?-2.9:2.75));for(const[r,o,a]of[[4.55,3.15,.3],[2.3,4,.5],[4.1,1.2,.55]])for(const c of[-1,1]){const l=i.x-(un.x+c*r),h=i.z-(un.z+o),u=Math.hypot(l,h);u<a&&u>0&&(i.x+=l/u*(a-u),i.z+=h/u*(a-u))}}function H2(i){const t=B=>new Ce(B),e=Gi(512,4,(B,F)=>{const L=Math.floor(B*8),j=B*8%1<.04?1:0,J=Re(B+ii(B,F,4)*.03,F+L*.37,128,4),nt=(.8+L*37%8/24+J*.25)*(1-j*.6);return[150*nt,92*nt,50*nt,J*.3-j,.65]}),n=Gi(512,5,(B,F)=>{const L=F*10%1,j=(B*14+Math.floor(F*10)%2*.5)%1,J=Math.sin(j*Math.PI),nt=L<.12?1:0,vt=.55+J*.4+Re(B,F,40)*.25-nt*.25;return[46*vt,128*vt,112*vt,J*1.4+(1-L)*.9,.32+Re(B,F,20)*.2]}),s=t({...e,roughness:1}),r=t({...Wi,color:9067058,roughness:1}),o=t({...e,color:13784378,roughness:1}),a=t({...n,roughness:1,metalness:.15,side:Se}),c=t({...ia,roughness:1}),l=t({color:15317321,metalness:1,roughness:.28}),h=t({...Wi,color:9420618,roughness:1}),u=new ye;u.position.set(un.x,je(un.x,un.z),un.z),i.add(u);const f=(B,F,L=0,j=0,J=0,nt=u)=>{const vt=new Qt(B,F);return vt.position.set(L,j,J),vt.castShadow=vt.receiveShadow=!0,nt.add(vt),vt},d=(B,F,L,j,J,nt,vt)=>f(new ti(B,F,L),j,J,nt,vt),g=(B,F,L,j,J,nt)=>f(new Ae(B,B,F,16),L,j,J,nt),v=(B,F,L,j)=>{const J=f(new Ae(L,L,B.distanceTo(F),10),j);return J.position.copy(B).lerp(F,.5),J.quaternion.setFromUnitVectors(new D(0,1,0),F.clone().sub(B).normalize()),J};d(7.8,.5,5.2,c,0,-.12,0),d(7.5,.1,4.9,s,0,.18,0);for(let B=0;B<2;B++)d(2.6+B*.3,.14,.34,c,0,.1-B*.13,2.75+B*.32);for(const B of[-1,1]){for(let F=1.7;F<=3.7;F+=.4)g(.035,.6,o,B*F,.52,2.35);d(2.2,.08,.1,o,B*2.7,.84,2.35),d(2.2,.05,.06,o,B*2.7,.5,2.35);for(const F of[1.6,3.75])g(.07,.8,o,B*F,.62,2.35),f(new oe(.09,16,12),l,B*F,1.07,2.35)}for(const B of[-3.2,3.2])for(const F of[-1.9,1.7])g(.17,3.1,o,B,1.75,F),g(.24,.22,c,B,.32,F),g(.2,.1,l,B,3.2,F);d(6.4,2.7,.14,s,0,1.6,-1.95);for(const B of[-3.2,3.2])d(.12,1.2,2.6,s,B,.85,-.6);for(const B of[-1.9,1.7])d(7,.22,.2,o,0,3.22,B);for(const B of[-3.2,3.2])d(.2,.22,3.8,o,B,3.22,-.1);function p(B,F,L,j,J,nt){const Q=[],dt=[],it=[],Tt=(Ot,Z)=>{const at=Ot*Math.PI*2,O=Math.cos(at),Rt=Math.sin(at),lt=1/Math.max(Math.abs(O),Math.abs(Rt)),xt=Math.pow(Math.min(Math.abs(O),Math.abs(Rt))*lt,3),ft=L+(1-L)*Z;return new D(O*lt*B*ft*(1+xt*Z**3*.09),nt+j*(1-Z)**1.7+J*Z**4*xt,Rt*lt*F*ft*(1+xt*Z**3*.09))};for(let Ot=0;Ot<=14;Ot++)for(let Z=0;Z<=96;Z++){const at=Tt(Z/96,Ot/14);Q.push(at.x,at.y,at.z),dt.push(Z/96*6,1-Ot/14)}for(let Ot=0;Ot<14;Ot++)for(let Z=0;Z<96;Z++){const at=Ot*97+Z,O=at+96+1;it.push(at,at+1,O,at+1,O+1,O)}const wt=new le;wt.setIndex(it),wt.setAttribute("position",new zt(Q,3)),wt.setAttribute("uv",new zt(dt,2)),wt.computeVertexNormals(),f(wt,a);const Lt=new Js(Array.from({length:96},(Ot,Z)=>Tt(Z/96,1)),!0);f(new xs(Lt,200,.07,8,!0),l);for(const Ot of[.125,.375,.625,.875]){const Z=new Js(Array.from({length:12},(at,O)=>Tt(Ot,O/11).add(new D(0,.05,0))));f(new xs(Z,30,.085,8),o),f(new oe(.13,16,12),l).position.copy(Tt(Ot,1))}}p(4.7,3.3,.45,1.25,.75,3.3),d(3.6,.8,2.3,s,0,4.75,0);for(const B of[-1.8,-.6,.6,1.8])d(.12,.82,2.4,o,B,4.75,0);p(2.8,2,.05,1.2,.55,5.15),g(.06,.7,l,0,6.6,0);for(const[B,F]of[[.22,6.45],[.15,6.75],[.09,6.98]])f(new oe(B,20,14),l,0,F,0);d(4.4,.95,.6,s,0,.7,1.25),d(4.7,.11,.86,o,0,1.23,1.25);for(let B=-2;B<=2;B+=.5)d(.07,.9,.05,r,B,.7,1.57);for(const B of[-1.9,-1.55,-1.2]){g(.14,.24,c,B,1.4,1.3);for(let F=0;F<3;F++)g(.025,.5,h,B+(F-1)*.05,1.7,1.3).rotation.z=(F-1)*.2}for(let B=0;B<14;B++)f(new Ae(.09,.09,.035,20),l,1.25+B%3*.2,1.31+Math.floor(B/3)*.036,1.3+B%2*.05);for(const B of[1.6,2.3]){d(2,.07,.36,r,-2,B,-1.7),d(2,.07,.36,r,2,B,-1.7);for(const F of[-1,1])for(let L=0;L<4;L++)f(new oe(.14,20,14).scale(1,.9+L%2*.5,1),L%2?a:o,F*(1.3+L*.45),B+.2,-1.7)}[1,2,4].forEach((B,F)=>{const L=og(B);L.scale.setScalar(1.5),L.position.set((F-1)*.75,2.15,-1.8),L.rotation.set(0,Math.PI/2,0),u.add(L)});const m=mf();m.g.position.set(0,.55,-.15),m.g.scale.setScalar(1.25),u.add(m.g);const x=f(new Qr(.46,.22,32),t({...e,color:15781754,roughness:1}),0,.53,0,m.head);f(new De(.22,.022,8,32).rotateX(Math.PI/2),o,0,-.01,0,x);const _=(B,F,L,j)=>{const J=document.createElement("canvas");J.width=256,J.height=Math.round(256*L/F);const nt=J.getContext("2d");nt.fillStyle=j,nt.fillRect(0,0,J.width,J.height);for(let $=0;$<J.height;$+=3)nt.fillStyle=$%2?"#0000001c":"#ffffff12",nt.fillRect(0,$,256,1);nt.strokeStyle="#f5dfa0",nt.lineWidth=9,nt.strokeRect(12,12,232,J.height-24),nt.fillStyle="#fff1c4",nt.textAlign="center",nt.textBaseline="middle",nt.font="150px serif",nt.fillText(B,128,J.height/2);const vt=new Pn(J);return vt.colorSpace=Fe,t({map:vt,side:Se,roughness:.95})},y=[],E=(B,F,L,j,J,nt)=>{const vt=new ye;vt.position.set(j,J,nt),u.add(vt),f(new xn(F,L).translate(0,-L/2,0),B,0,0,0,vt),y.push(vt)},b=_("竹",.7,.55,"#1f4f46");for(let B=-3;B<=3;B++)E(b,.72,.5,B*.76,3.1,1.75);for(const B of[-1,1])E(_(B<0?"商":"福",.6,1.7,"#8e2a22"),.6,1.7,B*3.75,2.85,2.35);const S=document.createElement("canvas");S.width=768,S.height=192;const T=S.getContext("2d"),M=T.createLinearGradient(0,0,0,192);M.addColorStop(0,"#5a2016"),M.addColorStop(1,"#2c0e09"),T.fillStyle=M,T.fillRect(0,0,768,192),T.strokeStyle="#e9b949",T.lineWidth=12,T.strokeRect(12,12,744,168),T.lineWidth=3,T.strokeRect(30,30,708,132),T.fillStyle="#ffe6a3",T.font="bold 82px Georgia, serif",T.textAlign="center",T.textBaseline="middle",T.fillText("Trading Post",384,100);const w=new Pn(S);w.colorSpace=Fe,w.anisotropy=8,d(3.3,.85,.1,t({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.3}),0,3.55,3.05).rotation.x=-.08;const A=t({color:16734780,emissive:16733474,emissiveIntensity:1.2,roughness:.8}),U=t({color:16766346,emissive:16754995,emissiveIntensity:1.5}),N=[],z=(B,F,L,j)=>{const J=new ye;J.position.set(B,F+.35,L),u.add(J),N.push(J),f(new Ae(.008,.008,.3),r,0,-.15,0,J),f(new oe(j,24,16).scale(1,1.15,1),A,0,-.3-j,0,J);for(const nt of[-1,1])f(new Ae(j*.5,j*.5,.06,16),l,0,-.3-j+nt*j*1.15,0,J);f(new Ae(.012,.02,.2),l,0,-.42-j*2.2,0,J)};for(const B of[-1,1]){z(B*2.45,2.85,2.2,.27),z(B*4.55,3.15,3.15,.2);for(let j=1;j<=3;j++)z(B*(4.55-j*.6),3.05-Math.sin(j/4*Math.PI)*.12,3.15,.1);const F=B*2.3,L=4;g(.22,.12,c,F,.05,L),g(.09,.6,c,F,.4,L),d(.4,.08,.4,c,F,.74,L),d(.24,.26,.24,U,F,.91,L);for(const[j,J]of[[-1,-1],[1,-1],[-1,1],[1,1]])d(.04,.28,.04,c,F+j*.13,.92,L+J*.13);f(new Qr(.38,.22,4).rotateY(Math.PI/4),c,F,1.16,L),f(new oe(.07,12,10),c,F,1.31,L),f(new Ae(.34,.24,.45,20),a,B*4.1,.22,1.2);for(let j=0;j<6;j++){const J=1+j%3*.4,nt=B*4.1+Math.cos(j*1.05)*.16,vt=1.2+Math.sin(j*1.05)*.16;g(.035,J,h,nt,.4+J/2,vt);for(let $=0;$<4;$++)f(new oe(.17,8,6).scale(1,.1,.24),h,nt+Math.cos($*1.6)*.15,.4+J-$*.12,vt+Math.sin($*1.6)*.15).rotation.set(0,-$*1.6,-.35)}v(new D(B*3.2,3.4,1.7),new D(B*4.55,3.5,3.15),.04,r),g(.06,3.5,o,B*4.55,1.75,3.15)}for(let B=0;B<6;B++)f(new Ae(.42-B%2*.06,.45,.07,9),c,Math.sin(B*1.7)*.22,.02,3.8+B*.75);const k=new lm(16754253,6,9);k.position.set(0,2.6,.9),u.add(k);let V=0;return(B,F,L)=>{const j=Math.min(.05,F-V);V=F,k.intensity=4+B*22,k.distance=9+B*9,A.emissiveIntensity=.45+B*1.5,U.emissiveIntensity=.6+B*2,N.forEach(($,Q)=>{$.rotation.z=Math.sin(F*1.4+Q)*.06}),y.forEach(($,Q)=>{$.rotation.x=Math.sin(F*1.7+Q*.8)*.07});const J=L.x-un.x,nt=L.z-un.z+.15,vt=Math.hypot(J,nt);vt<30&&m.animate(j,F,vt<7?"greet":"eat",Ie.clamp(Math.atan2(J,nt),-.7,.7))}}const Ee=2.2,Ui=(i=1)=>(Math.random()-.5)*2*i,n0=Ie.clamp,Uo=Ie.smoothstep,G2="varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",Do=(i,t)=>new $e({uniforms:{time:{value:0},fade:{value:0},color:{value:new bt(t)}},vertexShader:G2,fragmentShader:`uniform float time, fade; uniform vec3 color; varying vec3 vP; varying vec3 vN; varying vec3 vV; ${i}`,transparent:!0,depthWrite:!1,blending:zn,side:Se}),W2=`float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
  float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.),f.x), f.y); }
  void main(){ float r=length(vP.xy), a=atan(vP.y,vP.x)+time*(5.-r*3.)+r*7.;
    vec2 q=vec2(cos(a),sin(a));
    float s=n(q*3.+r*14.)*.6+n(q*9.+r*31.)*.4;
    float band=smoothstep(.22,.34,r)*(1.-smoothstep(.55,1.,r));
    vec3 c=mix(color, vec3(1.,.86,.62), 1.-smoothstep(.24,.55,r));
    gl_FragColor=vec4(c*pow(s,2.2)*band*(3.2+1.2*cos(atan(vP.y,vP.x)))*fade, 1.); }`,nc="void main(){ float f=1.-abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4((color*pow(f,2.)*2.2+vec3(1.,.8,1.)*pow(f,7.)*3.)*fade,1.); }",$2=new Ce({...Wi,roughness:1,emissive:2755146}),X2=ke.map(i=>{const t=$2.clone();return t.color.set(i.color),t});function j2(i,t,e,n,s,r){const{spawn:o}=i,a=e.clone().setY(e.y+2.8),c=e.clone().setY(je(e.x,e.z)),l=t.clone().addScaledVector(n,.9),h=(x,_)=>o(new le,new Le,a,x,y=>_(y*x)),u=x=>Uo(x,.3,.8)*(1-Uo(x,Ee-.18,Ee));o(new oe(.22,24,16),Do(nc,r),l,.38,(x,_)=>{_.position.lerpVectors(l,a,x*x),_.material.uniforms.fade.value=1;for(let y=0;y<4;y++)i.glow(_.position,new D(Ui(1.5),Ui(1.5),Ui(1.5)),y%2?r:9097471,.14,.4)}),i.flash(l,r,10);const f=new Le({color:655896,transparent:!0,depthTest:!1,depthWrite:!1,side:on});o(new oe(6,16,12),f,t,Ee+.3,(x,_)=>{const y=x*(Ee+.3);f.opacity=.55*Uo(y,.2,.8)*(1-Uo(y,Ee,Ee+.2)),_.renderOrder=5});const d=(x,_,y)=>{const E=x.material.uniforms;E.time.value=_,E.fade.value=u(_),x.scale.setScalar(Math.max(.001,u(_)*y))};o(new oe(1,48,32),new Le({color:0}),a,Ee,(x,_)=>_.scale.setScalar(Math.max(.001,u(x*Ee)*1.5*(1+.04*Math.sin(x*90))))),o(new oe(1,48,32),Do(nc,r),a,Ee,(x,_)=>d(_,x*Ee,1.75));for(const[x,_,y,E]of[[8,-1.32,.18,r],[5,-1.15,-.3,16742970],[3.4,-.1,0,6994175]])o(new el(.2,1,96,8),Do(W2,E),a,Ee,(b,S)=>{S.rotation.set(_,0,y),d(S,b*Ee,x)});for(const x of[1,-1])o(new Ae(.9,.08,1,24,1,!0).translate(0,.5,0),Do(nc,9091327),a,Ee,(_,y)=>{d(y,_*Ee,1);const E=u(_*Ee);y.rotation.x=x>0?0:Math.PI,y.scale.set(E*(.7+Math.random()*.3),x>0?E*16:E*3.4,E*(.7+Math.random()*.3))});let g=.4;h(Ee,x=>{if(x<g)return;g=x+.09;const _=Math.random()*6.283,y=2+Math.random()*7,E=c.clone().add(new D(Math.cos(_)*y,.1,Math.sin(_)*y));i.bolt(a,E,r,.022,.8,.18);for(let b=0;b<16;b++)i.glow(a.clone().add(new D(Ui(10),Ui(4),Ui(10))),new D,b%3?r:9097471,.13,.9,a,.14);i.quake(.14)});const v=new sf(1);for(let x=0;x<26;x++){const _=Math.random()*6.283,y=2+Math.random()*8,E=c.clone().add(new D(Math.cos(_)*y,0,Math.sin(_)*y)),b=.08+Math.random()*.22,S=.45+Math.random()*.8;o(v.clone(),new Ce({color:4933200,roughness:.9,emissive:1837104}),E,Ee,(T,M)=>{const w=n0((T*Ee-S)/(Ee-S),0,1),A=y*(1-w*w),U=_+w*w*7;M.position.set(a.x+Math.cos(U)*A,E.y+(a.y-E.y)*w**1.4,a.z+Math.sin(U)*A),M.rotation.set(w*9,w*7,0),M.scale.setScalar(b*(1-w*w*.8))})}const p=new D(0,1,0);s.slice(0,70).forEach((x,_)=>{const y=new D(x.x,x.y,x.z),E=x.x-a.x,b=x.z-a.z,S=Math.hypot(E,b),T=Math.atan2(b,E),M=.42+Math.min(S/26,.55)+_%5*.03,w=new mi().setFromAxisAngle(p,x.rot),A=o(tr[x.chunk.v],X2[x.species],y,Ee,(N,z)=>{const k=n0((N*Ee-M)/(Ee-.06-M),0,1),V=k*k*k,B=T+V*6,F=S*(1-V);z.position.set(a.x+Math.cos(B)*F,x.y+(a.y-x.y)*k**1.7+Math.sin(k*3.14)*1.5,a.z+Math.sin(B)*F);const L=a.clone().sub(z.position).normalize();z.quaternion.setFromUnitVectors(p,L).multiply(w),z.quaternion.slerp(w,1-Uo(k,0,.55));const j=1-V*.85;z.scale.set(x.r*j,Math.max(.01,x.h*(1-V*V)*(1+k*(1-k))),x.r*j)}),U=new Qt(nl[x.chunk.v],il);U.scale.set(1.3/x.r,1,1.3/x.r),A.add(U),A.userData.shared=!0});let m=!1;h(Ee+.1,x=>{if(!(m||x<Ee)){m=!0,i.flash(a,15784191,90),i.sparks(a,16777215,90,16),i.sparks(a,r,180,11),i.quake(.9),i.shockwave(c.clone().setY(c.y+.2),r,15);for(let _=0;_<9;_++)i.bolt(a,a.clone().add(new D(Ui(11),Ui(7),Ui(11))),r,.05,1.4,.45);for(const[_,y,E]of[[7,.45,16777215],[13,.8,r],[18,1.1,4881407]])o(new oe(1,40,24),Do(nc,E),a,y,(b,S)=>{S.material.uniforms.fade.value=(1-b)**2,S.scale.setScalar(.3+_*(1-(1-b)**3))})}})}const ge=(i=1)=>(Math.random()-.5)*2*i;function ic(i){const t=document.createElement("canvas");return t.width=t.height=128,i(t.getContext("2d")),new Pn(t)}const vh=(i,t,e,n,s)=>{const r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,`rgba(255,255,255,${s})`),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)};function _h(i,t,e,n,s){const r=new An(t,e,i);r.frustumCulled=!1,r.renderOrder=11;for(let g=0;g<i;g++)r.setColorAt(g,new bt),r.setMatrixAt(g,new qt().makeScale(0,0,0));const o=Array.from({length:i},()=>({p:new D,v:new D,age:9,life:1,size:0,grow:0,gravity:0,stretch:0,color:new bt}));let a=0;const c=new D,l=new D,h=new D,u=new qt,f=new bt,d=new Bn;return{mesh:r,emit(g,v,p,m,x,_={}){const y=o[a++%i];y.p.copy(g),y.v.copy(v),y.color.set(p),Object.assign(y,{age:0,life:x,size:m,grow:0,gravity:0,stretch:0,pull:void 0},_)},update(g,v){o.forEach((p,m)=>{if(p.age>p.life)return;const x=(p.age+=g)/p.life;p.pull&&(c.subVectors(p.pull,p.p),l.set(-c.z,0,c.x).normalize(),p.v.addScaledVector(c,14*g).addScaledVector(l,22*g).multiplyScalar(1-3*g)),p.v.y-=p.gravity*g,p.p.addScaledVector(p.v,g);const _=x>=1?0:p.size*(1+p.grow*x)*(s?1:Math.min(1,(1-x)*2.5));n?(h.subVectors(v.position,p.p).normalize(),c.copy(p.stretch?p.v:v.up).normalize(),l.crossVectors(c,h).normalize(),c.crossVectors(h,l),u.makeBasis(l.multiplyScalar(_),c.multiplyScalar(_*(1+p.stretch*p.v.length())),h)):u.makeRotationFromEuler(d.set(p.age*9+m,m,p.age*7)).scale(c.set(_,_*3,_*.4)),r.setMatrixAt(m,u.setPosition(p.p)),r.setColorAt(m,s?f.copy(p.color).multiplyScalar(Math.max(0,1-x*x)):p.color)}),r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0}}}const xc=[];let _f,gi,zc,Bc,Gr,ag,cg;function q2(i){_f=i;const t=new xn(1,1),e=ic(r=>vh(r,64,64,64,1)),n=ic(r=>{for(let o=0;o<26;o++)vh(r,64+ge(30),64+ge(30),18+Math.random()*18,.35)});gi=_h(1400,t,new Le({map:e,transparent:!0,depthWrite:!1,blending:zn}),!0,!0),zc=_h(260,t,new Le({map:n,transparent:!0,opacity:.5,depthWrite:!1}),!0,!1),Bc=_h(400,new of(1),new Ce({roughness:.8}),!1,!1),i.add(gi.mesh,zc.mesh,Bc.mesh),Gr=new lm(16777215,0,18),i.add(Gr),ag=ic(r=>{r.strokeStyle="#fff";for(let o=0;o<11;o++){let a=64,c=64,l=o/11*6.28;for(let h=0;h<7;h++)r.lineWidth=4-h*.5,r.beginPath(),r.moveTo(a,c),l+=ge(.6),a+=Math.cos(l)*9,c+=Math.sin(l)*9,r.lineTo(a,c),r.stroke()}}),ic(r=>{for(let o=0;o<4;o++)for(let a=0;a<90;a++){const c=14+a*.52,l=o*1.57+a*.07;vh(r,64+Math.cos(l)*c,64+Math.sin(l)*c,9,.55*(1-a/95))}});const s=new Zs;for(let r=0;r<=24;r++){const o=r/24*6.283,a=r%2?.34:.24;r?s.lineTo(Math.cos(o)*a,Math.sin(o)*a):s.moveTo(a,0)}cg=new ys(s,{depth:.025,bevelEnabled:!1}).rotateX(1.5708)}function ua(i,t,e,n,s){const r=new Qt(i,t);return r.position.copy(e),r.renderOrder=11,s(0,r),_f.add(r),xc.push({o:r,t:0,life:n,step:s}),r}const yf=(i,t={})=>new Le({color:i,transparent:!0,blending:zn,depthWrite:!1,side:Se,...t}),xf=(i,t)=>i.material.opacity=t,Mc=(i,t,e)=>{Gr.position.copy(i),Gr.color.set(t),Gr.intensity=e,gi.emit(i,new D,t,e*.09,.22)};function ko(i,t,e,n){for(let s=0;s<e;s++)gi.emit(i,new D(ge(),ge(.7)+.35,ge()).multiplyScalar(n*(.4+Math.random())),t,.05,.3+Math.random()*.45,{gravity:9,stretch:.7})}function yh(i,t){for(let e=0;e<t;e++)Bc.emit(i,new D(ge(3),1+Math.random()*4,ge(3)),Math.random()<.5?14275210:7313972,.03+Math.random()*.04,.7+Math.random()*.5,{gravity:11})}const Pu=(i,t,e,n=12034685)=>zc.emit(i,t,n,e,.8+Math.random()*.4,{grow:2.2});function wc(i,t,e){for(let n=0;n<36;n++){const s=n/36*6.283,r=new D(Math.cos(s),.12,Math.sin(s)).multiplyScalar(e*1.6);Pu(i,r.multiplyScalar(.8+Math.random()*.3),.55),gi.emit(i,r,t,.22,.45,{stretch:.25})}ua(new xn(2,2).rotateX(-1.5708),yf(t,{map:ag}),i.clone().setY(i.y+.06),1.3,(n,s)=>{s.scale.setScalar(Math.min(1,n*6)*e),xf(s,1-n*n)})}function Sr(i,t,e,n,s,r=2.6,o=.3,a){const c=new el(.62,1,64,6,1.5708-r/2,r),l=c.attributes.position,h=[];for(let u=0;u<l.count;u++){const f=u%65/64,d=Math.floor(u/65)/6,g=Math.max(0,Math.sin(Math.PI*f))**.7*d**2.5*1.8;h.push(g,g,g)}c.setAttribute("color",new zt(h,3)),c.rotateX(-1.5708),ua(c,yf(e,{vertexColors:!0}),i,o,(u,f)=>{a&&f.position.copy(i).addScaledVector(a,u),f.rotation.set(0,t+Math.PI+(a?0:(u-.5)*1.6),s,"YXZ"),f.scale.setScalar(n*(.7+u*.5)),xf(f,1-u*u)})}function bc(i,t,e,n,s,r){const a=Array.from({length:13},(l,h)=>i.clone().lerp(t,h/12).add(new D(ge(s),ge(s),ge(s)).multiplyScalar(h%12?1:0))),c=new Js(a,!1,"catmullrom",0);for(const[l,h]of[[n,16777215],[n*4,e]])ua(new xs(c,36,l,5),yf(h),new D,r,(u,f)=>{xf(f,(1-u)*(h===e?.45:1)),f.visible=Math.random()>.2})}function Y2(i,t,e,n,s,r=[]){const{size:o,color:a}=Ms[i],c=Math.atan2(n.x,n.z),l=e.clone().setY(e.y-.9),h=t.clone().addScaledVector(n,1.6);Mc(e,a,6+i),ko(e,a,14+i*3,3+i*.4),yh(e,14);for(const u of s.slice(0,16))yh(u,6),Pu(u,new D(ge(.5),.5,ge(.5)),.35);if(i===1&&wc(l,a,o),i===2&&(Sr(h,c,a,3.6,.4),Sr(h,c,16777215,3.2,.4,2.4,.2)),i===3)for(let u=0;u<4;u++)Sr(t.clone().setY(t.y-.7+u*.35),c+u*1.57,a,o,ge(.2),4.2,.45+u*.05);if(i===4){Sr(h,c,a,3,.7),wc(l,a,o);for(let u=0;u<70;u++)gi.emit(e,new D(ge(4),2+Math.random()*5,ge(4)),u%3?a:16774848,.11,1.1,{gravity:8})}if(i===5)for(let u=0;u<26;u++){const f=t.clone().addScaledVector(n,1+u/26*o).setY(e.y-.4+ge(.3));ko(f,a,6,3.5),yh(f,3),Pu(f,new D(ge(),1,ge()),.4)}if(i===6)for(const u of s.slice(0,12)){const f=new Ce({color:14673642,metalness:1,roughness:.2,emissive:6705152});ua(cg.clone(),f,t,.45,(d,g)=>{g.position.lerpVectors(t,u,d),g.rotation.y=d*40,d>0&&d<1&&gi.emit(g.position,new D(ge(),ge(),ge()),a,.09,.2)})}if(i===7){const u=n.clone().multiplyScalar(o);Sr(h,c,a,3,.95,2.8,.55,u),Sr(h,c,16777215,2.6,.95,2.6,.55,u);for(let f=0;f<80;f++)gi.emit(t.clone().addScaledVector(n,Math.random()*o).add(new D(ge(2),ge(.8),ge(2))),new D(0,1+Math.random(),0),a,.08,.8)}if(i===8)for(const u of s)bc(h.clone().setY(t.y+1.2),u,a,.012,.04,.25),ko(u,a,10,3),Mc(u,a,8);if(i===9){const u=e.clone().setY(e.y+22);for(let d=0;d<3;d++)bc(u.clone().add(new D(ge(3),0,ge(3))),l,a,.05,1.4,.4+d*.1);wc(l,a,6);let f=e;for(const d of s)bc(f,d,a,.016,.45,.55),ko(d,a,4,3),f=d;Mc(e,13623551,40)}i===10&&j2(Z2,t,e,n,r,a)}let kc=0;const J2=()=>{const i=kc;return kc=0,i},Z2={spawn:ua,flash:Mc,sparks:ko,shockwave:wc,bolt:bc,quake:i=>{kc=Math.max(kc,i)},glow:(i,t,e,n,s,r,o=0)=>gi.emit(i,t,e,n,s,{pull:r,stretch:o})};function K2(i,t){Gr.intensity*=Math.exp(-9*i);for(const e of[gi,zc,Bc])e.update(i,t);for(let e=xc.length-1;e>=0;e--){const n=xc[e],s=Math.min(1,(n.t+=i)/n.life);n.step(s,n.o),s===1&&(_f.remove(n.o),n.o.userData.shared||(n.o.geometry.dispose(),n.o.material.dispose()),xc.splice(e,1))}}const io=i=>`$${i.toLocaleString("en-US")}`,Q2=i=>i.map((t,e)=>`<div class="row" style="--c:#${ke[e].color.toString(16).padStart(6,"0")}"><i></i><span>${ke[e].name[0].toUpperCase()+ke[e].name.slice(1)} <small>${io(ke[e].value)} each</small></span><b>${t}</b></div>`).join(""),zs=[];let Io,xh=!1;function tE(i){if(xh||zs.length===_n.length)return;xh=!0,Io??(Io=new J0({antialias:!0,alpha:!0})),Io.setSize(360,236),Io.toneMapping=jc;const t=()=>{const e=zs.length,n=new Zu,s=og(e),r=new hm(16777215,3);r.position.set(2,2,1),n.add(s,r,new am(14675967,3162144,1.6)),s.rotation.x=-.85;const o=new ji().setFromObject(s),a=o.getCenter(new D),c=o.getSize(new D),l=Math.max(c.y,c.z/1.52)*.56,h=new Jc(-l*1.52,l*1.52,l,-l,.01,10);h.position.set(a.x+2,a.y,a.z),h.lookAt(a),Io.render(n,h),zs.push(Io.domElement.toDataURL());const u=document.querySelector(`img[data-shot="${e}"]`);u&&(u.src=zs[e]),zs.length<_n.length?setTimeout(t,16):(xh=!1,i())};setTimeout(t,30)}function eE(i,t,e,n){tE(n);const s=(r,o)=>`<div class="stat">${r}<i style="--v:${Math.round(Math.max(.08,Math.min(1,o))*100)}%"></i></div>`;return`<div class="top"><h2>Trading Post</h2><span class="wallet">${io(i)}</span><button id="go" aria-label="Close shop">×</button></div><div class="grid">${_n.map((r,o)=>{const a=t.includes(o),c=o===e,l=Ms[o];return`<div class="card${c?" on":""}"><div class="thumb"><img data-shot="${o}" alt="" ${zs[o]?`src="${zs[o]}"`:""}></div><h3>${r.name}</h3><p><em>${o?l.name:"Basic"}</em> · ${l.text}</p>${s("Speed",.2/r.time**.7)}${s("Reach",l.reach/14)}<button class="${!a&&i>=r.price?"primary":""}" data-tool="${o}" ${c||!a&&i<r.price?"disabled":""}>${c?"Equipped":a?"Equip":io(r.price)}</button></div>`}).join("")}</div>`}const nE=(i,t,e,n="")=>`<h1>Bamboo Tycoon</h1><p class="sub">Chop, collect and clear the forest at your own pace.</p>
<button id="go" class="primary">Play</button>
${n}
<div class="touchhelp"><b>Left side</b><span>Drag to walk</span><b>Right side</b><span>Drag to look around</span><b>Cut</b><span>Hold to chop, slide to aim</span><p>Turn your device sideways for the best view.</p></div>
${document.fullscreenEnabled?'<button id="full" class="quiet" style="width:100%;margin-bottom:10px">Full screen</button>':'<button id="full" hidden></button>'}
<div class="keys"><kbd>Hold click</kbd><span>Aim at a stalk and chop</span><kbd>W A S D</kbd><span>Walk, Shift to run</span><kbd>Q</kbd><span>Sell your bag from anywhere</span><kbd>B</kbd><span>Shop at the Trading Post</span><kbd>Right click</kbd><span>Free the mouse</span></div>
<div class="seg">${t.map((s,r)=>`<button data-q="${r}" class="${r===i?"on":""}">${s}</button>`).join("")}</div>
<div class="duo"><button id="music" class="quiet">Music: ${e?"on":"off"}</button></div>
<div class="duo" style="margin-top:8px"><button id="skip" class="quiet">Skip 6 hours</button><button id="reset" class="quiet" style="margin:0">Start over</button></div>`,iE=i=>new Ce(i);function sE(i,t,e){const n=new ye;n.visible=!1,i.add(n);const s=iE({color:10482943,emissive:3135231,emissiveIntensity:1.6,roughness:.1,metalness:.3,transparent:!0,opacity:.85}),r=new Qt(tr[1],s);n.add(r);const o=new Qt(new Ae(.5,.5,30,20,1,!0),new Le({color:3528959,transparent:!0,opacity:.16,blending:zn,depthWrite:!1,side:Se}));o.position.y=15,n.add(o);const a=Array.from({length:16},()=>{const b=new Qt(new to(.07),s);return n.add(b),b}),c=mf();c.g.visible=!1,i.add(c.g);const l=new st;let h=0;const u=document.createElement("canvas");u.width=u.height=64;const f=u.getContext("2d");f.fillStyle="#ff6f91",f.font="54px serif",f.textAlign="center",f.textBaseline="middle",f.fillText("♥",32,34);const d=new Ku({map:new Pn(u),transparent:!0,depthWrite:!1}),g=Array.from({length:9},()=>{const b=new K0(d);return b.visible=!1,i.add(b),b});let v,p=20,m=0,x=75,_=0,y=0;const E=(b,S)=>{Lw(b),e.cash(),e.toast(`${S} +$${b.toLocaleString("en-US")}`)};return{update(b,S,T){if(y+=b,v)v.cutAt?(E(600,"Crystal bamboo!"),v=void 0):(m-=b)<=0&&(v=void 0),v?(r.rotation.y=v.rot,r.scale.set(v.r*1.25,v.h,v.r*1.25),s.emissiveIntensity=1.3+Math.sin(y*3)*.6,a.forEach((z,k)=>{const V=y*.8+k*.8,B=(k*.31+y*.12)%1;z.position.set(Math.cos(V)*.7,B*5,Math.sin(V)*.7),z.rotation.y=V*2,z.scale.setScalar(1-B)})):(n.visible=!1,p=60+Math.random()*60);else if((p-=b)<=0){const z=t.around(S.x,S.z,24).filter(k=>k.species===0&&Math.hypot(k.x-S.x,k.z-S.z)>9);v=z[Math.random()*z.length|0],v?(n.position.set(v.x,v.y,v.z),n.visible=!0,m=100,e.chime(),e.toast("A crystal bamboo is shining nearby")):p=10}if(c.g.visible){const z=c.g.position,k=S.x-z.x,V=S.z-z.z,B=Math.hypot(k,V),F=Math.atan2(k,V),L=nt=>{c.g.rotation.y+=Math.atan2(Math.sin(nt-c.g.rotation.y),Math.cos(nt-c.g.rotation.y))*Math.min(1,b*4)},j=(nt,vt)=>{const $=nt-z.x,Q=vt-z.z,dt=Math.hypot($,Q),it=Math.min(dt,b*1.3);return dt>.01&&(z.x+=$/dt*it,z.z+=Q/dt*it,L(Math.atan2($,Q))),z.y=je(z.x,z.z),dt<.1},J=Ie.clamp(Math.atan2(Math.sin(F-c.g.rotation.y),Math.cos(F-c.g.rotation.y)),-.8,.8);h?(h+=b,g.forEach((nt,vt)=>{const $=(h*.6+vt/9)%1;nt.visible=h<2.4,nt.position.set(z.x+Math.sin(vt*2.4+$*3)*.6,z.y+1.2+$*1.6,z.z+Math.cos(vt*2.4)*.6),nt.scale.setScalar(.28*Math.sin($*Math.PI))}),h<2.4?(L(F),c.animate(b,y,"happy",J)):(g.forEach(nt=>nt.visible=!1),j(z.x-k,z.z-V),c.animate(b,y,"walk"),h>7&&(c.g.visible=!1))):B<2.8?(E(150+Math.round(Math.random()*35)*10,"The lucky panda shared a gift!"),h=.01,e.chime()):(_-=b)<=0?c.g.visible=!1:Math.hypot(l.x-z.x,l.y-z.z)>.15?(j(l.x,l.y),c.animate(b,y,"walk")):B<8?(L(F),c.animate(b,y,"greet",J)):c.animate(b,y,"eat")}else if((x-=b)<=0){const z=Math.random()*6.283,k=S.x+Math.cos(z)*14,V=S.z+Math.sin(z)*14,B=hs.chunk*hs.half;!pc(k,V)&&Math.abs(k)<B&&Math.abs(V)<B&&Math.hypot(k,V)>9&&(l.set(k,V),c.g.position.set(k+Math.cos(z)*3,je(k,V),V+Math.sin(z)*3),c.g.visible=!0,h=0,_=90,x=150+Math.random()*90,e.chime(),e.toast("A lucky panda wandered in. Go say hello!"))}const M=v?{x:v.x,z:v.z,name:"✦ Crystal bamboo"}:c.g.visible&&!h?{x:c.g.position.x,z:c.g.position.z,name:"🐼 Lucky panda"}:void 0;if(!M)return"";const w=M.x-S.x,A=M.z-S.z,U=Math.atan2(w*Math.cos(T)-A*Math.sin(T),-w*Math.sin(T)-A*Math.cos(T)),N=["↑","↗","→","↘","↓","↙","←","↖"][(Math.round(U/(Math.PI/4))+8)%8];return`${M.name} · ${Math.round(Math.hypot(w,A))} m ${N}`}}}class sl extends Qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new vn;const n=this,s=e.color!==void 0?new bt(e.color):new bt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||sl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ls,u=new D,f=new D,d=new D,g=new qt,v=new D(0,0,-1),p=new ie,m=new D,x=new D,_=new ie,y=new qt,E=this.camera,b=new Rn(r,o,{samples:l,type:ei}),S=new $e({name:c.name!==void 0?c.name:"unspecified",uniforms:Kr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(T,M,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,d),m.dot(u)>0)return;m.reflect(u).negate(),m.add(f),g.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),x.subVectors(f,v),x.reflect(u).negate(),x.add(f),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(u),E.lookAt(x),E.far=w.far,E.updateMatrixWorld(),E.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const A=E.projectionMatrix;_.x=(Math.sign(p.x)+A.elements[8])/A.elements[0],_.y=(Math.sign(p.y)+A.elements[9])/A.elements[5],_.z=-1,_.w=(1+A.elements[10])/A.elements[14],p.multiplyScalar(2/p.dot(_)),A.elements[2]=p.x,A.elements[6]=p.y,A.elements[10]=p.z+1-a,A.elements[14]=p.w,n.visible=!1;const U=T.getRenderTarget(),N=T.xr.enabled,z=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(b),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(M,E),T.xr.enabled=N,T.shadowMap.autoUpdate=z,T.setRenderTarget(U);const k=w.viewport;k!==void 0&&T.state.viewport(k),n.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}sl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const rE={name:"river",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},normals:{value:null},time:{value:0},mirror:{value:1},ripples:{value:null},tint:{value:null},haze:{value:null}},vertexShader:`uniform mat4 textureMatrix; attribute float across; varying vec4 vUvP; varying vec3 vW; varying float vA;
    void main(){ vA=across; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vUvP=textureMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D tDiffuse, normals; uniform float time, mirror; uniform vec3 tint, haze; uniform vec4 ripples[16]; varying vec4 vUvP; varying vec3 vW; varying float vA;
    vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
    // cells: distance to nearest and second nearest point, plus an id for the nearest
    vec3 cells(vec2 p, float drift){ vec2 i=floor(p), f=fract(p); float a=8., b=8., id=0.;
      for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)), h=hash2(i+g);
        float d=length(g+.5+.42*sin(drift+6.283*h)-f); if(d<a){ b=a; a=d; id=h.x; } else if(d<b) b=d; }
      return vec3(a,b,id); }
    void main(){
      vec2 p=vec2(vA,vW.z), flow=vec2(0.,time);
      vec3 a=texture2D(normals,p*.16+vec2(.012*sin(time*.3),-.085*time)).xyz*2.-1., b=texture2D(normals,p*.47+vec2(.03,-.19)*time).xyz*2.-1., c=texture2D(normals,p*1.25+vec2(-.07,-.33)*time).xyz*2.-1.;
      vec2 slope=vec2(0.); float crest=0.;
      for(int i=0;i<16;i++){ vec4 w=ripples[i]; if(w.z>2.6||w.w<=0.) continue;
        vec2 o=vW.xz-w.xy; float dist=length(o)+.001, x=dist-(.12+w.z*1.05);
        float env=exp(-x*x*14.)*w.w*pow(1.-w.z/2.6,2.)/(1.+dist*.8);
        slope+=o/dist*cos(x*19.)*env*2.6; crest+=max(sin(x*19.),0.)*env; }
      vec3 n=normalize(vec3(a.x+b.x*.55+c.x*.22-slope.x*3.2, 3.6, a.y+b.y*.55+c.y*.22-slope.y*3.2)), v=normalize(cameraPosition-vW);
      float fres=.025+.975*pow(1.-max(dot(n,v),0.),5.);
      float edge=3.035-abs(vA);
      float deep=smoothstep(-.1,2.7,edge), metres=.065+deep*.98;
      // the riverbed, bent by refraction: rounded pebbles on sand
      vec2 bed=vW.xz - v.xz/max(v.y,.25)*metres*.55 + n.xz*.22*deep;
      vec3 st=cells(bed*3.6,0.);
      float round_=1.-smoothstep(.12,.62,st.x), gap=smoothstep(.02,.14,st.y-st.x);
      vec3 pebble=mix(mix(vec3(.16,.14,.11),vec3(.36,.28,.17),fract(st.z*7.)), vec3(.30,.33,.31), step(.68,st.z));
      vec3 floorCol=mix(vec3(.17,.13,.07), pebble*(.55+.75*round_), gap);
      // sunlight focused into a moving net of bright lines
      vec3 k1=cells(bed*1.7+n.xz*.5,time*1.1), k2=cells(bed*2.3-vec2(.0,time*.25),-time*.9);
      float caust=pow(1.-clamp(k1.y-k1.x,0.,1.),7.)+pow(1.-clamp(k2.y-k2.x,0.,1.),7.);
      floorCol+=vec3(.55,.62,.4)*caust*.3*(1.-deep*.75);
      // water absorbs red first, turning jade then deep teal
      vec3 absorb=exp(-vec3(2.6,.85,.7)*metres*1.25);
      vec3 body=(floorCol*absorb + mix(vec3(.035,.38,.29),vec3(.007,.16,.19),deep)*(1.-absorb))*tint;
      vec3 r=reflect(-v,n);
      vec3 sky=mix(vec3(.55,.76,.82),vec3(.07,.30,.72),clamp(r.y*1.4,0.,1.))*tint;
      vec3 ref=mix(sky, texture2DProj(tDiffuse, vUvP+vec4(n.xz*.09*vUvP.w,0.,0.)).rgb, mirror);
      vec3 col=mix(body, ref, clamp(fres*1.15+.05,0.,1.));
      vec3 sunDir=normalize(vec3(.5,.65,.3));
      float spec=max(dot(r,sunDir),0.);
      col+=tint*vec3(1.,.86,.6)*(pow(spec,400.)*9.+pow(spec,60.)*.18);
      col+=tint*vec3(1.,.95,.8)*step(.985,hash2(floor(p*26.+flow*3.)).x)*pow(spec,18.)*2.5; // glitter
      col+=vec3(.45,.6,.6)*tint*crest*.35;
      // thin lacy foam where water meets the bank
      float shore=abs(vA)+a.x*.14+sin(p.y*1.9+time*1.4)*.09+sin(p.y*5.3-time*2.1)*.04;
      // broken, wispy foam from the ripple maps rather than a regular pattern
      float froth=smoothstep(.02,.42,b.x*.7+c.y*.8+a.y*.4);
      float lace=1.-smoothstep(.012,.065,abs(shore-2.82));
      float wash=1.-smoothstep(.02,.16,edge+.055*b.y);
      float foam=wash*(.26+.54*froth)+lace*(.08+.49*froth)+smoothstep(2.45,3.,shore)*froth*.3;
      col=mix(col, vec3(.86,.94,.92)*tint, clamp(foam,0.,.85));
      float fog=1.-exp(-pow(length(cameraPosition-vW)*.014,2.));
      float alpha=mix(.55,1.,smoothstep(0.,.35,deep)); alpha=max(alpha,max(fres,foam));
      gl_FragColor=vec4(mix(col,haze,fog), alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function oE(){const i=new xn(8,320,16,800),t=i.attributes.position,e=[];for(let o=0;o<t.count;o++)e.push(t.getX(o)),t.setX(o,t.getX(o)*Pc(-t.getY(o),Math.sign(t.getX(o)))+Kn(-t.getY(o)));i.setAttribute("across",new zt(e,1));const n=new sl(i,{shader:rE,textureWidth:768,textureHeight:768,clipBias:.003}),s=n.material;s.uniforms.normals.value=Xw,s.uniforms.ripples.value=vc,s.uniforms.tint.value=new bt(16777215),s.uniforms.haze.value=new bt(12576494),s.transparent=!0,n.rotation.x=-Math.PI/2,n.position.y=-.55;const r=n.onBeforeRender;return{mesh:n,time:s.uniforms.time,setLight(o,a){s.uniforms.tint.value.copy(o),s.uniforms.haze.value.copy(a)},setQuality(o){s.uniforms.mirror.value=o>1?1:0,n.onBeforeRender=o>1?r:()=>{}}}}const lg={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const aE=new Jc(-1,1,1,-1,0,1);class cE extends le{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const lE=new cE;class Mf{constructor(t){this._mesh=new Qt(lE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,aE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hg extends uo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kr.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Mf(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class i0 extends uo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class hE extends uo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class uE{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hg(lg),this.copyPass.material.blending=Bi,this.clock=new um}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}i0!==void 0&&(o instanceof i0?n=!0:o instanceof hE&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class fE extends uo{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const dE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class so extends uo{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Rn(r,o,{type:ei});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Rn(r,o,{type:ei});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=dE;this.highPassUniforms=Kr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=lg;this.copyUniforms=Kr.clone(h.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new bt,this.oldClearAlpha=1,this.basic=new Le,this.fsQuad=new Mf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=so.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=so.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}so.BlurDirectionX=new st(1,0);so.BlurDirectionY=new st(0,1);const pE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class mE extends uo{constructor(){super();const t=pE;this.uniforms=Kr.clone(t.uniforms),this.material=new Mw({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Mf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===v0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===y0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===x0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===M0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function gE(i){const t=_=>new Ce(_),e=new xn(320,320,320,640).rotateX(-Math.PI/2),n=e.attributes.position,s=[];for(let _=0;_<n.count;_++){const y=n.getZ(_),E=_%321,b=(E-180)*.2,S=B=>Kn(y)+B*Pc(y,Math.sign(B)),T=b<-5?Ie.lerp(-160,S(-5),E/155):b>5?Ie.lerp(S(5),160,(E-205)/115):S(b);n.setX(_,T),e.attributes.uv.setX(_,(T+160)/320);const M=(T+160)/320,w=(y+160)/320,A=.8+Re(M,w,40)*.45,U=Re(M,w,18);n.setY(_,je(T,y));const N=hf(T,y),z=Ie.smoothstep(N,3.04,3.76),k=new bt(1.65,1.48,1.13).multiplyScalar(.48+z),V=new bt(A*(1.2-U*.4),A*(.95+U*.2),A*.85);s.push(...k.lerp(V,Ie.smoothstep(N+U*.8,4,5.3)).toArray())}e.setAttribute("color",new zt(s,3)),e.computeVertexNormals();for(const _ of Object.values(rp))_.repeat.set(48,48);const r=new Qt(e,t({...rp,vertexColors:!0,roughness:.95,color:15392718}));r.receiveShadow=!0,r.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= .55 + texture2D(map, vMapUv * .137 + .31).rgb * 2.2;`)},i.add(r);const o=[];function a(_,y,E,b,S=0,T=!1){const M=new An(_,y,E),w=new pe,A=new bt;let U=0,N=0;for(let z=0;z<E;z++){z%12===0&&(U=(Math.random()-.5)*230,N=(Math.random()-.5)*230);let k=U+(Math.random()-.5)*11;const V=N+(Math.random()-.5)*11;Math.abs(k-Kn(V))<4&&(k+=8),w.position.set(k,je(k,V)-S,V),w.rotation.y=Math.random()*7,w.scale.setScalar(b*(.5+Math.random())),w.updateMatrix(),M.setMatrixAt(z,w.matrix),M.setColorAt(z,A.setScalar(.7+Math.random()*.5))}M.receiveShadow=!0,M.castShadow=T,i.add(M),o.push({m:M,n:E})}const c=new rf(.5,4),l=c.attributes.position,h=new D;for(let _=0;_<l.count;_++)h.fromBufferAttribute(l,_),h.multiplyScalar(1+Math.sin(h.x*7+h.y*3)*.13+Math.sin(h.z*11-h.y*5)*.09),l.setXYZ(_,h.x,h.y*.6,h.z);c.computeVertexNormals();const u=t({...ia,roughness:1});a(c,u,420,1,.08,!0),a(c,u,5e3,.14,.01);const f=new xn(.45,.45).rotateX(-Math.PI/2).translate(0,.05,0);a(f,t({map:gm(5,300,34,6,[256,300]),color:12096614,alphaTest:.4,side:Se}),2200,.8);const d=t({...Wi,color:9072709,roughness:1});a(new Ae(.11,.13,2.4,10).rotateZ(Math.PI/2).translate(0,.09,0),d,160,1,0,!0);const g=new oe(.11,14,8,0,7,0,1.7).translate(0,.13,0);a(pu([g,new Ae(.025,.035,.15,8).translate(0,.07,0)]),t({color:12946005,roughness:.6}),500,.9);const v=t({...ia,color:7180146});for(let _=0;_<18;_++){const y=new Qt(new Qr(70,45+_%4*16,24,6),v);y.position.set(Math.cos(_/18*6.283)*260,12,Math.sin(_/18*6.283)*260),i.add(y)}const p=oE();i.add(p.mesh),r.onBeforeRender=()=>{p.time.value=ff.value};const m=(_,y,E,b,S,T)=>{const M=new An(_,y,E),w=new pe;for(let A=0;A<E;A++){const U=Math.random()*280-140,N=A%2?1:-1,z=Kn(U)+b()*N*Pc(U,N);w.position.set(z,S??je(z,U),U),w.rotation.y=Math.random()*7,w.scale.setScalar(T*(.4+Math.random())),w.updateMatrix(),M.setMatrixAt(A,w.matrix)}M.receiveShadow=M.castShadow=!0,i.add(M)},x=pu(Array.from({length:11},(_,y)=>new Qr(.032,.48+y*.027,4).translate(0,.24+y*.0135,0).rotateZ(.12+.085*(y%6)).translate(-.03*(y%5),0,0).rotateY(y*2.4)));return m(x,t({color:8690496}),360,()=>3.13+Math.random()*.85,null,1.18),m(c,u,780,()=>2.9+Math.random()*1.1,null,.45),m(new Qc(.4,24,.35,5.9).rotateX(-Math.PI/2),t({color:5212725,roughness:.5,side:Se}),130,()=>1+Math.random()*1.4,-.53,.8),{setLight:p.setLight,setQuality(_){p.setQuality(_);for(const y of o)y.m.count=Math.floor(y.n*[.3,.6,.85,1][_])}}}const vE={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 v;
    void main(){ vec3 c=texture2D(tDiffuse,v).rgb; c=mix(c,c*c*(3.-2.*c),.25);
    c*=mix(vec3(.93,1.,1.04),vec3(1.05,1.01,.94),dot(c,vec3(.33)));
    c*=1.-.3*smoothstep(.35,.8,distance(v,vec2(.5))); gl_FragColor=vec4(c,1.); }`};function _E(i,t,e){const n=new uE(i,new Rn(1,1,{samples:4,type:ei})),s=new so(new st(320,640),.18,.5,.9);return n.addPass(new fE(t,e)),n.addPass(s),n.addPass(new mE),n.addPass(new hg(vE)),{composer:n,setQuality(r){s.enabled=r>1,n.setPixelRatio(i.getPixelRatio()),n.setSize(innerWidth,innerHeight)}}}const te=i=>document.getElementById(i),Mn=new J0({antialias:!0,powerPreference:"high-performance"});Mn.toneMapping=jc;Mn.toneMappingExposure=.75;Mn.shadowMap.enabled=!0;Mn.shadowMap.type=m0;document.body.prepend(Mn.domElement);const xe=new Zu;xe.fog=new Ju(12576494,.014);const We=new vn(70,1,.04,900);We.rotation.order="YXZ";xe.add(We);const wf=new D(.5,.65,.3).normalize(),rl=document.createElement("canvas");rl.width=2048;rl.height=1024;const Wr=rl.getContext("2d"),ug=Wr.createLinearGradient(0,0,0,1024);for(const[i,t]of[[0,"#1f78e0"],[.3,"#54aef5"],[.46,"#aee0ff"],[.52,"#e8f6e4"],[1,"#6f8f4e"]])ug.addColorStop(i,t);Wr.fillStyle=ug;Wr.fillRect(0,0,2048,1024);for(let i=0;i<45;i++){const t=100+Math.random()*1850,e=190+Math.random()*230,n=25+Math.random()*45;for(let s=0;s<14;s++){const r=t+(Math.random()-.5)*n*4,o=e-Math.random()*n*.6,a=n*(.4+Math.random()*.6),c=Wr.createRadialGradient(r,o,0,r,o,a);c.addColorStop(0,"#ffffffcc"),c.addColorStop(1,"#ffffff00"),Wr.fillStyle=c,Wr.fillRect(r-a,o-a,a*2,a*2)}}const ol=new Pn(rl);ol.mapping=Yo;ol.colorSpace=Fe;xe.background=ol;xe.backgroundIntensity=1.25;xe.environment=new cu(Mn).fromEquirectangular(ol).texture;xe.environmentIntensity=.6;const bf=C2(wf);xe.add(bf.mesh);const Lo=gb(xe);let sc=!1,s0=0;const yE=vb(xe),yn=new hm(16767392,4);Object.assign(yn.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:120});yn.shadow.bias=-5e-4;yn.shadow.normalBias=.05;yn.castShadow=!0;const Uu=new am(13625599,3885602,.8);xe.add(yn,yn.target,Uu);const al=i=>new Ce(i);function Du(i,t,e=0,n=0,s=0,r=xe){const o=new Qt(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}const fg=gE(xe),xE=H2(xe),ni=new Jw(xe,new Set(Wt.cut)),dg=_E(Mn,xe,We),Fi=new ye;We.add(Fi);const Vc=()=>{k2(Fi,Wt.tool),Sc=0,nn.prepare(Wt.tool)};let Sc=1,Mh=0,No=0,rc=0,r0=0,o0=0,wh=0;function pg(i,t){i.position.set(Math.min(.27,.2*We.aspect)+t[0]*Math.min(1,We.aspect),-.18+t[1],-.62+t[2]),i.rotation.set(-.25+t[3],.45+t[4],.2+t[5])}const ME=mb(We,pg);function wE(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"#fffc"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,32,32),new Pn(i)}const mg=Array.from({length:160},()=>new D((Math.random()-.5)*40,.3+Math.random()*2.5,(Math.random()-.5)*40)),ci=new Q0(new le().setFromPoints(mg),new Qu({color:14221178,map:wE(),size:.14,transparent:!0,depthWrite:!1,blending:zn}));ci.frustumCulled=!1;xe.add(ci);const bE=sE(xe,ni,{toast:i=>{Xi(i),Sf=3.5},chime:()=>nn.sparkle(),cash:()=>{nn.money(),bs()}}),Iu=Array.from({length:16},()=>{const i=new ye,t=Du(tr[0],al({...Wi,roughness:1}),0,0,0,i),e=Du(nl[0],il,0,0,0,i);return i.visible=!1,xe.add(i),{pivot:i,mesh:t,leaves:e,axis:new D,angle:0,speed:0,species:0,amount:0,age:0,landed:!1,rest:0}});function gg(i){Vi.enabled||pm(i.species,i.amount),i.pivot.visible=!1,RE(i),Xi(`+${i.amount} ${ke[i.species].name} bamboo · worth ${io(i.amount*ke[i.species].value)}`),bs()}function a0(i){let t=Iu.find(e=>!e.pivot.visible);t||(t=Iu.reduce((e,n)=>e.age>n.age?e:n),gg(t)),ni.harvest(i,be),dm(i.id),bs(),Wt.cut.length===ni.total&&Xi("You cleared the whole world!"),t.pivot.position.set(i.x,i.y+.5,i.z),t.mesh.geometry=tr[i.chunk.v],t.leaves.geometry=nl[i.chunk.v],t.mesh.scale.set(i.r,i.h-.5,i.r),t.leaves.scale.set(1.3,i.h-.5,1.3),t.mesh.rotation.y=t.leaves.rotation.y=i.rot,t.mesh.material.color.set(ke[i.species].color),t.axis.set(i.z-Ht.z,0,Ht.x-i.x).normalize(),Object.assign(t,{angle:.015,speed:0,age:0,landed:!1,rest:0,species:i.species,amount:Math.round(i.h/3)*_n[Wt.tool].bonus}),t.pivot.visible=!0,be-h0>.2&&(nn.creak(),h0=be)}const Lu=Array.from({length:12},()=>{const i=new Qt(tr[0],al({...Wi,transparent:!0,emissive:16763213})),t=new Q0(new le().setFromPoints(Array.from({length:24},()=>new D((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7))),new Qu({color:16770442,size:.07,transparent:!0,depthWrite:!1,blending:zn}));return i.visible=t.visible=!1,xe.add(i,t),{mesh:i,motes:t,age:9,y:0,r:0}});let SE=0;ni.onGone=i=>{const t=Lu[SE++%Lu.length];Object.assign(t,{age:0,y:i.y,r:i.r}),t.mesh.geometry=tr[i.chunk.v],t.mesh.material.color.set(ke[i.species].color),t.mesh.position.set(i.x,i.y,i.z),t.mesh.rotation.y=i.rot,t.motes.position.copy(t.mesh.position),t.mesh.visible=t.motes.visible=!0};function EE(i){for(const t of Lu)if(t.mesh.visible){const e=Math.min(1,(t.age+=i)/1.8),n=e*e*(3-2*e);t.mesh.material.opacity=1-n,t.mesh.material.emissiveIntensity=Math.sin(e*Math.PI)*.8,t.mesh.scale.set(t.r*(1-n*.5),.5*(1-n*.6),t.r*(1-n*.5)),t.motes.position.y=t.y+n*1.3,t.motes.material.opacity=Math.sin(e*Math.PI),e===1&&(t.mesh.visible=t.motes.visible=!1)}}const TE=new Ae(.11,.11,.55,12),AE=al({...Wi,emissive:3359761}),Nu=Array.from({length:48},()=>{const i=Du(TE,AE.clone());return i.visible=!1,{m:i,from:new D,t:0,i:0}});let CE=0;function RE(i){const t=Math.min(6,i.amount+2);for(let e=0;e<t;e++){const n=Nu[CE++%Nu.length],s=(e+.5)/t*i.mesh.scale.y;n.from.set(i.pivot.position.x-i.axis.z*s,0,i.pivot.position.z+i.axis.x*s),n.from.y=je(n.from.x,n.from.z)+.2,n.t=-e*.13,n.i=e,n.m.material.color.set(ke[i.species].color),n.m.position.copy(n.from),n.m.rotation.set(1.57,e,0),n.m.scale.setScalar(1),n.m.visible=!0}}const c0=new D;function PE(i){for(const t of Nu)if(t.m.visible){t.t+=i*1.1;const e=Math.max(0,t.t),n=e*e*(3-2*e);c0.set(Ht.x,Ht.y+1,Ht.z),t.m.position.lerpVectors(t.from,c0,Math.min(1,n)),t.m.position.y+=Math.sin(Math.min(1,e)*Math.PI)*1.5,t.m.rotation.x+=i*3,t.m.scale.setScalar(1-n*.7),e>=1&&(t.m.visible=!1,nn.plink(t.i))}}const Hc=new An(new xn(.22,.05),al({color:11061322,side:Se}),90);Hc.frustumCulled=!1;xe.add(Hc);const vg=Array.from({length:90},()=>({p:new D(0,-99,0),vy:0})),oc=new pe;let UE=0;function DE(i){for(let t=0;t<30;t++){const e=vg[UE++%90],n=(.3+Math.random()*.7)*i.mesh.scale.y;e.p.set(i.pivot.position.x-i.axis.z*n+Math.random()-.5,0,i.pivot.position.z+i.axis.x*n+Math.random()-.5),e.p.y=je(e.p.x,e.p.z)+.3,e.vy=1+Math.random()*2}}function IE(i){vg.forEach((t,e)=>{t.vy=Math.max(-.5,t.vy-2.5*i),t.p.y+=t.vy*i,t.p.x+=Math.sin(be*1.6+e)*.5*i,t.p.z+=Math.cos(be*1.2+e)*.4*i,t.p.y<je(t.p.x,t.p.z)&&(t.p.set(Ht.x+(Math.random()-.5)*24,0,Ht.z+(Math.random()-.5)*24),t.p.y=je(t.p.x,t.p.z)+2+Math.random()*6,t.vy=0),oc.position.copy(t.p),oc.rotation.set(Math.sin(be*2+e),e+be,Math.cos(be+e)),oc.updateMatrix(),Hc.setMatrixAt(e,oc.matrix)}),Hc.instanceMatrix.needsUpdate=!0}q2(xe);function LE(i){const t=Wt.tool,e=_n[t];We.getWorldDirection(Wc);const n=Wc.clone().setY(0).normalize(),s=new D(Ht.x,Ht.y+1.3,Ht.z),r=l=>new D(l.x,l.y+1,l.z),o=ni.around(Ht.x,Ht.z,36).filter(l=>t>=ke[l.species].minTool),a=t?sb(t,o,i,Ht,n):[],c=t===10;c||a0(i),t&&(Y2(t,s,r(i),n,a.map(r),[i,...a]),nn.ability(t),cs=Math.min(.3,.1+t*.02),(c?[i,...a]:a).forEach((l,h)=>{if(!c&&h<6)return a0(l);ni.harvest(l,be),dm(l.id),Vi.enabled||pm(l.species,Math.round(l.h/3)*e.bonus)}),bs())}const Gc=new An(new xn(.09,.04),new Le({color:14214538,side:Se}),40);Gc.frustumCulled=!1;xe.add(Gc);const _g=Array.from({length:40},()=>({p:new D(0,-99,0),v:new D})),ac=new pe,l0=(i,t,e=je(i,t)+.2)=>_g.forEach(n=>{n.p.set(i,e,t),n.v.set(Math.random()-.5,Math.random(),Math.random()-.5).multiplyScalar(4)});let h0=-1,u0=-1;const Ht=new D(0,0,5);let Nn=0,jo=0,be=0,Er=0,Jn=!0,vi=!1,qo=!1,Di=0,cs=0,Sf=0,yg=90,bh=0,as=0;const cl=new Set,ro={x:0,y:0};function Xi(i){te("msg").textContent=i,Sf=2}function bs(){const i=Wt.cut.length/ni.total;te("pct").textContent=`${(Math.floor(i*1e3)/10).toFixed(1)}%`,te("prog").value=i,te("money").textContent=Wt.money.toLocaleString("en-US"),te("inv").innerHTML=Q2(Wt.bag),te("tool").textContent=_n[Wt.tool].name,te("ability").textContent=Wt.tool?`${Ms[Wt.tool].name} · ${Ms[Wt.tool].reach} m reach`:"Cuts one stalk at a time";const t=mm();te("quicksell").innerHTML=t?`Sell for ${io(t)} <kbd>Q</kbd>`:"Bag is empty",te("quicksell").disabled=!t}function xg(i){const t=E2(i,wf);yn.color.copy(t.light),yn.intensity=t.power,Uu.intensity=t.ambient,Uu.color.copy(t.tint).lerp(new bt(10469631),.5),xe.fog.color.copy(t.fog),xe.environmentIntensity=.3+.3*t.day,Mn.toneMappingExposure=.75+.45*t.night+.15*t.dusk,xe.backgroundIntensity=.04+1.2*t.day,bf.setLight(t.night,t.dusk,t.fog),fg.setLight(t.tint,t.fog),xE(t.night,performance.now()/1e3,Ht),qw(t.day),ci.visible=t.night>.3,ci.material.opacity=t.night,ci.position.set(Math.round(Ht.x/16)*16,0,Math.round(Ht.z/16)*16),ci.rotation.y=Math.sin(be*.05)*.2,mg.forEach((e,n)=>ci.geometry.attributes.position.setXYZ(n,e.x+Math.sin(be*.7+n)*.6,je(e.x+ci.position.x,e.z+ci.position.z)+e.y+Math.sin(be*1.3+n*2)*.3,e.z+Math.cos(be*.6+n)*.6)),ci.geometry.attributes.position.needsUpdate=!0,te("clock").textContent=eg()}const Mg=[{n:"Low",px:.7,shadow:0,view:55},{n:"Medium",px:1,shadow:1024,view:75},{n:"High",px:1.5,shadow:2048,view:95},{n:"Ultra",px:2,shadow:4096,view:130}];let js=matchMedia("(pointer:coarse)").matches?1:2;function ll(){var t;We.fov=innerWidth<innerHeight?82:70,Fi.scale.setScalar(Ie.clamp(innerWidth/innerHeight+.25,.72,1));const i=Mg[js];yg=i.view,Mn.setPixelRatio(Math.min(devicePixelRatio,i.px)),Mn.setSize(innerWidth,innerHeight),yn.castShadow=i.shadow>0,i.shadow&&(yn.shadow.mapSize.setScalar(i.shadow),(t=yn.shadow.map)==null||t.dispose(),yn.shadow.map=null),fg.setQuality(js),dg.setQuality(js),We.aspect=innerWidth/innerHeight,We.updateProjectionMatrix()}addEventListener("resize",ll);function ws(i){var e;Jn=!0,vi=!1,cl.clear(),Ef(),(e=document.exitPointerLock)==null||e.call(document);const t=te("menu");t.hidden=!1,t.className=i?"p shop":"p",t.innerHTML=i?eE(Wt.money,Wt.owned,Wt.tool,Vc):nE(js,Mg.map(n=>n.n),Ww(),Vi.menuHTML()),i||Vi.bindMenu(t),te("go").onclick=()=>{t.hidden=!0,Jn=!1,Hw(),nn.prepare(Wt.tool),wg()},i?t.querySelectorAll("[data-tool]").forEach(n=>n.onclick=()=>{if(!Ow(+n.dataset.tool))return;nn.money(),Vc(),bs();const s=t.scrollTop;ws(!0),t.scrollTop=s}):Vi.enabled?te("reset").hidden=!0:te("reset").onclick=n=>{const s=n.target;s.dataset.sure?(Iw(),location.reload()):(s.dataset.sure="1",s.textContent="Tap again to erase your progress")},i||(te("skip").onclick=n=>{S2(),xg(0),n.target.textContent=`Now ${eg()}`}),i||(te("full").onclick=()=>{const n=document;(n.fullscreenElement?n.exitFullscreen():n.documentElement.requestFullscreen()).catch(()=>{})}),i||(te("music").onclick=n=>n.target.textContent=`Music: ${Gw()?"on":"off"}`),t.querySelectorAll("[data-q]").forEach(n=>n.onclick=()=>{js=+n.dataset.q,ll(),ws(!1)})}const Ou=matchMedia("(pointer:coarse)").matches;function wg(){if(!Ou)try{Promise.resolve(Mn.domElement.requestPointerLock()).catch(()=>{})}catch{}}function bg(){const i=Nw();i&&(nn.money(),Xi(`Sold for $${i}`),bs(),Jn&&te("menu").className.includes("shop")&&ws(!0))}te("quicksell").onclick=bg;const Sg=()=>Math.hypot(Ht.x-un.x,Ht.z-un.z)<un.range;function Eg(){Sg()?ws(!0):Xi("Walk to the Trading Post to shop")}te("openshop").onclick=Eg;te("pause").onclick=()=>ws(!1);addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||(i.code==="Escape"||i.code==="KeyP"?ws(!1):i.code==="KeyB"||i.code==="KeyE"?Eg():i.code==="KeyQ"?bg():cl.add(i.code))});let Fu=!1;addEventListener("contextmenu",i=>{i.preventDefault(),document.pointerLockElement&&(Fu=!0,vi=!1,document.exitPointerLock(),Xi("Mouse freed. Click the forest to look again"))});addEventListener("keyup",i=>cl.delete(i.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Jn&&!Fu&&ws(!1),Fu=!1});const zu=(i,t)=>{Nn-=i*.003,jo=Ie.clamp(jo-t*.003,-1.2,1.2)},NE=Mn.domElement;let sn;NE.onpointerdown=i=>{sn={id:i.pointerId,x:i.clientX,y:i.clientY},i.pointerType==="mouse"&&i.button===0&&(vi=qo=!0,wg())};addEventListener("pointermove",i=>{document.pointerLockElement?zu(i.movementX,i.movementY):(sn==null?void 0:sn.id)===i.pointerId&&(zu(i.clientX-sn.x,i.clientY-sn.y),sn.x=i.clientX,sn.y=i.clientY)});addEventListener("pointerup",i=>{i.pointerType==="mouse"&&(vi=!1),(sn==null?void 0:sn.id)===i.pointerId&&(sn=void 0)});let Oi,fs;const aa=te("cut"),$r=te("joy"),Tg=te("knob");aa.onpointerdown=i=>{var t;i.preventDefault(),aa.setPointerCapture(i.pointerId),vi=qo=!0,Oi={id:i.pointerId,x:i.clientX,y:i.clientY},(t=navigator.vibrate)==null||t.call(navigator,12)};aa.onpointermove=i=>{(Oi==null?void 0:Oi.id)===i.pointerId&&(zu((i.clientX-Oi.x)*1.3,(i.clientY-Oi.y)*1.3),Oi.x=i.clientX,Oi.y=i.clientY)};aa.onpointerup=aa.onpointercancel=()=>{vi=!1,Oi=void 0};const ca=te("pad");ca.onpointerdown=i=>{i.preventDefault(),!(Jn||fs)&&(ca.setPointerCapture(i.pointerId),fs={id:i.pointerId,x:i.clientX,y:i.clientY},$r.style.left=`${i.clientX-60}px`,$r.style.top=`${i.clientY-60}px`,$r.classList.add("live"))};ca.onpointermove=i=>{if((fs==null?void 0:fs.id)!==i.pointerId)return;let t=(i.clientX-fs.x)/52,e=(i.clientY-fs.y)/52;const n=Math.hypot(t,e);n>1&&(t/=n,e/=n),ro.x=t,ro.y=e,Tg.style.transform=`translate(${t*38}px,${e*38}px)`};const Ef=()=>{fs=void 0,ro.x=ro.y=0,Tg.style.transform="",$r.classList.remove("live"),$r.style.left=$r.style.top=""};ca.onpointerup=ca.onpointercancel=Ef;addEventListener("pointercancel",i=>{(sn==null?void 0:sn.id)===i.pointerId&&(sn=void 0)});addEventListener("blur",()=>{vi=!1,Ef()});let Oo=0;const Wc=new D,OE=new um;let f0;Mn.setAnimationLoop(()=>{const i=OE.getDelta(),t=Math.min(i,.05);if(Ou&&!Jn&&js>0&&(Oo=i>1/26?Oo+i:Math.max(0,Oo-i),Oo>5&&(js--,Oo=0,ll(),Xi("Graphics lowered to keep things smooth"))),Vi.enabled&&Jn&&(be+=t),!Jn){be+=t,ff.value=be;const a=S=>cl.has(S)?1:0,c=a("KeyD")-a("KeyA")+ro.x,l=a("KeyS")-a("KeyW")+ro.y,h=Math.max(1,Math.hypot(c,l)),u=(a("ShiftLeft")?9:5)*(sc?.65:1)*t/h;Ht.x=Ie.clamp(Ht.x+(c*Math.cos(Nn)+l*Math.sin(Nn))*u,-132,132),Ht.z=Ie.clamp(Ht.z+(l*Math.cos(Nn)-c*Math.sin(Nn))*u,-132,132),V2(Ht),Ht.y=je(Ht.x,Ht.z);const f=Math.floor(as/Math.PI);as+=Math.hypot(c,l)*u*1.7;const d=pc(Ht.x,Ht.z)&&Ht.y<Xo-(sc?.05:.14),g=Math.floor(as/Math.PI)!==f;let v=Ht.x-Math.sin(Nn)*1.1,p=Ht.z-Math.cos(Nn)*1.1;(!pc(v,p)||je(v,p)>Xo)&&(v=Ht.x,p=Ht.z),d!==sc?(d?(nn.splash(),Lo.burst(v,p,70,2.3)):nn.drip(),sc=d):g&&(nn.step(d),d&&Lo.burst(v,p,10,1.1)),d&&(s0+=t)>.8&&(s0=0,Lo.ripple(Ht.x,Ht.z,.35)),Lo.update(t,We);const m=Sg(),x=te("openshop");x.hidden=!m,We.getWorldDirection(Wc);const _=ni.target(Ht,Wc,_n[Wt.tool].aim+(Ou?.12:0),Ms[Wt.tool].reach),y=Wt.tool;te("dot").style.background=_?"#ffd35c":"#fff",te("dot").style.transform=_?"scale(1.8)":"",_!==f0&&(Er=0,f0=_);const E=!!_&&y>=ke[_.species].minTool,b=E&&(vi||_n[y].auto);if(_&&!E&&(vi||qo)&&Xi(`Needs the ${_n[ke[_.species].minTool].name} or better`),Di%1||qo||b){qo=!1,Mh-=t;const S=Di%1,T=Di+(Mh>0?0:t*dp(y)),M=T-Math.floor(Di);if(S<.42&&M>=.42&&nn.swing(y),S<.6&&M>=.6&&_&&E){const w=Math.max(1,Math.round(_n[y].time*(.5+_.r*4)*dp(y)));Er+=1/w,Mh=.07,wh=y===9||y===10?.05:.022,nn.strike(y),cs=.14,bh=1,l0(_.x,_.z,_.y+.9),Er>=.999&&(LE(_),Er=0)}Di=M>=1?(Math.floor(Di)+1)%2:T}_&&!_.cutAt&&ni.place(_,!0,Math.sin(be*38)*.02*bh),bh*=Math.exp(-6*t),EE(t);for(const S of Iu)if(S.pivot.visible)if(S.age+=t,S.landed)(S.rest+=t)>.9&&gg(S);else{if(S.speed+=Math.sin(S.angle)*3.4*t,S.leaves.rotation.z=-S.speed*.06+Math.sin(S.age*14)*.02*S.speed,S.angle+=S.speed*t,S.angle>1.55)if(S.angle=1.55,S.speed>.8){S.speed*=-.25,be-u0>.15&&(nn.thud(),u0=be);const T=S.pivot.position.x-S.axis.z*S.mesh.scale.y*.6,M=S.pivot.position.z+S.axis.x*S.mesh.scale.y*.6;pc(T,M)&&je(T,M)<Xo&&(Lo.burst(T,M,160,3.5),nn.splash()),cs=.12,DE(S),l0(S.pivot.position.x-S.axis.z*S.mesh.scale.y*.6,S.pivot.position.z+S.axis.x*S.mesh.scale.y*.6)}else S.landed=!0;S.pivot.quaternion.setFromAxisAngle(S.axis,S.angle)}IE(t),PE(t),K2(t,We),cs=Math.max(cs,J2()),ob(t,vi),_g.forEach((S,T)=>{S.v.y-=9*t,S.p.addScaledVector(S.v,t),ac.position.copy(S.p),ac.rotation.set(T+be*5,T,0),ac.updateMatrix(),Gc.setMatrixAt(T,ac.matrix)}),Gc.instanceMatrix.needsUpdate=!0,(Sf-=t)<=0&&(te("msg").textContent=_?`${ke[_.species].name} bamboo · ${io(ke[_.species].value)} each`:"")}te("msg").hidden=!te("msg").textContent,cs-=t,te("bar").style.setProperty("--p",`${Er*360}deg`),te("bar").hidden=!Er,We.position.set(Ht.x,Ht.y+1.7+Math.sin(as*2)*.035+Math.max(0,cs)*Math.sin(cs*60)*.05,Ht.z),We.rotation.set(jo,Nn,Math.sin(as)*.003);const e=Math.min(1,t*9);No+=(Ie.clamp(Nn-r0,-.08,.08)*1.6-No)*e,rc+=(Ie.clamp(jo-o0,-.08,.08)*1.6-rc)*e,r0=Nn,o0=jo,Sc=Math.min(1,Sc+t*2.2),wh*=Math.exp(-10*t);const n=(1-Sc)**3,s=Math.sin(performance.now()/650),r=Wt.tool,o=db(r)&&Di?Math.sin(be*90)*.005:0;if(pg(Fi,bm(r,Di)),Fi.position.x+=Math.sin(as)*.016-No*.35,Fi.position.y+=-Math.abs(Math.sin(as))*.018+s*.004+rc*.25-n*.5+o,Fi.rotation.x+=s*.012-n*1.2+rc*.6,Fi.rotation.y-=No*.8,Fi.rotation.z+=Math.sin(as)*.025+No*.5,ME(r,Di),We.rotation.x-=wh,yn.position.copy(Ht).addScaledVector(wf,60),yn.target.position.copy(Ht),Vi.update(t),ni.update(be,Ht,yg),yE(Jn?0:t,be,Ht),xg(Jn?0:t),!Jn&&!Vi.enabled){const a=bE.update(t,Ht,Nn);te("hint").hidden=!a,te("hint").textContent=a}bf.update(be,We.position),dg.composer.render()});ll();Vc();bs();ws(!1);Vi.start({scene:xe,canvas:Mn.domElement,forest:ni,player:Ht,look:()=>Nn,now:()=>be,changed:bs,toast:Xi});addEventListener("tool-changed",Vc);
