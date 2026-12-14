"use client";import{C as el,G as nl,b as yo,c as th,i as Xa,j as qa,l as Ya,m as bo,n as Mo,o as Za,r as Ja,u as Ka,w as ja,x as Qa,y as $a,z as tl}from"./chunk-H2NYXUVK.js";var Tl=0,ta=1,El=2;var ea=1,xr=2,en=3,mn=0,Te=1,Ge=2,_n=0,Zn=1,na=2,ia=3,sa=4,wl=5,Pn=100,Al=101,Cl=102,Rl=103,Il=104,Pl=200,Ul=201,Ll=202,Fl=203,Ys=204,Zs=205,Dl=206,Nl=207,Ol=208,Bl=209,Vl=210,kl=211,Gl=212,Wl=213,Hl=214,_r=0,vr=1,yr=2,Jn=3,br=4,Mr=5,Sr=6,Tr=7,Er=0,zl=1,Xl=2,vn=0,ql=1,Yl=2,Zl=3,Jl=4,Kl=5,jl=6,Ql=7;var ra=300,Qn=301,$n=302,wr=303,Ar=304,vs=306,bi=1e3,In=1001,Js=1002,we=1003,$l=1004;var ys=1005;var Fe=1006,Cr=1007;var nn=1008;var Ke=1009,oa=1010,aa=1011,Ii=1012,Rr=1013,On=1014,sn=1015,Pi=1016,Ir=1017,Pr=1018,Ui=1020,la=35902,ca=35899,ha=1021,ua=1022,We=1023,Mi=1026,Li=1027,da=1028,Ur=1029,fa=1030,Lr=1031;var Fr=1033,bs=33776,Ms=33777,Ss=33778,Ts=33779,Dr=35840,Nr=35841,Or=35842,Br=35843,Vr=36196,kr=37492,Gr=37496,Wr=37808,Hr=37809,zr=37810,Xr=37811,qr=37812,Yr=37813,Zr=37814,Jr=37815,Kr=37816,jr=37817,Qr=37818,$r=37819,to=37820,eo=37821,no=36492,io=36494,so=36495,ro=36283,oo=36284,ao=36285,lo=36286;var Zi=2300,Ks=2301,qs=2302,qo=2400,Yo=2401,Zo=2402;var tc=3200,ec=3201;var pa=0,nc=1,yn="",Le="srgb",Kn="srgb-linear",Ji="linear",ee="srgb";var qn=7680;var Jo=519,ic=512,sc=513,rc=514,ma=515,oc=516,ac=517,lc=518,cc=519,Ko=35044;var ga="300 es",Ye=2e3,Ki=2001;var gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=1234567,qi=Math.PI/180,Si=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function xa(i,t){return(i%t+t)%t}function eh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nh(i,t,e){return i!==t?(e-i)/(t-i):0}function Yi(i,t,e){return(1-e)*i+e*t}function ih(i,t,e,n){return Yi(i,t,1-Math.exp(-e*n))}function sh(i,t=1){return t-Math.abs(xa(i,t*2)-t)}function rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function oh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lh(i,t){return i+Math.random()*(t-i)}function ch(i){return i*(.5-Math.random())}function hh(i){i!==void 0&&(il=i);let t=il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uh(i){return i*qi}function dh(i){return i*Si}function fh(i){return(i&i-1)===0&&i!==0}function ph(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gh(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),g=r((n-t)/2),y=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*d,a*l);break;case"XZX":i.set(a*d,c*y,c*g,a*l);break;case"YXY":i.set(c*g,a*d,c*y,a*l);break;case"ZYZ":i.set(c*y,c*g,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:qi,RAD2DEG:Si,generateUUID:Fi,clamp:Jt,euclideanModulo:xa,mapLinear:eh,inverseLerp:nh,lerp:Yi,damp:ih,pingpong:sh,smoothstep:rh,smootherstep:oh,randInt:ah,randFloat:lh,randFloatSpread:ch,seededRandom:hh,degToRad:uh,radToDeg:dh,isPowerOfTwo:fh,ceilPowerOfTwo:ph,floorPowerOfTwo:mh,setQuaternionFromProperEuler:gh,normalize:Se,denormalize:vi},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],f=r[o+0],g=r[o+1],y=r[o+2],b=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=y,t[e+3]=b;return}if(h!==b||c!==f||l!==g||d!==y){let p=1-a,u=c*f+l*g+d*y+h*b,I=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let R=Math.sqrt(w),A=Math.atan2(R,u*I);p=Math.sin(p*A)/R,a=Math.sin(a*A)/R}let x=a*I;if(c=c*p+f*x,l=l*p+g*x,d=d*p+y*x,h=h*p+b*x,p===1-a){let R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[o],f=r[o+1],g=r[o+2],y=r[o+3];return t[e]=a*y+d*h+c*g-l*f,t[e+1]=c*y+d*f+l*h-a*g,t[e+2]=l*y+d*g+a*f-c*h,t[e+3]=d*y-a*h-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(r/2),f=c(n/2),g=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=f*d*h+l*g*y,this._y=l*g*h-f*d*y,this._z=l*d*y+f*g*h,this._w=l*d*h-f*g*y;break;case"YXZ":this._x=f*d*h+l*g*y,this._y=l*g*h-f*d*y,this._z=l*d*y-f*g*h,this._w=l*d*h+f*g*y;break;case"ZXY":this._x=f*d*h-l*g*y,this._y=l*g*h+f*d*y,this._z=l*d*y+f*g*h,this._w=l*d*h-f*g*y;break;case"ZYX":this._x=f*d*h-l*g*y,this._y=l*g*h+f*d*y,this._z=l*d*y-f*g*h,this._w=l*d*h+f*g*y;break;case"YZX":this._x=f*d*h+l*g*y,this._y=l*g*h+f*d*y,this._z=l*d*y-f*g*h,this._w=l*d*h-f*g*y;break;case"XZY":this._x=f*d*h-l*g*y,this._y=l*g*h-f*d*y,this._z=l*d*y+f*g*h,this._w=l*d*h+f*g*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],f=n+a+h;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(d-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,f=Math.sin(e*d)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*d,this.y=n+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new W,sl=new xn,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],f=n[2],g=n[5],y=n[8],b=s[0],p=s[3],u=s[6],I=s[1],w=s[4],x=s[7],R=s[2],A=s[5],C=s[8];return r[0]=o*b+a*I+c*R,r[3]=o*p+a*w+c*A,r[6]=o*u+a*x+c*C,r[1]=l*b+d*I+h*R,r[4]=l*p+d*w+h*A,r[7]=l*u+d*x+h*C,r[2]=f*b+g*I+y*R,r[5]=f*p+g*w+y*A,r[8]=f*u+g*x+y*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,f=a*c-d*r,g=l*r-o*c,y=e*h+n*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=h*b,t[1]=(s*l-d*n)*b,t[2]=(a*n-s*o)*b,t[3]=f*b,t[4]=(d*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=g*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new Wt;function _a(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hc(){let i=ji("canvas");return i.style.display="block",i}var rl={};function Ti(i){i in rl||(rl[i]=!0,console.warn(i))}function uc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ol=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xh(){let i={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=pn(s.r),s.g=pn(s.g),s.b=pn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Ji:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ti("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ti("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kn]:{primaries:t,whitePoint:n,transfer:Ji,toXYZ:ol,fromXYZ:al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:ol,fromXYZ:al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var Kt=xh();function pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ai,js=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ai===void 0&&(ai=ji("canvas")),ai.width=t.width,ai.height=t.height;let s=ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pn(e[n]/255)*255):e[n]=pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_h=0,Ei=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eo(s[o].image)):r.push(Eo(s[o]))}else r=Eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?js.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vh=0,wo=new W,Ae=class i extends gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Fe,o=nn,a=We,c=Ke,l=i.DEFAULT_ANISOTROPY,d=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Fi(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ra)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Js:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Js:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=ra;Ae.DEFAULT_ANISOTROPY=1;var te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],f=c[1],g=c[5],y=c[9],b=c[2],p=c[6],u=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-b)<.01&&Math.abs(y-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+b)<.1&&Math.abs(y+p)<.1&&Math.abs(l+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,x=(g+1)/2,R=(u+1)/2,A=(d+f)/4,C=(h+b)/4,F=(y+p)/4;return w>x&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=C/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=F/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=F/r),this.set(n,s,r,e),this}let I=Math.sqrt((p-y)*(p-y)+(h-b)*(h-b)+(f-d)*(f-d));return Math.abs(I)<.001&&(I=1),this.x=(p-y)/I,this.y=(h-b)/I,this.z=(f-d)/I,this.w=Math.acos((l+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qs=class extends gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ae(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ei(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Qs{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qi=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ze):ze.fromBufferAttribute(r,o),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gi),Rs.subVectors(this.max,Gi),li.subVectors(t.a,Gi),ci.subVectors(t.b,Gi),hi.subVectors(t.c,Gi),Sn.subVectors(ci,li),Tn.subVectors(hi,ci),Wn.subVectors(li,hi);let e=[0,-Sn.z,Sn.y,0,-Tn.z,Tn.y,0,-Wn.z,Wn.y,Sn.z,0,-Sn.x,Tn.z,0,-Tn.x,Wn.z,0,-Wn.x,-Sn.y,Sn.x,0,-Tn.y,Tn.x,0,-Wn.y,Wn.x,0];return!Ao(e,li,ci,hi,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ao(e,li,ci,hi,Rs))?!1:(Is.crossVectors(Sn,Tn),e=[Is.x,Is.y,Is.z],Ao(e,li,ci,hi,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cn=[new W,new W,new W,new W,new W,new W,new W,new W],ze=new W,Cs=new Un,li=new W,ci=new W,hi=new W,Sn=new W,Tn=new W,Wn=new W,Gi=new W,Rs=new W,Is=new W,Hn=new W;function Ao(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hn.fromArray(i,r);let a=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),d=n.dot(Hn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var yh=new Un,Wi=new W,Co=new W,wi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wi.subVectors(t,this.center);let e=Wi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wi.copy(t.center).add(Co)),this.expandByPoint(Wi.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hn=new W,Ro=new W,Ps=new W,En=new W,Io=new W,Us=new W,Po=new W,tr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ro.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Ro);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=En.dot(this.direction),c=-En.dot(Ps),l=En.lengthSq(),d=Math.abs(1-o*o),h,f,g,y;if(d>0)if(h=o*c-a,f=o*a-c,y=r*d,h>=0)if(f>=-y)if(f<=y){let b=1/d;h*=b,f*=b,g=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f<=-y?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l):f<=y?(h=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ro).addScaledVector(Ps,f),g}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){Io.subVectors(e,t),Us.subVectors(n,t),Po.crossVectors(Io,Us);let o=this.direction.dot(Po),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;En.subVectors(this.origin,t);let c=a*this.direction.dot(Us.crossVectors(En,Us));if(c<0)return null;let l=a*this.direction.dot(Io.cross(En));if(l<0||c+l>o)return null;let d=-a*En.dot(Po);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,c,l,d,h,f,g,y,b,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,h,f,g,y,b,p)}set(t,e,n,s,r,o,a,c,l,d,h,f,g,y,b,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=d,u[10]=h,u[14]=f,u[3]=g,u[7]=y,u[11]=b,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),o=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*d,g=o*h,y=a*d,b=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=g+y*l,e[5]=f-b*l,e[9]=-a*c,e[2]=b-f*l,e[6]=y+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*d,g=c*h,y=l*d,b=l*h;e[0]=f+b*a,e[4]=y*a-g,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=g*a-y,e[6]=b+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*d,g=c*h,y=l*d,b=l*h;e[0]=f-b*a,e[4]=-o*h,e[8]=y+g*a,e[1]=g+y*a,e[5]=o*d,e[9]=b-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*d,g=o*h,y=a*d,b=a*h;e[0]=c*d,e[4]=y*l-g,e[8]=f*l+b,e[1]=c*h,e[5]=b*l+f,e[9]=g*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,y=a*c,b=a*l;e[0]=c*d,e[4]=b-f*h,e[8]=y*h+g,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=g*h+y,e[10]=f-b*h}else if(t.order==="XZY"){let f=o*c,g=o*l,y=a*c,b=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=f*h+b,e[5]=o*d,e[9]=g*h-y,e[2]=y*h-g,e[6]=a*d,e[10]=b*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Mh)}lookAt(t,e,n){let s=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),wn.crossVectors(n,Pe),wn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),wn.crossVectors(n,Pe)),wn.normalize(),Ls.crossVectors(Pe,wn),s[0]=wn.x,s[4]=Ls.x,s[8]=Pe.x,s[1]=wn.y,s[5]=Ls.y,s[9]=Pe.y,s[2]=wn.z,s[6]=Ls.z,s[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],f=n[9],g=n[13],y=n[2],b=n[6],p=n[10],u=n[14],I=n[3],w=n[7],x=n[11],R=n[15],A=s[0],C=s[4],F=s[8],S=s[12],M=s[1],N=s[5],k=s[9],Z=s[13],J=s[2],Q=s[6],K=s[10],X=s[14],Y=s[3],mt=s[7],_t=s[11],St=s[15];return r[0]=o*A+a*M+c*J+l*Y,r[4]=o*C+a*N+c*Q+l*mt,r[8]=o*F+a*k+c*K+l*_t,r[12]=o*S+a*Z+c*X+l*St,r[1]=d*A+h*M+f*J+g*Y,r[5]=d*C+h*N+f*Q+g*mt,r[9]=d*F+h*k+f*K+g*_t,r[13]=d*S+h*Z+f*X+g*St,r[2]=y*A+b*M+p*J+u*Y,r[6]=y*C+b*N+p*Q+u*mt,r[10]=y*F+b*k+p*K+u*_t,r[14]=y*S+b*Z+p*X+u*St,r[3]=I*A+w*M+x*J+R*Y,r[7]=I*C+w*N+x*Q+R*mt,r[11]=I*F+w*k+x*K+R*_t,r[15]=I*S+w*Z+x*X+R*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],f=t[10],g=t[14],y=t[3],b=t[7],p=t[11],u=t[15];return y*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*g-n*c*g)+b*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*d-r*c*d)+p*(+e*l*h-e*a*g-r*o*h+n*o*g+r*a*d-n*l*d)+u*(-s*a*d-e*c*h+e*a*f+s*o*h-n*o*f+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],f=t[10],g=t[11],y=t[12],b=t[13],p=t[14],u=t[15],I=h*p*l-b*f*l+b*c*g-a*p*g-h*c*u+a*f*u,w=y*f*l-d*p*l-y*c*g+o*p*g+d*c*u-o*f*u,x=d*b*l-y*h*l+y*a*g-o*b*g-d*a*u+o*h*u,R=y*h*c-d*b*c-y*a*f+o*b*f+d*a*p-o*h*p,A=e*I+n*w+s*x+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=I*C,t[1]=(b*f*r-h*p*r-b*s*g+n*p*g+h*s*u-n*f*u)*C,t[2]=(a*p*r-b*c*r+b*s*l-n*p*l-a*s*u+n*c*u)*C,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*g-n*c*g)*C,t[4]=w*C,t[5]=(d*p*r-y*f*r+y*s*g-e*p*g-d*s*u+e*f*u)*C,t[6]=(y*c*r-o*p*r-y*s*l+e*p*l+o*s*u-e*c*u)*C,t[7]=(o*f*r-d*c*r+d*s*l-e*f*l-o*s*g+e*c*g)*C,t[8]=x*C,t[9]=(y*h*r-d*b*r-y*n*g+e*b*g+d*n*u-e*h*u)*C,t[10]=(o*b*r-y*a*r+y*n*l-e*b*l-o*n*u+e*a*u)*C,t[11]=(d*a*r-o*h*r-d*n*l+e*h*l+o*n*g-e*a*g)*C,t[12]=R*C,t[13]=(d*b*s-y*h*s+y*n*f-e*b*f-d*n*p+e*h*p)*C,t[14]=(y*a*s-o*b*s-y*n*c+e*b*c+o*n*p-e*a*p)*C,t[15]=(o*h*s-d*a*s+d*n*c-e*h*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,f=r*l,g=r*d,y=r*h,b=o*d,p=o*h,u=a*h,I=c*l,w=c*d,x=c*h,R=n.x,A=n.y,C=n.z;return s[0]=(1-(b+u))*R,s[1]=(g+x)*R,s[2]=(y-w)*R,s[3]=0,s[4]=(g-x)*A,s[5]=(1-(f+u))*A,s[6]=(p+I)*A,s[7]=0,s[8]=(y+w)*C,s[9]=(p-I)*C,s[10]=(1-(f+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),a=ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,d=1/o,h=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=d,Xe.elements[5]*=d,Xe.elements[6]*=d,Xe.elements[8]*=h,Xe.elements[9]*=h,Xe.elements[10]*=h,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ye,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),y,b;if(c)y=r/(o-r),b=o*r/(o-r);else if(a===Ye)y=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Ki)y=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ye,c=!1){let l=this.elements,d=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),y,b;if(c)y=1/(o-r),b=o/(o-r);else if(a===Ye)y=-2/(o-r),b=-(o+r)/(o-r);else if(a===Ki)y=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=y,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ui=new W,Xe=new he,bh=new W(0,0,0),Mh=new W(1,1,1),wn=new W,Ls=new W,Pe=new W,ll=new he,cl=new xn,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var $i=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sh=0,hl=new W,di=new xn,un=new he,Fs=new W,Hi=new W,Th=new W,Eh=new xn,ul=new W(1,0,0),dl=new W(0,1,0),fl=new W(0,0,1),pl={type:"added"},wh={type:"removed"},fi={type:"childadded",child:null},Uo={type:"childremoved",child:null},ye=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ze,n=new xn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Wt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Hi,Fs,this.up):un.lookAt(Fs,Hi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),di.setFromRotationMatrix(un),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),g=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new W(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new W,dn=new W,Lo=new W,fn=new W,pi=new W,mi=new W,ml=new W,Fo=new W,Do=new W,No=new W,Oo=new te,Bo=new te,Vo=new te,Rn=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),dn.subVectors(n,e),Lo.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(dn),c=qe.dot(Lo),l=dn.dot(dn),d=dn.dot(Lo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,g=(l*c-a*d)*f,y=(o*d-a*c)*f;return r.set(1-g-y,y,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fn.x),c.addScaledVector(o,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Oo.setScalar(0),Bo.setScalar(0),Vo.setScalar(0),Oo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oo,r.x),o.addScaledVector(Bo,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),dn.subVectors(t,e),qe.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),qe.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;pi.subVectors(s,n),mi.subVectors(r,n),Fo.subVectors(t,n);let c=pi.dot(Fo),l=mi.dot(Fo);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,s);let d=pi.dot(Do),h=mi.dot(Do);if(d>=0&&h<=d)return e.copy(s);let f=c*h-d*l;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(pi,o);No.subVectors(t,r);let g=pi.dot(No),y=mi.dot(No);if(y>=0&&g<=y)return e.copy(r);let b=g*l-c*y;if(b<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(mi,a);let p=d*y-g*h;if(p<=0&&h-d>=0&&g-y>=0)return ml.subVectors(r,s),a=(h-d)/(h-d+(g-y)),e.copy(s).addScaledVector(ml,a);let u=1/(p+b+f);return o=b*u,a=f*u,e.copy(n).addScaledVector(pi,o).addScaledVector(mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=xa(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ko(o,r,t+1/3),this.g=ko(o,r,t),this.b=ko(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=dc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Kt.workingToColorSpace(ve.copy(this),t),Math.round(Jt(ve.r*255,0,255))*65536+Math.round(Jt(ve.g*255,0,255))*256+Math.round(Jt(ve.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(ve.copy(this),e);let n=ve.r,s=ve.g,r=ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=Le){Kt.workingToColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,s=ve.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ds);let n=Yi(An.h,Ds.h,e),s=Yi(An.s,Ds.s,e),r=Yi(An.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new Xt;Xt.NAMES=dc;var Ah=0,Ln=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Zn,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ys,this.blendDst=Zs,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ys&&(n.blendSrc=this.blendSrc),this.blendDst!==Zs&&(n.blendDst=this.blendDst),this.blendEquation!==Pn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ts=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new W,Ns=new Yt,Ch=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ch++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}};var es=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ns=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rh=0,ke=new he,Go=new ye,gi=new W,Ue=new Un,zi=new Un,me=new W,De=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_a(t)?ns:es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(me.addVectors(Ue.min,zi.min),Ue.expandByPoint(me),me.addVectors(Ue.max,zi.max),Ue.expandByPoint(me)):(Ue.expandByPoint(zi.min),Ue.expandByPoint(zi.max))}Ue.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)me.fromBufferAttribute(a,l),c&&(gi.fromBufferAttribute(t,l),me.add(gi)),s=Math.max(s,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new W,c[F]=new W;let l=new W,d=new W,h=new W,f=new Yt,g=new Yt,y=new Yt,b=new W,p=new W;function u(F,S,M){l.fromBufferAttribute(n,F),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,S),y.fromBufferAttribute(r,M),d.sub(l),h.sub(l),g.sub(f),y.sub(f);let N=1/(g.x*y.y-y.x*g.y);isFinite(N)&&(b.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(N),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(N),a[F].add(b),a[S].add(b),a[M].add(b),c[F].add(p),c[S].add(p),c[M].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let F=0,S=I.length;F<S;++F){let M=I[F],N=M.start,k=M.count;for(let Z=N,J=N+k;Z<J;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let w=new W,x=new W,R=new W,A=new W;function C(F){R.fromBufferAttribute(s,F),A.copy(R);let S=a[F];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(A,S);let N=x.dot(c[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,N)}for(let F=0,S=I.length;F<S;++F){let M=I[F],N=M.start,k=M.count;for(let Z=N,J=N+k;Z<J;Z+=3)C(t.getX(Z+0)),C(t.getX(Z+1)),C(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,d=new W,h=new W;if(t)for(let f=0,g=t.count;f<g;f+=3){let y=t.getX(f+0),b=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,p),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,f=new l.constructor(c.length*d),g=0,y=0;for(let b=0,p=c.length;b<p;b++){a.isInterleavedBufferAttribute?g=c[b]*a.data.stride+a.offset:g=c[b]*d;for(let u=0;u<d;u++)f[y++]=l[g++]}return new xe(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let f=l[d],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,f=l.length;h<f;h++){let g=l[h];d.push(g.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let f=0,g=h.length;f<g;f++)d.push(h[f].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gl=new he,zn=new tr,Os=new wi,xl=new W,Bs=new W,Vs=new W,ks=new W,Wo=new W,Gs=new W,_l=new W,Ws=new W,Ce=class extends ye{constructor(t=new De,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(Wo.fromBufferAttribute(h,t),o?Gs.addScaledVector(Wo,d):Gs.addScaledVector(Wo.sub(e),d))}e.add(Gs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(Os.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Os,xl)===null||zn.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(gl.copy(r).invert(),zn.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,b=f.length;y<b;y++){let p=f[y],u=o[p.materialIndex],I=Math.max(p.start,g.start),w=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let x=I,R=w;x<R;x+=3){let A=a.getX(x),C=a.getX(x+1),F=a.getX(x+2);s=Hs(this,u,t,n,l,d,h,A,C,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(a.count,g.start+g.count);for(let p=y,u=b;p<u;p+=3){let I=a.getX(p),w=a.getX(p+1),x=a.getX(p+2);s=Hs(this,o,t,n,l,d,h,I,w,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,b=f.length;y<b;y++){let p=f[y],u=o[p.materialIndex],I=Math.max(p.start,g.start),w=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let x=I,R=w;x<R;x+=3){let A=x,C=x+1,F=x+2;s=Hs(this,u,t,n,l,d,h,A,C,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(c.count,g.start+g.count);for(let p=y,u=b;p<u;p+=3){let I=p,w=p+1,x=p+2;s=Hs(this,o,t,n,l,d,h,I,w,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ih(i,t,e,n,s,r,o,a){let c;if(t.side===Te?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mn,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:i}}function Hs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Bs),i.getVertexPosition(c,Vs),i.getVertexPosition(l,ks);let d=Ih(i,t,e,n,Bs,Vs,ks,_l);if(d){let h=new W;Rn.getBarycoord(_l,Bs,Vs,ks,h),s&&(d.uv=Rn.getInterpolatedAttribute(s,a,c,l,h,new Yt)),r&&(d.uv1=Rn.getInterpolatedAttribute(r,a,c,l,h,new Yt)),o&&(d.normal=Rn.getInterpolatedAttribute(o,a,c,l,h,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new W,materialIndex:0};Rn.getNormal(Bs,Vs,ks,f.normal),d.face=f,d.barycoord=h}return d}var Fn=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],f=0,g=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(h,2));function y(b,p,u,I,w,x,R,A,C,F,S){let M=x/C,N=R/F,k=x/2,Z=R/2,J=A/2,Q=C+1,K=F+1,X=0,Y=0,mt=new W;for(let _t=0;_t<K;_t++){let St=_t*N-Z;for(let Lt=0;Lt<Q;Lt++){let Bt=Lt*M-k;mt[b]=Bt*I,mt[p]=St*w,mt[u]=J,l.push(mt.x,mt.y,mt.z),mt[b]=0,mt[p]=0,mt[u]=A>0?1:-1,d.push(mt.x,mt.y,mt.z),h.push(Lt/C),h.push(1-_t/F),X+=1}}for(let _t=0;_t<F;_t++)for(let St=0;St<C;St++){let Lt=f+St+Q*_t,Bt=f+St+Q*(_t+1),Qt=f+(St+1)+Q*(_t+1),qt=f+(St+1)+Q*_t;c.push(Lt,Bt,qt),c.push(Bt,Qt,qt),Y+=6}a.addGroup(g,Y,S),g+=Y,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function be(i){let t={};for(let e=0;e<i.length;e++){let n=ti(i[e]);for(let s in n)t[s]=n[s]}return t}function Ph(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function va(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var fc={clone:ti,merge:be},Uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uh,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ti(t.uniforms),this.uniformsGroups=Ph(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},is=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new W,vl=new Yt,yl=new Yt,ge=class extends is{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Si*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(qi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,vl,yl),e.subVectors(yl,vl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xi=-90,_i=1,er=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ge(xi,_i,t,e);s.layers=this.layers,this.add(s);let r=new ge(xi,_i,t,e);r.layers=this.layers,this.add(r);let o=new ge(xi,_i,t,e);o.layers=this.layers,this.add(o);let a=new ge(xi,_i,t,e);a.layers=this.layers,this.add(a);let c=new ge(xi,_i,t,e);c.layers=this.layers,this.add(c);let l=new ge(xi,_i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ye)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,f,g),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ss=class extends Ae{constructor(t=[],e=Qn,n,s,r,o,a,c,l,d){super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:_n});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===nn&&(e.minFilter=Fe),new er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yn=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fh={type:"move"},Ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),u=this._getHandJoint(l,b);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=d.position.distanceTo(h.position),g=.02,y=.005;l.inputState.pinching&&f>g+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var rs=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var os=class extends Ae{constructor(t=null,e=1,n=1,s,r,o,a,c,l=we,d=we,h,f){super(null,o,a,c,l,d,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ho=new W,Dh=new W,Nh=new Wt,$e=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ho.subVectors(n,e).cross(Dh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nh.getNormalMatrix(t),s=this.coplanarPoint(Ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xn=new wi,Oh=new Yt(.5,.5),zs=new W,Ci=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,o=new $e){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ye,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],f=r[6],g=r[7],y=r[8],b=r[9],p=r[10],u=r[11],I=r[12],w=r[13],x=r[14],R=r[15];if(s[0].setComponents(l-o,g-d,u-y,R-I).normalize(),s[1].setComponents(l+o,g+d,u+y,R+I).normalize(),s[2].setComponents(l+a,g+h,u+b,R+w).normalize(),s[3].setComponents(l-a,g-h,u-b,R-w).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(l-c,g-f,u-p,R-x).normalize();else if(s[4].setComponents(l-c,g-f,u-p,R-x).normalize(),e===Ye)s[5].setComponents(l+c,g+f,u+p,R+x).normalize();else if(e===Ki)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){Xn.center.set(0,0,0);let e=Oh.distanceTo(t.center);return Xn.radius=.7071067811865476+e,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zs.x=s.normal.x>0?t.max.x:t.min.x,zs.y=s.normal.y>0?t.max.y:t.min.y,zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends Ae{constructor(t,e,n=On,s,r,o,a=we,c=we,l,d=Mi,h=1){if(d!==Mi&&d!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ls=class extends Ae{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var cs=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],f=[],g=[],y=0,b=[],p=n/2,u=0;I(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(g,2));function I(){let x=new W,R=new W,A=0,C=(e-t)/n;for(let F=0;F<=r;F++){let S=[],M=F/r,N=M*(e-t)+t;for(let k=0;k<=s;k++){let Z=k/s,J=Z*c+a,Q=Math.sin(J),K=Math.cos(J);R.x=N*Q,R.y=-M*n+p,R.z=N*K,h.push(R.x,R.y,R.z),x.set(Q,C,K).normalize(),f.push(x.x,x.y,x.z),g.push(Z,1-M),S.push(y++)}b.push(S)}for(let F=0;F<s;F++)for(let S=0;S<r;S++){let M=b[S][F],N=b[S+1][F],k=b[S+1][F+1],Z=b[S][F+1];(t>0||S!==0)&&(d.push(M,N,Z),A+=3),(e>0||S!==r-1)&&(d.push(N,k,Z),A+=3)}l.addGroup(u,A,0),u+=A}function w(x){let R=y,A=new Yt,C=new W,F=0,S=x===!0?t:e,M=x===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*M,0),f.push(0,M,0),g.push(.5,.5),y++;let N=y;for(let k=0;k<=s;k++){let J=k/s*c+a,Q=Math.cos(J),K=Math.sin(J);C.x=S*K,C.y=p*M,C.z=S*Q,h.push(C.x,C.y,C.z),f.push(0,M,0),A.x=Q*.5+.5,A.y=K*.5*M+.5,g.push(A.x,A.y),y++}for(let k=0;k<s;k++){let Z=R+k,J=N+k;x===!0?d.push(J,J+1,Z):d.push(J+1,J,Z),F+=3}l.addGroup(u,F,x===!0?1:2),u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ir=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let w=new W,x=new W,R=new W;for(let A=0;A<e.length;A+=3)g(e[A+0],w),g(e[A+1],x),g(e[A+2],R),c(w,x,R,I)}function c(I,w,x,R){let A=R+1,C=[];for(let F=0;F<=A;F++){C[F]=[];let S=I.clone().lerp(x,F/A),M=w.clone().lerp(x,F/A),N=A-F;for(let k=0;k<=N;k++)k===0&&F===A?C[F][k]=S:C[F][k]=S.clone().lerp(M,k/N)}for(let F=0;F<A;F++)for(let S=0;S<2*(A-F)-1;S++){let M=Math.floor(S/2);S%2===0?(f(C[F][M+1]),f(C[F+1][M]),f(C[F][M])):(f(C[F][M+1]),f(C[F+1][M+1]),f(C[F+1][M]))}}function l(I){let w=new W;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(I),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function d(){let I=new W;for(let w=0;w<r.length;w+=3){I.x=r[w+0],I.y=r[w+1],I.z=r[w+2];let x=p(I)/2/Math.PI+.5,R=u(I)/Math.PI+.5;o.push(x,1-R)}y(),h()}function h(){for(let I=0;I<o.length;I+=6){let w=o[I+0],x=o[I+2],R=o[I+4],A=Math.max(w,x,R),C=Math.min(w,x,R);A>.9&&C<.1&&(w<.2&&(o[I+0]+=1),x<.2&&(o[I+2]+=1),R<.2&&(o[I+4]+=1))}}function f(I){r.push(I.x,I.y,I.z)}function g(I,w){let x=I*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function y(){let I=new W,w=new W,x=new W,R=new W,A=new Yt,C=new Yt,F=new Yt;for(let S=0,M=0;S<r.length;S+=9,M+=6){I.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),F.set(o[M+4],o[M+5]),R.copy(I).add(w).add(x).divideScalar(3);let N=p(R);b(A,M+0,I,N),b(C,M+2,w,N),b(F,M+4,x,N)}}function b(I,w,x,R){R<0&&I.x===1&&(o[w]=I.x-1),x.x===0&&x.z===0&&(o[w]=R/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function u(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},hs=class i extends ir{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,f=e/c,g=[],y=[],b=[],p=[];for(let u=0;u<d;u++){let I=u*f-o;for(let w=0;w<l;w++){let x=w*h-r;y.push(x,-I,0),b.push(0,0,1),p.push(w/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let I=0;I<a;I++){let w=I+l*u,x=I+l*(u+1),R=I+1+l*(u+1),A=I+1+l*u;g.push(w,x,A),g.push(x,R,A)}this.setIndex(g),this.setAttribute("position",new de(y,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new W,f=new W,g=[],y=[],b=[],p=[];for(let u=0;u<=n;u++){let I=[],w=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let A=R/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+w*a),h.y=t*Math.cos(o+w*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+w*a),y.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),p.push(A+x,1-w),I.push(l++)}d.push(I)}for(let u=0;u<n;u++)for(let I=0;I<e;I++){let w=d[u][I+1],x=d[u][I],R=d[u+1][I],A=d[u+1][I+1];(u!==0||o>0)&&g.push(w,x,A),(u!==n-1||c<Math.PI)&&g.push(x,R,A)}this.setIndex(g),this.setAttribute("position",new de(y,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class extends Ln{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sr=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rr=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},or=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qo,endingEnd:qo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yo:r=t,a=2*e-n;break;case Zo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yo:o=t,c=2*n-e;break;case Zo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(n-e)/(s-e),b=y*y,p=b*y,u=-f*p+2*f*b-f*y,I=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*y+1,w=(-1-g)*p+(1.5+g)*b+.5*y,x=g*p-g*b;for(let R=0;R!==a;++R)r[R]=u*o[d+R]+I*o[l+R]+w*o[c+R]+x*o[h+R];return r}},ar=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*d;return r}},lr=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ne=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ar(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new or(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case Ks:e=this.InterpolantFactoryMethodLinear;break;case qs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return qs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Bh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qs,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,g=h+n;for(let y=0;y!==n;++y){let b=e[h+y];if(b!==e[f+y]||b!==e[g+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[h+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ne.prototype.ValueTypeName="";Ne.prototype.TimeBufferType=Float32Array;Ne.prototype.ValueBufferType=Float32Array;Ne.prototype.DefaultInterpolation=Ks;var Dn=class extends Ne{constructor(t,e,n){super(t,e,n)}};Dn.prototype.ValueTypeName="bool";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Zi;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};cr.prototype.ValueTypeName="color";var hr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};hr.prototype.ValueTypeName="number";var ur=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ps=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ur(this.times,this.values,this.getValueSize(),t)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends Ne{constructor(t,e,n){super(t,e,n)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Zi;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};dr.prototype.ValueTypeName="vector";var fr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=l.length;h<f;h+=2){let g=l[h],y=l[h+1];if(g.global&&(g.lastIndex=0),g.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pc=new fr,pr=class{constructor(t){this.manager=t!==void 0?t:pc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ms=class extends Ri{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zo=new he,bl=new W,Ml=new W,mr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(bl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sl=new he,Xi=new W,Xo=new W,jo=class extends mr{constructor(){super(new ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xi),Xo.copy(n.position),Xo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xo),n.updateMatrixWorld(),s.makeTranslation(-Xi.x,-Xi.y,-Xi.z),Sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,n.coordinateSystem,n.reversedDepth)}},gs=class extends Ri{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xs=class extends is{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qo=class extends mr{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Ri{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Qo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gr=class extends ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ya="\\[\\]\\.:\\/",Vh=new RegExp("["+ya+"]","g"),ba="[^"+ya+"]",kh="[^"+ya.replace("\\.","")+"]",Gh=/((?:WC+[\/:])*)/.source.replace("WC",ba),Wh=/(WCOD+)?/.source.replace("WCOD",kh),Hh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ba),zh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ba),Xh=new RegExp("^"+Gh+Wh+Hh+zh+"$"),qh=["material","materials","bones","map"],$o=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vh,"")}static parseTrackName(t){let e=Xh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=$o;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Am=new Float32Array(1);function Ma(i,t,e,n){let s=Yh(n);switch(e){case ha:return i*t;case da:return i*t/s.components*s.byteLength;case Ur:return i*t/s.components*s.byteLength;case fa:return i*t*2/s.components*s.byteLength;case Lr:return i*t*2/s.components*s.byteLength;case ua:return i*t*3/s.components*s.byteLength;case We:return i*t*4/s.components*s.byteLength;case Fr:return i*t*4/s.components*s.byteLength;case bs:case Ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ss:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:case Br:return Math.max(i,16)*Math.max(t,8)/4;case Dr:case Or:return Math.max(i,8)*Math.max(t,8)/2;case Vr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $r:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ro:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yh(i){switch(i){case Ke:case oa:return{byteLength:1,components:1};case Ii:case aa:case Pi:return{byteLength:2,components:1};case Ir:case Pr:return{byteLength:2,components:4};case On:case Rr:case sn:return{byteLength:4,components:1};case la:case ca:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jh(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<h.length;g++){let y=h[f],b=h[g];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++f,h[f]=b)}h.length=f+1;for(let g=0,y=h.length;g<y;g++){let b=h[g];i.bufferSubData(l,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,Qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nu=`#ifdef USE_AOMAP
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
#endif`,iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,su=`#ifdef USE_BATCHING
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
#endif`,ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cu=`#ifdef USE_IRIDESCENCE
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
#endif`,hu=`#ifdef USE_BUMPMAP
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vu=`#define PI 3.141592653589793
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
} // validated`,yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Au=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Du=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ou=`#ifdef USE_GRADIENTMAP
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
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gu=`uniform bool receiveShadow;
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
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yu=`PhysicalMaterial material;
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
#endif`,Zu=`struct PhysicalMaterial {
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
}`,Ju=`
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rd=`#if defined( USE_POINTS_UV )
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
#endif`,od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`#ifdef USE_MORPHTARGETS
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
#endif`,dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_d=`#ifdef USE_NORMALMAP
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
#endif`,vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Td=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fd=`float getShadowMask() {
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Od=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bd=`#ifdef USE_SKINNING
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
#endif`,Vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`#include <common>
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
}`,nf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sf=`#define DISTANCE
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
}`,rf=`#define DISTANCE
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`uniform float scale;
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,uf=`uniform vec3 diffuse;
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
}`,df=`#define LAMBERT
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define MATCAP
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
}`,mf=`#define MATCAP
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
}`,gf=`#define NORMAL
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
}`,xf=`#define NORMAL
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
}`,_f=`#define PHONG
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
}`,vf=`#define PHONG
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
}`,yf=`#define STANDARD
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
}`,bf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,Tf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Af=`uniform vec3 color;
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
}`,Cf=`uniform float rotation;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Kh,alphahash_pars_fragment:jh,alphamap_fragment:Qh,alphamap_pars_fragment:$h,alphatest_fragment:tu,alphatest_pars_fragment:eu,aomap_fragment:nu,aomap_pars_fragment:iu,batching_pars_vertex:su,batching_vertex:ru,begin_vertex:ou,beginnormal_vertex:au,bsdfs:lu,iridescence_fragment:cu,bumpmap_pars_fragment:hu,clipping_planes_fragment:uu,clipping_planes_pars_fragment:du,clipping_planes_pars_vertex:fu,clipping_planes_vertex:pu,color_fragment:mu,color_pars_fragment:gu,color_pars_vertex:xu,color_vertex:_u,common:vu,cube_uv_reflection_fragment:yu,defaultnormal_vertex:bu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:Tu,emissivemap_pars_fragment:Eu,colorspace_fragment:wu,colorspace_pars_fragment:Au,envmap_fragment:Cu,envmap_common_pars_fragment:Ru,envmap_pars_fragment:Iu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Wu,envmap_vertex:Uu,fog_vertex:Lu,fog_pars_vertex:Fu,fog_fragment:Du,fog_pars_fragment:Nu,gradientmap_pars_fragment:Ou,lightmap_pars_fragment:Bu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:ku,lights_pars_begin:Gu,lights_toon_fragment:Hu,lights_toon_pars_fragment:zu,lights_phong_fragment:Xu,lights_phong_pars_fragment:qu,lights_physical_fragment:Yu,lights_physical_pars_fragment:Zu,lights_fragment_begin:Ju,lights_fragment_maps:Ku,lights_fragment_end:ju,logdepthbuf_fragment:Qu,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:ed,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:sd,map_particle_pars_fragment:rd,metalnessmap_fragment:od,metalnessmap_pars_fragment:ad,morphinstance_vertex:ld,morphcolor_vertex:cd,morphnormal_vertex:hd,morphtarget_pars_vertex:ud,morphtarget_vertex:dd,normal_fragment_begin:fd,normal_fragment_maps:pd,normal_pars_fragment:md,normal_pars_vertex:gd,normal_vertex:xd,normalmap_pars_fragment:_d,clearcoat_normal_fragment_begin:vd,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:bd,iridescence_pars_fragment:Md,opaque_fragment:Sd,packing:Td,premultiplied_alpha_fragment:Ed,project_vertex:wd,dithering_fragment:Ad,dithering_pars_fragment:Cd,roughnessmap_fragment:Rd,roughnessmap_pars_fragment:Id,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Ud,shadowmap_vertex:Ld,shadowmask_pars_fragment:Fd,skinbase_vertex:Dd,skinning_pars_vertex:Nd,skinning_vertex:Od,skinnormal_vertex:Bd,specularmap_fragment:Vd,specularmap_pars_fragment:kd,tonemapping_fragment:Gd,tonemapping_pars_fragment:Wd,transmission_fragment:Hd,transmission_pars_fragment:zd,uv_pars_fragment:Xd,uv_pars_vertex:qd,uv_vertex:Yd,worldpos_vertex:Zd,background_vert:Jd,background_frag:Kd,backgroundCube_vert:jd,backgroundCube_frag:Qd,cube_vert:$d,cube_frag:tf,depth_vert:ef,depth_frag:nf,distanceRGBA_vert:sf,distanceRGBA_frag:rf,equirect_vert:of,equirect_frag:af,linedashed_vert:lf,linedashed_frag:cf,meshbasic_vert:hf,meshbasic_frag:uf,meshlambert_vert:df,meshlambert_frag:ff,meshmatcap_vert:pf,meshmatcap_frag:mf,meshnormal_vert:gf,meshnormal_frag:xf,meshphong_vert:_f,meshphong_frag:vf,meshphysical_vert:yf,meshphysical_frag:bf,meshtoon_vert:Mf,meshtoon_frag:Sf,points_vert:Tf,points_frag:Ef,shadow_vert:wf,shadow_frag:Af,sprite_vert:Cf,sprite_frag:Rf},wt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},rn={basic:{uniforms:be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:be([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:be([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:be([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:be([wt.points,wt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:be([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:be([wt.common,wt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:be([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:be([wt.sprite,wt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:be([wt.common,wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:be([wt.lights,wt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};rn.physical={uniforms:be([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var co={r:0,b:0,g:0},ei=new Ze,If=new he;function Pf(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,d,h=null,f=0,g=null;function y(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function b(w){let x=!1,R=y(w);R===null?u(a,c):R&&R.isColor&&(u(R,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,x){let R=y(x);R&&(R.isCubeTexture||R.mapping===vs)?(d===void 0&&(d=new Ce(new Fn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ti(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ei.copy(x.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(If.makeRotationFromEuler(ei)),d.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,(h!==R||f!==R.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,h=R,f=R.version,g=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ce(new us(2,2),new Je({name:"BackgroundMaterial",uniforms:ti(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,g=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function u(w,x){w.getRGB(co,va(i)),n.buffers.color.setClear(co.r,co.g,co.b,x,o)}function I(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,u(a,c)},render:b,addToRenderList:p,dispose:I}}function Uf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,N,k,Z,J){let Q=!1,K=h(Z,k,N);r!==K&&(r=K,l(r.object)),Q=g(M,Z,k,J),Q&&y(M,Z,k,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,x(M,N,k,Z),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function h(M,N,k){let Z=k.wireframe===!0,J=n[M.id];J===void 0&&(J={},n[M.id]=J);let Q=J[N.id];Q===void 0&&(Q={},J[N.id]=Q);let K=Q[Z];return K===void 0&&(K=f(c()),Q[Z]=K),K}function f(M){let N=[],k=[],Z=[];for(let J=0;J<e;J++)N[J]=0,k[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:Z,object:M,attributes:{},index:null}}function g(M,N,k,Z){let J=r.attributes,Q=N.attributes,K=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let _t=J[Y],St=Q[Y];if(St===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),_t===void 0||_t.attribute!==St||St&&_t.data!==St.data)return!0;K++}return r.attributesNum!==K||r.index!==Z}function y(M,N,k,Z){let J={},Q=N.attributes,K=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let _t=Q[Y];_t===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let St={};St.attribute=_t,_t&&_t.data&&(St.data=_t.data),J[Y]=St,K++}r.attributes=J,r.attributesNum=K,r.index=Z}function b(){let M=r.newAttributes;for(let N=0,k=M.length;N<k;N++)M[N]=0}function p(M){u(M,0)}function u(M,N){let k=r.newAttributes,Z=r.enabledAttributes,J=r.attributeDivisors;k[M]=1,Z[M]===0&&(i.enableVertexAttribArray(M),Z[M]=1),J[M]!==N&&(i.vertexAttribDivisor(M,N),J[M]=N)}function I(){let M=r.newAttributes,N=r.enabledAttributes;for(let k=0,Z=N.length;k<Z;k++)N[k]!==M[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function w(M,N,k,Z,J,Q,K){K===!0?i.vertexAttribIPointer(M,N,k,J,Q):i.vertexAttribPointer(M,N,k,Z,J,Q)}function x(M,N,k,Z){b();let J=Z.attributes,Q=k.getAttributes(),K=N.defaultAttributeValues;for(let X in Q){let Y=Q[X];if(Y.location>=0){let mt=J[X];if(mt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){let _t=mt.normalized,St=mt.itemSize,Lt=t.get(mt);if(Lt===void 0)continue;let Bt=Lt.buffer,Qt=Lt.type,qt=Lt.bytesPerElement,it=Qt===i.INT||Qt===i.UNSIGNED_INT||mt.gpuType===Rr;if(mt.isInterleavedBufferAttribute){let ct=mt.data,_=ct.stride,P=mt.offset;if(ct.isInstancedInterleavedBuffer){for(let L=0;L<Y.locationSize;L++)u(Y.location+L,ct.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let L=0;L<Y.locationSize;L++)p(Y.location+L);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let L=0;L<Y.locationSize;L++)w(Y.location+L,St/Y.locationSize,Qt,_t,_*qt,(P+St/Y.locationSize*L)*qt,it)}else{if(mt.isInstancedBufferAttribute){for(let ct=0;ct<Y.locationSize;ct++)u(Y.location+ct,mt.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ct=0;ct<Y.locationSize;ct++)p(Y.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ct=0;ct<Y.locationSize;ct++)w(Y.location+ct,St/Y.locationSize,Qt,_t,St*qt,St/Y.locationSize*ct*qt,it)}}else if(K!==void 0){let _t=K[X];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(Y.location,_t);break;case 3:i.vertexAttrib3fv(Y.location,_t);break;case 4:i.vertexAttrib4fv(Y.location,_t);break;default:i.vertexAttrib1fv(Y.location,_t)}}}}I()}function R(){F();for(let M in n){let N=n[M];for(let k in N){let Z=N[k];for(let J in Z)d(Z[J].object),delete Z[J];delete N[k]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let k in N){let Z=N[k];for(let J in Z)d(Z[J].object),delete Z[J];delete N[k]}delete n[M.id]}function C(M){for(let N in n){let k=n[N];if(k[M.id]===void 0)continue;let Z=k[M.id];for(let J in Z)d(Z[J].object),delete Z[J];delete k[M.id]}}function F(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:p,disableUnusedAttributes:I}}function Lf(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=d[y];e.update(g,n,1)}function c(l,d,h,f){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<l.length;y++)o(l[y],d[y],f[y]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,d,0,f,0,h);let y=0;for(let b=0;b<h;b++)y+=d[b]*f[b];e.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ff(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==We&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ke&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==sn&&!F)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=y>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:I,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:R,maxSamples:A}}function Df(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $e,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let g=h.length!==0||f||n!==0||s;return s=f,n=h.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,g){let y=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,u=i.get(h);if(!s||y===null||y.length===0||r&&!p)r?d(null):l();else{let I=r?0:n,w=I*4,x=u.clippingState||null;c.value=x,x=d(y,f,w,g);for(let R=0;R!==w;++R)x[R]=e[R];u.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,g,y){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=c.value,y!==!0||p===null){let u=g+b*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<u)&&(p=new Float32Array(u));for(let w=0,x=g;w!==b;++w,x+=4)o.copy(h[w]).applyMatrix4(I,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}function Nf(i){let t=new WeakMap;function e(o,a){return a===wr?o.mapping=Qn:a===Ar&&(o.mapping=$n),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wr||a===Ar)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ni=4,mc=[.125,.215,.35,.446,.526,.582],si=20,Sa=new xs,gc=new Xt,Ta=null,Ea=0,wa=0,Aa=!1,ii=(1+Math.sqrt(5))/2,Di=1/ii,xc=[new W(-ii,Di,0),new W(ii,Di,0),new W(-Di,0,ii),new W(Di,0,ii),new W(0,ii,-Di),new W(0,ii,Di),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Of=new W,fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Of}=r;Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ta,Ea,wa),this._renderer.xr.enabled=Aa,t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qn||t.mapping===$n?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Pi,format:We,colorSpace:Kn,depthBuffer:!1},s=_c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bf(r)),this._blurMaterial=Vf(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s,r){let c=new ge(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,g=h.toneMapping;h.getClearColor(gc),h.toneMapping=vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let b=new ts({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),p=new Ce(new Fn,b),u=!1,I=t.background;I?I.isColor&&(b.color.copy(I),t.background=null,u=!0):(b.color.copy(gc),u=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[w],r.y,r.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[w]));let R=this._cubeSize;ho(s,x*R,w>2?R:0,R,R),h.setRenderTarget(s),u&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=g,h.autoClear=f,t.background=I}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qn||t.mapping===$n;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ho(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xc[(s-r-1)%xc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Ce(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*si-1),b=r/y,p=isFinite(r)?1+Math.floor(d*b):si;p>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);let u=[],I=0;for(let C=0;C<si;++C){let F=C/b,S=Math.exp(-F*F/2);u.push(S),C===0?I+=S:C<p&&(I+=2*S)}for(let C=0;C<u.length;C++)u[C]=u[C]/I;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=y,f.mipInt.value=w-n;let x=this._sizeLods[s],R=3*x*(s>w-Ni?s-w+Ni:0),A=4*(this._cubeSize-x);ho(e,R,A,3*x,2*x),c.setRenderTarget(e),c.render(h,Sa)}};function Bf(i){let t=[],e=[],n=[],s=i,r=i-Ni+1+mc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ni?c=mc[o-i+Ni-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,h=1+l,f=[d,d,h,d,h,h,d,d,h,h,d,h],g=6,y=6,b=3,p=2,u=1,I=new Float32Array(b*y*g),w=new Float32Array(p*y*g),x=new Float32Array(u*y*g);for(let A=0;A<g;A++){let C=A%3*2/3-1,F=A>2?0:-1,S=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];I.set(S,b*y*A),w.set(f,p*y*A);let M=[A,A,A,A,A,A];x.set(M,u*y*A)}let R=new De;R.setAttribute("position",new xe(I,b)),R.setAttribute("uv",new xe(w,p)),R.setAttribute("faceIndex",new xe(x,u)),t.push(R),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _c(i,t,e){let n=new tn(i,t,e);return n.texture.mapping=vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vf(i,t,e){let n=new Float32Array(si),s=new W(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function vc(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function yc(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Oa(){return`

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
	`}function kf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wr||c===Ar,d=c===Qn||c===$n;if(l||d){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new fo(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let g=a.image;return l&&g&&g.height>0||d&&g&&s(g)?(e===null&&(e=new fo(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ti("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wf(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER)}function l(h){let f=[],g=h.index,y=h.attributes.position,b=0;if(g!==null){let I=g.array;b=g.version;for(let w=0,x=I.length;w<x;w+=3){let R=I[w+0],A=I[w+1],C=I[w+2];f.push(R,A,A,C,C,R)}}else if(y!==void 0){let I=y.array;b=y.version;for(let w=0,x=I.length/3-1;w<x;w+=3){let R=w+0,A=w+1,C=w+2;f.push(R,A,A,C,C,R)}}else return;let p=new(_a(f)?ns:es)(f,1);p.version=b;let u=r.get(h);u&&t.remove(u),r.set(h,p)}function d(h){let f=r.get(h);if(f){let g=h.index;g!==null&&f.version<g.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Hf(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,g){i.drawElements(n,g,r,f*o),e.update(g,n,1)}function l(f,g,y){y!==0&&(i.drawElementsInstanced(n,g,r,f*o,y),e.update(g,n,y))}function d(f,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,y);let p=0;for(let u=0;u<y;u++)p+=g[u];e.update(p,n,1)}function h(f,g,y,b){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)l(f[u]/o,g[u],b[u]);else{p.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,b,0,y);let u=0;for(let I=0;I<y;I++)u+=g[I]*b[I];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function zf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xf(i,t,e){let n=new WeakMap,s=new te;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],w=0;g===!0&&(w=1),y===!0&&(w=2),b===!0&&(w=3);let x=a.attributes.position.count*w,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*R*4*h),C=new Qi(A,x,R,h);C.type=sn,C.needsUpdate=!0;let F=w*4;for(let M=0;M<h;M++){let N=p[M],k=u[M],Z=I[M],J=x*R*4*M;for(let Q=0;Q<N.count;Q++){let K=Q*F;g===!0&&(s.fromBufferAttribute(N,Q),A[J+K+0]=s.x,A[J+K+1]=s.y,A[J+K+2]=s.z,A[J+K+3]=0),y===!0&&(s.fromBufferAttribute(k,Q),A[J+K+4]=s.x,A[J+K+5]=s.y,A[J+K+6]=s.z,A[J+K+7]=0),b===!0&&(s.fromBufferAttribute(Z,Q),A[J+K+8]=s.x,A[J+K+9]=s.y,A[J+K+10]=s.z,A[J+K+11]=Z.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Yt(x,R)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let b=0;b<l.length;b++)g+=l[b];let y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function qf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vc=new Ae,bc=new as(1,1),kc=new Qi,Gc=new $s,Wc=new ss,Mc=[],Sc=[],Tc=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function Bi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mc[s];if(r===void 0&&(r=new Float32Array(s),Mc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mo(i,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function Jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function Kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function jf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),pe(e,n)}}function Qf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Ec.set(n),i.uniformMatrix3fv(this.addr,!1,Ec),pe(e,n)}}function $f(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Tc.set(n),i.uniformMatrix4fv(this.addr,!1,Tc),pe(e,n)}}function tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bc.compareFunction=ma,r=bc):r=Vc,e.setTexture2D(t||r,s)}function cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gc,s)}function hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wc,s)}function up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kc,s)}function dp(i){switch(i){case 5126:return Yf;case 35664:return Zf;case 35665:return Jf;case 35666:return Kf;case 35674:return jf;case 35675:return Qf;case 35676:return $f;case 5124:case 35670:return tp;case 35667:case 35671:return ep;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return op;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return up}}function fp(i,t){i.uniform1fv(this.addr,t)}function pp(i,t){let e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function mp(i,t){let e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function gp(i,t){let e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function xp(i,t){let e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _p(i,t){let e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vp(i,t){let e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yp(i,t){i.uniform1iv(this.addr,t)}function bp(i,t){i.uniform2iv(this.addr,t)}function Mp(i,t){i.uniform3iv(this.addr,t)}function Sp(i,t){i.uniform4iv(this.addr,t)}function Tp(i,t){i.uniform1uiv(this.addr,t)}function Ep(i,t){i.uniform2uiv(this.addr,t)}function wp(i,t){i.uniform3uiv(this.addr,t)}function Ap(i,t){i.uniform4uiv(this.addr,t)}function Cp(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vc,r[o])}function Rp(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gc,r[o])}function Ip(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wc,r[o])}function Pp(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kc,r[o])}function Up(i){switch(i){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return xp;case 35675:return _p;case 35676:return vp;case 5124:case 35670:return yp;case 35667:case 35671:return bp;case 35668:case 35672:return Mp;case 35669:case 35673:return Sp;case 5125:return Tp;case 36294:return Ep;case 36295:return wp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Pp}}var Ra=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dp(e.type)}},Ia=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Up(e.type)}},Pa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function Ac(i,t){i.seq.push(t),i.map[t.id]=t}function Lp(i,t,e){let n=i.name,s=n.length;for(Ca.lastIndex=0;;){let r=Ca.exec(n),o=Ca.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ac(e,l===void 0?new Ra(a,i,t):new Ia(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Pa(a),Ac(e,h)),e=h}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lp(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fp=37297,Dp=0;function Np(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rc=new Wt;function Op(i){Kt._getMatrix(Rc,Kt.workingColorSpace,i);let t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Ji:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ic(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Np(i.getShaderSource(t),a)}else return r}function Bp(i,t){let e=Op(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vp(i,t){let e;switch(t){case ql:e="Linear";break;case Yl:e="Reinhard";break;case Zl:e="Cineon";break;case Jl:e="ACESFilmic";break;case jl:e="AgX";break;case Ql:e="Neutral";break;case Kl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uo=new W;function kp(){Kt.getLuminanceCoefficients(uo);let i=uo.x.toFixed(4),t=uo.y.toFixed(4),e=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Wp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function Pc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(i){return i.replace(zp,qp)}var Xp=new Map;function qp(i,t){let e=zt[t];if(e===void 0){let n=Xp.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}var Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(i){return i.replace(Yp,Zp)}function Zp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ea?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===en&&(t="SHADOWMAP_TYPE_VSM"),t}function Kp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qn:case $n:t="ENVMAP_TYPE_CUBE";break;case vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$n&&(t="ENVMAP_MODE_REFRACTION"),t}function Qp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Er:t="ENVMAP_BLENDING_MULTIPLY";break;case zl:t="ENVMAP_BLENDING_MIX";break;case Xl:t="ENVMAP_BLENDING_ADD";break}return t}function $p(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jp(e),l=Kp(e),d=jp(e),h=Qp(e),f=$p(e),g=Gp(e),y=Wp(r),b=s.createProgram(),p,u,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Es).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Es).join(`
`),u.length>0&&(u+=`
`)):(p=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),u=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?zt.tonemapping_pars_fragment:"",e.toneMapping!==vn?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Bp("linearToOutputTexel",e.outputColorSpace),kp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=Ua(o),o=Pc(o,e),o=Uc(o,e),a=Ua(a),a=Pc(a,e),a=Uc(a,e),o=Lc(o),a=Lc(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=I+p+o,x=I+u+a,R=Cc(s,s.VERTEX_SHADER,w),A=Cc(s,s.FRAGMENT_SHADER,x);s.attachShader(b,R),s.attachShader(b,A),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(N){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(b)||"",Z=s.getShaderInfoLog(R)||"",J=s.getShaderInfoLog(A)||"",Q=k.trim(),K=Z.trim(),X=J.trim(),Y=!0,mt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,R,A);else{let _t=Ic(s,R,"vertex"),St=Ic(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Q+`
`+_t+`
`+St)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(K===""||X==="")&&(mt=!1);mt&&(N.diagnostics={runnable:Y,programLog:Q,vertexShader:{log:K,prefix:p},fragmentShader:{log:X,prefix:u}})}s.deleteShader(R),s.deleteShader(A),F=new Oi(s,b),S=Hp(s,b)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,Fp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dp++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=R,this.fragmentShader=A,this}var em=0,La=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fa(t),e.set(t,n)),n}},Fa=class{constructor(t){this.id=em++,this.code=t,this.usedTimes=0}};function nm(i,t,e,n,s,r,o){let a=new $i,c=new La,l=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,N,k,Z){let J=k.fog,Q=Z.geometry,K=S.isMeshStandardMaterial?k.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),Y=X&&X.mapping===vs?X.image.height:null,mt=y[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let _t=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,St=_t!==void 0?_t.length:0,Lt=0;Q.morphAttributes.position!==void 0&&(Lt=1),Q.morphAttributes.normal!==void 0&&(Lt=2),Q.morphAttributes.color!==void 0&&(Lt=3);let Bt,Qt,qt,it;if(mt){let $t=rn[mt];Bt=$t.vertexShader,Qt=$t.fragmentShader}else Bt=S.vertexShader,Qt=S.fragmentShader,c.update(S),qt=c.getVertexShaderID(S),it=c.getFragmentShaderID(S);let ct=i.getRenderTarget(),_=i.state.buffers.depth.getReversed(),P=Z.isInstancedMesh===!0,L=Z.isBatchedMesh===!0,B=!!S.map,lt=!!S.matcap,T=!!X,ut=!!S.aoMap,dt=!!S.lightMap,pt=!!S.bumpMap,ot=!!S.normalMap,Mt=!!S.displacementMap,j=!!S.emissiveMap,gt=!!S.metalnessMap,It=!!S.roughnessMap,Ht=S.anisotropy>0,U=S.clearcoat>0,v=S.dispersion>0,H=S.iridescence>0,st=S.sheen>0,nt=S.transmission>0,m=Ht&&!!S.anisotropyMap,D=U&&!!S.clearcoatMap,O=U&&!!S.clearcoatNormalMap,G=U&&!!S.clearcoatRoughnessMap,rt=H&&!!S.iridescenceMap,$=H&&!!S.iridescenceThicknessMap,at=st&&!!S.sheenColorMap,ft=st&&!!S.sheenRoughnessMap,Et=!!S.specularMap,xt=!!S.specularColorMap,Ft=!!S.specularIntensityMap,V=nt&&!!S.transmissionMap,vt=nt&&!!S.thicknessMap,Tt=!!S.gradientMap,Ct=!!S.alphaMap,yt=S.alphaTest>0,ht=!!S.alphaHash,Ut=!!S.extensions,Gt=vn;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let se={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:Qt,defines:S.defines,customVertexShaderID:qt,customFragmentShaderID:it,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:L,batchingColor:L&&Z._colorsTexture!==null,instancing:P,instancingColor:P&&Z.instanceColor!==null,instancingMorph:P&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Kn,alphaToCoverage:!!S.alphaToCoverage,map:B,matcap:lt,envMap:T,envMapMode:T&&X.mapping,envMapCubeUVHeight:Y,aoMap:ut,lightMap:dt,bumpMap:pt,normalMap:ot,displacementMap:f&&Mt,emissiveMap:j,normalMapObjectSpace:ot&&S.normalMapType===nc,normalMapTangentSpace:ot&&S.normalMapType===pa,metalnessMap:gt,roughnessMap:It,anisotropy:Ht,anisotropyMap:m,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:O,clearcoatRoughnessMap:G,dispersion:v,iridescence:H,iridescenceMap:rt,iridescenceThicknessMap:$,sheen:st,sheenColorMap:at,sheenRoughnessMap:ft,specularMap:Et,specularColorMap:xt,specularIntensityMap:Ft,transmission:nt,transmissionMap:V,thicknessMap:vt,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===Zn&&S.alphaToCoverage===!1,alphaMap:Ct,alphaTest:yt,alphaHash:ht,combine:S.combine,mapUv:B&&b(S.map.channel),aoMapUv:ut&&b(S.aoMap.channel),lightMapUv:dt&&b(S.lightMap.channel),bumpMapUv:pt&&b(S.bumpMap.channel),normalMapUv:ot&&b(S.normalMap.channel),displacementMapUv:Mt&&b(S.displacementMap.channel),emissiveMapUv:j&&b(S.emissiveMap.channel),metalnessMapUv:gt&&b(S.metalnessMap.channel),roughnessMapUv:It&&b(S.roughnessMap.channel),anisotropyMapUv:m&&b(S.anisotropyMap.channel),clearcoatMapUv:D&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:O&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:at&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&b(S.sheenRoughnessMap.channel),specularMapUv:Et&&b(S.specularMap.channel),specularColorMapUv:xt&&b(S.specularColorMap.channel),specularIntensityMapUv:Ft&&b(S.specularIntensityMap.channel),transmissionMapUv:V&&b(S.transmissionMap.channel),thicknessMapUv:vt&&b(S.thicknessMap.channel),alphaMapUv:Ct&&b(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ot||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!Q.attributes.uv&&(B||Ct),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_,skinning:Z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:B&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:j&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===Te,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function u(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)M.push(N),M.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(I(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function I(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=y[S.type],N;if(M){let k=rn[M];N=fc.clone(k.uniforms)}else N=S.uniforms;return N}function R(S,M){let N;for(let k=0,Z=d.length;k<Z;k++){let J=d[k];if(J.cacheKey===M){N=J,++N.usedTimes;break}}return N===void 0&&(N=new tm(i,M,S,r),d.push(N)),N}function A(S){if(--S.usedTimes===0){let M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function C(S){c.remove(S)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:F}}function im(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,g,y,b,p){let u=i[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:g,groupOrder:y,renderOrder:h.renderOrder,z:b,group:p},i[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=g,u.groupOrder=y,u.renderOrder=h.renderOrder,u.z=b,u.group=p),t++,u}function a(h,f,g,y,b,p){let u=o(h,f,g,y,b,p);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):e.push(u)}function c(h,f,g,y,b,p){let u=o(h,f,g,y,b,p);g.transmission>0?n.unshift(u):g.transparent===!0?s.unshift(u):e.unshift(u)}function l(h,f){e.length>1&&e.sort(h||sm),n.length>1&&n.sort(f||Dc),s.length>1&&s.sort(f||Dc)}function d(){for(let h=t,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function rm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nc,i.set(n,[o])):s>=r.length?(o=new Nc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Xt};break;case"SpotLight":e={position:new W,direction:new W,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lm=0;function cm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hm(i){let t=new om,e=am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new he,o=new he;function a(l){let d=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,y=0,b=0,p=0,u=0,I=0,w=0,x=0,R=0,A=0,C=0;l.sort(cm);for(let S=0,M=l.length;S<M;S++){let N=l[S],k=N.color,Z=N.intensity,J=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=k.r*Z,h+=k.g*Z,f+=k.b*Z;else if(N.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(N.sh.coefficients[K],Z);C++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,Y=e.get(N);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=N.shadow.matrix,I++}n.directional[g]=K,g++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(k).multiplyScalar(Z),K.distance=J,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[b]=K;let X=N.shadow;if(N.map&&(n.spotLightMap[R]=N.map,R++,X.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[b]=X.matrix,N.castShadow){let Y=e.get(N);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=Q,x++}b++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(k).multiplyScalar(Z),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[p]=K,p++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let X=N.shadow,Y=e.get(N);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,n.pointShadow[y]=Y,n.pointShadowMap[y]=Q,n.pointShadowMatrix[y]=N.shadow.matrix,w++}n.point[y]=K,y++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(Z),K.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[u]=K,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==g||F.pointLength!==y||F.spotLength!==b||F.rectAreaLength!==p||F.hemiLength!==u||F.numDirectionalShadows!==I||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==R||F.numLightProbes!==C)&&(n.directional.length=g,n.spot.length=b,n.rectArea.length=p,n.point.length=y,n.hemi.length=u,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,F.directionalLength=g,F.pointLength=y,F.spotLength=b,F.rectAreaLength=p,F.hemiLength=u,F.numDirectionalShadows=I,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=R,F.numLightProbes=C,n.version=lm++)}function c(l,d){let h=0,f=0,g=0,y=0,b=0,p=d.matrixWorldInverse;for(let u=0,I=l.length;u<I;u++){let w=l[u];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(w.isSpotLight){let x=n.spot[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let x=n.rectArea[y];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(p),b++}}}return{setup:a,setupView:c,state:n}}function Oc(i){let t=new hm(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function um(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Oc(i),t.set(s,[a])):r>=o.length?(a=new Oc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`;function pm(i,t,e){let n=new Ci,s=new Yt,r=new Yt,o=new te,a=new sr({depthPacking:ec}),c=new rr,l={},d=e.maxTextureSize,h={[mn]:Te,[Te]:mn,[Ge]:Ge},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:dm,fragmentShader:fm}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new De;y.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ce(y,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let u=this.type;this.render=function(A,C,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(_n),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Z=u!==en&&this.type===en,J=u===en&&this.type!==en;for(let Q=0,K=A.length;Q<K;Q++){let X=A[Q],Y=X.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let mt=Y.getFrameExtents();if(s.multiply(mt),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/mt.x),s.x=r.x*mt.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/mt.y),s.y=r.y*mt.y,Y.mapSize.y=r.y)),Y.map===null||Z===!0||J===!0){let St=this.type!==en?{minFilter:we,magFilter:we}:{};Y.map!==null&&Y.map.dispose(),Y.map=new tn(s.x,s.y,St),Y.map.texture.name=X.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let _t=Y.getViewportCount();for(let St=0;St<_t;St++){let Lt=Y.getViewport(St);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),k.viewport(o),Y.updateMatrices(X,St),n=Y.getFrustum(),x(C,F,Y.camera,X,this.type)}Y.isPointLightShadow!==!0&&this.type===en&&I(Y,F),Y.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,N)};function I(A,C){let F=t.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,F,f,b,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,F,g,b,null)}function w(A,C,F,S){let M=null,N=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)M=N;else if(M=F.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=M.uuid,Z=C.uuid,J=l[k];J===void 0&&(J={},l[k]=J);let Q=J[Z];Q===void 0&&(Q=M.clone(),J[Z]=Q,C.addEventListener("dispose",R)),M=Q}if(M.visible=C.visible,M.wireframe=C.wireframe,S===en?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=F}return M}function x(A,C,F,S,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===en)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let Z=t.update(A),J=A.material;if(Array.isArray(J)){let Q=Z.groups;for(let K=0,X=Q.length;K<X;K++){let Y=Q[K],mt=J[Y.materialIndex];if(mt&&mt.visible){let _t=w(A,mt,S,M);A.onBeforeShadow(i,A,C,F,Z,_t,Y),i.renderBufferDirect(F,null,Z,_t,A,Y),A.onAfterShadow(i,A,C,F,Z,_t,Y)}}}else if(J.visible){let Q=w(A,J,S,M);A.onBeforeShadow(i,A,C,F,Z,Q,null),i.renderBufferDirect(F,null,Z,Q,A,null),A.onAfterShadow(i,A,C,F,Z,Q,null)}}let k=A.children;for(let Z=0,J=k.length;Z<J;Z++)x(k[Z],C,F,S,M)}function R(A){A.target.removeEventListener("dispose",R);for(let F in l){let S=l[F],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var mm={[_r]:vr,[yr]:Sr,[br]:Tr,[Jn]:Mr,[vr]:_r,[Sr]:yr,[Tr]:br,[Mr]:Jn};function gm(i,t){function e(){let V=!1,vt=new te,Tt=null,Ct=new te(0,0,0,0);return{setMask:function(yt){Tt!==yt&&!V&&(i.colorMask(yt,yt,yt,yt),Tt=yt)},setLocked:function(yt){V=yt},setClear:function(yt,ht,Ut,Gt,se){se===!0&&(yt*=Gt,ht*=Gt,Ut*=Gt),vt.set(yt,ht,Ut,Gt),Ct.equals(vt)===!1&&(i.clearColor(yt,ht,Ut,Gt),Ct.copy(vt))},reset:function(){V=!1,Tt=null,Ct.set(-1,0,0,0)}}}function n(){let V=!1,vt=!1,Tt=null,Ct=null,yt=null;return{setReversed:function(ht){if(vt!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),vt=ht;let Gt=yt;yt=null,this.setClear(Gt)}},getReversed:function(){return vt},setTest:function(ht){ht?ct(i.DEPTH_TEST):_(i.DEPTH_TEST)},setMask:function(ht){Tt!==ht&&!V&&(i.depthMask(ht),Tt=ht)},setFunc:function(ht){if(vt&&(ht=mm[ht]),Ct!==ht){switch(ht){case _r:i.depthFunc(i.NEVER);break;case vr:i.depthFunc(i.ALWAYS);break;case yr:i.depthFunc(i.LESS);break;case Jn:i.depthFunc(i.LEQUAL);break;case br:i.depthFunc(i.EQUAL);break;case Mr:i.depthFunc(i.GEQUAL);break;case Sr:i.depthFunc(i.GREATER);break;case Tr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=ht}},setLocked:function(ht){V=ht},setClear:function(ht){yt!==ht&&(vt&&(ht=1-ht),i.clearDepth(ht),yt=ht)},reset:function(){V=!1,Tt=null,Ct=null,yt=null,vt=!1}}}function s(){let V=!1,vt=null,Tt=null,Ct=null,yt=null,ht=null,Ut=null,Gt=null,se=null;return{setTest:function($t){V||($t?ct(i.STENCIL_TEST):_(i.STENCIL_TEST))},setMask:function($t){vt!==$t&&!V&&(i.stencilMask($t),vt=$t)},setFunc:function($t,ln,Qe){(Tt!==$t||Ct!==ln||yt!==Qe)&&(i.stencilFunc($t,ln,Qe),Tt=$t,Ct=ln,yt=Qe)},setOp:function($t,ln,Qe){(ht!==$t||Ut!==ln||Gt!==Qe)&&(i.stencilOp($t,ln,Qe),ht=$t,Ut=ln,Gt=Qe)},setLocked:function($t){V=$t},setClear:function($t){se!==$t&&(i.clearStencil($t),se=$t)},reset:function(){V=!1,vt=null,Tt=null,Ct=null,yt=null,ht=null,Ut=null,Gt=null,se=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},h={},f=new WeakMap,g=[],y=null,b=!1,p=null,u=null,I=null,w=null,x=null,R=null,A=null,C=new Xt(0,0,0),F=0,S=!1,M=null,N=null,k=null,Z=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=X>=2);let mt=null,_t={},St=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Bt=new te().fromArray(St),Qt=new te().fromArray(Lt);function qt(V,vt,Tt,Ct){let yt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(V,ht),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Tt;Ut++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(vt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return ht}let it={};it[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Jn),pt(!1),ot(ta),ct(i.CULL_FACE),ut(_n);function ct(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function _(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function P(V,vt){return h[V]!==vt?(i.bindFramebuffer(V,vt),h[V]=vt,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function L(V,vt){let Tt=g,Ct=!1;if(V){Tt=f.get(vt),Tt===void 0&&(Tt=[],f.set(vt,Tt));let yt=V.textures;if(Tt.length!==yt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ut=yt.length;ht<Ut;ht++)Tt[ht]=i.COLOR_ATTACHMENT0+ht;Tt.length=yt.length,Ct=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Tt)}function B(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let lt={[Pn]:i.FUNC_ADD,[Al]:i.FUNC_SUBTRACT,[Cl]:i.FUNC_REVERSE_SUBTRACT};lt[Rl]=i.MIN,lt[Il]=i.MAX;let T={[Pl]:i.ZERO,[Ul]:i.ONE,[Ll]:i.SRC_COLOR,[Ys]:i.SRC_ALPHA,[Vl]:i.SRC_ALPHA_SATURATE,[Ol]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Fl]:i.ONE_MINUS_SRC_COLOR,[Zs]:i.ONE_MINUS_SRC_ALPHA,[Bl]:i.ONE_MINUS_DST_COLOR,[Nl]:i.ONE_MINUS_DST_ALPHA,[kl]:i.CONSTANT_COLOR,[Gl]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Hl]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(V,vt,Tt,Ct,yt,ht,Ut,Gt,se,$t){if(V===_n){b===!0&&(_(i.BLEND),b=!1);return}if(b===!1&&(ct(i.BLEND),b=!0),V!==wl){if(V!==p||$t!==S){if((u!==Pn||x!==Pn)&&(i.blendEquation(i.FUNC_ADD),u=Pn,x=Pn),$t)switch(V){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ia:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}I=null,w=null,R=null,A=null,C.set(0,0,0),F=0,p=V,S=$t}return}yt=yt||vt,ht=ht||Tt,Ut=Ut||Ct,(vt!==u||yt!==x)&&(i.blendEquationSeparate(lt[vt],lt[yt]),u=vt,x=yt),(Tt!==I||Ct!==w||ht!==R||Ut!==A)&&(i.blendFuncSeparate(T[Tt],T[Ct],T[ht],T[Ut]),I=Tt,w=Ct,R=ht,A=Ut),(Gt.equals(C)===!1||se!==F)&&(i.blendColor(Gt.r,Gt.g,Gt.b,se),C.copy(Gt),F=se),p=V,S=!1}function dt(V,vt){V.side===Ge?_(i.CULL_FACE):ct(i.CULL_FACE);let Tt=V.side===Te;vt&&(Tt=!Tt),pt(Tt),V.blending===Zn&&V.transparent===!1?ut(_n):ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ct=V.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),j(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):_(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function ot(V){V!==Tl?(ct(i.CULL_FACE),V!==N&&(V===ta?i.cullFace(i.BACK):V===El?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_(i.CULL_FACE),N=V}function Mt(V){V!==k&&(K&&i.lineWidth(V),k=V)}function j(V,vt,Tt){V?(ct(i.POLYGON_OFFSET_FILL),(Z!==vt||J!==Tt)&&(i.polygonOffset(vt,Tt),Z=vt,J=Tt)):_(i.POLYGON_OFFSET_FILL)}function gt(V){V?ct(i.SCISSOR_TEST):_(i.SCISSOR_TEST)}function It(V){V===void 0&&(V=i.TEXTURE0+Q-1),mt!==V&&(i.activeTexture(V),mt=V)}function Ht(V,vt,Tt){Tt===void 0&&(mt===null?Tt=i.TEXTURE0+Q-1:Tt=mt);let Ct=_t[Tt];Ct===void 0&&(Ct={type:void 0,texture:void 0},_t[Tt]=Ct),(Ct.type!==V||Ct.texture!==vt)&&(mt!==Tt&&(i.activeTexture(Tt),mt=Tt),i.bindTexture(V,vt||it[V]),Ct.type=V,Ct.texture=vt)}function U(){let V=_t[mt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function m(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function D(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function O(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(V){Bt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Bt.copy(V))}function ft(V){Qt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Qt.copy(V))}function Et(V,vt){let Tt=l.get(vt);Tt===void 0&&(Tt=new WeakMap,l.set(vt,Tt));let Ct=Tt.get(V);Ct===void 0&&(Ct=i.getUniformBlockIndex(vt,V.name),Tt.set(V,Ct))}function xt(V,vt){let Ct=l.get(vt).get(V);c.get(vt)!==Ct&&(i.uniformBlockBinding(vt,Ct,V.__bindingPointIndex),c.set(vt,Ct))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},mt=null,_t={},h={},f=new WeakMap,g=[],y=null,b=!1,p=null,u=null,I=null,w=null,x=null,R=null,A=null,C=new Xt(0,0,0),F=0,S=!1,M=null,N=null,k=null,Z=null,J=null,Bt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:_,bindFramebuffer:P,drawBuffers:L,useProgram:B,setBlending:ut,setMaterial:dt,setFlipSided:pt,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:j,setScissorTest:gt,activeTexture:It,bindTexture:Ht,unbindTexture:U,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:rt,texImage3D:$,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:O,texStorage3D:G,texSubImage2D:st,texSubImage3D:nt,compressedTexSubImage2D:m,compressedTexSubImage3D:D,scissor:at,viewport:ft,reset:Ft}}function xm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,d=new WeakMap,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,v){return g?new OffscreenCanvas(U,v):ji("canvas")}function b(U,v,H){let st=1,nt=Ht(U);if((nt.width>H||nt.height>H)&&(st=H/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let m=Math.floor(st*nt.width),D=Math.floor(st*nt.height);h===void 0&&(h=y(m,D));let O=v?y(m,D):h;return O.width=m,O.height=D,O.getContext("2d").drawImage(U,0,0,m,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+m+"x"+D+")."),O}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),U;return U}function p(U){return U.generateMipmaps}function u(U){i.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,v,H,st,nt=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let m=v;if(v===i.RED&&(H===i.FLOAT&&(m=i.R32F),H===i.HALF_FLOAT&&(m=i.R16F),H===i.UNSIGNED_BYTE&&(m=i.R8)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(m=i.R8UI),H===i.UNSIGNED_SHORT&&(m=i.R16UI),H===i.UNSIGNED_INT&&(m=i.R32UI),H===i.BYTE&&(m=i.R8I),H===i.SHORT&&(m=i.R16I),H===i.INT&&(m=i.R32I)),v===i.RG&&(H===i.FLOAT&&(m=i.RG32F),H===i.HALF_FLOAT&&(m=i.RG16F),H===i.UNSIGNED_BYTE&&(m=i.RG8)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(m=i.RG8UI),H===i.UNSIGNED_SHORT&&(m=i.RG16UI),H===i.UNSIGNED_INT&&(m=i.RG32UI),H===i.BYTE&&(m=i.RG8I),H===i.SHORT&&(m=i.RG16I),H===i.INT&&(m=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(m=i.RGB8UI),H===i.UNSIGNED_SHORT&&(m=i.RGB16UI),H===i.UNSIGNED_INT&&(m=i.RGB32UI),H===i.BYTE&&(m=i.RGB8I),H===i.SHORT&&(m=i.RGB16I),H===i.INT&&(m=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(m=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(m=i.RGBA16UI),H===i.UNSIGNED_INT&&(m=i.RGBA32UI),H===i.BYTE&&(m=i.RGBA8I),H===i.SHORT&&(m=i.RGBA16I),H===i.INT&&(m=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(m=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(m=i.R11F_G11F_B10F)),v===i.RGBA){let D=nt?Ji:Kt.getTransfer(st);H===i.FLOAT&&(m=i.RGBA32F),H===i.HALF_FLOAT&&(m=i.RGBA16F),H===i.UNSIGNED_BYTE&&(m=D===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(m=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(m=i.RGB5_A1)}return(m===i.R16F||m===i.R32F||m===i.RG16F||m===i.RG32F||m===i.RGBA16F||m===i.RGBA32F)&&t.get("EXT_color_buffer_float"),m}function x(U,v){let H;return U?v===null||v===On||v===Ui?H=i.DEPTH24_STENCIL8:v===sn?H=i.DEPTH32F_STENCIL8:v===Ii&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===On||v===Ui?H=i.DEPTH_COMPONENT24:v===sn?H=i.DEPTH_COMPONENT32F:v===Ii&&(H=i.DEPTH_COMPONENT16),H}function R(U,v){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==we&&U.minFilter!==Fe?Math.log2(Math.max(v.width,v.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?v.mipmaps.length:1}function A(U){let v=U.target;v.removeEventListener("dispose",A),F(v),v.isVideoTexture&&d.delete(v)}function C(U){let v=U.target;v.removeEventListener("dispose",C),M(v)}function F(U){let v=n.get(U);if(v.__webglInit===void 0)return;let H=U.source,st=f.get(H);if(st){let nt=st[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(U),Object.keys(st).length===0&&f.delete(H)}n.remove(U)}function S(U){let v=n.get(U);i.deleteTexture(v.__webglTexture);let H=U.source,st=f.get(H);delete st[v.__cacheKey],o.memory.textures--}function M(U){let v=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let nt=0;nt<v.__webglFramebuffer[st].length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[st][nt]);else i.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)i.deleteFramebuffer(v.__webglFramebuffer[st]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=U.textures;for(let st=0,nt=H.length;st<nt;st++){let m=n.get(H[st]);m.__webglTexture&&(i.deleteTexture(m.__webglTexture),o.memory.textures--),n.remove(H[st])}n.remove(U)}let N=0;function k(){N=0}function Z(){let U=N;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function J(U){let v=[];return v.push(U.wrapS),v.push(U.wrapT),v.push(U.wrapR||0),v.push(U.magFilter),v.push(U.minFilter),v.push(U.anisotropy),v.push(U.internalFormat),v.push(U.format),v.push(U.type),v.push(U.generateMipmaps),v.push(U.premultiplyAlpha),v.push(U.flipY),v.push(U.unpackAlignment),v.push(U.colorSpace),v.join()}function Q(U,v){let H=n.get(U);if(U.isVideoTexture&&gt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&H.__version!==U.version){let st=U.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(H,U,v);return}}else U.isExternalTexture&&(H.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function K(U,v){let H=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&H.__version!==U.version){it(H,U,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function X(U,v){let H=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&H.__version!==U.version){it(H,U,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function Y(U,v){let H=n.get(U);if(U.version>0&&H.__version!==U.version){ct(H,U,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let mt={[bi]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Js]:i.MIRRORED_REPEAT},_t={[we]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[Cr]:i.LINEAR_MIPMAP_NEAREST,[nn]:i.LINEAR_MIPMAP_LINEAR},St={[ic]:i.NEVER,[cc]:i.ALWAYS,[sc]:i.LESS,[ma]:i.LEQUAL,[rc]:i.EQUAL,[lc]:i.GEQUAL,[oc]:i.GREATER,[ac]:i.NOTEQUAL};function Lt(U,v){if(v.type===sn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Fe||v.magFilter===Cr||v.magFilter===ys||v.magFilter===nn||v.minFilter===Fe||v.minFilter===Cr||v.minFilter===ys||v.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,mt[v.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,mt[v.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,mt[v.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,_t[v.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,_t[v.minFilter]),v.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,St[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==ys&&v.minFilter!==nn||v.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Bt(U,v){let H=!1;U.__webglInit===void 0&&(U.__webglInit=!0,v.addEventListener("dispose",A));let st=v.source,nt=f.get(st);nt===void 0&&(nt={},f.set(st,nt));let m=J(v);if(m!==U.__cacheKey){nt[m]===void 0&&(nt[m]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[m].usedTimes++;let D=nt[U.__cacheKey];D!==void 0&&(nt[U.__cacheKey].usedTimes--,D.usedTimes===0&&S(v)),U.__cacheKey=m,U.__webglTexture=nt[m].texture}return H}function Qt(U,v,H){return Math.floor(Math.floor(U/H)/v)}function qt(U,v,H,st){let m=U.updateRanges;if(m.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,st,v.data);else{m.sort(($,at)=>$.start-at.start);let D=0;for(let $=1;$<m.length;$++){let at=m[D],ft=m[$],Et=at.start+at.count,xt=Qt(ft.start,v.width,4),Ft=Qt(at.start,v.width,4);ft.start<=Et+1&&xt===Ft&&Qt(ft.start+ft.count-1,v.width,4)===xt?at.count=Math.max(at.count,ft.start+ft.count-at.start):(++D,m[D]=ft)}m.length=D+1;let O=i.getParameter(i.UNPACK_ROW_LENGTH),G=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let $=0,at=m.length;$<at;$++){let ft=m[$],Et=Math.floor(ft.start/4),xt=Math.ceil(ft.count/4),Ft=Et%v.width,V=Math.floor(Et/v.width),vt=xt,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Ft,V,vt,Tt,H,st,v.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,O),i.pixelStorei(i.UNPACK_SKIP_PIXELS,G),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function it(U,v,H){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);let nt=Bt(U,v),m=v.source;e.bindTexture(st,U.__webglTexture,i.TEXTURE0+H);let D=n.get(m);if(m.version!==D.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let O=Kt.getPrimaries(Kt.workingColorSpace),G=v.colorSpace===yn?null:Kt.getPrimaries(v.colorSpace),rt=v.colorSpace===yn||O===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let $=b(v.image,!1,s.maxTextureSize);$=It(v,$);let at=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),Et=w(v.internalFormat,at,ft,v.colorSpace,v.isVideoTexture);Lt(st,v);let xt,Ft=v.mipmaps,V=v.isVideoTexture!==!0,vt=D.__version===void 0||nt===!0,Tt=m.dataReady,Ct=R(v,$);if(v.isDepthTexture)Et=x(v.format===Li,v.type),vt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Et,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,Et,$.width,$.height,0,at,ft,null));else if(v.isDataTexture)if(Ft.length>0){V&&vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Et,Ft[0].width,Ft[0].height);for(let yt=0,ht=Ft.length;yt<ht;yt++)xt=Ft[yt],V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,xt.width,xt.height,at,ft,xt.data):e.texImage2D(i.TEXTURE_2D,yt,Et,xt.width,xt.height,0,at,ft,xt.data);v.generateMipmaps=!1}else V?(vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Et,$.width,$.height),Tt&&qt(v,$,at,ft)):e.texImage2D(i.TEXTURE_2D,0,Et,$.width,$.height,0,at,ft,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){V&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Et,Ft[0].width,Ft[0].height,$.depth);for(let yt=0,ht=Ft.length;yt<ht;yt++)if(xt=Ft[yt],v.format!==We)if(at!==null)if(V){if(Tt)if(v.layerUpdates.size>0){let Ut=Ma(xt.width,xt.height,v.format,v.type);for(let Gt of v.layerUpdates){let se=xt.data.subarray(Gt*Ut/xt.data.BYTES_PER_ELEMENT,(Gt+1)*Ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Gt,xt.width,xt.height,1,at,se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,xt.width,xt.height,$.depth,at,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Et,xt.width,xt.height,$.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,xt.width,xt.height,$.depth,at,ft,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Et,xt.width,xt.height,$.depth,0,at,ft,xt.data)}else{V&&vt&&e.texStorage2D(i.TEXTURE_2D,Ct,Et,Ft[0].width,Ft[0].height);for(let yt=0,ht=Ft.length;yt<ht;yt++)xt=Ft[yt],v.format!==We?at!==null?V?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,xt.width,xt.height,at,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Et,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,xt.width,xt.height,at,ft,xt.data):e.texImage2D(i.TEXTURE_2D,yt,Et,xt.width,xt.height,0,at,ft,xt.data)}else if(v.isDataArrayTexture)if(V){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Et,$.width,$.height,$.depth),Tt)if(v.layerUpdates.size>0){let yt=Ma($.width,$.height,v.format,v.type);for(let ht of v.layerUpdates){let Ut=$.data.subarray(ht*yt/$.data.BYTES_PER_ELEMENT,(ht+1)*yt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,$.width,$.height,1,at,ft,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,ft,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,$.width,$.height,$.depth,0,at,ft,$.data);else if(v.isData3DTexture)V?(vt&&e.texStorage3D(i.TEXTURE_3D,Ct,Et,$.width,$.height,$.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,ft,$.data)):e.texImage3D(i.TEXTURE_3D,0,Et,$.width,$.height,$.depth,0,at,ft,$.data);else if(v.isFramebufferTexture){if(vt)if(V)e.texStorage2D(i.TEXTURE_2D,Ct,Et,$.width,$.height);else{let yt=$.width,ht=$.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Et,yt,ht,0,at,ft,null),yt>>=1,ht>>=1}}else if(Ft.length>0){if(V&&vt){let yt=Ht(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Et,yt.width,yt.height)}for(let yt=0,ht=Ft.length;yt<ht;yt++)xt=Ft[yt],V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at,ft,xt):e.texImage2D(i.TEXTURE_2D,yt,Et,at,ft,xt);v.generateMipmaps=!1}else if(V){if(vt){let yt=Ht($);e.texStorage2D(i.TEXTURE_2D,Ct,Et,yt.width,yt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,ft,$)}else e.texImage2D(i.TEXTURE_2D,0,Et,at,ft,$);p(v)&&u(st),D.__version=m.version,v.onUpdate&&v.onUpdate(v)}U.__version=v.version}function ct(U,v,H){if(v.image.length!==6)return;let st=Bt(U,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+H);let m=n.get(nt);if(nt.version!==m.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let D=Kt.getPrimaries(Kt.workingColorSpace),O=v.colorSpace===yn?null:Kt.getPrimaries(v.colorSpace),G=v.colorSpace===yn||D===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let rt=v.isCompressedTexture||v.image[0].isCompressedTexture,$=v.image[0]&&v.image[0].isDataTexture,at=[];for(let ht=0;ht<6;ht++)!rt&&!$?at[ht]=b(v.image[ht],!0,s.maxCubemapSize):at[ht]=$?v.image[ht].image:v.image[ht],at[ht]=It(v,at[ht]);let ft=at[0],Et=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),Ft=w(v.internalFormat,Et,xt,v.colorSpace),V=v.isVideoTexture!==!0,vt=m.__version===void 0||st===!0,Tt=nt.dataReady,Ct=R(v,ft);Lt(i.TEXTURE_CUBE_MAP,v);let yt;if(rt){V&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ft,ft.width,ft.height);for(let ht=0;ht<6;ht++){yt=at[ht].mipmaps;for(let Ut=0;Ut<yt.length;Ut++){let Gt=yt[Ut];v.format!==We?Et!==null?V?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,Gt.width,Gt.height,Et,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,Ft,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,Gt.width,Gt.height,Et,xt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,Ft,Gt.width,Gt.height,0,Et,xt,Gt.data)}}}else{if(yt=v.mipmaps,V&&vt){yt.length>0&&Ct++;let ht=Ht(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ft,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if($){V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,at[ht].width,at[ht].height,Et,xt,at[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ft,at[ht].width,at[ht].height,0,Et,xt,at[ht].data);for(let Ut=0;Ut<yt.length;Ut++){let se=yt[Ut].image[ht].image;V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,se.width,se.height,Et,xt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,Ft,se.width,se.height,0,Et,xt,se.data)}}else{V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Et,xt,at[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ft,Et,xt,at[ht]);for(let Ut=0;Ut<yt.length;Ut++){let Gt=yt[Ut];V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,Et,xt,Gt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,Ft,Et,xt,Gt.image[ht])}}}p(v)&&u(i.TEXTURE_CUBE_MAP),m.__version=nt.version,v.onUpdate&&v.onUpdate(v)}U.__version=v.version}function _(U,v,H,st,nt,m){let D=r.convert(H.format,H.colorSpace),O=r.convert(H.type),G=w(H.internalFormat,D,O,H.colorSpace),rt=n.get(v),$=n.get(H);if($.__renderTarget=v,!rt.__hasExternalTextures){let at=Math.max(1,v.width>>m),ft=Math.max(1,v.height>>m);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,m,G,at,ft,v.depth,0,D,O,null):e.texImage2D(nt,m,G,at,ft,0,D,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),j(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,$.__webglTexture,0,Mt(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,$.__webglTexture,m),e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(U,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,U),v.depthBuffer){let st=v.depthTexture,nt=st&&st.isDepthTexture?st.type:null,m=x(v.stencilBuffer,nt),D=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=Mt(v);j(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,m,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,m,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,m,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,U)}else{let st=v.textures;for(let nt=0;nt<st.length;nt++){let m=st[nt],D=r.convert(m.format,m.colorSpace),O=r.convert(m.type),G=w(m.internalFormat,D,O,m.colorSpace),rt=Mt(v);H&&j(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,G,v.width,v.height):j(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,G,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,G,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function L(U,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(v.depthTexture);st.__renderTarget=v,(!st.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);let nt=st.__webglTexture,m=Mt(v);if(v.depthTexture.format===Mi)j(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,m):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(v.depthTexture.format===Li)j(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,m):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function B(U){let v=n.get(U),H=U.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==U.depthTexture){let st=U.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=st}if(U.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let st=U.texture.mipmaps;st&&st.length>0?L(v.__webglFramebuffer[0],U):L(v.__webglFramebuffer,U)}else if(H){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),P(v.__webglDepthbuffer[st],U,!1);else{let nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,m=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,m),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,m)}}else{let st=U.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),P(v.__webglDepthbuffer,U,!1);else{let nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,m=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,m),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,m)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(U,v,H){let st=n.get(U);v!==void 0&&_(st.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&B(U)}function T(U){let v=U.texture,H=n.get(U),st=n.get(v);U.addEventListener("dispose",C);let nt=U.textures,m=U.isWebGLCubeRenderTarget===!0,D=nt.length>1;if(D||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,o.memory.textures++),m){H.__webglFramebuffer=[];for(let O=0;O<6;O++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[O]=[];for(let G=0;G<v.mipmaps.length;G++)H.__webglFramebuffer[O][G]=i.createFramebuffer()}else H.__webglFramebuffer[O]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let O=0;O<v.mipmaps.length;O++)H.__webglFramebuffer[O]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(D)for(let O=0,G=nt.length;O<G;O++){let rt=n.get(nt[O]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&j(U)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let O=0;O<nt.length;O++){let G=nt[O];H.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[O]);let rt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),at=w(G.internalFormat,rt,$,G.colorSpace,U.isXRRenderTarget===!0),ft=Mt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,at,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,H.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),P(H.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(m){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,v);for(let O=0;O<6;O++)if(v.mipmaps&&v.mipmaps.length>0)for(let G=0;G<v.mipmaps.length;G++)_(H.__webglFramebuffer[O][G],U,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,G);else _(H.__webglFramebuffer[O],U,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);p(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(D){for(let O=0,G=nt.length;O<G;O++){let rt=nt[O],$=n.get(rt),at=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),Lt(at,rt),_(H.__webglFramebuffer,U,rt,i.COLOR_ATTACHMENT0+O,at,0),p(rt)&&u(at)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,st.__webglTexture),Lt(O,v),v.mipmaps&&v.mipmaps.length>0)for(let G=0;G<v.mipmaps.length;G++)_(H.__webglFramebuffer[G],U,v,i.COLOR_ATTACHMENT0,O,G);else _(H.__webglFramebuffer,U,v,i.COLOR_ATTACHMENT0,O,0);p(v)&&u(O),e.unbindTexture()}U.depthBuffer&&B(U)}function ut(U){let v=U.textures;for(let H=0,st=v.length;H<st;H++){let nt=v[H];if(p(nt)){let m=I(U),D=n.get(nt).__webglTexture;e.bindTexture(m,D),u(m),e.unbindTexture()}}}let dt=[],pt=[];function ot(U){if(U.samples>0){if(j(U)===!1){let v=U.textures,H=U.width,st=U.height,nt=i.COLOR_BUFFER_BIT,m=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(U),O=v.length>1;if(O)for(let rt=0;rt<v.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer);let G=U.texture.mipmaps;G&&G.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let rt=0;rt<v.length;rt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let $=n.get(v[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,nt,i.NEAREST),c===!0&&(dt.length=0,pt.length=0,dt.push(i.COLOR_ATTACHMENT0+rt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(dt.push(m),pt.push(m),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let rt=0;rt<v.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let $=n.get(v[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let v=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Mt(U){return Math.min(s.maxSamples,U.samples)}function j(U){let v=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function gt(U){let v=o.render.frame;d.get(U)!==v&&(d.set(U,v),U.update())}function It(U,v){let H=U.colorSpace,st=U.format,nt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||H!==Kn&&H!==yn&&(Kt.getTransfer(H)===ee?(st!==We||nt!==Ke)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function Ht(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=lt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=_,this.useMultisampledRTT=j}function _m(i,t){function e(n,s=yn){let r,o=Kt.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===Ir)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===la)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ca)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oa)return i.BYTE;if(n===aa)return i.SHORT;if(n===Ii)return i.UNSIGNED_SHORT;if(n===Rr)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===ha)return i.ALPHA;if(n===ua)return i.RGB;if(n===We)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===da)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===fa)return i.RG;if(n===Lr)return i.RG_INTEGER;if(n===Fr)return i.RGBA_INTEGER;if(n===bs||n===Ms||n===Ss||n===Ts)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dr||n===Nr||n===Or||n===Br)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Or)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vr||n===kr||n===Gr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vr||n===kr)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wr||n===Hr||n===zr||n===Xr||n===qr||n===Yr||n===Zr||n===Jr||n===Kr||n===jr||n===Qr||n===$r||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qr)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$r)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===oo||n===ao||n===lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ym=`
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

}`,Da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:vm,fragmentShader:ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Na=class extends gn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,f=null,g=null,y=null,b=typeof XRWebGLBinding<"u",p=new Da,u={},I=e.getContextAttributes(),w=null,x=null,R=[],A=[],C=new Yt,F=null,S=new ge;S.viewport=new te;let M=new ge;M.viewport=new te;let N=[S,M],k=new gr,Z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ct=R[it];return ct===void 0&&(ct=new Ai,R[it]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(it){let ct=R[it];return ct===void 0&&(ct=new Ai,R[it]=ct),ct.getGripSpace()},this.getHand=function(it){let ct=R[it];return ct===void 0&&(ct=new Ai,R[it]=ct),ct.getHandSpace()};function Q(it){let ct=A.indexOf(it.inputSource);if(ct===-1)return;let _=R[ct];_!==void 0&&(_.update(it.inputSource,it.frame,l||o),_.dispatchEvent({type:it.type,data:it.inputSource}))}function K(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",X);for(let it=0;it<R.length;it++){let ct=A[it];ct!==null&&(A[it]=null,R[it].disconnect(ct))}Z=null,J=null,p.reset();for(let it in u)delete u[it];t.setRenderTarget(w),g=null,f=null,h=null,s=null,x=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",X),I.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let _=null,P=null,L=null;I.depth&&(L=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_=I.stencil?Li:Mi,P=I.stencil?Ui:On);let B={colorFormat:e.RGBA8,depthFormat:L,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(B),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new tn(f.textureWidth,f.textureHeight,{format:We,type:Ke,depthTexture:new as(f.textureWidth,f.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,_),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,_),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new tn(g.framebufferWidth,g.framebufferHeight,{format:We,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(it){for(let ct=0;ct<it.removed.length;ct++){let _=it.removed[ct],P=A.indexOf(_);P>=0&&(A[P]=null,R[P].disconnect(_))}for(let ct=0;ct<it.added.length;ct++){let _=it.added[ct],P=A.indexOf(_);if(P===-1){for(let B=0;B<R.length;B++)if(B>=A.length){A.push(_),P=B;break}else if(A[B]===null){A[B]=_,P=B;break}if(P===-1)break}let L=R[P];L&&L.connect(_)}}let Y=new W,mt=new W;function _t(it,ct,_){Y.setFromMatrixPosition(ct.matrixWorld),mt.setFromMatrixPosition(_.matrixWorld);let P=Y.distanceTo(mt),L=ct.projectionMatrix.elements,B=_.projectionMatrix.elements,lt=L[14]/(L[10]-1),T=L[14]/(L[10]+1),ut=(L[9]+1)/L[5],dt=(L[9]-1)/L[5],pt=(L[8]-1)/L[0],ot=(B[8]+1)/B[0],Mt=lt*pt,j=lt*ot,gt=P/(-pt+ot),It=gt*-pt;if(ct.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(It),it.translateZ(gt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),L[10]===-1)it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Ht=lt+gt,U=T+gt,v=Mt-It,H=j+(P-It),st=ut*T/U*Ht,nt=dt*T/U*Ht;it.projectionMatrix.makePerspective(v,H,st,nt,Ht,U),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function St(it,ct){ct===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ct.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ct=it.near,_=it.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(_=p.depthFar)),k.near=M.near=S.near=ct,k.far=M.far=S.far=_,(Z!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,J=k.far),k.layers.mask=it.layers.mask|6,S.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let P=it.parent,L=k.cameras;St(k,P);for(let B=0;B<L.length;B++)St(L[B],P);L.length===2?_t(k,S,M):k.projectionMatrix.copy(S.projectionMatrix),Lt(it,k,P)};function Lt(it,ct,_){_===null?it.matrix.copy(ct.matrixWorld):(it.matrix.copy(_.matrixWorld),it.matrix.invert(),it.matrix.multiply(ct.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Si*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(it){c=it,f!==null&&(f.fixedFoveation=it),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=it)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(it){return u[it]};let Bt=null;function Qt(it,ct){if(d=ct.getViewerPose(l||o),y=ct,d!==null){let _=d.views;g!==null&&(t.setRenderTargetFramebuffer(x,g.framebuffer),t.setRenderTarget(x));let P=!1;_.length!==k.cameras.length&&(k.cameras.length=0,P=!0);for(let T=0;T<_.length;T++){let ut=_[T],dt=null;if(g!==null)dt=g.getViewport(ut);else{let ot=h.getViewSubImage(f,ut);dt=ot.viewport,T===0&&(t.setRenderTargetTextures(x,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(x))}let pt=N[T];pt===void 0&&(pt=new ge,pt.layers.enable(T),pt.viewport=new te,N[T]=pt),pt.matrix.fromArray(ut.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ut.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),T===0&&(k.matrix.copy(pt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),P===!0&&k.cameras.push(pt)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let T=h.getDepthInformation(_[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(L&&L.includes("camera-access")&&b){t.state.unbindTexture(),h=n.getBinding();for(let T=0;T<_.length;T++){let ut=_[T].camera;if(ut){let dt=u[ut];dt||(dt=new ls,u[ut]=dt);let pt=h.getCameraImage(ut);dt.sourceTexture=pt}}}}for(let _=0;_<R.length;_++){let P=A[_],L=R[_];P!==null&&L!==void 0&&L.update(P,ct,l||o)}Bt&&Bt(it,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),y=null}let qt=new Bc;qt.setAnimationLoop(Qt),this.setAnimationLoop=function(it){Bt=it},this.dispose=function(){}}},ni=new Ze,bm=new he;function Mm(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,va(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,I,w,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),h(p,u)):u.isMeshPhongMaterial?(r(p,u),d(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&g(p,u,x)):u.isMeshMatcapMaterial?(r(p,u),y(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),b(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,I,w):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Te&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Te&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let I=t.get(u),w=I.envMap,x=I.envMapRotation;w&&(p.envMap.value=w,ni.copy(x),ni.x*=-1,ni.y*=-1,ni.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),p.envMapRotation.value.setFromMatrix4(bm.makeRotationFromEuler(ni)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,I,w){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*I,p.scale.value=w*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function h(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function g(p,u,I){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Te&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,u){u.matcap&&(p.matcap.value=u.matcap)}function b(p,u){let I=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,w){let x=w.program;n.uniformBlockBinding(I,x)}function l(I,w){let x=s[I.id];x===void 0&&(y(I),x=d(I),s[I.id]=x,I.addEventListener("dispose",p));let R=w.program;n.updateUBOMapping(I,R);let A=t.render.frame;r[I.id]!==A&&(f(I),r[I.id]=A)}function d(I){let w=h();I.__bindingPointIndex=w;let x=i.createBuffer(),R=I.__size,A=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let w=s[I.id],x=I.uniforms,R=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,C=x.length;A<C;A++){let F=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,M=F.length;S<M;S++){let N=F[S];if(g(N,A,S,R)===!0){let k=N.__offset,Z=Array.isArray(N.value)?N.value:[N.value],J=0;for(let Q=0;Q<Z.length;Q++){let K=Z[Q],X=b(K);typeof K=="number"||typeof K=="boolean"?(N.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,k+J,N.__data)):K.isMatrix3?(N.__data[0]=K.elements[0],N.__data[1]=K.elements[1],N.__data[2]=K.elements[2],N.__data[3]=0,N.__data[4]=K.elements[3],N.__data[5]=K.elements[4],N.__data[6]=K.elements[5],N.__data[7]=0,N.__data[8]=K.elements[6],N.__data[9]=K.elements[7],N.__data[10]=K.elements[8],N.__data[11]=0):(K.toArray(N.__data,J),J+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(I,w,x,R){let A=I.value,C=w+"_"+x;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{let F=R[C];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return R[C]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function y(I){let w=I.uniforms,x=0,R=16;for(let C=0,F=w.length;C<F;C++){let S=Array.isArray(w[C])?w[C]:[w[C]];for(let M=0,N=S.length;M<N;M++){let k=S[M],Z=Array.isArray(k.value)?k.value:[k.value];for(let J=0,Q=Z.length;J<Q;J++){let K=Z[J],X=b(K),Y=x%R,mt=Y%X.boundary,_t=Y+mt;x+=mt,_t!==0&&R-_t<X.storage&&(x+=R-_t),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=X.storage}}}let A=x%R;return A>0&&(x+=R-A),I.__size=x,I.__cache={},this}function b(I){let w={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(w.boundary=4,w.storage=4):I.isVector2?(w.boundary=8,w.storage=8):I.isVector3||I.isColor?(w.boundary=16,w.storage=12):I.isVector4?(w.boundary=16,w.storage=16):I.isMatrix3?(w.boundary=48,w.storage=48):I.isMatrix4?(w.boundary=64,w.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),w}function p(I){let w=I.target;w.removeEventListener("dispose",p);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var po=class{constructor(t={}){let{canvas:e=hc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=new Uint32Array(4),b=new Int32Array(4),p=null,u=null,I=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=Le;let A=0,C=0,F=null,S=-1,M=null,N=new te,k=new te,Z=null,J=new Xt(0),Q=0,K=e.width,X=e.height,Y=1,mt=null,_t=null,St=new te(0,0,K,X),Lt=new te(0,0,K,X),Bt=!1,Qt=new Ci,qt=!1,it=!1,ct=new he,_=new W,P=new te,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function lt(){return F===null?Y:1}let T=n;function ut(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",yt,!1),T===null){let z="webgl2";if(T=ut(z,E),T===null)throw ut(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let dt,pt,ot,Mt,j,gt,It,Ht,U,v,H,st,nt,m,D,O,G,rt,$,at,ft,Et,xt,Ft;function V(){dt=new Gf(T),dt.init(),Et=new _m(T,dt),pt=new Ff(T,dt,t,Et),ot=new gm(T,dt),pt.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),Mt=new zf(T),j=new im,gt=new xm(T,dt,ot,j,pt,Et,Mt),It=new Nf(x),Ht=new kf(x),U=new Jh(T),xt=new Uf(T,U),v=new Wf(T,U,Mt,xt),H=new qf(T,v,U,Mt),$=new Xf(T,pt,gt),O=new Df(j),st=new nm(x,It,Ht,dt,pt,xt,O),nt=new Mm(x,j),m=new rm,D=new um(dt),rt=new Pf(x,It,Ht,ot,H,g,c),G=new pm(x,H,pt),Ft=new Sm(T,Mt,pt,ot),at=new Lf(T,dt,Mt),ft=new Hf(T,dt,Mt),Mt.programs=st.programs,x.capabilities=pt,x.extensions=dt,x.properties=j,x.renderLists=m,x.shadowMap=G,x.state=ot,x.info=Mt}V();let vt=new Na(x,T);this.xr=vt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(K,X,!1))},this.getSize=function(E){return E.set(K,X)},this.setSize=function(E,z,tt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,X=z,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),tt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(K*Y,X*Y).floor()},this.setDrawingBufferSize=function(E,z,tt){K=E,X=z,Y=tt,e.width=Math.floor(E*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,z,tt,et){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,z,tt,et),ot.viewport(N.copy(St).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,z,tt,et){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,z,tt,et),ot.scissor(k.copy(Lt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){ot.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){_t=E},this.getClearColor=function(E){return E.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,tt=!0){let et=0;if(E){let q=!1;if(F!==null){let bt=F.texture.format;q=bt===Fr||bt===Lr||bt===Ur}if(q){let bt=F.texture.type,At=bt===Ke||bt===On||bt===Ii||bt===Ui||bt===Ir||bt===Pr,Pt=rt.getClearColor(),Rt=rt.getClearAlpha(),Vt=Pt.r,kt=Pt.g,Dt=Pt.b;At?(y[0]=Vt,y[1]=kt,y[2]=Dt,y[3]=Rt,T.clearBufferuiv(T.COLOR,0,y)):(b[0]=Vt,b[1]=kt,b[2]=Dt,b[3]=Rt,T.clearBufferiv(T.COLOR,0,b))}else et|=T.COLOR_BUFFER_BIT}z&&(et|=T.DEPTH_BUFFER_BIT),tt&&(et|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),rt.dispose(),m.dispose(),D.dispose(),j.dispose(),It.dispose(),Ht.dispose(),H.dispose(),xt.dispose(),Ft.dispose(),st.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Qe),vt.removeEventListener("sessionend",Va),kn.stop()};function Tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Mt.autoReset,z=G.enabled,tt=G.autoUpdate,et=G.needsUpdate,q=G.type;V(),Mt.autoReset=E,G.enabled=z,G.autoUpdate=tt,G.needsUpdate=et,G.type=q}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){let z=E.target;z.removeEventListener("dispose",ht),Ut(z)}function Ut(E){Gt(E),j.remove(E)}function Gt(E){let z=j.get(E).programs;z!==void 0&&(z.forEach(function(tt){st.releaseProgram(tt)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,tt,et,q,bt){z===null&&(z=L);let At=q.isMesh&&q.matrixWorld.determinant()<0,Pt=Zc(E,z,tt,et,q);ot.setMaterial(et,At);let Rt=tt.index,Vt=1;if(et.wireframe===!0){if(Rt=v.getWireframeAttribute(tt),Rt===void 0)return;Vt=2}let kt=tt.drawRange,Dt=tt.attributes.position,Zt=kt.start*Vt,ne=(kt.start+kt.count)*Vt;bt!==null&&(Zt=Math.max(Zt,bt.start*Vt),ne=Math.min(ne,(bt.start+bt.count)*Vt)),Rt!==null?(Zt=Math.max(Zt,0),ne=Math.min(ne,Rt.count)):Dt!=null&&(Zt=Math.max(Zt,0),ne=Math.min(ne,Dt.count));let ce=ne-Zt;if(ce<0||ce===1/0)return;xt.setup(q,et,Pt,tt,Rt);let re,ie=at;if(Rt!==null&&(re=U.get(Rt),ie=ft,ie.setIndex(re)),q.isMesh)et.wireframe===!0?(ot.setLineWidth(et.wireframeLinewidth*lt()),ie.setMode(T.LINES)):ie.setMode(T.TRIANGLES);else if(q.isLine){let Ot=et.linewidth;Ot===void 0&&(Ot=1),ot.setLineWidth(Ot*lt()),q.isLineSegments?ie.setMode(T.LINES):q.isLineLoop?ie.setMode(T.LINE_LOOP):ie.setMode(T.LINE_STRIP)}else q.isPoints?ie.setMode(T.POINTS):q.isSprite&&ie.setMode(T.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ot=q._multiDrawStarts,ae=q._multiDrawCounts,jt=q._multiDrawCount,Re=Rt?U.get(Rt).bytesPerElement:1,oi=j.get(et).currentProgram.getUniforms();for(let Ie=0;Ie<jt;Ie++)oi.setValue(T,"_gl_DrawID",Ie),ie.render(Ot[Ie]/Re,ae[Ie])}else if(q.isInstancedMesh)ie.renderInstances(Zt,ce,q.count);else if(tt.isInstancedBufferGeometry){let Ot=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ae=Math.min(tt.instanceCount,Ot);ie.renderInstances(Zt,ce,ae)}else ie.render(Zt,ce)};function se(E,z,tt){E.transparent===!0&&E.side===Ge&&E.forceSinglePass===!1?(E.side=Te,E.needsUpdate=!0,As(E,z,tt),E.side=mn,E.needsUpdate=!0,As(E,z,tt),E.side=Ge):As(E,z,tt)}this.compile=function(E,z,tt=null){tt===null&&(tt=E),u=D.get(tt),u.init(z),w.push(u),tt.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),E!==tt&&E.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let et=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let At=0;At<bt.length;At++){let Pt=bt[At];se(Pt,tt,q),et.add(Pt)}else se(bt,tt,q),et.add(bt)}),u=w.pop(),et},this.compileAsync=function(E,z,tt=null){let et=this.compile(E,z,tt);return new Promise(q=>{function bt(){if(et.forEach(function(At){j.get(At).currentProgram.isReady()&&et.delete(At)}),et.size===0){q(E);return}setTimeout(bt,10)}dt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let $t=null;function ln(E){$t&&$t(E)}function Qe(){kn.stop()}function Va(){kn.start()}let kn=new Bc;kn.setAnimationLoop(ln),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(E){$t=E,vt.setAnimationLoop(E),E===null?kn.stop():kn.start()},vt.addEventListener("sessionstart",Qe),vt.addEventListener("sessionend",Va),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(z),z=vt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,F),u=D.get(E,w.length),u.init(z),w.push(u),ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Qt.setFromProjectionMatrix(ct,Ye,z.reversedDepth),it=this.localClippingEnabled,qt=O.init(this.clippingPlanes,it),p=m.get(E,I.length),p.init(),I.push(p),vt.enabled===!0&&vt.isPresenting===!0){let bt=x.xr.getDepthSensingMesh();bt!==null&&_o(bt,z,-1/0,x.sortObjects)}_o(E,z,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(mt,_t),B=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,B&&rt.addToRenderList(p,E),this.info.render.frame++,qt===!0&&O.beginShadows();let tt=u.state.shadowsArray;G.render(tt,E,z),qt===!0&&O.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=p.opaque,q=p.transmissive;if(u.setupLights(),z.isArrayCamera){let bt=z.cameras;if(q.length>0)for(let At=0,Pt=bt.length;At<Pt;At++){let Rt=bt[At];Ga(et,q,E,Rt)}B&&rt.render(E);for(let At=0,Pt=bt.length;At<Pt;At++){let Rt=bt[At];ka(p,E,Rt,Rt.viewport)}}else q.length>0&&Ga(et,q,E,z),B&&rt.render(E),ka(p,E,z);F!==null&&C===0&&(gt.updateMultisampleRenderTarget(F),gt.updateRenderTargetMipmap(F)),E.isScene===!0&&E.onAfterRender(x,E,z),xt.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(u=w[w.length-1],qt===!0&&O.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,I.pop(),I.length>0?p=I[I.length-1]:p=null};function _o(E,z,tt,et){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Qt.intersectsSprite(E)){et&&P.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ct);let At=H.update(E),Pt=E.material;Pt.visible&&p.push(E,At,Pt,tt,P.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Qt.intersectsObject(E))){let At=H.update(E),Pt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),P.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),P.copy(At.boundingSphere.center)),P.applyMatrix4(E.matrixWorld).applyMatrix4(ct)),Array.isArray(Pt)){let Rt=At.groups;for(let Vt=0,kt=Rt.length;Vt<kt;Vt++){let Dt=Rt[Vt],Zt=Pt[Dt.materialIndex];Zt&&Zt.visible&&p.push(E,At,Zt,tt,P.z,Dt)}}else Pt.visible&&p.push(E,At,Pt,tt,P.z,null)}}let bt=E.children;for(let At=0,Pt=bt.length;At<Pt;At++)_o(bt[At],z,tt,et)}function ka(E,z,tt,et){let q=E.opaque,bt=E.transmissive,At=E.transparent;u.setupLightsView(tt),qt===!0&&O.setGlobalState(x.clippingPlanes,tt),et&&ot.viewport(N.copy(et)),q.length>0&&ws(q,z,tt),bt.length>0&&ws(bt,z,tt),At.length>0&&ws(At,z,tt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ga(E,z,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[et.id]===void 0&&(u.state.transmissionRenderTarget[et.id]=new tn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Pi:Ke,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let bt=u.state.transmissionRenderTarget[et.id],At=et.viewport||N;bt.setSize(At.z*x.transmissionResolutionScale,At.w*x.transmissionResolutionScale);let Pt=x.getRenderTarget(),Rt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(bt),x.getClearColor(J),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),B&&rt.render(tt);let kt=x.toneMapping;x.toneMapping=vn;let Dt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),u.setupLightsView(et),qt===!0&&O.setGlobalState(x.clippingPlanes,et),ws(E,tt,et),gt.updateMultisampleRenderTarget(bt),gt.updateRenderTargetMipmap(bt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ne=0,ce=z.length;ne<ce;ne++){let re=z[ne],ie=re.object,Ot=re.geometry,ae=re.material,jt=re.group;if(ae.side===Ge&&ie.layers.test(et.layers)){let Re=ae.side;ae.side=Te,ae.needsUpdate=!0,Wa(ie,tt,et,Ot,ae,jt),ae.side=Re,ae.needsUpdate=!0,Zt=!0}}Zt===!0&&(gt.updateMultisampleRenderTarget(bt),gt.updateRenderTargetMipmap(bt))}x.setRenderTarget(Pt,Rt,Vt),x.setClearColor(J,Q),Dt!==void 0&&(et.viewport=Dt),x.toneMapping=kt}function ws(E,z,tt){let et=z.isScene===!0?z.overrideMaterial:null;for(let q=0,bt=E.length;q<bt;q++){let At=E[q],Pt=At.object,Rt=At.geometry,Vt=At.group,kt=At.material;kt.allowOverride===!0&&et!==null&&(kt=et),Pt.layers.test(tt.layers)&&Wa(Pt,z,tt,Rt,kt,Vt)}}function Wa(E,z,tt,et,q,bt){E.onBeforeRender(x,z,tt,et,q,bt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(x,z,tt,et,E,bt),q.transparent===!0&&q.side===Ge&&q.forceSinglePass===!1?(q.side=Te,q.needsUpdate=!0,x.renderBufferDirect(tt,z,et,q,E,bt),q.side=mn,q.needsUpdate=!0,x.renderBufferDirect(tt,z,et,q,E,bt),q.side=Ge):x.renderBufferDirect(tt,z,et,q,E,bt),E.onAfterRender(x,z,tt,et,q,bt)}function As(E,z,tt){z.isScene!==!0&&(z=L);let et=j.get(E),q=u.state.lights,bt=u.state.shadowsArray,At=q.state.version,Pt=st.getParameters(E,q.state,bt,z,tt),Rt=st.getProgramCacheKey(Pt),Vt=et.programs;et.environment=E.isMeshStandardMaterial?z.environment:null,et.fog=z.fog,et.envMap=(E.isMeshStandardMaterial?Ht:It).get(E.envMap||et.environment),et.envMapRotation=et.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",ht),Vt=new Map,et.programs=Vt);let kt=Vt.get(Rt);if(kt!==void 0){if(et.currentProgram===kt&&et.lightsStateVersion===At)return za(E,Pt),kt}else Pt.uniforms=st.getUniforms(E),E.onBeforeCompile(Pt,x),kt=st.acquireProgram(Pt,Rt),Vt.set(Rt,kt),et.uniforms=Pt.uniforms;let Dt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=O.uniform),za(E,Pt),et.needsLights=Kc(E),et.lightsStateVersion=At,et.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.directionalShadowMap.value=q.state.directionalShadowMap,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotShadowMap.value=q.state.spotShadowMap,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMap.value=q.state.pointShadowMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=kt,et.uniformsList=null,kt}function Ha(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Oi.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function za(E,z){let tt=j.get(E);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function Zc(E,z,tt,et,q){z.isScene!==!0&&(z=L),gt.resetTextureUnits();let bt=z.fog,At=et.isMeshStandardMaterial?z.environment:null,Pt=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Kn,Rt=(et.isMeshStandardMaterial?Ht:It).get(et.envMap||At),Vt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,kt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Dt=!!tt.morphAttributes.position,Zt=!!tt.morphAttributes.normal,ne=!!tt.morphAttributes.color,ce=vn;et.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ce=x.toneMapping);let re=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ie=re!==void 0?re.length:0,Ot=j.get(et),ae=u.state.lights;if(qt===!0&&(it===!0||E!==M)){let Me=E===M&&et.id===S;O.setState(et,E,Me)}let jt=!1;et.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ae.state.version||Ot.outputColorSpace!==Pt||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==Rt||et.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==O.numPlanes||Ot.numIntersection!==O.numIntersection)||Ot.vertexAlphas!==Vt||Ot.vertexTangents!==kt||Ot.morphTargets!==Dt||Ot.morphNormals!==Zt||Ot.morphColors!==ne||Ot.toneMapping!==ce||Ot.morphTargetsCount!==ie)&&(jt=!0):(jt=!0,Ot.__version=et.version);let Re=Ot.currentProgram;jt===!0&&(Re=As(et,z,q));let oi=!1,Ie=!1,ki=!1,le=Re.getUniforms(),Be=Ot.uniforms;if(ot.useProgram(Re.program)&&(oi=!0,Ie=!0,ki=!0),et.id!==S&&(S=et.id,Ie=!0),oi||M!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(T,"projectionMatrix",E.projectionMatrix),le.setValue(T,"viewMatrix",E.matrixWorldInverse);let Ee=le.map.cameraPosition;Ee!==void 0&&Ee.setValue(T,_.setFromMatrixPosition(E.matrixWorld)),pt.logarithmicDepthBuffer&&le.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&le.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ie=!0,ki=!0)}if(q.isSkinnedMesh){le.setOptional(T,q,"bindMatrix"),le.setOptional(T,q,"bindMatrixInverse");let Me=q.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),le.setValue(T,"boneTexture",Me.boneTexture,gt))}q.isBatchedMesh&&(le.setOptional(T,q,"batchingTexture"),le.setValue(T,"batchingTexture",q._matricesTexture,gt),le.setOptional(T,q,"batchingIdTexture"),le.setValue(T,"batchingIdTexture",q._indirectTexture,gt),le.setOptional(T,q,"batchingColorTexture"),q._colorsTexture!==null&&le.setValue(T,"batchingColorTexture",q._colorsTexture,gt));let Ve=tt.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&$.update(q,tt,Re),(Ie||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,le.setValue(T,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Be.envMap.value=Rt,Be.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&z.environment!==null&&(Be.envMapIntensity.value=z.environmentIntensity),Ie&&(le.setValue(T,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Jc(Be,ki),bt&&et.fog===!0&&nt.refreshFogUniforms(Be,bt),nt.refreshMaterialUniforms(Be,et,Y,X,u.state.transmissionRenderTarget[E.id]),Oi.upload(T,Ha(Ot),Be,gt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Oi.upload(T,Ha(Ot),Be,gt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&le.setValue(T,"center",q.center),le.setValue(T,"modelViewMatrix",q.modelViewMatrix),le.setValue(T,"normalMatrix",q.normalMatrix),le.setValue(T,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Me=et.uniformsGroups;for(let Ee=0,vo=Me.length;Ee<vo;Ee++){let Gn=Me[Ee];Ft.update(Gn,Re),Ft.bind(Gn,Re)}}return Re}function Jc(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Kc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,tt){let et=j.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),j.get(E.texture).__webglTexture=z,j.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let tt=j.get(E);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0};let jc=T.createFramebuffer();this.setRenderTarget=function(E,z=0,tt=0){F=E,A=z,C=tt;let et=!0,q=null,bt=!1,At=!1;if(E){let Rt=j.get(E);if(Rt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(T.FRAMEBUFFER,null),et=!1;else if(Rt.__webglFramebuffer===void 0)gt.setupRenderTarget(E);else if(Rt.__hasExternalTextures)gt.rebindTextures(E,j.get(E.texture).__webglTexture,j.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(Rt.__boundDepthTexture!==Dt){if(Dt!==null&&j.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(At=!0);let kt=j.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?q=kt[z][tt]:q=kt[z],bt=!0):E.samples>0&&gt.useMultisampledRTT(E)===!1?q=j.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?q=kt[tt]:q=kt,N.copy(E.viewport),k.copy(E.scissor),Z=E.scissorTest}else N.copy(St).multiplyScalar(Y).floor(),k.copy(Lt).multiplyScalar(Y).floor(),Z=Bt;if(tt!==0&&(q=jc),ot.bindFramebuffer(T.FRAMEBUFFER,q)&&et&&ot.drawBuffers(E,q),ot.viewport(N),ot.scissor(k),ot.setScissorTest(Z),bt){let Rt=j.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+z,Rt.__webglTexture,tt)}else if(At){let Rt=z;for(let Vt=0;Vt<E.textures.length;Vt++){let kt=j.get(E.textures[Vt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Vt,kt.__webglTexture,tt,Rt)}}else if(E!==null&&tt!==0){let Rt=j.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,tt)}S=-1},this.readRenderTargetPixels=function(E,z,tt,et,q,bt,At,Pt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=j.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){ot.bindFramebuffer(T.FRAMEBUFFER,Rt);try{let Vt=E.textures[Pt],kt=Vt.format,Dt=Vt.type;if(!pt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-et&&tt>=0&&tt<=E.height-q&&(E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(z,tt,et,q,Et.convert(kt),Et.convert(Dt),bt))}finally{let Vt=F!==null?j.get(F).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,z,tt,et,q,bt,At,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=j.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt)if(z>=0&&z<=E.width-et&&tt>=0&&tt<=E.height-q){ot.bindFramebuffer(T.FRAMEBUFFER,Rt);let Vt=E.textures[Pt],kt=Vt.format,Dt=Vt.type;if(!pt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.bufferData(T.PIXEL_PACK_BUFFER,bt.byteLength,T.STREAM_READ),E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(z,tt,et,q,Et.convert(kt),Et.convert(Dt),0);let ne=F!==null?j.get(F).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,ne);let ce=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await uc(T,ce,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,bt),T.deleteBuffer(Zt),T.deleteSync(ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,tt=0){let et=Math.pow(2,-tt),q=Math.floor(E.image.width*et),bt=Math.floor(E.image.height*et),At=z!==null?z.x:0,Pt=z!==null?z.y:0;gt.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,tt,0,0,At,Pt,q,bt),ot.unbindTexture()};let Qc=T.createFramebuffer(),$c=T.createFramebuffer();this.copyTextureToTexture=function(E,z,tt=null,et=null,q=0,bt=null){bt===null&&(q!==0?(Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let At,Pt,Rt,Vt,kt,Dt,Zt,ne,ce,re=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(tt!==null)At=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Rt=tt.isBox3?tt.max.z-tt.min.z:1,Vt=tt.min.x,kt=tt.min.y,Dt=tt.isBox3?tt.min.z:0;else{let Ve=Math.pow(2,-q);At=Math.floor(re.width*Ve),Pt=Math.floor(re.height*Ve),E.isDataArrayTexture?Rt=re.depth:E.isData3DTexture?Rt=Math.floor(re.depth*Ve):Rt=1,Vt=0,kt=0,Dt=0}et!==null?(Zt=et.x,ne=et.y,ce=et.z):(Zt=0,ne=0,ce=0);let ie=Et.convert(z.format),Ot=Et.convert(z.type),ae;z.isData3DTexture?(gt.setTexture3D(z,0),ae=T.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(gt.setTexture2DArray(z,0),ae=T.TEXTURE_2D_ARRAY):(gt.setTexture2D(z,0),ae=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,z.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,z.unpackAlignment);let jt=T.getParameter(T.UNPACK_ROW_LENGTH),Re=T.getParameter(T.UNPACK_IMAGE_HEIGHT),oi=T.getParameter(T.UNPACK_SKIP_PIXELS),Ie=T.getParameter(T.UNPACK_SKIP_ROWS),ki=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Vt),T.pixelStorei(T.UNPACK_SKIP_ROWS,kt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Dt);let le=E.isDataArrayTexture||E.isData3DTexture,Be=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ve=j.get(E),Me=j.get(z),Ee=j.get(Ve.__renderTarget),vo=j.get(Me.__renderTarget);ot.bindFramebuffer(T.READ_FRAMEBUFFER,Ee.__webglFramebuffer),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,vo.__webglFramebuffer);for(let Gn=0;Gn<Rt;Gn++)le&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,j.get(E).__webglTexture,q,Dt+Gn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,j.get(z).__webglTexture,bt,ce+Gn)),T.blitFramebuffer(Vt,kt,At,Pt,Zt,ne,At,Pt,T.DEPTH_BUFFER_BIT,T.NEAREST);ot.bindFramebuffer(T.READ_FRAMEBUFFER,null),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||j.has(E)){let Ve=j.get(E),Me=j.get(z);ot.bindFramebuffer(T.READ_FRAMEBUFFER,Qc),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,$c);for(let Ee=0;Ee<Rt;Ee++)le?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ve.__webglTexture,q,Dt+Ee):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ve.__webglTexture,q),Be?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.__webglTexture,bt,ce+Ee):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,bt),q!==0?T.blitFramebuffer(Vt,kt,At,Pt,Zt,ne,At,Pt,T.COLOR_BUFFER_BIT,T.NEAREST):Be?T.copyTexSubImage3D(ae,bt,Zt,ne,ce+Ee,Vt,kt,At,Pt):T.copyTexSubImage2D(ae,bt,Zt,ne,Vt,kt,At,Pt);ot.bindFramebuffer(T.READ_FRAMEBUFFER,null),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Be?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(ae,bt,Zt,ne,ce,At,Pt,Rt,ie,Ot,re.data):z.isCompressedArrayTexture?T.compressedTexSubImage3D(ae,bt,Zt,ne,ce,At,Pt,Rt,ie,re.data):T.texSubImage3D(ae,bt,Zt,ne,ce,At,Pt,Rt,ie,Ot,re):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,bt,Zt,ne,At,Pt,ie,Ot,re.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,bt,Zt,ne,re.width,re.height,ie,re.data):T.texSubImage2D(T.TEXTURE_2D,bt,Zt,ne,At,Pt,ie,Ot,re);T.pixelStorei(T.UNPACK_ROW_LENGTH,jt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re),T.pixelStorei(T.UNPACK_SKIP_PIXELS,oi),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ki),bt===0&&z.generateMipmaps&&T.generateMipmap(ae),ot.unbindTexture()},this.initRenderTarget=function(E){j.get(E).__webglFramebuffer===void 0&&gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?gt.setTextureCube(E,0):E.isData3DTexture?gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?gt.setTexture2DArray(E,0):gt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){A=0,C=0,F=null,ot.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var on={u:31.96,v:5.25,width:3.52,depth:2.47},bn={u:30.12,v:5.58,half:2.75},an={height:4.18,edge:-6.8,lower:40.85,upper:38.12,descent:28.2,run:9.24},xo=i=>.075+.53*(1-i*i);var Hc={\u6CF0:"gFuBWoVWjE+OTZBLkEuTS5VMlUyXTphQmFCYUphUmFSXVZVWlVaRWY1bjVuMXItci1yKXYhdiF2FXoNeg16BXoBegF6AXIBbgFuFVodUjE+QS5VMlUyYUJhUmFSVVo1bjVuLXIhdiF2DXoBegF6AW4dUi1GMT5VMlUyYVI1bjVuIXYBegF6HVIhTiFOLUZVMlUyNW4BegF6IU5VMeLx4vHa5drl1sXSvcqxnq1+oX6hep12nXadcp12mXaVcpVylXKVcpFyjXKNdol2hXaFeoGCfYJ9in2ahZqFpomujbKNuo3Gka5xpm2iaaJpnmWeYZ5hml2eWZ5ZnlmiVaJVqlGuUZY1hi1+KX4peil6JXohdiF2HXYdfhWKEYoRkhWaGR1pCVUFUQVRDVEdXR1dLWU1bT1xRXVNgWWRbZl5oXmhhbGdyZ3Jrd258b35xf3KBcoFygnKDcoNzhHSFdIV1h3aJgIiBh4KEh3yHe4h6iHqKd4t2i3SKc4dwfG58dHx3fHd7eHl6eXp2fHV8dXx0enRzc2pxa21sbWxpbGZsZmxlbGZsZmxla2VqZWpmZ2hmaGZpZGxibmBtX2pdZlljV2JWYVVgVV9UX1ReU15SXlJeUl5RXlFeT19NYUxhS2FLYUtiS2RLZEtlTWZOZk5nUGhSaFJrVW5ZbllxXHNea1NrU2pTalNrUWxPbE9sTm1NbU1tTG9Lb0txSHRFdEV1RHdEd0R5RXpHekd7SXxQfFB8V3xdfWB/YYJjiWiMaY5qjmqPa5FtlGuWaZhommabZZ1koWGiYKNfo1+lXqddp12pXKtcq1ysXK5dtWC7Yb5ivmK/Yr9jv2O/Zb1mvWa7aLhps2uwbapxoHaed5x5kIqSiZaIloiZiJqJmombipuLm4ubjZqQmpCYkZSSlJKMkoOSgJN/k36UfpR9k3yTeJJ4k3mVgJmCmISYhJiGmIeZh5mImoibiJuHnYefh5+GoIWhhaGEoYKhgqGAoXygfKB8o3ykjKaOppKlkqWVppaolqiWqpWtla2UrpKvkq+Or4mvfq5+sn+0f7R+tn24fbh7unq8erx5vHi8eLx2uXSvcqxfqF2nXaddpl2mXaZdpVylXKVco12hXaFgn2ahb51rnGiaaJpnmGeWZ5ZolWuUa49ljV+KX4peiV6IXohdh2KEUmZHWkFUQVRHV01bT1xTYFdjV2NZZF5oXmhncm58b35ygXKDcoN0hXaJgIiChIZ9hn2HfIh6i3SHcIRsfG58d3l6eXp1fHRzc2ptbGZsZmxmbGVqZWpoZmxiaFtmWWJWYVVfVF5SXlJeUl5RXlFfTWFMYUxhS2RLZEtmTmhSaFJuWXNebFNrU2pTbE9tTW9Lb0t0RXdEd0R6R3xQfWCCY4ZliWiOapFtlGuYaJpmmmadZJ9ioWGjX6ddp12rXK5dtWC+Yr9jv2O9Zrhps2uqcaN0kIqWiJqJmombi5qQmpCUkoOSgJN+lHyTgJmEmIeZh5mIm4efh5+FoYKhjKaSpZaolqiVrZKvkq+Jr4Oufq5/tH24fbh6vHi8cqxdp12mXaZcpV2hXaFmoWujb51ommeWZ5ZrlGyUa49fil6IXohihGaGUmZBVE1bTVtPXFdjV2NeaG58bnxvfnKDgIiGfYh6fGh8bnl6eXp0c3RsdGpzamZsZmxlamxiYlZhVV5SXlJeUWFMYUxkS2hSaFJoUnNebVNsU2pTalNsT29Lb0t3RHxQfWCGZYlolGuaZp9in2KhYaddp12uXbFfs1+1YL9jv2O4abVqjoqQipqJmomakIOSg5KAk3yTfZmAmYeZh5mHn4KhiKaMppaolqiSr4Oufq59uHi8cqxdpl2hXaFro2yjcJ5vnWeWa49eiGaGWnBSZk1bTVtXY258bnxyg3aJgIiIeot2fGh5enRsdGpmbGxiaFtiVl5SXlJhTGhSaFJzXnNfbVNqU29Lb0t8UHxdfWCJaJFtlGufYqddp12xX7Nfs1+/Y7VqjIuOipqJmomDknyTfZmHmYKhhaaIppaolqiDrn6ufq54vHSvc61yrF2hXaFso3GkcJ5nlmyUa49mhmeGXHNacE1bTVtufHaJfWZ8aHRsdGpsYm5hal1oW15SXlJoUnNfb1NtU29Lb0t8XXxgfWCRbZFtkm2Ua6ddp12zX7VqjIuaiXyTe5l9mYKhhaaWqH6ufq50r3Stc61doXGkcJ5slGyUa49nhmeGX3Zcc01bTVt2iXaKfWZ0bHRqdGpuYW5gal1eUnNfclRvU29Lkm2nXbVqiouMi3yTe5l7mYKhgaaFpn6ufq50rXOtc61xpHGhcJ5slGyTa49nhmeGX3ZNW3aKfWZ0am5gbmBqXXNfc1RyVG9LkW2SbbVqiYuKi3yTe5mCoXygfqWBpn6ufq5zrXGhcJ5sk2ySa49nhmeFYnxfdnaKfWZuYG5gbmBuYHNfc1VzVG9LkW21arNriIqJi3yTeph7mXygfaV+pX6ufq5xoXCfa49nhWaEY39ifHaKfWZuYHNfc1VvS3xgkW2za6N0ioeIinyTepd6mHygfKR9pX6ufq5wn3CeZYFjf3aKfmZ9ZnNfdFdzVXxgkW2jdKB2kYKKh3yTeZV6l3ygfKR+rnCeZoNlgXaKfmZzX3RfdFp0V3xgfWCRbaB2l3yRgnyTeZV8oHykfKRwnmySZoRmg3aKfmZ0X3RedFx0WnxgfWCgdpx5l3x8k3uSeZV8pGySa49mhHaKfmZ0XnRcdFx8YH1gfWCceZd8l3x7knqReJJ5lWySbJJrj3aKgWl+ZnRcdFx9YJd8l3x6kXmReJJ4kmySbJJ2iniLgWl0XJd8l3x5kXiSeJJskniLhGyBaZd8eJJ4i3uLi3SEbJd8eJJ7i32LjHWLdJd8eJJ9i36Li3aMdZd8l3x4kn6Li3aLdpd8l3x+i3+KgIiLdpd8l3x/in+Jf4mAiJd8",\u7F8A:"fLt6une4b7Zut2y3bLdrtmu2bLZrtmu0a7RssG2tba1uq26qbqpvqW+pb6lwqHCncKdxp3KocqhzqHSodKh2qXireKt5rHuve697snu0fLV8tny3fbl9un26fbp9u3y7b7Zst2u2bLZrtG2tba1uqm+pb6lwp3Kocqh0qHireKt7r3u0fLV8t325fbl9uny7crZvtmu2bLZtrW+pb6lyqHire7R8tX25fbl8u3e4crZrtmy2bLZvqXire7R9uXe4crZstnireKt7tHe4dbdytnireKt3uHW3eqV2pGuia6JkoGOfY59in2GdYZ1inGKcYpxjnGObY5tkmmaYZphmmGeYd5FzkHCPcI9ujm2ObY5tjWyMbIxsi2yLbIttim6KcIlxiHKIcohzh3OHdYh3iXqJeol6hHqAeX12fW18bXxfeVh3WHdUdlN2U3ZSdFFyUXJTcVVvVW9XblltWW1abV1uZ3Fqcmtya3JtcnZ0eXF5aXlceVx6T3tFe0V8QX1BfUF+Qn9Cf0KARIBFgEaBR4NMg0yFUoZZhlmHXodjh2OHaod1pnSnc6hzqHOqc610rXSuda92r3aveK96r3que618rXyrfal/qX+ngKWApYCjgKCAiouLioyKjIqNio6LkYuUjJaMloyWjZaOlo6WkJWSlZKTlJKUkpSPlYyVh5WHmYech5yHnoaeiZ+Tn5efl5+aoJygnKScp5iomKiVqZSojaeIp4Wng6iIqouskbCSsJOwlrOXs5i0mLSZtpq5mrmaupm8mbyWvZS/lL+Tv5K/kr+RvpG9eqVromOfY59hnWKcYpxjm2aYZphnmGmZd5Fwj22ObY5sjGyLbItuinCJcIlyiHOHeol6gHp+eX1tfFh3WHdTdlFyUXJVb1ltWW1dbl5vZ3FrcnZ0eXF5XHtFe0V9QX9Cf0KARYBFgEaDTIZZhlmHY4d1pnSoc610rXSvdq96r3qtfKl/qX+lgKCAiouMio6LjouRi5aMloyWjpWSlZKSlIyVh5WHnIaeiZ+Xn5ygnKCcpJiomKiUqJKokqiNp4Wng6iLrIytkbCTsJSylrOYtJq5mrmZvJS/lL+Sv5G9fKV6pWOfY59inGaYZphpmWyae5J3kW2ObY5si3CJcIlzh3SIeX1Yd1FyUXJZbV5veXF7RX9Cf0KARYBGgEaGWYd1o3SmdK10rXSveql/qX+ggJqAiIuKi46LjouWjJWSlZKMlYeVh5WGnoaeiZ+coJiomKiSqIWnjq+RsJSylLKWs5q5mrmUv5G9fKVjn2aYe5JtjnCJcIl0iHWIUXJeb19veXR5cX9Cf0KARod1n3WjdK10rXSpf5qAiIuOi5WShp6Jn5iojq+Uspq5mrmRvZC8fKVmmGyae5JwiXWIeX1Rcl9veXR/Qod1n3WtdJqAh4uIi5WShp6YqIWnjK2Or5q5mrmQvIy2fKVsmnGce5J1iHqJeX1fb2JwdnR5dId1l3WfdZqAh4uVkoeVh5WGnoWng6iMrZq5mrmMtoavgKh8pXGce5J6iXp+en55fWJwj3aXdZqAh4uHlYWngqeDqJq5mrmGr4CogKhxnHaden5icGdxinaPdpqAh4WHi4WngqeauYCogKh2nXqden5ncXZ0h3WKdpqAhn6HhYWng6eCp4CogKh6nXucen52dId1h3WagJV/hn6Fp4Ong6eAqHuce5J6fod1h3WVf45/hn6Dp4Ong6d7nHuXe5d7kod1h3WOf4Z+hn6Dp3uXe5eHdYZ+",\u4F5B:"jZqYm5mdm6Ccn52fmZqYm42ah5aGl36ZdpF0kXOSc5JykXGPcY9xjnCMboFse3WBeIt4i3qLfol+hoeJh4iHiX6GeYJ2gHWAdYB2gHWBdYFse2p1anVqcGtva29sbm1vbW9ucXF0cmVxY29gb2BuXm1dbV1uXW9db11wXXJecl51YHpkemR9aIBrgGuBboNyg3KFdYV3hXmGe4Z8jIKMZZd2l3aYd5h6mHyZgZmDl3WXdoxljGWMUoxJjEmNRY9Cj0KRQZFDkkSTRpZQllCXYpdrn2WgYqFgoWCiYKRfpF+mYKlhqWGrY6xkrWauZq9nr2ewabFqsWqxa7FtsnGzc7N1tHi1ebV6tnu2freAt4C3gbaDtoO1hbGHsYesiaWKpYqei5qLmZKdkqGSoZKjk6STpJOkk6WUpZSmlaiXqJepmqqdqp2rnqygrKCtoq2jraOspKylrKWrpqioqKilqaCqoKqcqpiqmbWZtZm3mbeZuZe7l7uUvpO/k7+Sv5G+kb6PvI66jrqNto2wjamMqYqpiqmJqYiohquGrYWwhbCDtIK1grWBs3+vf69+qX6mfqZ7pXijeKN2oXWgdaB1nnWcdZx3mnmYeZh8mX2Zfpp+mYaXjZyNmpmdmpqZmo2ah5Z+mX6WdpFzknGPcY9wjHCKcIpugXWBd4t4i3qLfox+iYeJiIiHiH6GdYB1gWp1anVrb21vdmxyZW9gb2BtXW9db11yXnpkemSAa4Nyg3KFd4V5hXmGfId+jIKXdph6mHSXdYxljGWMSY9Cj0KRQ5JEkkSWUJdrn2WhYKRfpF+pYaxkrGWtZq9nr2exarFtsnCycbN1tHe0eLV6tXq2e7eAt4C2g7GHsYelipqLmZKhkqSTpZSol6qdqp2soK2jraOspaioqKigqpiqmLOZtZm3mbeXu5O/k7+Rvo66jrqNsI2pjamKqYioh6mGq4WwhbCCtX+vfqZ4o3WgdaB1nHmYfpqGl4eajZyNnJmdmpqNmo2XiJaHln6We5J2kXGPcY9winWBd4t6i3uMfox+jIeJioiIiH6GeYJ1gGp1anVtb3F0dmxvYG9db116ZINyg3KFeYd+jIKYeph8mXSYdIxljGWPQpJEkkSXa5dunWmfZaRfpF+sZKxlrGWvZ7FtsnCzdbR3tHe1ereAt4Cxh5qLmZKkk6WUpZSqna2jraOoqJiqmLOZt5O/k7+Ouo2ph6mFsH+vfqZ1oHmYfpqHmoedjZ2NnJmdm5qamo2XiJZ+ln6TcY91gXWDd4t7jH2MfoyHiYeMioh+hn2EfIN5gmp1anVxdHN2eW92bG9db12Dcod+jIKYfJmDmnOZdIxljGWSRJdunWmkX6xlrGWxbbJwtHe3gJqLmZKllK2jmK+Ys5O/h6mHqX+vfqZ5mH2ZfZl+moedjZ6NnZmdm5qNl4qWipaIln6TcY91g3aIfoyHjIeOioh9hHyDfINqdXN2eW9vXYd+mnOMZZdummydaaxlrGWycLR3mKqYr5O/h6iHqX+vfqZ9mYedjZ6Nnpmdm5qKln6TcY92iHeKfYx+jIeOjYmKiHyDfINzdnd4enF5b4d+nnKac5dumG6abKxlmKqTv42ph6h/r36mfqaHnYqejZ6ZnZmfm5p+k3uScY93ineLfYyHjoiPjYl8g3d4enN6cYd+oXKecpdul26YbqxlraOYqo2piKiHqH6mfqaKnoyejZ6Nnpmfe5Jxj3eLfYyIj4mQjYl3eHx7fHl6c4d+onKhcpdul26sZbR3raONqYioiKh+poyejZ6Zn5mfm5p7kneLd4t9jImQjYl8e3x5fHmHfod/onKXbrR3raOIqIyejJ6NnpmfnZqbmneLd4uJkIqQjYl8eYd/o3OicrR3jJ6Zn5qgnZp3i4qQjYmHf4iApHajc7R3raOMnpqgnZqKkIyRjYmIgImBpXqkdrR3raOaoJugnZqMkYyRjYmJgYqBpX6lerR3raOboJ2fnZqMkY2QjYmKgYyCpYGlfrR3raOdn56fnZqNkI2NjYmMgpmDpYKlgbR3raOen56dnZudmo2NjY2NiZmDpYKlgrR3raOenZ2cjY2Zg56DpYK0d5qLraOdnJ2bjY2eg6KDpIOlgpqLmZKto52bjY2ig6SDpIOai5mLmZKdm42NjY2kg5mLmY6Zko2NjY2Zi5mMmYyZjo2NY1NkVGVVZVVmVmZXZldmWGZaZXVmd2Z7Z4FohmmIaYhoi2eOZ45mkGWRZZFjkWGQYZBgj2CMYIxfh150XGRbYlpgWmBbXltdW11bW1xYXFhfVWFTYVNiU2NTY1NlVWZXZldmWmVcZXVme2eBZ4FpiGeOZ45lkWGQYZBgjF50XGRaYFtdW11cWGFTYVNjU2ZXZXVngWeOZ45hkF50XGhcZFtdW11hU2ZXZXJldWeOZ45edFxoXGhbXWZXZXJnjlxoXGhmV2VcZWllclxoXGhlXGVfZV9laVxoSntJekt6S3pNe1F/UX9WhVuLW4tdj16QXpBfkWCTYJNilmOYY5hjmWWbaqRrpm6pbqlvrHCtcK1wrnCwcLBvsW20bbRqtmm3abdot2a1ZrVltGWyY61gp1+kX6Ndn1ubW5tbmVqZWplamFmXWJVYlFeUUYlPhU2CTYJLfkp7SntLelF/UX9bi16QXpBgk2OYY5hlm2ihaaNqpG6pbqlwrXCwcLBttGm3abdmtWWyY61fpF+jX6Nbm1qZWplZl1mWWZVYlVeUUYlNgkp7SntRf16QY5hooWmjaaNuqXCwcLBpt2WyWplZllmVWZVXlFaRVpFRiUp7SntekGOYY5hpo3CwcLBlsmSvWZVWkUp7SntjmHCwcLBkr2OtWZVKe3CwcLBjrV+jWplZlXCwcLBfo1qZ",\u7F18:"d2pyY25fbFxrXGtba1trWmtZa1lrWW1ZbVlwXHNfdmJ7Z4BsgGyEcIVzhXOFdIR1hHWDdoN2g3aCdoF1gXV/dH1yd2puX2xcbFxrW2tZa1ltWXNfc192YoBsgGyFc4R1hHWDdoF1gXV9cntud2psXGtZa1lzX4BsgGyEdYF1e253amtZa1mAbIF1gXV7bmtZW7dZtFOrTqRKoEidRptEmUOYQ5hDl0OWQ5ZClUGUQZRBkUGOQY5Ci0OKQ4pDikSJRIlFiUiKSIpKi0yMS39Lf0p+Sn5Ie0d5R3lHeEd3R3dHdEhxSHFJb0puSm5MbU5uTm5QblJvW3Rkdmh3aHdqeWt7a3tsfmyBbINwhHGFcYVzhnSHe396fnd7b3JrbmpsaWtna2ZrZGpiaVhmWGZPYkdeR15EXENaQ1pCWUJYQlhCVkRVRFVGVEpSSlJNU1FXVlpcXmFiY2NlZGdmb213cX93iXGHb4VthW2Da4Joc1VyVHBScFJvUG5Pbk9uT25Obk5uTnBPdlSAXIVghWCKZoprfk16TX1JfUmARoFEgkOCQoNCg0KFQYdCh0KKQoxDjEONRI5FjkWORY9Fj0WQRpJHkkeSSJVMlUyXTphRmFGYVZhamFqYXphgm2KeX6Nco1yoWaxXrFewVrRYt1m5Wrtbu1u9XL9ev16/X75gvmC9YLtgumG4YrRjl3WZdpt4m3ifeqJ9on2if6N/o3+jf6SApICmgqeFp4WohqaHpoejiaCKoIqfi52IkHqOe4x9jH2Kfoh/iIGKg4uFi4WMhoyIjIiKiomLqYyui7GLsYuyjLSOtI62kLaStpK2k7WVtZWzlrCWsJaqlp2VnZWTlY2Vi5eMmYyajJqMm4uckaOUpZamlqaYqJqrmqubrJqtmq2Zr5ewl7CVsZOyk7KRso6zjrOLsomvia+KrYushKGBoX+hf6F9oXuge6B7nX2Zf5V/lYCVfpF1j3GOcY5ujWyMbIxqjGmMaYxoimeIZ4hmh2eFZ4VohGiEaINng2SDWIRdimCOZJNmlmeYaptrnG2eb6FwonGkcaRypXGncadwqm+tb61urmytbK1pqWalZqVlpGSjX5xcnVmdWZ1WnFKbUp1XomGtYa1ksmOzY7NitWC2YLZfuF64XrhduFu3U6tOpEidRptDmEOWQ5ZBlEGOQY5DikSJRIlIikyMS39Kfkd5R3lHd0hxSHFKbk5uTm5Sb1NwW3Rod2t7a3tsgWuCbINxhXSHfYJ7f3d7dHdvcmpsamxpa2ZrZGpYZkdeR15DWkJYQlhEVUpSUVdWWmFiY2NnZmloa2pvbX93iXGFbYJodVhzVXBScFJuT25Obk5wT3JRdlSFYIprgk1+TX1JfUmBRIJDgkODQodCh0KMQ45FjkWPRZJHkkeVTJhRmFGYWphgm2KjXKxXrFe0WLdZt1m7W79ev16+YLtgu2C6YbRjl3WbeKJ9o3+kgKeFp4Wmh6CKoIqdiJeCkHqMfYh/iIGLhYyIqYyxi7SOtI62krWVtZWwlp2VnZWNlYyUi5eMmouckaOWppqrmquarZewl7CTso6zjrOJr4ushaGEoX+hf6F7oH2Zf5d/lYCVfpFxjmyMbIxpjGeIZ4hnhWiEaINkg16BVoFYhGCOYZFkk2eYaZpqm22eb6FxpHGncadvrWytbK1mpWSjX5xZnVKbUp1hrWOzY7Ngtl64Xrhbt1OrSJ1Gm0OWQ5ZBjkSJRIlMjE6NTIBLf0d5R3lIcU5uTm5TcFVyVXJbdGt7fYJ3e3R3dHdqbGpsamxma2RqZGpHXkJYQlhKUlFXUVdhYmNjY2NpaGtqa2p/d4F4iXGCaIBldVhwUm5Obk5yUXZUdlSKa4pshk6CTX1JfUmCQ4dCh0KORZJHkkeYUZhgm2KsV7dZt1m/Xrtgu2C0Y6Vol3WifaN/o3+nhaCKoIqXgpN8h4CIgYyIo42pjLSOtI61lZ2Vi5WLl4ucjJ+Ro5qrmquXsI6zjrOLrIurhaF/oX2Zf5eAlYCUgZJ+kWyMbIxniGiEaINegVeAVoFgjmGRYZFnmGmaaZptnm+hb6Fxp2ytbK1ko2KgUp1js164XrhTq0idSJ1DlkSJRIlOjVGOToNMgEd5R3lOblVyVXJre2uCamxkakJYQlhRV2NjeV11WG5Obk52VIpshk59SYdCh0KSR5hgmWObYrdZt1m7YKVol3Wjf6CKoIqTfJF6h4CMiImLmI6jjbSOtI6dlYyUi5WLnIudjJ+aq46zjrOLq4uqhqGFoX2ZfZl/l4CUgZJsjGiEaZpvoWytbK1ioGGeUZtSnV64XrhInUSJToNHeVVyamxCWGNjfmJ5XW5Obk6KbIptiFCGTodCh0KYYJhhmWO3WaVolnSXdaCKh4CJi4mMmI60joyUi5WLlYudi56Mn46zhqF9mYCUg5OBkmiEYZFpmmytUZteuESJUohOg1VydHdqbGNjfmJuTopti1OIUIdCh0KYYZljmWOlaJtvlnSgipF6jY2YjoyUi5WLnYuei56Lno6zh6OGoYCUg5NohGmDVoFhkWytUptRm0SJdHdjY2tqgGV+YoptjFeLU4dCh0KZY5tvlnOWdJF6iYyNjYyUi56Os4uqiqiHo4CUVYBWgWytX5xSm0SJfYJ0d2tqiXGAZYptjFeHQptvlnKWc5F6iYyMlIuVi56LqoqoiqiAlIGUVYBsrWGeYJ1fnESJfYJraoF4inKJcYptjFyMV5tvlnKRepB6iYyLlYuei56KqIGUVYBhnmCdYJ1EiVGOgIZ9goF4inKKbYpujWGMXJtvlnKQeoh/h4CJjIuei56BlIOTYJ1RjlSPgomAhoF4inKKbopujWWNYZtvlnKIf4eAh4CLnoOTYJ1Uj1aPgouCiYF4inKKboxsjGyNZZtvmHGWcoeAh4CDk4OTYJ1Wj1aPgouBeIJ5inKMbJtvVYBgnVaPgouCeYN5iXOKcptvVYBWj1WNgouDeYV4iHWJc5tvVYBVjVKIgouFeIZ3hneIdZtvVYBSiFVyhnebb5hxV4BVgFVyhneYcYeAaINXgFVygouGd4eAaYNog1VygouHgIOTaYNVcmuCgYuCi4OTaYNrgmyDfYqBi4OTg5Npg2yDeIh9ioOTg5Nsg3SHdoh4iIOTg5N0h3aIhbuAtnuue652pnSidKJzoHOfc590oHikf6uDroeyh7KLt4y5jLmMuoq8iryIvoe/h7+GvoW7hbt7rnSidKJzn3ikfKh/q4eyh7KMuYq8iryHv4W7hbt0onikfKiHsoq8iryFu3ikeKR8qIq8",\u8FCE:"Ua1RrFCsUKxQq1CpUKlUo1agVqBWn1eeV55YnVucW5xdnGCcYJxhoGKkYqRipmGoYahfqlytXK1XrVStVK1SrVGtUa1QrFCpVqBXnlucW5xgnGKkYqRhqFytXK1UrVGtUa1QqVagVqBbnGKkYqRcrVGtUa1WoGKkiouUjJSSlJKUlpSYmpudm56blIaUjIqLimmJX4ldiV2KWopYe1p1XG9dY2ZiZ2JnX2pebF5tXW1dbl1wXXBbc1l4Wn5bhFyJXIlcjFuOW45aj1mPV5BWkVaRVpFTkE+MSohHhkaFRoVEg0KBQoFBgEJ/Qn9EfUZ7RntHe0h7SHtKfUx/UYJRflJzUnNWaVdnVl9VX1NeU15QW05aTlpJVkZSRlJFTkVNRk1HS0pJSklNTE9OUE9RUFFRZVV9TI9IlEeZRqNFo0WqRaxFrEWtRa5Gt066UL5SvlK/U75UvlS8VblWuVazVq5WlFuUXJVglWCVapR0l3SYc5hymHKZcZtxm3GdcqB0oHSid6Z7pnuofql/qYCqgquDq4OrhqyJrYqti66Nr5Cwk7CVsJWwlrCYsJiumqOgo6CUn5Gejp6Mnoudi52KnYqbdJRzmnKdcaB0oXmkgKqBq4GrgqyDrYevh6+JsYiziLOFt4K7gruAu4C6frd8tHyze7J5sHeud652rHasdat1q3SqbaJroGqfap9qnWqbaptqmGuWboBse2t3a3dsdW10cHFxb3Jvcm9zb3RwdHB2c3h2eHZ6eXt7foCAg4GFgoiDiYOKhIqEi4WMhYyGjoeQipOKkYqLiouUkpSYlIGUhoqLimmJXYpYY2VjZmJnYWhfal5tXW1dcFl4WXhaflyJXIlbjlmPWI9XkFaRVpFPjEqISohGhUKBQoFCf0Z7RntIe0x/UYJSc1dnVl9TXk5aTlpGUkVNRk1KSU9OT05QT1FRZVWPSJRHlEejRaxFrEWuRrBIt06+Ur5UvlS5Vq5Wk1mUW5Vgl3SYcptxm3GgdKZ7pnupf6mAqYCrg6yJrImtiq6Nr5CwlbCYsJijoJGekZ6Onoudi52Km4qZdot0lHKdcaB5pH6pf6qAqoGrgqyHr4iziLOCu4C6gLp+t3yze7J3rnasdqx1q3SqbaJqn2qbaptrlmyRboBrd210bnNwcXJvcm90cHh2eHZ7e3x9fH1+gIGFgYaCiIOKhIqFjIeQipOKi5SYlH+UgYqLioGKaYpYZmJjZWJnYWhebV1tWXhciVmPWI9WkUqISohCgUZ7RntMf0+BUYJXZ1dlV2BWX05aTlpFTUZNRk1GTU9OT05RUVJSZVWUR6xFrEWwSLNKtEy3Tr5UvlSuVqtWkleTWZVgl3WXdJtxm3Gme6mArImuja+QkZ6LnYqZdotynXGfcaB+qX+qf6qBq4KsgqyIs4C6fLN7snasdqx0qnSpcKRtomqbboJugG10bnNyb3h2fH2BhYGGgYaDioSKipOKk5SYlX6Uf4qLZmJiZ2FoWXhZj1iPWI9KiEZ7RntPgVGCUYJXZVhkV2BOWkZNRk1PTlJSXVZlVaxFrEWzSrRMtEy+VKtWkleVYJR0lnaXdZtxm3GpgKyJrImvkLCYkZ6KmYmYdotxn3Ggf6qCrIC6dqx0qXKncqdwpGqbboJtdG5zbnN4dnx9gYaEioeQiZOKk5SYlX6Ki4qBWI9Ge1GCV2BXYEZNRk1SUlNTXVasRbRMtEyrVqhVkleUdJV4lneWdptxm3GsibCYkZ6JmIiWcaB/qoC6dqxyp2qbboJuc3x9iZOUmJSZln6VfoqBWXhYj1GCV2BGTVNTtEyoVZ5VlnebcbCYkZ6IloWTcaBxoIC6fLN2rGqbbodugnx9iZOUmZSZln6KgYpYXW1ZeFGCWGFXYFNTXVa0TJ5VkZ6Fk4GPcaCAunyzbJFuh3x9iZOUmZWaln6KWIpXXW1RglhkWGFYYVNTXVaeVZVWcaB8s2qbaptskXx9YWhdbVhkWGFTU1VUXVaVVpJWdotxoGqbZmJhaFhkWGFVVFhWXVaSVpJXd4h2i2qbaGBmYlhkWGFYVl1Wd4hqm3x9aV9oYFhkWGJYYV1WeYl3iHx9bF5pX1hkWGNYYl1WfIt5iXx9bF5YZFhjgY98i3x9b11sXlhjgY98fYGGe1pvXVhjgY+BhoeQf1l7WlhjgY+HkIiSf1lYY11WkZ6Bj4iShVd/WV1WkZ6IkomTiVeFV11WkZ6Jk5WaiVddVpJXkZ6VmpeaileJV5JXkZ6XmpqbileSV5V4kZ6am56bln6KV5V4sJiRnp6bmX6WfpV4sJiem5+bmn6ZfpV4sJifm6Gbm36afpV4sJihm6Kam36VeJV4sJiimqKam36VeJZ3sJiimqKZm36Wd7CYsJiimaKXm4CbfrCYsJiil6GPnYObgLCYsJihj6CKn4edg7CYsJigip+H",\u7F57:"brZstWuza7Nrr2ypbKlupXCicKJzoHWgdaB2oXajdqN2p3asdqx1sHSydLJxtG62brZrs2ypbKlwonWgdaB2o3asdqx0sm62brZsqXWgdaB2rG62dZN0kXOPbodshWqCZ31mfGR6YXZdcVpuWm5abFpsXW9fb2BwYHBkcmh0aHRqdXJ8cnx2gXmEgoGCgYOAfXF7cXhyeHJ0cnBycHJucWtwa3Bqbmtsa2xtaW9mb2ZxY3NiaVVnVGZTZVNkUWFPWklXRlNEU0RSQlJBUkFWQlhDYEZhRmJHZkloSmlLaUtyUHdVe1l+V4BWgFaCVYRWhFaFWIVakXiSepV9lX2VgZSDlIOThZGGkYaPh46HjoeMh4qIioiIiYWJhYmCiICHf4uAjYCOgI5/j36PfZF7knmUeZR3lHaUdpR1lHWTbodqgmh/aH9nfWR6YXZablpsXW9gcGh0aHRyfHmEgYKCgYOAfXF4cnBycHJrcGtsa2xvZnNiaVVmU2VTZVNhT15MWklTRFJBUkFYQ1tEXkVgRmJHYkdmSWlLaUt3VXtZe1mAVoRWhFaFWoVfjnOReJV9lX2Ug5GGjoeKiIWJf4uAjn6PfZF5lHaUdpR1k3OPaH9kemF2YXZabFxtXW9odHmEgYKDgIR/fXF9cXBycHJrbHNiaVVlU15MXkxaSVJBUkFbRF5FXkViR2lLe1mEVoVfi2+Oc5V9lX2Rho6HjoeFiYCHf4h/i36Pfo99kXaUdpRzj3GMaH9hdlxtXG1db3mEfXFwcnNiaVVeTFJBUkFeRWlLe1mFX4Vji2+VfY6HjoeAh3+Hf4h+j3aUbodof1xtfnJ9cXNiaVVSQWlLaUt7WYVjiWyLb46Hf4d/iHaUb4luh1xtfnJzYnNha1dpVWlLaUuFY4Vlh2iJbI6Hf4d2lHGMb4lcbXmEfnJzYXJfb1trV2lLaUuFZYdof4dxjG+Jb4l5hHuGcl9vW2lLaUuHaI6Hf4dviXuGfnJyX2lLjod/h3uGfnJpS46Hjod7hn2GgHV+co6Hjod9hoCEgnuAdY6HjoeAhIGChH6Ce46HjoeBgoR/hH+Efo6Hd6CDoYSihaSHp4iqiqyLroywjLCNs462laWUo5Ohjp+MoIighKCDoXegZaNkpWOnYq9isWGzYbNhtFe2Wq5arVurXqNeoV6gXqBfnmCcYJxhmmKXYpdklGWSZZJmkWeRZ5FpkWqRapFrkmyTiZWLlI2UjpSPk5CRkJGSkJSOlI6VjpiPmI+ckqCWoJaimKOao5qlnaagqaarqK2srayusK6yrrKus620rbSstqu4q7ipuai6qLqlup+8n7ycvJW9j76Mvom/ib+Cv3q/er92v3O+c75uvmq9ar1ovV+7X7tYuFe3V7dXtmG0graBtYCzeqV5o3ijeKJ3oISihaSIqoqsiqyMsI62kJ+On4igiKCEoHegZaBlo2OnYq9hs1e2WbJarlurXqNeoGCcYJxil2WSZZJnkWqRiZWNlI6UjpSQkZSOlI6Yj6CWoJajmqagqaatrK6yrrKttKu4q7ioup+8n7yVvY++j76Jv3q/er9zvmq9ar1fu1e3V7dhtGG0graAs4CweqV4o3iieKKEooWkhaSKrI62kJ+IoHegZaBjp2KqYqpir1e2WbJbq1yqXaZeo2CcYJxlkmqRjpSUjqCWoJamoKijqaausqu4q7ifvI++j756v2q9ar1Xt2G0griCtoCwfKh6pXiieKKFpI62kJ93oHWfZaBiqle2XKpdpmCcYJxqkWyTiZWOlKCWoJaoo6mmq7iPvmq9ar1htGK1fKh4oo62kJ91n3CdZp5loFe2XKpgnGyTgpeJlaCWoJappqu4ar1itWO1fqx8qI62kJ9wnWucZp5XtlmyWbJcqmyTar1jtWi3gLB+rI62kJ9rnGmcZp5ZsmyTar1ot264griAsI62aJxmnmyTar1uuHS5grmCuI62aZxonGyTar10uXe6gbmCuY62aZxsk3CUar13uny6gbmOto63kJ9pnHCUq7hqvXy6gbmOt4+4kJ9wlHWWq7h8uoG5gbmPuJK3kJ91lnmXq7iBuZK3kJ95l4KXq7iSt5a3kJ+Cl6CWq7iWt5m2k6GQn6CWq7iZtpq1laWToaCWq7iatZq1l6iVpaCWq7iatZu0mayXqKCWoJaruJu0mrCZrKCWoJabtJuzm7OasKCW",\u4E34:"iF6VYZVpoVmfXJ5dnl2dXZldlV6VYYhefFt5ZHdqd2pwbHBpcGlxZ3Jjd1Z4UnlPeU97S3xIfEh+Rn9Gf0Z/R4BInFGdT59No0mjSKRHpEelR6hJqEmrSqtLrUyvTbBOsE6yUbVVtVW4WrlduV26X7tiu2a8Z71pvWm+bL9uv26/cL9yv3K9dLp2una1ea17rXulfZ19mH+ZgZqEmoSah5qKmoqXjJOOk46Mj4iQhpCFkYSPhI6EjYOKg4qFh4mDiYOOf49/jn2Je4N6g3p9d3d0d3RzcnFvcW9wbHdqiXGJcIhtiGOIXpVpoVihWZ5dnl2ZXZZdll2VXohefFt3anBpcGlyY3Rcd1Z5T3xIfEh/RoBInFKcUZ9NokqjSaRHpEeoSatLrEytTLBOsE61VblduV27Yrtlu2a9ab9uv26/crp2unate519mH+ahJqKmoqTjoiQiJCGkISPhI6DiomDjn2Dend0d3Rxb3dqiXGIbYhoiGiIY5VpoVieXZZdll2IXohafVh8W3BpcGl0XHdWd1Z8SIBInFKfTaJKokqkR6tLrEywTrldu2a/brp2unadfZl9l36Yf5qKmoqIkISPhI+EjomDd3R3anhsiXGIaJVpolehWJZdll2IWoNYfld9WHBpcGl3VoBInFKiSqtLrEy5Xbtlu2W7Zrp2l36aioSPhI+Jg49/jn13dHhsiXKJcZVpoleiV5Zdll2DWH9XfldwaYBInFKrS6xMrEy7Zbp2l36Ej49/kH2OfXhsiXKVaZVwoleWXX9Xf1d+V4BImX2Xfo9/kH14bHtuiHKJcpVwo1eiV39Xf1eASIBKunaZfY9/kH17bn9wiHKVcJV0f1eASoBMunaPf5B+kH1/cIRyh3KIcpV0f1eATIFOunaQfpB+kH2Ecodyh3KVdJd0f1eBToJPunaQfpB9kH2Hcpd0f1eCT4VQunaQfZd0f1eFUIlRunaXdJx0o1d/V4lRunacdKJ0o1eJUY9SunaidKdzo1ePUpRTunanc6lxo1eUU5lTunapcatwo1eZU5xSrEy6dqtwo1ecUqxMrEyrcKtrpFijV6xMrEyra6hgpVqkWKxMrEyoYKddp12lWqxMSXxKeEx3THdOdlB3UHdSelN8U3xUfVWBVYFXh1mPWY9alFqXWpdZmFiXWJdWlVWTVZNTl1KaUppRnFCeUJ5On06eTp5NnUycTJlKmEmWSZZJlEmTSJFIkEiPSIxIhEl8SXxMd1B3UHdTfFWBVYFZj1qXWpdYl1WTVZNSmlCeUJ5OnkycTJlJlkmTSZNIkUiPSIxJfFB3UHdVgVqXVZNQnkycSZNIj0iMUHdal1WTVZNMnEybTJlJk0iMSIxQd1WTVZNMm0yZTJlIjFWTep51lm6Kbopuhm+Hb4dzineNd414jnqQepB+lIOag5qFmIeXh5eJloyWlpijmKiZqJmqmaqaqpqrm6ybrJutnq2hraGspKumq6apqKepp6mmqaSpnKeZppSllKWPpIyjjKOMo4uji6aPrJCxkLGQtI+2j7aNt4q5irmIu4a7hruFu4S5hLmDtoKzep5uim+Hb4d3jXqQg5qHl4yWlpiomaqaqpqsm62hraGrpqepp6mkqaGon6ecp5SllKWMo4ujiqOLppCxkLGPtoq5irmGu4S5hLmCs4CrfaR6nm+Hb4d6kIOag5qMlo+Xlpiqmq2hraGnqaGon6eUpYujiqOQsYq5irmEuYCrfaRvh4Oag5qPl5aYlpitoaGoiqOKuYCrgKt9pIOag5qWmKGoiqOAq4Oag5qhqJ+ni6OKo4Oag5qfp4ujabxou2WzZbNkomKTYYxgimCIRUtCR0FFQUVBREFDQUNEQ0hGTktXUl1YXVheW19cX11gXmFfYV9hYGFhYmNjZGNlZGlmbWdvZ29ncWh0aHRpemqAaoZriG2LbYttkm6hbqFxrHG2cbZsvWq9ar1qvWm8abxls2KTYYxgiF+DTVdFS0FFQUVBQ0hGSkhOS11YXVhfXF9dX11hX2FhYmNjZWNmZGlnb2h0aHRqgGqEaoZti26hbqFxtmq9ar1pvGKTYpNhjF+DTVdBRUhGSkhdWF9dYWFiY2NmY2ZkaWh0aHRqhGqGaoZuoWq9ar1ik1+DU2FNV0hGSEZKSF9dX11hYWNmY2ZodGqGaoZqvV+DV2hTYUhGSEZfXWNmY2Zqhl+DV2hIRmNmY2Zfg1x5WnBXaGNmY2ZceVpw",\u4E09:"o2qPaW9mb2ZNYUhgSGBGYEVfRV9DXUFbQVtBWkFYQVhCVkNVQ1VDVUVURVRIU0pRSlFLUU1QTVBQUFRRVFFYUltUXFReVWJWhlyNXZJdr1uxWrRatFq4Wbpaulq8W71dvV2/X79iv2K+Zb1nvWe6abVqsGuvbK1trW2sbKtso2pvZkhgSGBFX0FbQVtBWENVRVRKUU1QTVBUUVtUr1u0Wrpaulq9Xb9iv2K9Z7VqsGutbatso2pIYEFbQVtDVUVURVRNUFtUq1yvW7paulq/YrVqs2qwa6tso2pBW0VURVRbVFxUq1y6WrVqtWqzaqtsq2yjakVURVRcVGJWo12rXLVqtWqrbEVURVRiVnZamV6jXbVqtWpFVHZakl2ZXrVqtWp2WoZchlySXbVqeotyimWHZYdghV+EX4RggWCAYIBhfmN9ZXxne2l6aXpqemp7hn6KfI19jX2Of4+Aj4CRg5GFkYWQh46JjomMi4mMh4yDjICMgIx+jHqLeotlh1+EX4RggGN9Y31lfGl6gn+Gfo19jX2PgJGFkYWOiYmMh4yAjHqLeotfhGN9Y31pemp7gn+NfZGFkYWJjIeMh4x6i2N9Y31qe218fn+Cf5GFkYWHjGN9Y31tfHJ9eH5+f5GFkYVjfXJ9cn14fpGFga59rnKscqxmqV6mXqZfpF+hX6Fhn2KfYp9knWacZpxom2ucjKCPn5CfkJ+Sn5Ogk6CVo5anlqeVqpStlK2Rro2uia+HsIWwga5yrF6mXqZfoWKfYp9mnGuchqGMoJCfkJ+ToJanlqeUrY2uja6Jr4Wwga5epmKfYp9rnHCdhqGQn5anlqeNroWwhK+BrmKfYp9wnXeff6GGoZanlqeFsISvhK9in3efd59/oZanlqeEr3ef",\u5F00:"i6+Kr4mvia+Ir4euh66GrYWqhZZ9lneVcZZxmHGbcZtxnnChcKFvom6kbqRspWqmaqZppmimaKZnpGagZqBlmmSUXZFWkE+OSY1GjESMRIxDi0KKQopBiUGJQYlBh0ODQ4NGgUeAR4BIgEmASYBKgEuAVoRbhl+GYoNhgGF9WWpYaFZlU2JQXkxZTFlHUkZORk5GTUdMR0xITUlOSU5KTktOS05MT05QTlBRUlZWW11hY2hraGtsdW97b3tvf3CBc4p2inyKg4OEbIRZhFmEUIRMhEyFSYZGhkaHRIdDh0OIQotDi0ONRo5JjkmOTI9Pj0+PUJBTkFOQWpFikWKRa5F0rYevh7GGsoa0hbiEuIS7hb6Ivoi/jb+Qv5C9kruTu5O4lrWXqJedl5eXk5+TppOpk6mSqpCtkK2Or42wjbCMsIywi6+Jr4euh66FqoWghZZ3lXOUcZZxm3ChcKFupGqmaqZopmagYZJdkU+OSY1EjEKKQopBiUODQ4NHgEmASYBLgEuAVoRfhmGHWWpWZVNiU2JMWUZORk5HTElOSU5LTk5QTlBWVltdW11oa297c4p8ioGLg4OEWYRMhEyGRodDh0OLQ45Jj0+QU5FirYexhrKGsoa4hL6Ivoi/kLuTu5O1l6iXk5+TqZCtkK2NsIywi6+HroWgcZZwoWqmaqZmoGSUYZJPjkmNSY1CikODQ4NJgEuAU2JGTklOSU5OUFtdW11ve3CBg4OETIdDh0OOSY9Pj0+RYpF0rYeyhr6Ivoi7k6iXk5eTn5CtkK2MsIuvi6+FoIWWcZVxlmqmaqZklGOSYZJJjUODQ4NLgE2CWWpTYklOSU5bXXCBg4uDg4dDh0OPT5F0pomth76Ivoiol5eXk5eQrYuvcZVqpmOSY5JhkkODQ4NNglaEXG5ZaklOSU5wgXCFg4uHQ5F0m4qmib6IvoiXl5OXk5eLr4WWcpRxlWOSY5JDg1aEXG5JTnCFg4uRdJF+lIubir6IvoiTl4WWc5RylGOSY5JWhGGHXnNcbnCFg4uRfpKFlIu+iIWWhZZzlGOSY5Jhh2KHYHlec3CFg4uShZOIk4iUi4WWhZZjkmKHYX1geXCFg4uTiIWWhZZih2KGYoNhfXCFgYuDi4WWhZZihmKDYoNwhXGHc4qBi4WWYoNxh3KJcolzioWWYoNyiXKJcomFlmKDlr6UvpG9kb2NvYG9gb1wu2K5Yrlbtlm0WbRZs1qyW69brl6sXqxkq2esdbB8sYGxjLGXsZ2xnbGesp61nrWdt525nbmbvJi+mL6WvpG9kb2BvWK5YrlZtFqyWrBbr16sXqxnrGyvhrKMsZ2xnbGetZ25nbmYvpG9kb1iuVqyWrJasF6shrKdsZ25nbmRvVqyWrJerGyvgbGGsp25nblasmyvdbCBsZ25nblsr3Ww",\u5DF4:"Y5dzmHSfdKV0p3Wqda12r3exd7F3sneze6B7nnqddZhzmGOXY5dhlGOUWZFXkFaQVpZXmVecV5xYoVimWKZXqFaoVqhWqlOtU61Qr0+vT69Pr0+uT65OrU6sTqxNqkyjTKNKkUmHSYdIgEh4SHhIbUhjSGNJXUxVTFVSTllIWUhhRGZDZkNuQndCd0KAQohBiEGSQZxBnEGiQqpDqkOvRrFIsUi0TLZPtk+3UrdUt1S3VbhZuFm4YrhruGu3cLZ0tna2drZ3tne1drRzr2auZK1jUGdQa1BvUXhSfFJ/U4NWg1mEWYRchV+HaYlqiWyJeol7h36FfoV/hoGJgYmGjoiSiJKKl4uajJyNno6hj6WQqJCpka6TsJSzlLOUtZK4kriRuZC6kLqNu4m+ib6Ev4G/dr1uvGq7ZrpiuV64Xrhatli0WLRWs1axVrFWsVewV7BZr12uXa5hr2OxZqNln2WcZZpjl3Sfda13sXezfaR7oHqdd5h1mGOXY5djlGSUVpZXnFimWKZWqFOtU61Pr0+uT65OrEyjTKNJh0h4SHhIY0xVTFVZSGZDd0KIQZxBnEGqQ7FIsUi2T7dUt1S4WbhrtnS2drZ3tne0c7JrsmuvZq1jUGdQb1F0UXhSf1ODU4NZhF+HZ4lpiWyJeol+hYGJgYmIkouai5qMnI6hjqGPpZCpkayRrpSzlLOSuJC6kLqJvoG/fr52vWq7artmul64XrhYtFaxVrFXsF2uZ6hmo2WcZZxlmnSfdap1rXezfaR6nXqcd5hjl2SUVpNWllimWKZTrU+uT65Mo0h4TFVmQ3dCd0KcQbFIsUi3VLhruGu2dLZ3smutY61iU4Nfh2SIZ4lsiW+KeIl6iYGJgYmLmo6hjqGQqZCrkayUs5C6kLqBv36+fr5qu164XrhWsV2uZ6hlnHSfeJh3mGSUVZFWk1imWKZPrkh4TFV3QrFIsUi4a7Z3dop4iYGJgYmOoZCrkKuRrJC6kLp+vl64XrhdrmOxZ61nqHSfeJhklGSTVZFYpkh4sUi2d7Jrc4p2ioGJgYmQq5C6XrhjsWaxaLJnrXSfeJhkk2OTVZBVkUh4sUiya61ic4qBiZC6kLpeuGaxaLJ0n3SjVpBVkEh4sUitYqpgb4pzipC6kLpmsWiyaLJ0o3SlWZFWkEh4sUiqYKdeaLJ0pXWqXpJZkUh4sUinXqVcaLJ1qnezY5Nekkh4sUilXJ5aaLJ3s3i0sUieWpZZaLJ4tHm1TFWxSJZZkLposnm1TFWWWYpYkLp5tXy1TFWKWHZZkLp8tX+1TFV2WVtZkLp/tYC1TFVbWVhbkLqAtYC0TFVYW1RekLqAtICzTFVUXlFikLqAs4CwTFVRYlBlkLqAsH6qSHhMVVBlkLp+qn2kSHhQZVBnkLp9pHqcSHhQZ1F0kLp6nHmaSHhRdFF4b4qQunmaSHhReFODb4p5mniZY5NIeFODZ4lviniZeJhjk1ODZ4l4mXiYeJhTg2SIZIhniXiY",\u6B22:"j4uNi4yJjImLhouDfFh1UW5KbkpsSG5IbkhxSHRJeUx6THxMfEx/ToJRglGFU4lYiViLXIxdjF6NXo1ejmGPY49lkmWVX5xUnFSnSqlIqUirSK1ItEm4SbxKvEq+Sr9Lv0u/Tb1RvVG4VbVXs1iyWa9boWmfa55snmydbZxvlXmVgZSIlIiSio+Lj4uMiYuDfFhuSm5Ibkh0SXdLeUx8TIJRglGJWIxdjF2MXo1ejV+OYY9lkmWcVKlIqUitSLFJtEm8Sr9Lv0u9UbVXpGWhaZ5snmycb5lzlXmUiI+Lj4uLg4qAgF18WG5Ibkh3S3lMeUyCUYxdjF2NXo1fkGeSZalIqUixSbRJtEm/S7VXpGWebJ5snmyZc5V5lXmPi4qAgF1uSHlMeUyMXY1fkGepSLRJtEm1V7NYnmyVeYqAg2CAXXlMeUyNX49lkGe0SbNYpGWebIqAhWWDYHlMeUyPZZBmkGezWK9bpGWKgIp6hWV5TJBmkGevW6teqGGkZYp6h2qFZZBmkGerXqhhqGGKeolyiXKHapBmkGeoYYlyiXKQZpBnbJtrm2maaZphmVqYWphVl1OWU5ZSlFKTUpNTkVSQVJBWkFiQYZNjk2WTYH9cgFaCVoJTgFN8U2pKYEVaRVpCVkFVQVVBVUFVQVVCVENVR1dJWE5aTlpUXltjZGhnZmhlaGVpZGtka2RtY3FjcWNyZHNnc2d0a3Rybn1wgHGBcYNyhXOIdo14j3mReZF5k3mVeZV4l3eYd5h1mXOZcppxmm6bbptsm2maaZpamFOWU5ZSk1SQVJBYkFqRYH9WglN8U2pFWkFVQVVBVUNVR1dOWltjZGhoZWtka2RxY3Nnc2d0cnJzbXpufXGBcYNziHSKdIt2jXmReZF5lXeYd5hzmXKZcplymm6bbptpmlOWU5ZUkFqRYn9gf1N8U2pBVUNVRVZHV1tjY2lkaGtka2RzZ3JzbXpxgXGDdIt5kXeYcplum1OWU5ZakV2SYn9TfFd3WnNTakNVQ1VFVltjY2lrZHJzbXpxg3SKdIp0i3eYd5hymVOWU5ZdkmGTYn9Xd1l0WnNDVVtjYmljaXJzbXp0ineYd5hTlmGTYn9ZdFpzWnNbY2FoYmlyc3B0bHhteneYd5hhk2WTYn9ac2FoYmlwdG52d5hlk2aUY4Jif2FoYWhiaW52d5hmlGeTZYhjgmFoYWhudm13d5hnk2eTZo5liGFoYWhtd2x4bHh3mGeTZo5haGx4bHhnk2eSZ5Jmjmx4jriMt4mzeIV0f3N7c3tzenR6dHp5fX+Ff4WFjoiUiJSKkouSi5KMko2SjZKPkpGTlJOWk5mUmomYhZiEmISZhJuFnYaehqCHoIeiiKSJpImmiqiLqIurjKyNrI2uj66RrpGtlqiZqJmknKKcmpqUmpGZjpmMmIqYkKKSpZOmlKeVqpewl7CVtZK3krePuI64jriJs4isfpB4hXN7c3tze3R6dHp/hYiUiJSLko2SkZOUk5mUnY+aiZiEmISbhZ2GnYagh6SJpImoi6yNrI2ukaiZqJminKCboJuampGZkZmOmYqYjp6QopOmlKeXsJK3kreOuIisfpBze3R6iJSNkpGTkZOZlJqUnY+YhJ2GnYakiaSJpImsjaiZqJmgm5GZjp6TppSnlKeSt4isfpB0eoiUiJSRk5qUnpKdj52GnYakiaiZqJmRmYqYjp6Up4isg55+kIiUnpKdhqiZjJuOnoishqiDnoiUnZOekqiZipiMm4isiKyGqIiUnJSdk6iZipiIrIiUmpSclKiZqJmKmIiUiJSalKiZ",\u5149:"XltcVltVWlRSSFBEUERRRVRHV0lYSVpLWktgUGVWZVZnWWhaaFpoW2tea15sYWxibGJtZW1obmpubG9ub3JwdXB2cHZweG96b3ptfGp+an5pf2h+aH5nfGZ4XltbVVpUWlRQRFRHV0laS2VWZVZoWmtea15sYm1obWhuam9ub3Jwdm96b3pqfmh+aH5meGVxXltaVFRHVEdXSWVWZVZrXm1obWhvbm9yb3Jvemh+aH5lcWVqXltUR2VWZVZtaG9yb3JofmVqYF9eW2VWZVZvcmVqY2VgX2VWZVZlamNlXaJdoFyeXJ5dml+XX5dglWKTYpNkkmWRZZFokWuTa5Nsl2yca59somykbKRspWula6Vpo2eiZqJlo2SkZKRjpWGmYaZgpl+mX6Zepl6lXqVeo12iXaJcnl+XX5dik2WRZZFrk2yca59spGulZqJkpGGmYaZfpl6lXqVdol+XX5dlkWycbJxrn2ulZqJhpl6lXqVfl2ycbJxrpWeiZ6Fmol6lbJxnomehZ6FepWycaYpdiFGFS4NJg0iCSIJHgUaARoBGf0Z+Rn5GfUZ9Rn1Ie0p6SnpLeU16dYV3hXmFfIR8hHyDfYB8enxxfHF8Z31dfV19V35TflOAT4JMgkyDSoZIhkiQRKJBokGpQa5BrkGxQ7VFtUW4RrpIuki6S7pOuk66UrlVuFm4W7ddtmO2Y7VhhG6FdYZ9hn2FgoWDo4OpgayBrIGugbCDsIOyhbKHsoeyiLKKsoqwjK+Nr42sjqaOpo6hj5+Of4+DkYiUiJSKlouXjJiOmY+akJySnZWglaCYopqlmqWbp5yonKicqputm62brpqulbGUspKzkrORs5CykLKOr4urh6WHpYekfZp9nH6hgLKAtIC2gLaAuH+5f7l+uny7eb14vXe+d752v3W/db91v3S+dL5zvHO7c7tyunK1crVyqHKZcZJxkHGOaYpRhUuDS4NIgkaARoBGfkZ9Rn1Kek16fYV8hHyDfYB8cX1dfV1+U4JMgkyGSKJBokGuQbVFtUW6SLpOuk65VbhXuFe4WbddtmK2Y7VhhG6GfYWDlIWjg6yBrIGwg7KHsoeyiq+Nr42mjp+Of4+IlIuXi5eMmI+akJyVoJqlmqWcqJutm62arpivlbGSs5CykLKLq4mniKWHpYekfZh9mn6hfquAsoC2gLZ/uXy7eb13vnW/db90vnO7c7tzu3K1aYpLg0aARoBGfU16fYV8g32AfYB9XYJMgkyiQbVFtUW6TrhXuFe3XbZgtmC2YrVhhG6Fg4SElIWsgbKHsoevjZ+Of4+Ll4+akJyapZutm62Yr5WxlbGQsomniKWHpIajfZh+oX6rfquAtny7erx5vXW/db9zu3K1b4xpikaARoBNek57fYV9gIJMtUW4V7ZgtmC1YbRehGWEboSEiIaUhbKHsoefjp2Of4+PmpCckJybrZWxlbGJp4iliKWGo4SgfZh+q3y7erx1v3K1RoBOe1B9tUW2YLRehGWEhISGhIaIhrKHsoedjpeOfY5/j5CckJyVsYilfZh8u3q8erxytXKZb4xGgFB9tUW0XrRahIayh5eOfY6QnIilfZh6vHKZb4xQfVd/tUW0WrNXhIaXjo6NfY6IpYSgfZh9mHKZb4xXf2SDtUWzV7JVhIaOjYaNfY6EoIGcfZhymXGSb4xkg3WFtUWyVa9UhIaGjX+OfY6BnH+Zfph9mHGScY5vjHWFtUWvVKxShGWEhn+OfY5/mX6YfphxknGOcY51hXmFtUWsUqpRhF+EZX+OfY5+mHGOcY55hX2FtUWqUadRhVyEX3+Of459jnGOgky1RadRf45xjn2FgkynUaRRhVx/jn2FgkykUZ5RhVx9hYJMgkyeUZRRhVqFXIJMgkyUUY1ShliFWoJMgkyNUolViVWGWIJM"};function zc(){let i=_=>({positions:new Float32Array(_*9),colors:new Float32Array(_*9),length:0}),t=i(11e4),e=i(41e3),n=t,s=121,r=()=>(s=s*16807%2147483647)/2147483647,o=13120036,a=15417394,c=7609362,l=16100409,d=16768658,h=3745055,f=14337707,g=1534822,y=15168547,b=new Map;function p(_,P,L,B){let lt=b.get(B);if(lt||(lt=new Xt(B),b.set(B,lt)),n.length+9>n.positions.length){let T=i(Math.ceil(n.length/6));T.positions.set(n.positions),T.colors.set(n.colors),n.positions=T.positions,n.colors=T.colors}for(let T of[_,P,L]){let ut=n.length;n.positions.set(T,ut),n.colors[ut]=lt.r,n.colors[ut+1]=lt.g,n.colors[ut+2]=lt.b,n.length+=3}}function u(_,P,L,B,lt){p(_,P,L,lt),p(_,L,B,lt)}let I=new Map;function w(_,P,L,B,lt,T,ut,dt,pt=0){let ot=Math.max(lt,ut)<.12,Mt=_+(ot?"-small":""),j=I.get(Mt);if(!j){let v=_==="box"?new Fn:_==="orb"?new ds(1,ot?6:10,ot?4:7):_==="cyl"?new cs(1,1,1,ot?6:14):new hs(1);j=v.index?v.toNonIndexed():v,I.set(Mt,j)}let gt=j.attributes.position,It=Math.cos(pt),Ht=Math.sin(pt);function U(v){return[P+gt.getX(v)*lt*It-gt.getY(v)*T*Ht,L+gt.getY(v)*T*It+gt.getX(v)*lt*Ht,B+gt.getZ(v)*ut]}for(let v=0;v<gt.count;v+=3)p(U(v),U(v+1),U(v+2),dt)}let x=(_,P,L,B,lt,T,ut,dt=0)=>w("box",_,P,L,B,lt,T,ut,dt),R=(_,P,L,B,lt,T,ut=0)=>w("cyl",_,P,L,B,lt,B,T,ut),A=(_,P,L,B,lt,T,ut)=>w("orb",_,P,L,B,lt,T,ut);function C(_,P,L,B){let lt=new W(P[0]-_[0],P[1]-_[1],P[2]-_[2]).normalize(),T=lt.clone().cross(Math.abs(lt.z)>.9?new W(1,0,0):new W(0,0,1)).normalize().multiplyScalar(L/2),ut=lt.clone().cross(T);function dt(Mt){return[[1,1],[-1,1],[-1,-1],[1,-1]].map(([j,gt])=>[Mt[0]+T.x*j+ut.x*gt,Mt[1]+T.y*j+ut.y*gt,Mt[2]+T.z*j+ut.z*gt])}let pt=dt(_),ot=dt(P);for(let Mt=0;Mt<4;Mt++){let j=(Mt+1)%4;u(pt[Mt],pt[j],ot[j],ot[Mt],B)}u(pt[3],pt[2],pt[1],pt[0],B),u(ot[0],ot[1],ot[2],ot[3],B)}function F(_,P,L,B,lt){n=e;function T(dt,pt,ot){return[dt*L*(1-pt*.3),_+lt*(pt**1.65+.36*Math.pow(dt,8)*(1-.64*pt)),P+ot*B*(1-pt)]}let ut=Math.floor(L*4);for(let dt of[-1,1]){for(let pt=-ut;pt<ut;pt++){let ot=pt/ut,Mt=(pt+1)/ut;for(let It=0;It<8;It++){let Ht=It/8,U=(It+1)/8,v=T(ot,Ht,dt),H=T(Mt,Ht,dt),st=T(Mt,U,dt),nt=T(ot,U,dt);u(v,H,st,nt,pt%2?y:13258774);let m=D=>[D[0]+.05,D[1]+.055,D[2]];u(v,m(v),m(nt),nt,16294717)}let j=T(ot,0,dt),gt=T(Mt,0,dt);for(let[It,Ht,U]of[[0,.13,l],[.13,.33,c],[.33,.41,l]])u([j[0],j[1]-It,j[2]],[gt[0],gt[1]-It,gt[2]],[gt[0],gt[1]-Ht,gt[2]],[j[0],j[1]-Ht,j[2]],U)}for(let pt of[-1,1])for(let ot=0;ot<8;ot++){let Mt=T(pt,ot/8,dt),j=T(pt,(ot+1)/8,dt);u(Mt,j,[j[0],_-.32,j[2]],[Mt[0],_-.32,Mt[2]],o);let gt=It=>[It[0],It[1]+.15,It[2]];u(Mt,j,gt(j),gt(Mt),l)}for(let pt of[-1,1]){let[ot,Mt,j]=T(pt,0,dt);for(let gt=0;gt<7;gt++)A(ot+pt*gt*.1,Mt+gt*gt*.021,j+dt*gt*.035,.18-gt*.014,.19,.12,gt<4?l:g)}x(dt*L*.35,_+lt+.09,P,L*.71,.3,.37,c),x(dt*L*.35,_+lt+.26,P,L*.71,.08,.41,l);for(let pt=0;pt<21;pt++){let ot=pt/20,Mt=dt*L*(.14+.56*ot),j=_+lt+.36+lt*(.19*Math.sin(ot*7)+.34*ot);A(Mt,j,P,.03*L,.16,.14,g),A(Mt,j+.12,P,.09,.12,.08,l),pt||(A(Mt,j+.14,P,.28,.29,.21,l),A(Mt,j+.2,P+.2,.06,.06,.04,h))}}A(0,_+lt+.66,P,.34,.37,.33,l),n=t}function S(_,P,L,B=.32){R(_,P+B*1.6,L,.017,B*1.4,h),A(_,P,L,B,B*1.15,B,a);for(let lt of[-1,1])R(_,P+lt*B,L,B*.58,.11,l);R(_,P-B*1.48,L,B*.125,.32,l)}function M(_,P,L,B=.21){R(_,L*.5,P,B,L,o);for(let lt of[.09,.22,L-.22,L-.09])R(_,lt,P,B*(lt===.09?1.35:1.14),.13,l)}function N(_,P,L,B,lt,T,ut=!1){[..._].forEach((dt,pt)=>{let ot=(pt-(_.length-1)/2)*lt*1.13,Mt=atob(Hc[dt]),j=gt=>[P+(ut?0:ot)+(Mt.charCodeAt(gt)-128)*lt/252,L-(ut?ot:0)+(Mt.charCodeAt(gt+1)-128)*lt/252,B];for(let gt=0;gt<Mt.length;gt+=6)p(j(gt),j(gt+2),j(gt+4),T)})}x(-15,-.37,0,70,.6,51,9016412),x(-30.65,-.06,.75,30.3,.12,40.5,12170665);for(let _=0;_<30;_++){let P=28.5-16.6-_*.88;x(-37-5.8,.046,P,.25,.1,.88,_%2?11938594:15184697)}for(let _ of[-46.6,16])x(_,-.021,1,2,.056,41,7700556);x(0,-.062,1,31,.12,35,13220261);for(let _=-7;_<=7;_++)x(_*2,.001,1,.017,.009,35,10852485);for(let _=-8;_<=9;_++)x(0,.001,_*2,31,.009,.016,11049867);for(let _=0;_<55;_++){let P=17-r()*59,L=r()*41-20;if(_<35?P=_%2?-47.55-r()*.8:16.8+(r()-.5)*2.5:(L=_<50?-18-r()*3:21,P<-14&&(L+=L<0?-4:3)),Math.abs(P)<8&&L>0)continue;w("leaf",P,-.092,L,2.45,.086,1.96,5727294);let B=2+r()*3;R(P,B/2,L,.15,B,6767666);for(let lt=0;lt<8;lt++){let T=lt*2.4;w("leaf",P+Math.sin(T)*(P<-41?.64:1.4),B+r()*1.8,L+Math.cos(T)*1.2,(1.25+r())*(P<-41?.85:1),1+r()*1.3,1.55,[4481854,7967560,3495488,5664572,9345359][Math.floor(r()*5)])}}x(0,.035,-5,14,.07,11,8796454);for(let _=-6;_<=6;_++)x(_,.071,-5,.015,.004,11,7615260);for(let _=-10;_<=0;_++)x(0,.071,_,14,.004,.016,7615260);x(0,.076,-6.7,8.5,.003,1.78,6695963),x(0,.076,-4.7,1.86,.003,2.46,6695963),x(0,.076,-8.9,11.8,.003,.56,6432534),x(0,2,-10.4,14,4,.22,o);for(let _ of[-1,1]){x(_*6.9,2,-5,.2,4,10.8,15311927),x(_*5.35,2,.2,3.3,4,.22,15311927);for(let P of[4.3,5.35,6.4]){x(_*P,2.05,.36,.86,2.13,.16,c);for(let L=-2;L<=2;L++)x(_*P+L*.16,2.1,.45,.045,2,.055,l);for(let L=-3;L<=3;L++)x(_*P,2.1+L*.27,.45,.83,.04,.055,l)}M(_*3.63,.45,4.3,.29);for(let P=0;P<88;P++){let L=P*.19;A(_*3.63+Math.cos(L)*.29,.3+P*.042,.45+Math.sin(L)*.29,.062,.075,.062,P%12===0?g:l)}}n=e,x(0,4,-5,14.2,.18,11,f);for(let _=-6;_<=6;_++)x(_,3.9,-5,.024,.03,11,9861478);for(let _=-10;_<=0;_++)x(0,3.9,_,14,.03,.024,9861478);for(let _ of[-4,-1,2,5])for(let P of[-8,-4,-1])x(_,3.87,P,1.12,.05,.2,16776936);n=t;for(let _ of[-1,1])for(let P=0;P<7;P++){x(6.76*_,1.97,-.9-P*1.3,.09,2.32,.93,c),x(6.7*_,1.97,-.9-P*1.3,.06,2.18,.8,o);for(let L=0;L<4;L++)x(6.66*_,2.68-.45*L,-.9-P*1.3,.03,.21,.21,l)}x(0,4.2,.46,14.7,.49,.55,g);for(let _ of[4,4.42])x(0,_,.46,14.8,.07,.65,l);for(let _=-7;_<=7;_++)x(_,4.21,.77,.21,.22,.05,l,.785);F(4.8,-5,8.3,6.8,2.5),n=e,x(0,6.64,-5,10.3,1.4,6.2,c);for(let _ of[-1,1])for(let P=-5;P<=5;P++)x(P,6.8,-5+_*3.14,.18,1,.2,o);n=t,F(7.49,-5,6.3,3.91,1.75),n=e;for(let _ of[-1,1]){x(4.54*_,4.18,6,9.16,.1,10.6,9210241,-.122*_);for(let P of[1.2,4.45,7.7,10.95]){x(4.54*_,4.08,P,9.16,.13,.081,4665645,-.122*_);for(let L=0;L<9;L++){let B=4.61-L*.12;C([_*L,3.51,P],[_*L,B,P],.04,h),C([_*L,B,P],[_*(L+1),3.51,P],.052,h)}}}x(0,4.77,6,.21,.12,10.65,7295297);for(let _=-36;_<=36;_++)x(_*.25,4.79-Math.abs(_)*.0307,6,.04,.045,10.6,10065288);x(0,3.64,11.32,18.27,.2,.08,h),x(0,3.53,11.32,18.27,.04,.08,11298092),x(.65,.011,5.53,18.32,.006,9.82,10721421);for(let _=0;_<=10;_++)x(0,3.55,1+_,18.1,.12,.08,h);for(let _=-8;_<=8;_+=4)x(_,3.48,6,.1,.16,10.4,h);let k=12135970,Z=9381151;for(let _ of[-1,1]){let P=12+3*_;u([P,3.04,1.1],[12,4.25,1.1],[12,4.25,10.9],[P,3.04,10.9],k),x(P,3,6,.065,.06,9.85,h);for(let L=0;L<140;L++){let B=ut=>[P,2.81+.065*Math.cos(ut*Math.PI/5),1.1+.07*ut],lt=B(L),T=B(L+1);u(lt,T,[P,3.04,T[2]],[P,3.04,lt[2]],Z)}for(let L=0;L<6;L++){let B=1.1+1.96*L;C([P,3.01,B],[12,4.22,B],.037,h)}for(let L of[1.1,10.9])p([12,4.25,L],[12,2.86,L],[P,2.86,L],k),C([P,2.39,L],[P-_*.83,3.31,L],.04,h)}for(let _ of[1.2,10.95]){x(0,3.22,_,17.9,.055,.06,h);for(let P=-16;P<16;P++)C([P*.54,P%2?3.22:3.5,_],[(P+1)*.54,P%2?3.5:3.22,_],.029,h)}n=t;for(let _ of[-8,-4,4,8])for(let P of[1.2,10.95])M(_,P,3.55);M(-8,6,3.55);for(let _ of[1.1,10.9])for(let P of[9,15])R(P,1.52,_,.032,3.04,h);for(let _ of[-6,-3,3,6])S(_,2.98,1.4,.3);let J=16759315;for(let _ of[-5.6,-4.9,-2.7,-2,1.2,1.9]){let P=10.45+r()*.22;x(_,.46,P,.46,.055,.44,J);for(let L of[-1,1]){for(let B of[-1,1])C([_+.216*L,.015,P+.21*B],[_+L*.18,.46,P+B*.18],.039,J);C([_+L*.186,.46,P+.16],[_+L*.186,.88,P+.24],.045,J)}x(_,.82,P+.233,.42,.18,.045,J);for(let L=-1;L<=1;L++)C([_+L*.086,.46,P+.16],[_+L*.086,.8,P+.233],.021,J)}let Q=10.17,K=5.86;R(Q,.031,K,.68,.019,c),R(Q,.045,K,.66,.011,a);for(let _=0;_<12;_++){let P=_*Math.PI/6;A(Q+.575*Math.cos(P),.1,K+.575*Math.sin(P),.059,.057,.059,16292131)}R(Q,.066,K,.25,.03,d),w("leaf",Q,.22,K,.108,.16,.106,14257701);for(let _=0;_<9;_++){let P=_*2.41;p([Q-.036,.3,K-.025],[Q+.038,.3,K+.038],[Q+.09*Math.cos(P),.43+r()*.13,K+.098*Math.sin(P)],_%2?5335088:7967040)}x(6.1,1.07,1.72,2,.06,.07,c);for(let _=0;_<2;_++){let P=5.6+_;x(P,1.23,1.67,.97,1.54,.043,o),C([P-.46,.47,1.704],[P+.46,1.96,1.704],.043,a),x(P,.09,1.68,.06,.045,.65,c),x(P,.28,1.68,.05,.4,.05,c)}x(0,1.02,-10.24,4.46,2,.06,4927530);let X=(_,P)=>[P*Math.cos(_),1.65+P*.79*Math.sin(_),-10.16];for(let _=0;_<36;_++){let P=_*Math.PI/36,L=(_+1)*Math.PI/36;p([0,1.65,-10.16],X(P,2.24),X(L,2.24),4927530),u(X(P,2.24),X(L,2.24),X(L,2.33),X(P,2.33),h)}for(let _ of[-1,1]){x(_*2.285,1.28,-10.16,.09,.75,.1,h),x(_*2.58,2.1,-10.19,.28,1.93,.045,a);for(let P=0;P<7;P++)A(_*2.58,1.36+P*.246,-10.15,.096,.105,.012,l)}x(0,.56,-9.52,11.7,1.02,1.37,o),x(0,1.1,-9.47,11.72,.12,1.51,f),x(0,1.32,-9.79,11.68,.36,.7,13810868);for(let _=-15;_<=15;_++)A(_*.21,1.241,-8.94,.102,.06,.113,_%2?14705785:13714771),R(_*.21,1.18,-8.94,.1,.029,g);x(0,1.48,-9.81,1.22,.53,.64,f);function Y(_,P,L,B,lt){let T=(j,gt,It,Ht,U,v,H)=>A(_+j*B,P+gt*B,L+It*B,Ht*B,U*B,v*B,H),ut=lt===h?7425071:13274683,dt=Math.abs(_)<1.1||_===34.75,pt=_===0||_===34.75,ot=_===4.21,Mt=(j,gt,It)=>[_+j*B,P+gt*B,L+It*B];if(x(_,P+.05*B,L,.66*B,.1*B,.48*B,h),x(_,P+.112*B,L,.628*B,.032*B,.45*B,ut),ot){T(0,1,-.115,.294,.39,.045,ut),T(0,1,-.062,.25,.335,.023,c);for(let j=0;j<17;j++){let gt=j*Math.PI/16;T(.282*Math.cos(gt),1+.364*Math.sin(gt),-.09,.025,.044,.028,l)}}if(dt)for(let j of[-1,1]){let gt=Mt(.15*j,.16,.03),It=Mt(.18*j,j===1?.46:.32,j===1?.16:.03);C(gt,It,.12*B,h),C(It,Mt(.086*j,.56,0),.16*B,lt),T(.15*j,.16,.08,.086,.055,.138,ut)}else T(0,.31,0,.291,.194,.219,lt),T(0,.23,.07,.25,.035,.197,ut);T(0,.62,0,.218,.312,.158,lt),T(0,.59,.123,.157,.181,.061,ut),T(0,.625,.178,.086,.086,.017,lt),T(0,.625,.195,.04,.045,.009,ut),R(_,P+.459*B,L,.227*B,.055*B,ut);for(let j of[-1,1]){T(.213*j,.772,.007,.117,.082,.137,ut);let gt=Mt(.314*j,pt&&j===1?1.117:.52,.055),It=Mt((pt&&j===1?.055:dt?.255:.111)*j,pt&&j===1?1.17:dt?.72:.46,.205);C(Mt(.23*j,.751,.035),gt,.114*B,lt),C(gt,It,.092*B,ut),A(...It,.05*B,.055*B,.06*B,11233341),p(Mt(j*.11,.47,.214),Mt(j*.264,.41,.136),Mt(j*.26,.152,.204),lt),C(Mt(j*.11,.47,.214),Mt(j*.26,.152,.204),.018*B,ut)}pt&&C(Mt(-.39,.14,-.04),Mt(-.188,.924,.208),.027*B,10180391),T(0,.962,0,.156,.183,.148,h),T(0,.948,.092,.114,.143,.093,lt===h?5452577:11297071);for(let j of[-1,1])T(.047*j,.958,.18,.023,.009,.009,h),T(.128*j,.959,.079,.031,.052,.037,ut);if(!dt&&Math.abs(_)>2){let j=ot?14270089:h;p(Mt(-.09,.895,.183),Mt(.09,.895,.183),Mt(.003,.55,.223),j),C(Mt(0,.883,.19),Mt(.003,.563,.223),.021*B,ot?d:5388075)}R(_,P+1.069*B,L,.167*B,.052*B,ut),T(0,1.126,0,.14,.095,.123,lt);for(let j=-2;j<=2;j++)T(j*.056,1.137+.018*(2-Math.abs(j)),.109,.025,.063,.029,ut);T(0,1.223,0,.036,.049,.044,ut)}Y(0,1.75,-9.86,1.05,11630374);for(let _ of[-1,1]){let P=_>0?[h,h,c,7880739,1325105,10116655,h]:[c,6701353,h,h,o,2245951,9986344];for(let[L,B]of[.87,1.71,2.86,3.48,4.21,4.93,5.48].entries()){let lt=[.92,.83,.55,.63,_>0?1.16:.66,.63,.54][L];_>0&&L===4&&x(B,1.59,-9.8,.83,.18,.58,h),Y(B*_,_>0&&L===4?1.68:1.5,-9.86,lt,P[L])}}function mt(_,P,L,B,lt){let T=[_+B*.15,P+1.25,L],ut=[_+B*.38,P+.32,L+.12],dt=[_+.045*B,P+.128,L];C([_,P,L],T,.021,8343601),p(T,ut,dt,lt),C(T,ut,.032,l),C(ut,dt,.026,l),p([_+.16*B,P+1.08,L+.02],[_+B*.316,P+.427,L+.119],[_+B*.116,P+.335,L+.02],d);for(let pt=0;pt<6;pt++)x(ut[0]-B*.052*pt,ut[1]-.04-pt*.029,L+.12-.02*pt,.013,.129,.016,l)}for(let _ of[-1,1]){mt(4.21+_*.36,1.205,-9.23,_,_>0?g:c);for(let P=0;P<3;P++)mt(_*(5.77+P*.33),1.12,-9.8+.21*P,_,[9128238,7875614,1453354][P])}function _t(_,P,L,B,lt){x(_,.93,P,L,.11,B,lt);for(let T of[-1,1])for(let ut of[-1,1])x(_+T*(L/2-.11),.47,P+ut*(B/2-.1),.09,.92,.09,lt===o?o:6518652)}_t(0,-6.52,8.4,1.42,9980201),_t(0,-4.64,1.74,2.22,o);function St(_,P,L){R(_,P,L,.3,.04,d);for(let B=0;B<7;B++)A(_+Math.sin(B*2.1)*.132,P+.1+Math.floor(B/3)*.126,L+Math.cos(B*2.1)*.118,.09,.095,.09,16094999)}function Lt(_,P,L){R(_,P+.05,L,.211,.1,h),A(_,P+.2,L,.32,.2,.32,6898474),R(_,P+.32,L,.332,.043,l);for(let B=-3;B<=3;B++)R(_+B*.039,P+.56,L,.009,.52,16636307,B*.048),A(_+B*.026,P+.82,L,.012,.016,.012,a)}x(0,1.103,-8.701,4.66,.13,.052,3353643);for(let _=-11;_<=11;_++)x(_*.5,1.319,-9.43,.008,.339,.009,8678498);for(let _ of[-5.37,-4.59,-.46,2.83,3.51,4.91])St(_,1.181,-9.12);for(let _ of[-3.81,5.62])Lt(_,1.169,-9.15);for(let _=0;_<6;_++)x(.72,1.192+_*.061,-9.02,.5,.06,.35,_%2?15125888:13989166);for(let _ of[-1,1]){let P=_*.72;R(P,1.069,-6.59,.194,.17,h),R(P,1.633,-6.59,.078,1.113,a),A(P,2.263,-6.59,.032,.086,.036,16767291),A(P,2.224,-6.55,.019,.042,.019,16777187);for(let B of[1.169,1.214,2.13])R(P,B,-6.59,.086,.022,l);for(let B=0;B<5;B++)x(_*3.52,1.023+B*.079,-6.4,.83,.076,.52,[d,15060091,c,l,o][B]);let L=_*.294;R(L,1.015,-4.14,.24,.06,12436411),R(L,1.052,-4.14,.22,.019,11371106)}for(let _=0;_<3;_++)x(.421,1.035+_*.102,-5.08,.614,.093,.48,14865333);for(let _=0;_<6;_++)for(let P=0;P<5;P++)A(.177+.097*_,1.305,-5.263+.093*P,.046,.072,.046,12069410);for(let _=0;_<6;_++)x(-.352,1.017+_*.066,-5.18,.705-_*.022,.062,.52,[c,a,d][_%3]);for(let _=0;_<7;_++)x(-.51,1.005+_*.032,-3.82,.395,.032,.118,_%2?J:o);Lt(0,1,-6.27),St(1.45,1,-6.55);for(let _=0;_<3;_++){let P=-1.39-.655*_,L=-6.29;R(P,1.05,L,.193,.117,h),A(P,1.22,L,.259,.193,.238,5518887),R(P,1.353,L,.263,.046,12159032),R(P,1.262,L,.259,.072,o),A(P,1.27,L+.244,.094,.083,.042,a),A(P,1.27,L+.285,.045,.05,.015,l);for(let B of[-1,1])C([P,1.26,L+.271],[P+.133*B,.996,L+.222],.048,a);for(let B=0;B<15;B++){let lt=B*2.41,T=.065+.012*B,ut=[P+Math.cos(lt)*T*1.34,1.595+.16*r(),L+Math.sin(lt)*T*1.34],dt=[ut[0]-.067,ut[1]-.105,ut[2]+.016],pt=[ut[0]+.067,ut[1]-.105,ut[2]-.016];p([P+.54*T*Math.cos(lt),1.328,L+.54*T*Math.sin(lt)],dt,pt,B%3?13989402:c),p(ut,dt,pt,B%2?l:d)}}for(let _ of[2.324,3.126]){R(_,1.082,-6.85,.292,.178,11290917),R(_,1.181,-6.85,.31,.053,13408321);let P=L=>[_+.309*Math.cos(L),1.16+.339*Math.sin(L),-6.85];for(let L=0;L<12;L++)C(P(L*Math.PI/12),P((L+1)*Math.PI/12),.026,d);for(let L=-1;L<=1;L++)x(_+L*.151,1.203,-6.829,.146,.152,.22,L===0?o:14326355,.25*L)}x(6,.51,-8.1,1,.91,.86,c),x(6,.96,-8.1,1.04,.055,.93,h),R(6,1.65,-8.1,.361,1.118,4334362);let Bt=(_,P,L)=>[6+Math.sin(_)*P,L,-8.1+Math.cos(_)*P];for(let _=0;_<8;_++)for(let P=0;P<16;P++){let L=P*Math.PI/8,B=1.165+_*.128;for(let[lt,T]of[[.055,13400617],[.043,16762429],[.022,16773039]]){let ut=lt*2.66,dt=.394-.2*lt;u(Bt(L-ut,dt,B-lt),Bt(L+ut,dt,B-lt),Bt(L+ut,dt,B+lt),Bt(L-ut,dt,B+lt),T)}}for(let _ of[1.02,1.082,2.15,2.204])R(6,_,-8.1,.398,.055,_===1.082||_===2.15?12616760:h);for(let _=0;_<8;_++){let P=_*Math.PI/4;R(...Bt(P,.25,2.39),.018,.38,h);let L=B=>Bt(B*Math.PI/8,B%2?.394:.46,B%2?2.531:2.607);for(let B=0;B<2;B++){let lt=L(2*_+B),T=L(2*_+B+1);p(lt,T,[6,2.78,-8.1],2432799),C(lt,T,.027,h)}}R(6,2.795,-8.1,.056,.113,h),A(6,2.87,-8.1,.05,.058,.05,11235368);let Qt=t.length,qt;{let T=Math.PI,ut=Math.sin,dt=Math.cos;x(20.72,.014,2.87,9.15,.055,6.02,8493144),x(21.7,.057,.04,10.7,.06,2.2,13552315),x(21.85,.013,-1.92,12,.059,2,11972512);for(let m=0;m<7;m++)x(16.18,.064,.2+m*.92,.17,.12,.92,m%2?15645745:11744809);x(20.72,.01,6.18,9.13,.04,.34,5524805);for(let m=0;m<91;m++)x(16.25+m*.1,.035,6.18,.041,.025,.34,10063747);for(let m of[1.46,5.92]){R(15.86,.413,m,.219,.82,7751220),R(15.86,3.25,m,.021,5.84,8949378),R(15.86,5.02,m,.047,.36,15183682),p([15.86,6.12,m],[15.86,5.03,m],[15.86+.94,5.49,m-.15],o),p([15.86,5.96,m+.015],[15.86,5.16,m+.015],[15.86+.73,5.49,m-.11],15183682);for(let O of[-1,0,1])A(15.86+O*.13,.87,m+.05,.08,.072,.09,O===0?13841180:d)}for(let m of[16.1,27.51,29.2,33.2])R(m,1.86,-1.36,.03,3.65,5264469),R(m,3.69,-1.36,.195,.055,2370608),R(m,3.66,-1.36,.16,.02,16776435);let pt=t.length;for(let m of[-1,1]){let D=12.8+m*3.1;u([12.8,3.7,-.14],[D,2.55,-.14],[D,2.55,-7],[12.8,3.7,-7],6647142);for(let O=0;O<=12;O++){let G=12.8+m*3.1*O/12,rt=3.7-1.15*O/12;C([G,rt,-.14],[G,rt,-7],.043,8751493)}for(let O of[-.48,-3.4,-6.74])x(D-m*.26,1.31,O,.13,2.62,.13,5323819),C([12.8,3.65,O],[D,2.51,O],.11,5523511);x(D-m*.21,1.1,-4.85,.08,2.2,3.75,8744537)}x(12.8,2.55,-.44,6,.16,.12,5588528),x(12.8,1.32,-6.77,5.8,2.65,.15,5526088);for(let m of[11.54,14.15]){R(m,.76,-2.1,.8,.084,14997448),R(m,.38,-2.1,.106,.76,5523511);for(let D of[-1,1]){x(m+D*.96,.46,-2.1,.48,.085,.48,16776435),x(m+D*1.18,.72,-2.1,.058,.56,.48,16776435);for(let O of[-1,1])for(let G of[-1,1])x(m+D*.96+O*.2,.22,-2.1+.19*G,.056,.44,.056,16776435)}}for(let m=pt+2;m<t.length;m+=3)t.positions[m]+=1.28;x(10.24,1.99,1.31,.125,3.96,.115,5460820),x(10.24,4,1.31,.81,.11,.49,4671558);for(let m of[-1,1])x(10.24+m*.189,3.88,1.36,.28,.152,.23,15196374);for(let m=0;m<12;m++)x(8.55+m*.15,.74,1.29,.044,1.49,.065,c);for(let m of[.12,1.34])x(9.37,m,1.29,1.78,.066,.071,o);for(let m=0;m<26;m++){let D=16.5+m*.77;w("leaf",D,.6,-3.37,.71,.73+.45*r(),.4,m%2?6314295:6713412)}for(let[m,D]of[[18.4,-1.96],[23.5,-3.51]]){R(m,1.67,D,.15,3.2,6639673);for(let O=0;O<12;O++){let G=O*2.4,rt=3.25+r()*1.45,$=m+dt(G)*(m<20?1.9:1.14),at=D+ut(G)*1.22;if(C([m,1.75,D],[$,rt,at],.113,6639157),w("leaf",$,rt,at,1.06,m<20?.84:1.41,1.03,[4544823,5270069,6652225,6521673][O%4]),m<20)for(let ft=0;ft<13;ft++){let Et=$+r()*1.4-.7,xt=at+r()*1.24-.62;p([Et-.13,rt,xt],[Et+.13,rt,xt+.1],[Et+.1,rt-.6-r()*1.98,xt+.12],[7901769,7178303,6387762][ft%3])}}}w("leaf",18.13,.32,0,2.04,.8,1.04,4294262),x(18.12,.46,.855,2.24,.57,.132,15183682),x(18.12,.46,.93,2.17,.49,.036,10957347);for(let m=0;m<3;m++){let D=17.12+m*.94,O=m===1?1.53:1.37;w("leaf",D,O,0,.45,.245,.227,[15125657,12818016,15261631][m]);for(let G of[-1,1]){for(let rt of[-1,1])C([D+G*.27,O-.04,rt*.12],[D+G*.29,O-.54,rt*.17],.083,12492650);C([D+.29,O+.51,G*.084],[D+.21,O+.71,G*.125],.043,7555122)}C([D+.27,O,.01],[D+.34,O+.43,0],.166,14468507),w("leaf",D+.42,O+.4,.016,.227,.129,.139,15848868,-.27)}let ot=21.12;R(ot,.14,0,.855,.14,16776435),R(ot,.347,0,.656,.34,15183682);for(let m=0;m<24;m++){let D=m*T/12,O=m%2?.647:.592,G=(xt,Ft,V)=>[ot+(O+Ft)*ut(D+xt),V,(O+Ft)*dt(D+xt)],rt=G(-.245,.073,.48),$=G(.245,.073,.48),at=G(0,.038,m%2?.68:.81),ft=G(0,.119,.475),Et=G(0,-.052,.245);p(Et,ft,rt,15183682),p(Et,$,ft,15115051),p(rt,ft,at,16767858),p(ft,$,at,15183682)}A(ot,.792,0,.55,.345,.53,16776435);let Mt=[[.944,.393],[1.03,.657],[1.137,.684],[1.215,.536],[1.54,.368],[1.984,.273],[2.26,.328],[2.4,.187],[2.48,.141]],j=(m,D)=>{let O=m*T/18,[G,rt]=Mt[D],$=rt*(1+.072*dt(O*9));return[ot+$*ut(O),G+(D===2||D===1?.053*ut(O*6):0),$*dt(O)*.875]};for(let m=0;m<36;m++)for(let D=0;D<Mt.length-1;D++)u(j(m,D),j(m+1,D),j(m+1,D+1),j(m,D+1),D===1?16772538:m%4===0?15394015:16776435);A(ot,2.666,-.158,.489,.49,.08,16767858),A(ot,2.646,-.063,.304,.401,.212,16776435),A(ot,2.705,.008,.225,.28,.203,3745843),A(ot,2.65,.064,.192,.241,.174,16769742),A(ot,2.569,.235,.052,.013,.009,12735052);for(let m of[-1,1])A(ot+m*.085,2.67,.213,.044,.011,.012,5714730),w("orb",ot+m*.344,1.98,.121,.15,.492,.18,16776435,.225*m),C([ot+m*.406,1.91,.16],[ot+m*.151,2.12+.125*m,.351],.121,16768445),w("orb",ot+m*.136,2.163+.125*m,.365,.06,.12,.044,16768445,.41*m),C([ot+m*.166,2.427,.13],[ot,2.164,.302],.028,16767858),C([ot+m*.25,2.731,.041],[ot+m*.375,2.106,.107],.11,16776435);let gt=t.length,It=23.24;w("leaf",It,.913,0,1.29,1.209,.51,3684679),w("leaf",It+.985,.685,.04,.539,.858,.481,4342608),w("leaf",It-.97,.458,.023,.511,.545,.45,3487814),x(It,.87,.376,1.58,1.51,.22,3487043);let Ht=16767556;x(It-.457,1.162,.514,.087,.454,.056,Ht);for(let m of[-1,1])x(It-.457,1.162+m*.204,.515,.22,.059,.056,Ht),A(It+.073+m*.162,1.26,.513,.206,.194,.059,15020328);p([It-.28,1.221,.541],[It+.073,.896,.541],[It+.426,1.221,.541],15020328),[[[0,0],[0,1],[1,1],[1,.51],[0,.51]],[[0,0],[0,1],[1,1],[1,0],[1,.46],[0,.46]],[[0,1],[0,0],[1,0]],[[0,0],[0,1],[1,1],[1,0],[0,0]],[[0,0],[0,1],[0,.5],[1,.5],[1,1],[1,0]]].forEach((m,D)=>{let O=([G,rt])=>[It-.644+D*.274+G*.192,.362+rt*.398,.526];for(let G=1;G<m.length;G++)C(O(m[G-1]),O(m[G]),.056,Ht)}),N("\u6B22\u8FCE\u5149\u4E34",It,1.555,.531,.166,Ht),N("\u5DF4\u7F57",It+.894,.59,.556,.244,15112125,!0);for(let m=gt+2;m<t.length;m+=3)t.positions[m]+=.68;x(It,.055,1.11,3.14,.062,.62,13288887),N("\u6CF0\u5F00\u7F8A\u4E09",18.12,.46,.982,.348,16767858);let v=t.length,H=26.68;x(H,.183,0,1.62,.215,.974,5460572);for(let m=0;m<7;m++)R(H-.33+.19*ut(m),.3+.017*m,.2+.162*dt(m),.122,.033,15183682);w("orb",H+.025,1.225,0,.66,.3,.31,15183682,-.91),A(H+.321,.873,0,.364,.336,.301,14064434),w("orb",H-.317,1.797,0,.18,.46,.228,15183682,.33),w("orb",H-.506,2.116,0,.312,.166,.182,16767858,-.061);for(let m of[-1,1]){w("leaf",H-.365,2.32,m*.111,.064,.153,.046,15183682,-.39),A(H-.541,2.159,m*.17,.029,.03,.024,3155765);let D=.177*m,O=[H+.23+m*.118,.558,D],G=[H-.583,1.32+.19*m,D];C([H+.242,.905,D],O,.137,15183682),C(O,[H+.324+m*.139,.326,D],.093,16767858),C([H-.204,1.544,D],G,.133,15183682),C(G,[H-.898,1.129+.193*m,D],.091,16767858),x(H-.908,1.123+.193*m,D,.128,.132,.107,14131259,.61)}w("leaf",H+.703,.65,0,.145,.464,.147,12419112,.389);for(let m=v+2;m<t.length;m+=3)t.positions[m]-=.85;x(26.63,.066,-.85,2.12,.084,1.28,13289660);for(let m=Qt;m<t.length;m+=3){let D=t.positions[m];t.positions[m]=-37+t.positions[m+2],t.positions[m+2]=28.5-D}qt=t.length;let st=(m,D)=>[on.u+on.width*D*ut(m),.087,on.v+on.depth*D*dt(m)];for(let m=0;m<48;m++){let D=m*T/24,O=(m+1)*T/24;for(let at=0;at<6;at++){let ft=at/6;u(st(D,ft),st(D,ft+1/6),st(O,ft+1/6),st(O,ft),[2510153,2377800,2444361,2707533,2575948][Math.floor(r()*5)])}let[G,rt,$]=st(D,1);w("leaf",G,rt+.02,$,.311,.129+r()*.098,.291,[9733753,11245954,9734525,12235172][m%4])}for(let m=0;m<160;m++){let[D,O,G]=st(r()*T*2,.885*Math.sqrt(r()));if(m<88){let rt=r()*T*2,$=.65+r()*.69,at=(Tt,Ct,yt=0)=>[D+$*(dt(rt)*Tt-ut(rt)*Ct),O+.012+yt,G+$*(ut(rt)*Tt+dt(rt)*Ct)],ft=[15495233,13460794,16508110,13287853,15704140,8750709][m%6],Et=at(.166,0),xt=at(-.133,0),Ft=at(.042,-.048),V=at(.042,.048),vt=at(-.054,0,.012);p(Et,Ft,vt,ft),p(Et,vt,V,ft),p(V,vt,xt,m%4===0?16246479:ft),p(xt,vt,Ft,ft),p(xt,at(-.213,.045),at(-.213,-.045),ft)}else p([D-.09,O+.014,G],[D+.12,O+.014,G+.012],[D,O+.014,G-.012],6587516)}let nt=(m,D,O)=>[bn.u+D*.68,xo(m)+O,bn.v-m*bn.half];for(let m=0;m<24;m++){let D=m/12-1,O=(m+1)/12-1;u(nt(D,-1,0),nt(D,1,0),nt(O,1,0),nt(O,-1,0),m%2?9863797:10455673);for(let G of[-1,1]){u(nt(D,G,-.246),nt(D,G,.045),nt(O,G,.045),nt(O,G,-.246),1411425),m%4===0&&C(nt(D,G,.021),nt(D,G,.941),.104,9916983),m===23&&C(nt(O,G,.021),nt(O,G,.941),.104,9916983);for(let rt of[.479,.891])C(nt(D,G,rt),nt(O,G,rt),rt>.5?.124:.079,9916983)}}for(let m of[-1,1]){u(nt(-.152,m*1.026,.05),nt(-.12,m*1.026,-.255),nt(.12,m*1.026,-.255),nt(.152,m*1.026,.05),10696226);for(let D=-1;D<=1;D++)C(nt(D*.061,m*1.044,-.173),nt(D*.061,m*1.044,-.028),.037,16767858)}}{let T=function(m,D,O,G,rt,$){let at=[];for(let ft=0;ft<5;ft++){let Et=[];for(let xt=0;xt<10;xt++){let Ft=(xt+r()*.38)*Math.PI/5,V=[.72,1,.94,.68,.17][ft]*(.88+.2*r());Et.push([m+G*V*Math.cos(Ft),D+rt*([-1,-.38,.22,.76,.95][ft]+.16*r()),O+$*V*Math.sin(Ft)])}if(at.push(Et),ft)for(let xt=0;xt<10;xt++){let Ft=(xt+1)%10,V=at[ft-1];u(V[Ft],V[xt],Et[xt],Et[Ft],lt[Math.floor(r()*lt.length)])}}for(let ft=0;ft<10;ft++)p(at[4][ft],at[4][(ft+1)%10],[m,D+rt,O],9535864)},pt=function(m,D,O,G,rt){let $=at=>[m+G*Math.cos(at*Math.PI/16),D+G*Math.sin(at*Math.PI/16),O];for(let at=0;at<32;at++)p([m,D,O],$(at),$(at+1),rt)},ot=function(m,D,O,G,rt,$,at){for(let ft of[.44,.88])C([m,O+ft,D],[G,$+ft,rt],.083,P);for(let ft=0;ft<=at;ft++){let Et=ft/at;R(m+Et*(G-m),O+.45+Et*($-O),D+Et*(rt-D),.065,.98,P)}},st=function(m,D){let O=Math.PI*(m/16-.5);return[40.9+(D?.38:.63)*Math.cos(O),3.22+.76*Math.sin(O),-4.03]},_=an.height,P=8409146,L=15252560,B=13024426,lt=[7494740,7954777,5851721,9533292,7628641,6769734];x(34,2.04,-9.4,14,4.08,5.2,7494997),x(34,4.13,-9.4,14,.1,5.2,B),x(31.43,1.65,-4.05,4.2,3.3,5.7,6771799),x(35,1.85,-6,5.94,3.7,3.1,7231056);for(let m=0;m<5;m++)T(30.35+m*1.38,1.83,-5.65,1.16,2.34,1.94),m<3&&T(30.25+m*1.19,1.39,-2.75,1.03,2.26,2.44);for(let[m,D,O,G,rt,$]of[[29.85,.89,-.27,.61,1.54,1.31],[30.1,1.97,-.64,.97,1.98,1.37],[31,.65,.17,1.41,1.36,1.26],[32.18,.7,.05,1.12,1.03,1.31],[33.14,1.36,-.65,.76,1.87,1.52],[36.98,1.31,-1.31,.87,1.76,2.14],[37.2,1.52,-3.53,.9,1.84,1.55],[32.7,2.15,-4.14,1.46,1.58,1.32]])T(m,D,O,G,rt,$);for(let m=0;m<3;m++){let D=1.73-.2*m,O=.16*(m+1);for(let G=0;G<16;G++){let rt=($,at)=>[35-D*Math.cos($*Math.PI/16),at,-.32+D*Math.sin($*Math.PI/16)];u(rt(G,O-.16),rt(G+1,O-.16),rt(G+1,O),rt(G,O),m%2?o:L),p(rt(G,O),rt(G+1,O),[35,O,-.32],B)}}x(35,.24,-2.41,3.1,.48,4.2,B);for(let m of[33.48,36.52])x(m,1.16,-2.38,.66,2.32,4.13,8877419);for(let m=0;m<18;m++){let D=(O,G,rt=!1)=>{let $=O*Math.PI/18;return[35-(rt?1.83:1.19)*Math.cos($),2.12+(rt?1.48:1.08)*Math.sin($),G]};u(D(m,-.32),D(m+1,-.32),D(m+1,-4.56),D(m,-4.56),lt[m%6]),u(D(m,-.32),D(m,-.32,!0),D(m+1,-.32,!0),D(m+1,-.32),11573893),u(D(m,-.32,!0),D(m,-4.56,!0),D(m+1,-4.56,!0),D(m+1,-.32,!0),lt[(m+2)%6])}for(let m of[-1,1])for(let D=0;D<2;D++){let O=35+m*(1.45+D*.22),G=-.288+D*.007;C([O,.25,G],[O-m*.1,2.21,G],.036,4808778);for(let rt=0;rt<6;rt++){let $=.51+rt*.255,at=rt%2?1:-1,ft=O-m*.05*$;p([ft,$,G+.03],[ft+at*.21,$+.33,G+.03],[ft+.08*at,$+.21,G+.04],4356181)}}x(35,.7,-4.03,1.89,.44,.67,6706246),x(35,.945,-4.03,1.97,.055,.71,L),Y(35,.972,-4.06,.93,11631925);for(let m of[34.3,35.7])R(m,1.18,-3.87,.05,.42,o),A(m,1.44,-3.87,.032,.072,.035,d);w("leaf",31,1.95,.04,1.04,.25,.68,L);let ut=14191167,dt=3679261;A(31,2.69,.06,.73,.35,.31,ut);for(let m of[-1,1])for(let D of[-1,1]){let O=31+D*.46+m*.055,G=.06+m*.19;w("orb",O,2.42,G,.135,.34,.132,ut,D*.11),A(O-.06,2.178,G,.156,.086,.123,d);for(let rt=0;rt<3;rt++)R(O,2.31+.095*rt,G,.141,.033,dt)}for(let m=0;m<9;m++){let D=30.47+m*.13,O=2.7+.35*Math.sqrt(1-((D-31)/.73)**2);for(let G of[-1,1]){let rt=[D-.04,O,.06],$=[D+.05,O,.06],at=[D+.067,O-.124,.06+G*.27],ft=[D-.023,O-.124,.06+G*.27];u(rt,$,at,ft,dt),p(at,ft,[D-.024,2.56+m%2*.1,.06+G*.32],dt)}}A(30.39,2.74,.23,.31,.31,.29,ut);for(let m of[-1,1]){A(30.39+m*.193,2.955,.22,.092,.102,.065,dt),A(30.39+m*.075,2.655,.492,.103,.074,.071,16772036),A(30.39+m*.113,2.798,.497,.036,.023,.021,dt);for(let D=0;D<3;D++)p([30.39+m*.224,2.7+D*.071,.439],[30.39+m*.261,2.75+D*.071,.406],[30.39+m*.139,2.72+D*.071,.494],dt)}A(30.39,2.707,.548,.051,.031,.033,dt);for(let m=0;m<9;m++){let D=O=>[31.58+.41*Math.sin(O*.32),2.73-.095*O,.1+O*.04];C(D(m),D(m+1),.08,m%2?ut:dt)}pt(31,1.16,1.49,.482,L),pt(31,1.16,1.494,.46,12138537),x(30.94,.152,1.69,.65,.295,.47,9528133),w("orb",30.94,.492,1.69,.315,.212,.181,L,-.24),A(30.714,.619,1.71,.156,.149,.152,d);for(let m of[-1,1])A(30.78,.759,1.71+m*.093,.072,.082,.041,L),A(30.68,.686,1.71+m*.131,.024,.028,.018,h),A(31.04,.386,1.69+m*.15,.171,.084,.079,L);T(32.32,.286,1.17,1.05,.615,.82),T(32.41,.21,1.51,.71,.2,.45),x(32.52,.57,1.91,.837,.387,.048,o);for(let[m,D]of[10,14,8].entries())for(let O=0;O<D;O++)x(32.53+(O-D/2)*.048,.675-m*.104,1.939,.029,.056+Math.sin(m+O)*.012,.009,d);let{lower:Mt,upper:j,descent:gt,edge:It,run:Ht}=an;for(let m=0;m<2;m++){let D=m?j:Mt,O=[D-.88,D+.88],G=1.1-m*4.38,rt=m*2.09;for(let $=0;$<11;$++){let at=rt+($+1)*.19,ft=G-.16-$*.32;x(D,at/2-.018,ft,1.87,at-.036,.32,6640458),x(D,at-.104,ft+.161,1.87,.174,.012,$%2?o:L),x(D,at-.019,ft,1.88,.038,.332,B)}for(let $ of O)ot($,G,rt+.14,$,G-3.52,rt+2.14,3)}x(40.26,1.045,-2.85,6.32,2.09,.86,10387305),x(41.37,1.045,-3.96,4.1,2.09,1.36,8481117),x(42.55,1.045,-.895,1.74,2.09,3.05,7492685),x(41.59,1.1,-5.11,4,.37,.14,10982760),x(41.59,1.6,-4.77,4,3.2,.2,15125910);for(let m=0;m<13;m++)x(39.94+m*.28,3.54,-4.77,.055,.68,.06,h);x(41.59,3.87,-4.77,4,.095,.1,h),ot(j-.88,-2.44,2.09,Mt-.88,-2.44,2.09,3),ot(j+.88,-3.26,2.09,39.3,-3.26,2.09,1);for(let m=0;m<22;m++){let D=Ht/22,O=(m+1)*_/22,G=It+Ht-D*(m+.5);x(gt,O/2,G,1.9,O,D,10984586),x(gt,O-.02,G,1.94,.04,D+.018,m%3?13419957:12564908)}for(let m of[-1,1]){let D=gt+.9*m;ot(D,It+Ht,.12,D,It,_+.06,8)}ot(gt+.9,-6.91,_,j-.88,-6.91,_,6),ot(j+.88,-6.91,_,40.8,-6.91,_,2),ot(27.2,-6.91,_,27.2,-11.8,_,3),ot(27.2,-11.8,_,40.8,-11.8,_,8),ot(40.8,-11.8,_,40.8,-6.91,_,3);for(let m of[27.25,32.12,40.73])R(m,_+1.78,-11.74,.034,3.56,4607312),R(m,_+3.56,-11.74,.255,.052,3225143),R(m,_+3.525,-11.74,.21,.021,d);for(let m=0;m<4;m++)T(42.61,.91,.82-m*.93,.87,1.1,.71),T(42.56,.32,1.12-m*.93,.86,.5,.65);x(42.57,2.086,-.51,1.69,.071,3.36,B);let U=t.length,v=29.52;R(v,.48,.91,.47,.96,13145158),A(v,1.43,.91,.38,.54,.29,o),A(v,1.92,.91,.32,.3,.28,15642755),A(v,1.88,1.165,.151,.094,.061,16159097),R(v,2.17,.91,.239,.07,h),A(v,2.21,.91,.153,.103,.149,h);for(let m of[-1,1])A(v+.28*m,2.02,.9,.12,.139,.06,15244405),A(v+.12*m,1.99,1.17,.027,.032,.022,h),A(v+.06*m,1.89,1.222,.019,.022,.013,h),A(v+.31*m,1.49,1.089,.13,.19,.12,L);for(let m=U+2;m<t.length;m+=3)t.positions[m]-=.56;for(let m=0;m<4;m++)T(37.95+m*.37,1.1,-.28-m*.57,.98,1.12+m*.16,1.14);for(let m=0;m<10;m++){let D=38.96-m*.19,O=.24+m*.263,G=1.13-m*.125;w("leaf",D,O,G,.39,.21,.49,m%2?L:l),R(D,O+.16,G+.145,.17,.048,d)}let H=t.length;for(let m=0;m<3;m++)A(37.9,2.1+m*.14,.18,.43-.06*m,.14,.3,11700542);w("orb",37.86,2.68,.13,.246,.49,.143,10451262,.23),A(37.73,3.07,.27,.213,.12,.211,L);for(let m=0;m<6;m++)C([37.78,2.5+m*.074,.27],[38.01-m*.03,2.5+m*.074,.27],.027,d);for(let m=H+2;m<t.length;m+=3)t.positions[m]+=.53;x(42.48,2.34,-3.89,.73,.51,.69,L),A(42.48,2.82,-3.86,.225,.27,.21,15458502),A(42.48,3.12,-3.81,.173,.169,.153,15458502);for(let m of[-1,1])w("orb",42.48+m*.09,3.37,-3.82,.062,.184,.044,15656658,-m*.28),A(42.48+m*.073,3.14,-3.68,.019,.021,.018,h);x(41.05,2.28,-3.9,.88,.4,.76,11883072);for(let m=0;m<16;m++)u(st(m,!1),st(m+1,!1),st(m+1,!0),st(m,!0),L);w("leaf",41.15,3,-3.82,.28,.66,.23,3442078),A(41.15,3.57,-3.82,.132,.176,.125,15452567),w("leaf",41.15,3.4,-3.72,.089,.236,.124,15986398);for(let m of[-1,1])C([41.15+m*.11,3.34,-3.82],[41.15+m*.23,3.1,-3.63],.148,d);for(let[m,D,O]of[[30.12,_,-7.4],[39.9,_,-10.83],[30.06,3.45,-3.31],[32.17,2.86,-2.18]]){R(m,D+.76,O,.084,1.58,P);for(let G=0;G<4;G++){let rt=G%2?1:-1;C([m,D+G*.31+.5,O],[m+rt*.28,D+.79+G*.31,O],.064,P),w("leaf",m+rt*.24,D+.84+G*.31,O,.55-G*.046,.266,.49,G%2?3760444:4549427)}}R(34.75,4.03,-6.22,1.17,.59,13218951);for(let m=0;m<9;m++){let D=m*Math.PI*2/9;A(34.75+.73*Math.cos(D),4.38,-6.22+.73*Math.sin(D),.375,.195,.35,m%2?8436430:12837611)}Y(34.75,4.39,-6.22,1.82,12401702);for(let m of[-1,1])for(let D=0;D<13;D++){let O=G=>[34.75+m*(.12+G*.091),6.54+.18*G-.01*G*G,-6.27-G*.061];C(O(D),O(D+1),.028,D%2?h:L)}let nt=(m,D,O)=>[38.45+Math.cos(m*Math.PI/3)*D,_+O,-9.27+Math.sin(m*Math.PI/3)*D];for(let m=0;m<6;m++){R(...nt(m,1.77,1.31),.135,2.62,o);for(let O of[.11,2.41])R(...nt(m,1.77,O),.165,.125,L);C(nt(m,1.77,2.56),nt(m+1,1.77,2.56),.208,c),m>1&&C(nt(m,1.77,.42),nt(m+1,1.77,.42),.25,9589570);let D=(O,G)=>{let rt=2.49*(1-G),$=2.72+1.4*G*G+.22*Math.pow(2*O-1,4)*(1-G),at=nt(m,rt,$),ft=nt(m+1,rt,$);return[at[0]*(1-O)+ft[0]*O,at[1],at[2]*(1-O)+ft[2]*O]};for(let O=0;O<12;O++){let G=O/12,rt=(O+1)/12;for(let $=0;$<4;$++){let at=$/4,ft=($+1)/4;u(D(G,at),D(G,ft),D(rt,ft),D(rt,at),O%2?2637916:3296619),O===0&&C(D(G,at),D(G,ft),.096,1782347)}C(D(G,0),D(rt,0),.097,2701906)}p(nt(m,2.29,2.66),nt(m+1,2.29,2.66),[38.45,_+2.66,-9.27],f)}R(38.45,_+4.1,-9.27,.105,.32,2701906),A(38.45,_+4.29,-9.27,.112,.139,.112,L),x(38.45,_+2.31,-7.69,1.31,.45,.104,L),x(38.45,_+2.31,-7.625,1.24,.4,.04,c);for(let m of[29.25,33.21,36.7]){R(m,_+.21,-11.21,.29,.42,g),R(m,_+.44,-11.21,.446,.068,f),pt(m,_+.58,-11.68,.443,L),x(m,_+.58,-11.666,.19,.19,.044,P);for(let D=0;D<28;D++){let O=G=>[m+.406*Math.sin(G*Math.PI/14),_+.58+.406*Math.cos(G*Math.PI/14),-11.666];C(O(D),O(D+1),.018,c)}}}N("\u4F5B\u7F18",31,1.16,1.51,.334,d,!0),x(32.42,.024,2.31,6.12,.052,1.04,13354423);for(let[_,P,L]of[[31.26,3.68,-5.25],[32.91,3.51,-3.57],[36.38,3.55,-5.51],[29.31,1.42,-1.86]]){R(_,P+.64,L,.067,1.38,7754555);for(let B=0;B<4;B++){let lt=(B%2?1:-1)*.21;C([_,P+.19+B*.285,L],[_+lt,P+.41+B*.285,L],.066,7754555),w("leaf",_+lt,P+.48+B*.285,L,.458-.041*B,.21,.32,B%2?4677929:3299122)}}let it=t.positions;for(let _=qt;_<t.length;_+=3)it[_]+=-63.6,it[_+2]+=-5.1;function ct(_){let P=new De;P.setAttribute("position",new xe(_.positions.subarray(0,_.length),3)),P.setAttribute("color",new xe(_.colors.subarray(0,_.length),3)),P.computeVertexNormals();let L=new Ce(P,new fs({vertexColors:!0,side:Ge}));L.castShadow=L.receiveShadow=!0;let{position:B,color:lt}=P.attributes;for(let T=0;T<B.count;T++){let ut=B.getX(T),dt=B.getZ(T),pt=B.getY(T);if(ut- -63.6>33.55&&ut- -63.6<36.45&&dt- -5.1<-.3&&dt- -5.1>-4.6&&pt<3.28){let ot=Math.max(.18,1+(dt- -5.1+.3)*.52);lt.setXYZ(T,lt.getX(T)*ot,lt.getY(T)*ot,lt.getZ(T)*ot)}}return L}return[ct(t),ct(e)]}function Xc(i){let e=new Uint8Array(262144),n=70849,s=()=>(n=n*16807%2147483647)/2147483647,r=new Float32Array(256*256);for(let a=1;a<=64;a*=2){let c=256/a,l=Float32Array.from({length:c*c},()=>s()-.5),d=(h,f)=>l[f%c*c+h%c];for(let h=0;h<256;h++)for(let f=0;f<256;f++){let g=Math.floor(f/a),y=Math.floor(h/a),b=f/a-g,p=h/a-y;r[f+256*h]+=((d(g,y)*(1-b)+d(g+1,y)*b)*(1-p)+(d(g,y+1)*(1-b)+d(g+1,y+1)*b)*p)*(a===1?36:22)}}for(let a=0;a<r.length;a++){let c=Math.min(255,Math.round(230+r[a]));e.set([c,c,c,255],4*a)}let o=new os(e,256,256);o.wrapS=o.wrapT=bi,o.magFilter=Fe,o.minFilter=nn,o.generateMipmaps=!0,o.needsUpdate=!0;for(let a of i){let{position:c,normal:l}=a.geometry.attributes,d=new Float32Array(c.count*2);for(let h=0;h<c.count;h++){let f=Math.abs(l.getX(h)),g=Math.abs(l.getY(h)),y=Math.abs(l.getZ(h));d[2*h]=(f>g&&f>y?c.getZ(h):c.getX(h))*.37,d[2*h+1]=(g>f&&g>y?c.getZ(h):c.getY(h))*.37}a.geometry.setAttribute("uv",new xe(d,2)),a.material.map=o,a.material.color.setScalar(1.1)}return o}function Tm(i){let n=new Float32Array(1187840);for(let{p:s,m:r}of i)if(r.visible)for(let o=0;o<s.length;o+=9){let a=s[o+1],c=s[o+4],l=s[o+7];if(Math.max(a,c,l)<.05)continue;let d=(s[o]+a*.625)*18+840,h=(s[o+2]-a*.65625)*18+519,f=(s[o+3]+c*.625)*18+840,g=(s[o+5]-c*.65625)*18+519,y=(s[o+6]+l*.625)*18+840,b=(s[o+8]-l*.65625)*18+519,p=Math.max(0,Math.ceil(Math.min(d,f,y))),u=Math.min(1279,Math.floor(Math.max(d,f,y))),I=Math.max(0,Math.ceil(Math.min(h,g,b))),w=Math.min(927,Math.floor(Math.max(h,g,b))),x=(g-b)*(d-y)+(y-f)*(h-b);if(p>u||I>w||Math.abs(x)<1e-4)continue;let R=(g-b)/x,A=(b-h)/x;for(let C=I;C<=w;C++){let F=R*(p-y)+(y-f)*(C-b)/x,S=A*(p-y)+(d-y)*(C-b)/x,M=C*1280+p;for(let N=p;N<=u;N++,M++,F+=R,S+=A)F>=0&&S>=0&&F+S<=1&&(n[M]=Math.max(n[M],l+F*(a-l)+S*(c-l)))}}return n}function qc(i,t){let e=i.getContext("2d"),n=new W(-.45,.78,.51).normalize(),s=t.map(f=>{let{color:g,normal:y,position:b}=f.geometry.attributes,p=new Uint32Array(b.count/3),u=new W,I=new Xt;for(let w=0;w<b.count;w+=3)u.fromBufferAttribute(y,w),I.fromBufferAttribute(g,w).multiplyScalar(.5+.7*Math.max(0,n.dot(u))).convertLinearToSRGB(),p[w/3]=255<<24|Math.min(255,255*I.b)<<16|Math.min(255,255*I.g)<<8|Math.min(255,255*I.r);return{p:b.array,rgb:p,m:f}}),r,o,a=0,c=0,l,d;function h(f){let g=i.width,y=i.height;(g!==a||y!==c)&&(l=e.createImageData(g,y),d=new Float32Array(g*y),a=g,c=y),d.fill(0);let b=new Uint32Array(l.data.buffer);b.fill(0),f.updateMatrixWorld();let p=f.matrixWorldInverse.elements,u=y/2/Math.tan(Math.PI*f.fov/360),I=(F,S,M)=>p[0]*F+p[4]*S+p[8]*M+p[12],w=(F,S,M)=>p[1]*F+p[5]*S+p[9]*M+p[13],x=(F,S,M)=>-p[2]*F-p[6]*S-p[10]*M-p[14];function R(F,S,M,N,k,Z,J,Q,K,X){if(M<.06&&Z<.06&&K<.06)return;if(M<.06||Z<.06||K<.06){let _=[],P=[[F,S,M],[N,k,Z],[J,Q,K]];for(let L=0;L<3;L++){let B=P[L],lt=P[(L+1)%3];if(B[2]>=.06&&_.push(B),B[2]<.06!=lt[2]<.06){let T=(.06-B[2])/(lt[2]-B[2]);_.push([B[0]+T*(lt[0]-B[0]),B[1]+T*(lt[1]-B[1]),.06])}}for(let L=2;L<_.length;L++){let B=_[0],lt=_[L-1],T=_[L];R(B[0],B[1],B[2],lt[0],lt[1],lt[2],T[0],T[1],T[2],X)}return}M=1/M,Z=1/Z,K=1/K,F=g/2+F*u*M,N=g/2+N*u*Z,J=g/2+J*u*K,S=y/2-S*u*M,k=y/2-k*u*Z,Q=y/2-Q*u*K;let mt=Math.max(0,Math.ceil(Math.min(F,N,J))),_t=Math.min(g-1,Math.floor(Math.max(F,N,J))),St=Math.max(0,Math.ceil(Math.min(S,k,Q))),Lt=Math.min(y-1,Math.floor(Math.max(S,k,Q)));if(_t<mt||Lt<St)return;let Bt=(k-Q)*(F-J)+(J-N)*(S-Q);if(Math.abs(Bt)<1e-4)return;let Qt=(k-Q)/Bt,qt=(J-N)/Bt,it=(Q-S)/Bt,ct=(F-J)/Bt;for(let _=St;_<=Lt;_++){let P=Qt*(mt-J)+qt*(_-Q),L=it*(mt-J)+ct*(_-Q);for(let B=mt;B<=_t;B++,P+=Qt,L+=it){if(P<0||L<0||P+L>1)continue;let lt=K+(M-K)*P+(Z-K)*L,T=_*g+B;lt>d[T]&&(d[T]=lt,b[T]=X)}}}for(let{p:F,rgb:S,m:M}of s)if(M.visible)for(let N=0;N<F.length;N+=9){let k=F[N],Z=F[N+1],J=F[N+2],Q=F[N+3],K=F[N+4],X=F[N+5],Y=F[N+6],mt=F[N+7],_t=F[N+8],St=x(k,Z,J),Lt=x(Q,K,X),Bt=x(Y,mt,_t);St<.06&&Lt<.06&&Bt<.06||R(I(k,Z,J),w(k,Z,J),St,I(Q,K,X),w(Q,K,X),Lt,I(Y,mt,_t),w(Y,mt,_t),Bt,S[N/9])}(!r||o!==t[1].visible)&&(r=Tm(s),o=t[1].visible);let A=f.matrixWorld.elements,C=Math.max(3,Math.round(g*.007));for(let F=0;F<y;F++)for(let S=0;S<g;S++){let M=F*g+S,N=d[M];if(!N)continue;let k=0;for(let it=1;it<=C&&it<=S&&it<=F&&it<g-S&&it<y-F;it*=3){let ct=d[M+it],_=d[M-it],P=d[M+g*it],L=d[M-g*it],B=.02*N*it;ct+_>2*N+B&&Math.abs(ct-_)<.34*N&&(k+=.097),P+L>2*N+B&&Math.abs(P-L)<.34*N&&(k+=.097)}let Z=(S-g/2)/u,J=(y/2-F)/u,Q=A[13]+(A[1]*Z+A[5]*J-A[9])/N,K=A[12]+(A[0]*Z+A[4]*J-A[8])/N,X=A[14]+(A[2]*Z+A[6]*J-A[10])/N,Y=(K+.625*Q)*18+840,mt=(X-.65625*Q)*18+519,_t=Math.floor(Y)+1280*Math.floor(mt),St=Y-Math.floor(Y),Lt=mt-Math.floor(mt),Bt=Q+.115,Qt=((r[_t]>Bt?1-St:0)+(r[_t+1]>Bt?St:0))*(1-Lt)+((r[_t+1280]>Bt?1-St:0)+(r[_t+1281]>Bt?St:0))*Lt,qt=((Math.imul(K*83|0,1134499)^Math.imul(X*83|0,323773)^Math.imul(Q*83|0,939227))&63)/63;if(k=Math.min(.6,k+Qt*.195+qt*.044),k>0){let it=b[M],ct=1-k;b[M]=255<<24|(it>>16&255)*ct<<16|(it>>8&255)*ct<<8|(it&255)*ct}}e.putImageData(l,0,0)}return h}var He=yo(th());function Oe(i,t,e,n,s,r){return[-63.6+i,t,-5.1+e,n,s,0,r]}var Mn=[{label:["Temple","\u5168\u666F"],views:[[1,2.4,0,.48,.55,32,48],[-15.25,2.1,1.25,.12,.87,56,49],[1,2,0,.04,1.47,30,45],[-31,1.9,1,.21,.91,36,44]]},{label:["Forecourt","\u524D\u5EAD"],views:[[12.5,1.55,6,1.5,.1,0,70],[5.25,1.48,4.25,-1.9,.11,0,58],[0,1.67,15.75,0,-.08,0,68]],photos:["127319"]},{label:["Entrance","\u5BAB\u95E8"],views:[[0,1.62,7,0,-.04,0,64],[-4.7,1.62,5,-.7,-.04,0,65],[2.5,1.65,2.4,.33,0,0,62]]},{label:["Prayer hall","\u5927\u6BBF"],views:[[.6,1.62,-1.9,-.1,.03,0,60],[-3.1,1.59,-3,-.37,.03,0,61],[3.3,1.72,-3,.44,.03,0,58]],photos:["127320","127321","127320"]},{label:["Main altar","\u4E3B\u795E\u575B"],views:[[-1.85,1.7,-4,-.17,.02,0,64],[0,1.72,-7.39,0,-.14,0,65],[2.15,1.71,-7.4,.67,-.14,0,57]],photos:["127321"]},{label:["Votive lights","\u5149\u660E\u706F"],views:[[4.56,1.6,-5.4,-.49,0,0,54],[5.81,1.7,-5.96,-.088,-.11,0,51],[3.82,1.69,-7.42,-1.19,-.12,0,62]],photos:["127320"]},{label:["Garden","\u5EAD\u56ED"],views:[[-37+9.3,1.61,28.5-20.1,Math.PI/2-.21,.042,0,68],[-37+3.73,1.57,28.5-20.8,Math.PI/2-.06,.015,0,59],[-37+4.7,1.6,28.5-24.15,Math.PI/2-.119,.09,0,61],[-37+9.06,1.65,28.5-16.98,2.92-Math.PI/2,.03,0,69]],photos:["walk-8","walk-163","walk-158","walk-6"]},{label:["Koi pond","\u9526\u9CA4\u6C60"],views:[Oe(33.37,1.65,9.42,.35,.095,68),Oe(31.8,1.65,8.62,.1,.048,62),Oe(35.27,1.64,7.13,1.21,.26,61),Oe(bn.u,1.65,8.96,0,.12,63)],photos:["walk-16","walk-20","walk-16","walk-15"]},{label:["Grotto","\u77F3\u6D1E"],views:[Oe(35.44,1.65,3.42,.125,.02,68),Oe(33.28,1.65,8.67,.019,-.09,62),Oe(an.lower,1.65,4.05,0,-.19,63),Oe(39.09,1.65,5.06,.43,-.294,67)],photos:["walk-36","walk-23","walk-51","walk-43"]},{label:["Terrace","\u89C2\u666F\u53F0"],views:[Oe(32.38,5.83,-8.54,-1.446,-.09,67),Oe(an.descent+.21,5.83,-7.43,Math.PI-.051,.411,65),Oe(an.descent,3.36,-1.27,Math.PI-.13,.295,63),Oe(an.upper,3.74,-2.79,0,-.29,68),Oe(an.lower,3.17,-1.34,-.36,.099,67)],photos:["walk-86","walk-139","walk-145","walk-77","walk-54"]}];function Yc(i,t,e,n=!1,s=!1){let[r,o,a,c,l,d,h]=t,f=n&&i.aspect<.92;i.rotation.set(-Math.min(1.56,l+(f?.22:0)),c,0,"YXZ");let g=i.aspect,y=je.radToDeg,b=d?h:Math.min(h+Math.max(0,1.25-g)*31,y(2*Math.atan(1.65/g)));i.fov=d?b:je.clamp(b*e,18,104);let p=0;if(d){let u=i.quaternion.clone().invert(),I=Math.tan(je.degToRad(i.fov/2)),w=new W;for(let x of s?[-43.2,-19.8]:n?[-45.6,15.5]:[-9,11])for(let R of[0,s?8.4:10])for(let A of s?[-17.2,19.2]:n?[-17.2,19.2]:[-11,11])w.set(x-r,R-o,A-a).applyQuaternion(u),p=Math.max(p,w.z+Math.max(Math.abs(w.x)/(.91*I*g),Math.abs(w.y)/(.84*I)));p*=e}i.position.set(0,0,p).applyQuaternion(i.quaternion).add(new W(r,o,a)),i.updateProjectionMatrix(),i.updateMatrixWorld()}function Ba(i,t){let e=Math.abs(i);if(e<7.17&&t<.58&&t>-10.68&&(t<-8.64||e>6.48||e>3.25&&t>-.18||t<-5.72&&t>-7.31&&e<4.35||e<1.02&&t<-3.39&&t>-5.72))return null;let n=28.5-t,s=i- -37;if(Math.abs(n-23.24)<1.58&&Math.abs(s-.68)<.8||n>=16&&n<=27.68&&Math.abs(s)<1.12||n>15.7&&n<37&&s<-2.92||n>9.76&&n<15.85&&s<.5)return null;let r=i- -63.6,o=t- -5.1,a=(bn.v-o)/bn.half;if(Math.abs(a)<=1){let y=Math.abs(r-bn.u);if(y<.56)return xo(a);if(y<.84)return null}if(((r-on.u)/on.width)**2+((o-on.v)/on.depth)**2<1)return null;let{height:c,edge:l,descent:d,run:h,lower:f,upper:g}=an;if(r<27||r>43.48||o<-12.1||o>l+h)return 0;if(o<=l){if(r>40.53||r<27.43||o<-11.55)return r>41?0:null;if(Math.hypot(r-30.12,o+7.4)<.78||Math.hypot(r-34.75,o+6.22)<1.33)return null;for(let y=0;y<6;y++){let b=y*Math.PI/3,p=r-38.45,u=o+9.27;if(Math.hypot(p-1.77*Math.cos(b),u-1.77*Math.sin(b))<.31)return null;if(y>=2){let I=b+Math.PI/6;if(Math.abs(p*Math.cos(I)+u*Math.sin(I)-1.53)<.22&&Math.abs(u*Math.cos(I)-p*Math.sin(I))<.91)return null}}return c}return Math.abs(r-d)<.76?c/22*je.clamp(Math.ceil((l+h-o)/(h/22)),0,22):o<=-2.42&&o>=-3.28&&r>g-.68&&r<f+.73?c/2:Math.abs(r-g)<.71&&o<-3.28?c/2+.19*je.clamp(Math.ceil((-3.28-o)/.32),0,11):Math.abs(r-f)<.71&&o>-2.42?.19*je.clamp(Math.ceil((1.1-o)/.32),0,11):Math.abs(r-35)<1.04&&o>-3.39?.16*je.clamp(Math.ceil((1.41-o)/.2),0,3):r>30.49&&r<33.49&&o<2.04||o<1.27||Math.abs(r-d)<1.09?null:0}var Nt=yo(nl());function Em(i,t){let e=new rs,n=new ge(52,1,.045,500),s=zc();e.add(...s);let r=null,o,a=!1;try{let X=i.getContext("webgl2",{antialias:!0,alpha:!0});X&&(r=new po({canvas:i,context:X,alpha:!0,antialias:!0}))}catch{r=null}t.style.display="none",i.style.opacity=r?"1":"0";let c=new _s(16773591,2.08);c.position.set(-33,32,21),c.target.position.set(-13,0,0),e.add(new ms(16775412,16764595,1.82),c,c.target);for(let[X,Y,mt,_t]of[[-.72,2.31,-6.59,1.1],[.72,2.31,-6.59,1.1],[5.88,1.72,-7.57,1.75]]){let St=new gs(16756299,_t,2.4,1.5);St.position.set(X,Y,mt),e.add(St)}let l=r?Xc(s):null;if(r){r.shadowMap.enabled=!0,r.shadowMap.type=xr,c.castShadow=!0,Object.assign(c.shadow.camera,{left:-35,right:35,bottom:-28,top:28,near:1,far:95}),c.shadow.camera.updateProjectionMatrix();let X=window.innerWidth<740?1024:2048;c.shadow.mapSize.set(X,X),c.shadow.normalBias=.023,c.shadow.bias=-12e-5,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0}let d=je.clamp,h=0,f=0,g=1,y=0,[b,p,u,I,w,x,R]=Mn[0].views[0];function A(){y||(y=requestAnimationFrame(S))}function C(){let X=i.clientWidth,Y=i.clientHeight;if(!X||!Y)return;let mt=Math.min(window.devicePixelRatio||1,r?2:1.5,Math.sqrt((r?21e5:72e4)/(X*Y)),3e3/Math.max(X,Y)),_t=Math.max(1,Math.round(X*mt)),St=Math.max(1,Math.round(Y*mt));if(r)try{r.setSize(_t,St,!1),r.setViewport(0,0,_t,St),a=!1}catch{F();return}else t.width!==_t&&(t.width=_t),t.height!==St&&(t.height=St),o||(o=qc(t,s)),t.style.display="block";n.aspect=X/Y,A()}function F(){i.style.opacity="0";let X=r;r=null,X?.dispose(),C()}function S(){if(y=0,Yc(n,[b,p,u,I,w,x,R],g,h===0&&f===1,h===0&&f===3),!r){o?.(n);return}try{let X=r.getContext();if(X.isContextLost()||X.drawingBufferWidth!==i.width||X.drawingBufferHeight!==i.height)return F();if(r.render(e,n),!a&&h===0&&g===1){let Y=new Uint8Array(4);if(X.readPixels(i.width>>1,i.height>>1,1,1,X.RGBA,X.UNSIGNED_BYTE,Y),!Y[3])return F();a=!0}}catch{F()}}let M=typeof ResizeObserver>"u"?null:new ResizeObserver(C);M?.observe(i),window.addEventListener("resize",C),window.addEventListener("pageshow",C),document.addEventListener("visibilitychange",C),window.visualViewport?.addEventListener("resize",C),i.addEventListener("webglcontextlost",F);function N(X){g=d(g*X,x?.2:.38,x?1.8:1.45),A()}function k(X,Y=0){if((X==="stop"||X==="reset"||X==="angle")&&(X==="stop"&&(h=Y,f=0),X==="angle"&&(f=Y),g=1,[b,p,u,I,w,x,R]=Mn[h].views[f]),X==="roof"&&(s[1].visible=!!Y,r&&(r.shadowMap.needsUpdate=!0)),X==="zoom"&&N(Y),(X==="left"||X==="right")&&(I+=(X==="left"?1:-1)*.22),X==="forward"||X==="back")if(x)N(X==="forward"?.87:1.15);else{let mt=X==="forward"?.55:-.55,_t=d(b-Math.sin(I)*mt,-45.15,15.5),St=d(u-Math.cos(I)*mt,-19,20.5);if(_t>=-15.5&&(St<-14.5||St>18))return;let Lt=Ba(_t,St);Lt!==null&&Math.abs(Lt+1.65-p)<.63&&[.25,.5,.75].every(Bt=>Ba(b+Bt*(_t-b),u+Bt*(St-u))!==null)&&(b=_t,u=St,p=Lt+1.65)}A()}let Z=new Map,J=()=>{let[X,Y]=[...Z.values()];return Math.hypot(X[0]-Y[0],X[1]-Y[1])};i.onpointerdown=X=>{i.focus({preventScroll:!0}),i.setPointerCapture(X.pointerId),Z.set(X.pointerId,[X.clientX,X.clientY])},i.onpointermove=X=>{let Y=Z.get(X.pointerId);if(!Y)return;let mt=Z.size===2?J():0;Z.set(X.pointerId,[X.clientX,X.clientY]),mt?N(mt/Math.max(1,J())):(I-=(X.clientX-Y[0])*.006,w=d(w+(X.clientY-Y[1])*.005,x?.065:-1.2,1.52),A())},i.onlostpointercapture=X=>Z.delete(X.pointerId),i.onwheel=X=>{X.preventDefault(),N(Math.exp(d(X.deltaY,-120,120)*.0017))};let Q={w:"forward",s:"back",a:"left",d:"right",arrowleft:"left",arrowright:"right",arrowup:"forward",arrowdown:"back",r:"reset"},K=X=>{let Y=Q[X.key.toLowerCase()];X.target instanceof HTMLSelectElement||!Y||X.metaKey||X.altKey||X.ctrlKey||(X.preventDefault(),k(Y))};return window.addEventListener("keydown",K),C(),k("reset"),{move:k,dispose:()=>{M?.disconnect(),window.removeEventListener("resize",C),window.removeEventListener("pageshow",C),document.removeEventListener("visibilitychange",C),window.visualViewport?.removeEventListener("resize",C),i.removeEventListener("webglcontextlost",F),window.removeEventListener("keydown",K),cancelAnimationFrame(y),s.forEach(X=>{X.geometry.dispose(),X.material.dispose()}),l?.dispose(),c.shadow.dispose(),r?.dispose(),i.onwheel=i.onpointermove=i.onpointerdown=i.onlostpointercapture=null}}}function wm({zh:i,firstStop:t=0}){let e=(0,He.useRef)(null),n=(0,He.useRef)(null),s=(0,He.useRef)(null),[r,o]=(0,He.useState)(t),[a,c]=(0,He.useState)(0),[l,d]=(0,He.useState)(!1),[h,f]=(0,He.useState)(!1),[g,y]=(0,He.useState)(!0),b=(C,F)=>i?F:C;(0,He.useEffect)(()=>{let C=Em(e.current,n.current);return s.current=C,t&&C.move("stop",t),()=>C.dispose()},[t]);let p=(C,F=0)=>s.current?.move(C,F),u=Mn[r],I=u.photos?.[a]??u.photos?.[0],w=I?.startsWith("walk-");function x(C){f(!1),o(C),c(0),d(!1),p("stop",C),C!==0&&!g&&(p("roof",1),y(!0))}function R(){let C=(a+1)%u.views.length;if(c(C),p("angle",C),r===0){let F=C!==2;y(F),p("roof",F?1:0)}}let A=i?["\u9E1F\u77B0","\u5168\u5BAB","\u4FEF\u89C6","\u5DE6\u4FA7\u5EAD\u56ED"]:["Overview","Full grounds","Top view","Left grounds"];return(0,Nt.jsxs)("div",{className:"tourBody",children:[(0,Nt.jsxs)("div",{className:"scene",children:[(0,Nt.jsx)("canvas",{tabIndex:0,ref:e,"aria-label":b("Interactive temple model","\u4E92\u52A8\u5BFA\u5E99\u6A21\u578B")}),(0,Nt.jsx)("canvas",{className:"backup","aria-hidden":"true",ref:n}),l&&(0,Nt.jsx)("div",{className:"original",children:h&&w?(0,Nt.jsx)("video",{muted:!0,loop:!0,autoPlay:!0,playsInline:!0,poster:`media/${I}.jpg`,src:`media/${I}.mp4`,"aria-label":u.label[i?1:0],onError:()=>f(!1)}):(0,Nt.jsx)("img",{src:"media/"+I+".jpg",alt:u.label[i?1:0]})}),(0,Nt.jsx)("div",{className:"modelHeading",children:l?w?b("Temple walkthrough","\u5B9E\u666F\u5BFC\u89C8"):b("Temple photograph","\u5B9E\u666F\u7167\u7247"):b("3D \xB7 "+u.label[0],"3D \xB7 "+u.label[1])}),!l&&(0,Nt.jsxs)(Nt.Fragment,{children:[(0,Nt.jsxs)("button",{className:"angleSwitch","aria-label":b("Switch camera angle","\u5207\u6362\u89C6\u89D2"),onClick:R,children:[(0,Nt.jsx)(el,{size:19}),r===0?A[a]:b("Angle","\u89C6\u89D2")," ",(0,Nt.jsxs)("span",{children:[a+1,"/",u.views.length]})]}),(0,Nt.jsxs)("div",{className:"tourTools",children:[(0,Nt.jsx)("button",{title:b("Zoom in","\u653E\u5927"),onClick:()=>p("zoom",.8),children:(0,Nt.jsx)($a,{})}),(0,Nt.jsx)("button",{title:b("Zoom out","\u7F29\u5C0F"),onClick:()=>p("zoom",1.25),children:(0,Nt.jsx)(Ka,{})}),(0,Nt.jsx)("button",{title:b("Reset view","\u91CD\u7F6E\u89C6\u89D2"),onClick:()=>p("reset"),children:(0,Nt.jsx)(tl,{})})]}),(0,Nt.jsxs)("div",{className:"dpad",children:[(0,Nt.jsx)("button",{title:b("Turn left","\u5DE6\u8F6C"),onClick:()=>p("left"),children:(0,Nt.jsx)(bo,{})}),(0,Nt.jsxs)("div",{children:[(0,Nt.jsx)("button",{title:b("Move forward","\u524D\u8FDB"),onClick:()=>p("forward"),children:(0,Nt.jsx)(Za,{})}),(0,Nt.jsx)("button",{title:b("Move back","\u540E\u9000"),onClick:()=>p("back"),children:(0,Nt.jsx)(Ya,{})})]}),(0,Nt.jsx)("button",{title:b("Turn right","\u53F3\u8F6C"),onClick:()=>p("right"),children:(0,Nt.jsx)(Mo,{})})]})]}),(0,Nt.jsxs)("div",{className:"viewSwitch",children:[r===0&&(0,Nt.jsxs)("button",{onClick:()=>{p("roof",g?0:1),y(!g)},children:[(0,Nt.jsx)(Ja,{}),g?b("Hide roof","\u9690\u85CF\u5C4B\u9876"):b("Show roof","\u663E\u793A\u5C4B\u9876")]}),l&&w&&(0,Nt.jsxs)("button",{onClick:()=>f(!h),children:[h?(0,Nt.jsx)(ja,{}):(0,Nt.jsx)(Qa,{}),h?b("Still image","\u67E5\u770B\u7167\u7247"):b("Play clip","\u64AD\u653E\u7247\u6BB5")]}),I&&(0,Nt.jsxs)("button",{onClick:()=>{f(!1),d(!l)},children:[l?(0,Nt.jsx)(Xa,{}):(0,Nt.jsx)(qa,{}),l?b("Return to 3D","\u8FD4\u56DE\u6A21\u578B"):b("Real view","\u67E5\u770B\u5B9E\u666F")]})]})]}),(0,Nt.jsxs)("div",{className:"tourFooter",children:[(0,Nt.jsxs)("div",{className:"mobileStops",children:[(0,Nt.jsx)("button",{"aria-label":b("Previous location","\u4E0A\u4E00\u7AD9"),onClick:()=>x((r+Mn.length-1)%Mn.length),children:(0,Nt.jsx)(bo,{})}),(0,Nt.jsx)("select",{"aria-label":b("Tour location","\u5BFC\u89C8\u5730\u70B9"),value:r,onChange:C=>x(Number(C.target.value)),children:Mn.map((C,F)=>(0,Nt.jsxs)("option",{value:F,children:[String(F+1).padStart(2,"0")," \xB7 ",C.label[i?1:0]]},F))}),(0,Nt.jsx)("button",{"aria-label":b("Next location","\u4E0B\u4E00\u7AD9"),onClick:()=>x((r+1)%Mn.length),children:(0,Nt.jsx)(Mo,{})})]}),(0,Nt.jsx)("div",{className:"stops",children:Mn.map((C,F)=>(0,Nt.jsx)("button",{"aria-pressed":r===F,onClick:()=>x(F),children:C.label[i?1:0]},F))}),(0,Nt.jsx)("p",{children:l?w?b("From the temple walkthrough","\u53D6\u81EA\u9F50\u5929\u5BAB\u5B9E\u666F\u5F71\u7247\u3002"):b("An original photograph from the temple.","\u5BAB\u5185\u5B9E\u666F\u7167\u7247\u3002"):r===0?b("Drag to orbit \xB7 Pinch or scroll to zoom \xB7 Illustrative model","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E \xB7 \u793A\u610F\u6A21\u578B"):b("Drag to look around \xB7 Move with arrows or WASD \xB7 Illustrative model","\u62D6\u52A8\u73AF\u89C6 \xB7 \u65B9\u5411\u952E\u6216 WASD \u884C\u8D70 \xB7 \u793A\u610F\u6A21\u578B")})]})]})}export{wm as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
