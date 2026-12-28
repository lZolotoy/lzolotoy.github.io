(()=>{var Tp=Object.defineProperty;var Ap=(i,t)=>{for(var e in t)Tp(i,e,{get:t[e],enumerable:!0})};var td=0,th=1,ed=2;var go=1,nd=2,ti=3,fi=0,Xe=1,Le=2,yi=0,Ki=1,Mi=2,eh=3,nh=4,id=5,Ui=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,ha=204,ua=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,vd=212,xd=213,yd=214,Oa=0,ka=1,za=2,ji=3,Ha=4,Va=5,Ga=6,Wa=7,Xa=0,Md=1,Ed=2,Ei=0,bd=1,Sd=2,wd=3,Td=4,Ad=5,Cd=6,qa=7;var ih=300,cs=301,hs=302,Ya=303,$a=304,_o=306,Qi=1e3,Li=1001,da=1002,dn=1003,Rd=1004;var vo=1005;var Vn=1006,Za=1007;var ei=1008;var Wn=1009,sh=1010,rh=1011,rr=1012,Ja=1013,Oi=1014,Xn=1015,ni=1016,Ka=1017,ja=1018,or=1020,oh=35902,ah=35899,lh=1021,ch=1022,Rn=1023,Xs=1026,ar=1027,Qa=1028,tl=1029,hh=1030,el=1031;var nl=1033,xo=33776,yo=33777,Mo=33778,Eo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,_l=37815,vl=37816,xl=37817,yl=37818,Ml=37819,El=37820,bl=37821,Sl=36492,wl=36494,Tl=36495,Al=36283,Cl=36284,Rl=36285,Fl=36286;var Ur=2300,fa=2301,ca=2302,Hc=2400,Vc=2401,Gc=2402;var Fd=3200,Id=3201;var uh=0,Pd=1,bi="",rn="srgb",ts="srgb-linear",Br="linear",fe="srgb";var Zi=7680;var Wc=519,Dd=512,Ld=513,Ud=514,dh=515,Bd=516,Nd=517,Od=518,kd=519,pa=35044;var fh="300 es",Hn=2e3,Nr=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,Or=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Cp(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let F=Math.sqrt(b),I=Math.atan2(F,p*S);g=Math.sin(g*I)/F,a=Math.sin(a*I)/F}let E=a*S;if(l=l*g+u*E,c=c*g+f*E,h=h*g+m*E,d=d*g+x*E,g===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=F,c*=F,h*=F,d*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new L,Eu=new fn,Qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],b=s[4],E=s[7],F=s[2],I=s[5],T=s[8];return r[0]=o*x+a*S+l*F,r[3]=o*g+a*b+l*I,r[6]=o*p+a*E+l*T,r[1]=c*x+h*S+d*F,r[4]=c*g+h*b+d*I,r[7]=c*p+h*E+d*T,r[2]=u*x+f*S+m*F,r[5]=u*g+f*b+m*I,r[8]=u*p+f*E+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Qt;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=kr("canvas");return i.style.display="block",i}var bu={};function qs(i){i in bu||(bu[i]=!0,console.warn(i))}function Hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Su=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ae=Rp();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=kr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,_c=new L,on=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=Vn,o=ei,a=Rn,l=Wn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ui(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ih;on.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,E=(f+1)/2,F=(p+1)/2,I=(h+u)/4,T=(d+x)/4,y=(m+g)/4;return b>E&&b>F?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=T/n):E>F?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=y/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=T/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),No.subVectors(this.max,Er),Cs.subVectors(t.a,Er),Rs.subVectors(t.b,Er),Fs.subVectors(t.c,Er),Ci.subVectors(Rs,Cs),Ri.subVectors(Fs,Rs),Xi.subVectors(Cs,Fs);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return!vc(e,Cs,Rs,Fs,No)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Cs,Rs,Fs,No))?!1:(Oo.crossVectors(Ci,Ri),e=[Oo.x,Oo.y,Oo.z],vc(e,Cs,Rs,Fs,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new L,new L,new L,new L,new L,new L,new L,new L],On=new L,Bo=new Kn,Cs=new L,Rs=new L,Fs=new L,Ci=new L,Ri=new L,Xi=new L,Er=new L,No=new L,Oo=new L,qi=new L;function vc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pp=new Kn,br=new L,xc=new L,mi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(xc)),this.expandByPoint(br.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oi=new L,yc=new L,ko=new L,Fi=new L,Mc=new L,zo=new L,Ec=new L,$s=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Fi.dot(this.direction),l=-Fi.dot(ko),c=Fi.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yc).addScaledVector(ko,u),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){Mc.subVectors(e,t),zo.subVectors(n,t),Ec.crossVectors(Mc,zo);let o=this.direction.dot(Ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(zo.crossVectors(Fi,zo));if(l<0)return null;let c=a*this.direction.dot(Mc.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(Ec);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Lp)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ii.crossVectors(n,Mn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ii.crossVectors(n,Mn)),Ii.normalize(),Ho.crossVectors(Mn,Ii),s[0]=Ii.x,s[4]=Ho.x,s[8]=Mn.x,s[1]=Ii.y,s[5]=Ho.y,s[9]=Mn.y,s[2]=Ii.z,s[6]=Ho.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],b=n[7],E=n[11],F=n[15],I=s[0],T=s[4],y=s[8],v=s[12],_=s[1],M=s[5],A=s[9],C=s[13],D=s[2],B=s[6],O=s[10],K=s[14],z=s[3],k=s[7],X=s[11],ct=s[15];return r[0]=o*I+a*_+l*D+c*z,r[4]=o*T+a*M+l*B+c*k,r[8]=o*y+a*A+l*O+c*X,r[12]=o*v+a*C+l*K+c*ct,r[1]=h*I+d*_+u*D+f*z,r[5]=h*T+d*M+u*B+f*k,r[9]=h*y+d*A+u*O+f*X,r[13]=h*v+d*C+u*K+f*ct,r[2]=m*I+x*_+g*D+p*z,r[6]=m*T+x*M+g*B+p*k,r[10]=m*y+x*A+g*O+p*X,r[14]=m*v+x*C+g*K+p*ct,r[3]=S*I+b*_+E*D+F*z,r[7]=S*T+b*M+E*B+F*k,r[11]=S*y+b*A+E*O+F*X,r[15]=S*v+b*C+E*K+F*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],S=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,b=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,E=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,F=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,I=e*S+n*b+s*E+r*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/I;return t[0]=S*T,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*p-n*u*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*T,t[4]=b*T,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*T,t[8]=E*T,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*p-e*d*p)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=F*T,t[13]=(h*x*s-m*d*s+m*n*u-e*x*u-h*n*g+e*d*g)*T,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,S=l*c,b=l*h,E=l*d,F=n.x,I=n.y,T=n.z;return s[0]=(1-(x+p))*F,s[1]=(f+E)*F,s[2]=(m-b)*F,s[3]=0,s[4]=(f-E)*I,s[5]=(1-(u+p))*I,s[6]=(g+S)*I,s[7]=0,s[8]=(m+b)*T,s[9]=(g-S)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/o,d=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Nr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Nr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new L,kn=new ne,Dp=new L(0,0,0),Lp=new L(1,1,1),Ii=new L,Ho=new L,Mn=new L,Tu=new ne,Au=new fn,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Cu=new L,Ps=new fn,ai=new ne,Vo=new L,Sr=new L,Bp=new L,Np=new fn,Ru=new L(1,0,0),Fu=new L(0,1,0),Iu=new L(0,0,1),Pu={type:"added"},Op={type:"removed"},Ds={type:"childadded",child:null},bc={type:"childremoved",child:null},xe=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new an,n=new fn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Sr,Vo,this.up):ai.lookAt(Vo,Sr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ai),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xe.DEFAULT_UP=new L(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new L,li=new L,Sc=new L,ci=new L,Ls=new L,Us=new L,Du=new L,wc=new L,Tc=new L,Ac=new L,Cc=new de,Rc=new de,Fc=new de,hi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),li.subVectors(n,e),Sc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(li),l=zn.dot(Sc),c=li.dot(li),h=li.dot(Sc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cc.setScalar(0),Rc.setScalar(0),Fc.setScalar(0),Cc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),wc.subVectors(t,n);let l=Ls.dot(wc),c=Us.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let h=Ls.dot(Tc),d=Us.dot(Tc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);Ac.subVectors(t,r);let f=Ls.dot(Ac),m=Us.dot(Ac);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Us,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Du.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Du,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Cp(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ic(o,r,t+1/3),this.g=Ic(o,r,t),this.b=Ic(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ae.workingToColorSpace(Ze.copy(this),t),Math.round(ee(Ze.r*255,0,255))*65536+Math.round(ee(Ze.g*255,0,255))*256+Math.round(ee(Ze.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=rn){ae.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Go);let n=fc(Pi.h,Go.h,e),s=fc(Pi.s,Go.s,e),r=fc(Pi.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Nt;Nt.NAMES=Vd;var kp=0,jn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ki,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pe=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new L,Wo=new ut,zp=0,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pa,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pa&&(t.usage=this.usage),t}};var Hr=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=0,Cn=new ne,Pc=new xe,Bs=new L,En=new Kn,wr=new Kn,Ge=new L,ce=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Vr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(En.min,wr.min),En.expandByPoint(Ge),Ge.addVectors(En.max,wr.max),En.expandByPoint(Ge)):(En.expandByPoint(wr.min),En.expandByPoint(wr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),Ge.add(Bs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new L,l[y]=new L;let c=new L,h=new L,d=new L,u=new ut,f=new ut,m=new ut,x=new L,g=new L;function p(y,v,_){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,y),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let M=1/(f.x*m.y-m.x*f.y);isFinite(M)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(M),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(M),a[y].add(x),a[v].add(x),a[_].add(x),l[y].add(g),l[v].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let y=0,v=S.length;y<v;++y){let _=S[y],M=_.start,A=_.count;for(let C=M,D=M+A;C<D;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new L,E=new L,F=new L,I=new L;function T(y){F.fromBufferAttribute(s,y),I.copy(F);let v=a[y];b.copy(v),b.sub(F.multiplyScalar(F.dot(v))).normalize(),E.crossVectors(I,v);let M=E.dot(l[y])<0?-1:1;o.setXYZW(y,b.x,b.y,b.z,M)}for(let y=0,v=S.length;y<v;++y){let _=S[y],M=_.start,A=_.count;for(let C=M,D=M+A;C<D;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Re(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new ne,Yi=new $s,Xo=new mi,Uu=new L,qo=new L,Yo=new L,$o=new L,Dc=new L,Zo=new L,Bu=new L,Jo=new L,Zt=class extends xe{constructor(t=new ce,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Dc.fromBufferAttribute(d,t),o?Zo.addScaledVector(Dc,h):Zo.addScaledVector(Dc.sub(e),h))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Xo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Xo,Uu)===null||Yi.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let E=S,F=b;E<F;E+=3){let I=a.getX(E),T=a.getX(E+1),y=a.getX(E+2);s=Ko(this,p,t,n,c,h,d,I,T,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=a.getX(g),b=a.getX(g+1),E=a.getX(g+2);s=Ko(this,o,t,n,c,h,d,S,b,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=S,F=b;E<F;E+=3){let I=E,T=E+1,y=E+2;s=Ko(this,p,t,n,c,h,d,I,T,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=g,b=g+1,E=g+2;s=Ko(this,o,t,n,c,h,d,S,b,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vp(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fi,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function Ko(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,$o);let h=Vp(i,t,e,n,qo,Yo,$o,Bu);if(h){let d=new L;hi.getBarycoord(Bu,qo,Yo,$o,d),s&&(h.uv=hi.getInterpolatedAttribute(s,a,l,c,d,new ut)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,l,c,d,new ut)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};hi.getNormal(qo,Yo,$o,u.normal),h.face=u,h.barycoord=d}return h}var De=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function m(x,g,p,S,b,E,F,I,T,y,v){let _=E/T,M=F/y,A=E/2,C=F/2,D=I/2,B=T+1,O=y+1,K=0,z=0,k=new L;for(let X=0;X<O;X++){let ct=X*M-C;for(let yt=0;yt<B;yt++){let Pt=yt*_-A;k[x]=Pt*S,k[g]=ct*b,k[p]=D,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[p]=I>0?1:-1,h.push(k.x,k.y,k.z),d.push(yt/T),d.push(1-X/y),K+=1}}for(let X=0;X<y;X++)for(let ct=0;ct<T;ct++){let yt=u+ct+B*X,Pt=u+ct+B*(X+1),Dt=u+(ct+1)+B*(X+1),Jt=u+(ct+1)+B*X;l.push(yt,Pt,Jt),l.push(Pt,Dt,Jt),z+=6}a.addGroup(f,z,v),f+=z,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Gd={clone:us,merge:Ke},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gr=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new L,Nu=new ut,Ou=new ut,Oe=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Ou),e.subVectors(Ou,Nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Os=1,va=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Ns,Os,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Ns,Os,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Ns,Os,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Ns,Os,t,e);a.layers=this.layers,this.add(a);let l=new Oe(Ns,Os,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Ns,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wr=class extends on{constructor(t=[],e=cs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:yi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=Vn),new va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yt=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gi=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pa,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new L,Ks=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},js=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Tr=new L,zs=new L,Hs=new L,Vs=new ut,Ar=new ut,Wd=new ne,jo=new L,Cr=new L,Qo=new L,ku=new ut,Lc=new ut,zu=new ut,Yr=class extends xe{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Ks(n,3,0,!1)),ks.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ta(jo.set(-.5,-.5,0),Hs,o,zs,s,r),ta(Cr.set(.5,-.5,0),Hs,o,zs,s,r),ta(Qo.set(.5,.5,0),Hs,o,zs,s,r),ku.set(0,0),Lc.set(1,0),zu.set(1,1);let a=t.ray.intersectTriangle(jo,Cr,Qo,!1,Tr);if(a===null&&(ta(Cr.set(-.5,.5,0),Hs,o,zs,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(jo,Qo,Cr,!1,Tr),a===null))return;let l=t.ray.origin.distanceTo(Tr);l<t.near||l>t.far||e.push({distance:l,point:Tr.clone(),uv:hi.getInterpolation(Tr,jo,Cr,Qo,ku,Lc,zu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*Vs.x-s*Vs.y,Ar.y=s*Vs.x+r*Vs.y):Ar.copy(Vs),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(Wd)}var ya=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=dn,h=dn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new ne,Hu=new ne,ea=[],Vu=new Kn,Yp=new ne,Rr=new Zt,Fr=new mi,_i=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Vu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Fr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Hu.multiplyMatrices(n,Gs),Rr.matrixWorld=Hu,Rr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Qa,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new L,$p=new L,Zp=new Qt,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new mi,Jp=new ut(.5,.5),na=new L,tr=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],S=r[12],b=r[13],E=r[14],F=r[15];if(s[0].setComponents(c-o,f-h,p-m,F-S).normalize(),s[1].setComponents(c+o,f+h,p+m,F+S).normalize(),s[2].setComponents(c+a,f+d,p+x,F+b).normalize(),s[3].setComponents(c-a,f-d,p-x,F-b).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,f-u,p-g,F-E).normalize();else if(s[4].setComponents(c-l,f-u,p-g,F-E).normalize(),e===Hn)s[5].setComponents(c+l,f+u,p+g,F+E).normalize();else if(e===Nr)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Jp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var er=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new ne,Xc=new $s,ia=new mi,sa=new L,es=class extends xe{constructor(t=new ce,e=new er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Gu.copy(s).invert(),Xc.copy(t.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);sa.fromBufferAttribute(d,g),Wu(sa,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)sa.fromBufferAttribute(d,m),Wu(sa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wu(i,t,e,n,s,r,o){let a=Xc.distanceSqToPoint(i);if(a<e){let l=new L;Xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends on{constructor(t,e,n=Oi,s,r,o,a=dn,l=dn,c,h=Xs,d=1){if(h!==Xs&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var mn=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function S(){let E=new L,F=new L,I=0,T=(e-t)/n;for(let y=0;y<=r;y++){let v=[],_=y/r,M=_*(e-t)+t;for(let A=0;A<=s;A++){let C=A/s,D=C*l+a,B=Math.sin(D),O=Math.cos(D);F.x=M*B,F.y=-_*n+g,F.z=M*O,d.push(F.x,F.y,F.z),E.set(B,T,O).normalize(),u.push(E.x,E.y,E.z),f.push(C,1-_),v.push(m++)}x.push(v)}for(let y=0;y<s;y++)for(let v=0;v<r;v++){let _=x[v][y],M=x[v+1][y],A=x[v+1][y+1],C=x[v][y+1];(t>0||v!==0)&&(h.push(_,M,C),I+=3),(e>0||v!==r-1)&&(h.push(M,A,C),I+=3)}c.addGroup(p,I,0),p+=I}function b(E){let F=m,I=new ut,T=new L,y=0,v=E===!0?t:e,_=E===!0?1:-1;for(let A=1;A<=s;A++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),m++;let M=m;for(let A=0;A<=s;A++){let D=A/s*l+a,B=Math.cos(D),O=Math.sin(D);T.x=v*O,T.y=g*_,T.z=v*B,d.push(T.x,T.y,T.z),u.push(0,_,0),I.x=B*.5+.5,I.y=O*.5*_+.5,f.push(I.x,I.y),m++}for(let A=0;A<s;A++){let C=F+A,D=M+A;E===!0?h.push(D,D+1,C):h.push(D+1,D,C),y+=3}c.addGroup(p,y,E===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vi=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new L,E=new L,F=new L;for(let I=0;I<e.length;I+=3)f(e[I+0],b),f(e[I+1],E),f(e[I+2],F),l(b,E,F,S)}function l(S,b,E,F){let I=F+1,T=[];for(let y=0;y<=I;y++){T[y]=[];let v=S.clone().lerp(E,y/I),_=b.clone().lerp(E,y/I),M=I-y;for(let A=0;A<=M;A++)A===0&&y===I?T[y][A]=v:T[y][A]=v.clone().lerp(_,A/M)}for(let y=0;y<I;y++)for(let v=0;v<2*(I-y)-1;v++){let _=Math.floor(v/2);v%2===0?(u(T[y][_+1]),u(T[y+1][_]),u(T[y][_])):(u(T[y][_+1]),u(T[y+1][_+1]),u(T[y+1][_]))}}function c(S){let b=new L;for(let E=0;E<r.length;E+=3)b.x=r[E+0],b.y=r[E+1],b.z=r[E+2],b.normalize().multiplyScalar(S),r[E+0]=b.x,r[E+1]=b.y,r[E+2]=b.z}function h(){let S=new L;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let E=g(S)/2/Math.PI+.5,F=p(S)/Math.PI+.5;o.push(E,1-F)}m(),d()}function d(){for(let S=0;S<o.length;S+=6){let b=o[S+0],E=o[S+2],F=o[S+4],I=Math.max(b,E,F),T=Math.min(b,E,F);I>.9&&T<.1&&(b<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),F<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,b){let E=S*3;b.x=t[E+0],b.y=t[E+1],b.z=t[E+2]}function m(){let S=new L,b=new L,E=new L,F=new L,I=new ut,T=new ut,y=new ut;for(let v=0,_=0;v<r.length;v+=9,_+=6){S.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),I.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),y.set(o[_+4],o[_+5]),F.copy(S).add(b).add(E).divideScalar(3);let M=g(F);x(I,_+0,S,M),x(T,_+2,b,M),x(y,_+4,E,M)}}function x(S,b,E,F){F<0&&S.x===1&&(o[b]=S.x-1),E.x===0&&E.z===0&&(o[b]=F/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new ne;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},nr=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends nr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ra=new L,Bc=new gh,Nc=new gh,Oc=new gh,ir=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Bc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),Nc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),Oc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Nc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bc.calc(l),Nc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Kp(i,t){let e=1-i;return e*e*t}function jp(i,t){return 2*(1-i)*i*t}function Qp(i,t){return i*i*t}function Dr(i,t,e,n){return Kp(i,t)+jp(i,e)+Qp(i,n)}function tm(i,t){let e=1-i;return e*e*e*t}function em(i,t){let e=1-i;return 3*e*e*i*t}function nm(i,t){return 3*(1-i)*i*i*t}function im(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return tm(i,t)+em(i,e)+nm(i,n)+im(i,s)}var jr=class extends bn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends bn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y),Lr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends bn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends bn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends bn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,l.x,c.x,h.x,d.x),Xu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:ir,CubicBezierCurve:jr,CubicBezierCurve3:Ea,EllipseCurve:nr,LineCurve:Qr,LineCurve3:ba,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),wa=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},io=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new nr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends io{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function sm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=cm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return so(r,o,e,a,l,c,0),o}function Xd(i,t,e,n,s){let r;if(s===ym(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(oo(r),r=r.next),r}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?om(i,n,s,r):rm(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=am(ns(i),t),so(i,t,e,n,s,r,2)):o===2&&lm(i,t,e,n,s,r):so(ns(i),t,e,n,s,r,1);break}}}function rm(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Pr(s,a,r,l,o,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function om(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),x=Math.max(a,l,c),g=Math.max(h,d,u),p=qc(f,m,t,e,n),S=qc(x,g,t,e,n),b=i.prevZ,E=i.nextZ;for(;b&&b.z>=p&&E&&E.z<=S;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Pr(a,h,l,d,c,u,b.x,b.y)&&Ce(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Pr(a,h,l,d,c,u,E.x,E.y)&&Ce(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Pr(a,h,l,d,c,u,b.x,b.y)&&Ce(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=S;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Pr(a,h,l,d,c,u,E.x,E.y)&&Ce(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function am(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Yd(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return ns(e)}function lm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_m(o,a)){let l=$d(o,a);o=ns(o,o.next),l=ns(l,l.next),so(o,t,e,n,s,r,0),so(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gm(c))}s.sort(hm);for(let r=0;r<s.length;r++)e=um(s[r],e);return e}function hm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function um(i,t){let e=dm(i,t);if(!e)return t;let n=$d(e,i);return ns(n,n.next),ns(e,e.next)}function dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&fm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function fm(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function pm(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mm(s)}function mm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Pr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qd(i,t,e,n,s,r,o,a)}function _m(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(ro(i,t)&&ro(t,i)&&xm(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||sr(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Yd(i,t,e,n){let s=aa(Ce(i,t,e)),r=aa(Ce(i,t,n)),o=aa(Ce(e,n,i)),a=aa(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||o===0&&oa(e,i,n)||a===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function xm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $d(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ym(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(t,e,n=2){return sm(t,e,n)}},Ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),$u(n,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$u(n,e[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xi=class i extends ce{constructor(t=new Qn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mm,b,E=!1,F,I,T,y;p&&(b=p.getSpacedPoints(h),E=!0,u=!1,F=p.computeFrenetFrames(h,!1),I=new L,T=new L,y=new L),u||(g=0,f=0,m=0,x=0);let v=a.extractPoints(c),_=v.shape,M=v.holes;if(!Ji.isClockWise(_)){_=_.reverse();for(let at=0,rt=M.length;at<rt;at++){let it=M[at];Ji.isClockWise(it)&&(M[at]=it.reverse())}}function C(at){let it=10000000000000001e-36,nt=at[0];for(let _t=1;_t<=at.length;_t++){let dt=_t%at.length,xt=at[dt],Ht=xt.x-nt.x,Vt=xt.y-nt.y,P=Ht*Ht+Vt*Vt,w=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(nt.x),Math.abs(nt.y)),V=it*w*w;if(P<=V){at.splice(dt,1),_t--;continue}nt=xt}}C(_),M.forEach(C);let D=M.length,B=_;for(let at=0;at<D;at++){let rt=M[at];_=_.concat(rt)}function O(at,rt,it){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(rt,it)}let K=_.length;function z(at,rt,it){let nt,_t,dt,xt=at.x-rt.x,Ht=at.y-rt.y,Vt=it.x-at.x,P=it.y-at.y,w=xt*xt+Ht*Ht,V=xt*P-Ht*Vt;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(w),lt=Math.sqrt(Vt*Vt+P*P),Q=rt.x-Ht/J,Y=rt.y+xt/J,W=it.x-P/lt,ot=it.y+Vt/lt,pt=((W-Q)*P-(ot-Y)*Vt)/(xt*P-Ht*Vt);nt=Q+xt*pt-at.x,_t=Y+Ht*pt-at.y;let Z=nt*nt+_t*_t;if(Z<=2)return new ut(nt,_t);dt=Math.sqrt(Z/2)}else{let J=!1;xt>Number.EPSILON?Vt>Number.EPSILON&&(J=!0):xt<-Number.EPSILON?Vt<-Number.EPSILON&&(J=!0):Math.sign(Ht)===Math.sign(P)&&(J=!0),J?(nt=-Ht,_t=xt,dt=Math.sqrt(w)):(nt=xt,_t=Ht,dt=Math.sqrt(w/2))}return new ut(nt/dt,_t/dt)}let k=[];for(let at=0,rt=B.length,it=rt-1,nt=at+1;at<rt;at++,it++,nt++)it===rt&&(it=0),nt===rt&&(nt=0),k[at]=z(B[at],B[it],B[nt]);let X=[],ct,yt=k.concat();for(let at=0,rt=D;at<rt;at++){let it=M[at];ct=[];for(let nt=0,_t=it.length,dt=_t-1,xt=nt+1;nt<_t;nt++,dt++,xt++)dt===_t&&(dt=0),xt===_t&&(xt=0),ct[nt]=z(it[nt],it[dt],it[xt]);X.push(ct),yt=yt.concat(ct)}let Pt;if(g===0)Pt=Ji.triangulateShape(B,M);else{let at=[],rt=[];for(let it=0;it<g;it++){let nt=it/g,_t=f*Math.cos(nt*Math.PI/2),dt=m*Math.sin(nt*Math.PI/2)+x;for(let xt=0,Ht=B.length;xt<Ht;xt++){let Vt=O(B[xt],k[xt],dt);Rt(Vt.x,Vt.y,-_t),nt===0&&at.push(Vt)}for(let xt=0,Ht=D;xt<Ht;xt++){let Vt=M[xt];ct=X[xt];let P=[];for(let w=0,V=Vt.length;w<V;w++){let J=O(Vt[w],ct[w],dt);Rt(J.x,J.y,-_t),nt===0&&P.push(J)}nt===0&&rt.push(P)}}Pt=Ji.triangulateShape(at,rt)}let Dt=Pt.length,Jt=m+x;for(let at=0;at<K;at++){let rt=u?O(_[at],yt[at],Jt):_[at];E?(T.copy(F.normals[0]).multiplyScalar(rt.x),I.copy(F.binormals[0]).multiplyScalar(rt.y),y.copy(b[0]).add(T).add(I),Rt(y.x,y.y,y.z)):Rt(rt.x,rt.y,0)}for(let at=1;at<=h;at++)for(let rt=0;rt<K;rt++){let it=u?O(_[rt],yt[rt],Jt):_[rt];E?(T.copy(F.normals[at]).multiplyScalar(it.x),I.copy(F.binormals[at]).multiplyScalar(it.y),y.copy(b[at]).add(T).add(I),Rt(y.x,y.y,y.z)):Rt(it.x,it.y,d/h*at)}for(let at=g-1;at>=0;at--){let rt=at/g,it=f*Math.cos(rt*Math.PI/2),nt=m*Math.sin(rt*Math.PI/2)+x;for(let _t=0,dt=B.length;_t<dt;_t++){let xt=O(B[_t],k[_t],nt);Rt(xt.x,xt.y,d+it)}for(let _t=0,dt=M.length;_t<dt;_t++){let xt=M[_t];ct=X[_t];for(let Ht=0,Vt=xt.length;Ht<Vt;Ht++){let P=O(xt[Ht],ct[Ht],nt);E?Rt(P.x,P.y+b[h-1].y,b[h-1].x+it):Rt(P.x,P.y,d+it)}}}j(),st();function j(){let at=s.length/3;if(u){let rt=0,it=K*rt;for(let nt=0;nt<Dt;nt++){let _t=Pt[nt];At(_t[2]+it,_t[1]+it,_t[0]+it)}rt=h+g*2,it=K*rt;for(let nt=0;nt<Dt;nt++){let _t=Pt[nt];At(_t[0]+it,_t[1]+it,_t[2]+it)}}else{for(let rt=0;rt<Dt;rt++){let it=Pt[rt];At(it[2],it[1],it[0])}for(let rt=0;rt<Dt;rt++){let it=Pt[rt];At(it[0]+K*h,it[1]+K*h,it[2]+K*h)}}n.addGroup(at,s.length/3-at,0)}function st(){let at=s.length/3,rt=0;Ct(B,rt),rt+=B.length;for(let it=0,nt=M.length;it<nt;it++){let _t=M[it];Ct(_t,rt),rt+=_t.length}n.addGroup(at,s.length/3-at,1)}function Ct(at,rt){let it=at.length;for(;--it>=0;){let nt=it,_t=it-1;_t<0&&(_t=at.length-1);for(let dt=0,xt=h+g*2;dt<xt;dt++){let Ht=K*dt,Vt=K*(dt+1),P=rt+nt+Ht,w=rt+_t+Ht,V=rt+_t+Vt,J=rt+nt+Vt;Kt(P,w,V,J)}}}function Rt(at,rt,it){l.push(at),l.push(rt),l.push(it)}function At(at,rt,it){Wt(at),Wt(rt),Wt(it);let nt=s.length/3,_t=S.generateTopUV(n,s,nt-3,nt-2,nt-1);U(_t[0]),U(_t[1]),U(_t[2])}function Kt(at,rt,it,nt){Wt(at),Wt(rt),Wt(nt),Wt(rt),Wt(it),Wt(nt);let _t=s.length/3,dt=S.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);U(dt[0]),U(dt[1]),U(dt[3]),U(dt[1]),U(dt[2]),U(dt[3])}function Wt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function U(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Em(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,t.options)}},Mm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-d),new ut(u,1-m),new ut(x,1-p)]:[new ut(a,1-l),new ut(h,1-d),new ut(f,1-m),new ut(g,1-p)]}};function Em(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gn=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ao=class i extends ce{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new L,u=new ut,f=new L,m=new L,x=new L,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let S=0;S<=e;S++){let b=n+S*h*s,E=Math.sin(b),F=Math.cos(b);for(let I=0;I<=t.length-1;I++){d.x=t[I].x*E,d.y=t[I].y,d.z=t[I].x*F,o.push(d.x,d.y,d.z),u.x=S/e,u.y=I/(t.length-1),a.push(u.x,u.y);let T=l[3*I+0]*E,y=l[3*I+1],v=l[3*I+0]*F;c.push(T,y,v)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){let E=b+S*t.length,F=E,I=E+t.length,T=E+t.length+1,y=E+1;r.push(F,I,y),r.push(T,y,I)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},lo=class i extends Kr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ve=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let S=p*u-o;for(let b=0;b<c;b++){let E=b*d-r;m.push(E,-S,0),x.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let b=S+c*p,E=S+c*(p+1),F=S+1+c*(p+1),I=S+1+c*p;f.push(b,E,I),f.push(E,F,I)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},is=class i extends ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,m=new ut;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,b=S,E=S+n+1,F=S+n+2,I=S+1;a.push(b,E,I),a.push(E,F,I)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Je=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new L,u=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],b=p/n,E=0;p===0&&o===0?E=.5/e:p===n&&l===Math.PI&&(E=-.5/e);for(let F=0;F<=e;F++){let I=F/e;d.x=-t*Math.cos(s+I*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+I*r)*Math.sin(o+b*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(I+E,1-b),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let b=h[p][S+1],E=h[p][S],F=h[p+1][S],I=h[p+1][S+1];(p!==0||o>0)&&f.push(b,E,I),(p!==n-1||l<Math.PI)&&f.push(E,F,I)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;o.push(x,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var co=class i extends ce{constructor(t=new eo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ut,h=new L,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),S(),p()}function g(b){h=t.getPointAt(b/e,h);let E=o.normals[b],F=o.binormals[b];for(let I=0;I<=s;I++){let T=I/s*Math.PI*2,y=Math.sin(T),v=-Math.cos(T);l.x=v*E.x+y*F.x,l.y=v*E.y+y*F.y,l.z=v*E.z+y*F.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let E=1;E<=s;E++){let F=(s+1)*(b-1)+(E-1),I=(s+1)*b+(E-1),T=(s+1)*b+E,y=(s+1)*(b-1)+E;m.push(F,I,y),m.push(I,T,y)}}function S(){for(let b=0;b<=e;b++)for(let E=0;E<=s;E++)c.x=b/e,c.y=E/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ln=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function la(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,a=2*e-n;break;case Gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=t,l=2*n-e;break;case Gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,E=f*g-f*x;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+S*o[c+F]+b*o[l+F]+E*o[d+F];return r}},Ra=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Fa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=fa;var Bi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="color";var Pa=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="number";var Da=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ur;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zd=new Ua,Ba=class{constructor(t){this.manager=t!==void 0?t:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},os=class extends rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kc=new ne,Zu=new L,Ju=new L,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zc=class extends uo{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},fo=class extends rs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ku=new ne,Ir=new L,zc=new L,Jc=class extends uo{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),zc.copy(n.position),zc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zc),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,n.coordinateSystem,n.reversedDepth)}},as=class extends rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ls=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kc=class extends uo{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Na=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _h="\\[\\]\\.:\\/",Sm=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",wm="[^"+_h.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",vh),Am=/(WCOD+)?/.source.replace("WCOD",wm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Fm=new RegExp("^"+Tm+Am+Cm+Rm+"$"),Im=["material","materials","bones","map"],jc=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=jc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var ju=new ne,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,n=[]){return Qc(t,this,n,e),n.sort(Qu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,n,e);return n.sort(Qu),n}};function Qu(i,t){return i.distance-t.distance}function Qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],t,e,!0)}}function xh(i,t,e,n){let s=Pm(n);switch(e){case lh:return i*t;case Qa:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(i){switch(i){case Wn:case sh:return{byteLength:1,components:1};case rr:case rh:case ni:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case Oi:case Ja:case Xn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:zm,alphamap_pars_fragment:Hm,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:$m,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:_0,envmap_pars_fragment:v0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:F0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:E0,fog_fragment:b0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:D0,lights_phong_pars_fragment:L0,lights_physical_fragment:U0,lights_physical_pars_fragment:B0,lights_fragment_begin:N0,lights_fragment_maps:O0,lights_fragment_end:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Eg,skinbase_vertex:bg,skinning_pars_vertex:Sg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Cg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Fg,transmission_fragment:Ig,transmission_pars_fragment:Pg,uv_pars_fragment:Dg,uv_pars_vertex:Lg,uv_vertex:Ug,worldpos_vertex:Bg,background_vert:Ng,background_frag:Og,backgroundCube_vert:kg,backgroundCube_frag:zg,cube_vert:Hg,cube_frag:Vg,depth_vert:Gg,depth_frag:Wg,distanceRGBA_vert:Xg,distanceRGBA_frag:qg,equirect_vert:Yg,equirect_frag:$g,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},St={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ii={basic:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Nt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ke([St.common,St.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ke([St.lights,St.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:Ke([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Il={r:0,b:0,g:0},ds=new an,__=new ne;function v_(i,t,e,n,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?e:t).get(E)),E}function x(b){let E=!1,F=m(b);F===null?p(a,l):F&&F.isColor&&(p(F,1),E=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,E){let F=m(E);F&&(F.isCubeTexture||F.mapping===_o)?(h===void 0&&(h=new Zt(new De(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:us(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(E.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(ds)),h.material.toneMapped=ae.getTransfer(F.colorSpace)!==fe,(d!==F||u!==F.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=F,u=F.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new Zt(new ve(2,2),new be({name:"BackgroundMaterial",uniforms:us(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ae.getTransfer(F.colorSpace)!==fe,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(d!==F||u!==F.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=F,u=F.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,E){b.getRGB(Il,mh(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,E,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),l=E,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:g,dispose:S}}function x_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,M,A,C,D){let B=!1,O=d(C,A,M);r!==O&&(r=O,c(r.object)),B=f(_,C,A,D),B&&m(_,C,A,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,E(_,M,A,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,M,A){let C=A.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let B=D[M.id];B===void 0&&(B={},D[M.id]=B);let O=B[C];return O===void 0&&(O=u(l()),B[C]=O),O}function u(_){let M=[],A=[],C=[];for(let D=0;D<e;D++)M[D]=0,A[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:A,attributeDivisors:C,object:_,attributes:{},index:null}}function f(_,M,A,C){let D=r.attributes,B=M.attributes,O=0,K=A.getAttributes();for(let z in K)if(K[z].location>=0){let X=D[z],ct=B[z];if(ct===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),X===void 0||X.attribute!==ct||ct&&X.data!==ct.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function m(_,M,A,C){let D={},B=M.attributes,O=0,K=A.getAttributes();for(let z in K)if(K[z].location>=0){let X=B[z];X===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let ct={};ct.attribute=X,X&&X.data&&(ct.data=X.data),D[z]=ct,O++}r.attributes=D,r.attributesNum=O,r.index=C}function x(){let _=r.newAttributes;for(let M=0,A=_.length;M<A;M++)_[M]=0}function g(_){p(_,0)}function p(_,M){let A=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;A[_]=1,C[_]===0&&(i.enableVertexAttribArray(_),C[_]=1),D[_]!==M&&(i.vertexAttribDivisor(_,M),D[_]=M)}function S(){let _=r.newAttributes,M=r.enabledAttributes;for(let A=0,C=M.length;A<C;A++)M[A]!==_[A]&&(i.disableVertexAttribArray(A),M[A]=0)}function b(_,M,A,C,D,B,O){O===!0?i.vertexAttribIPointer(_,M,A,D,B):i.vertexAttribPointer(_,M,A,C,D,B)}function E(_,M,A,C){x();let D=C.attributes,B=A.getAttributes(),O=M.defaultAttributeValues;for(let K in B){let z=B[K];if(z.location>=0){let k=D[K];if(k===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let X=k.normalized,ct=k.itemSize,yt=t.get(k);if(yt===void 0)continue;let Pt=yt.buffer,Dt=yt.type,Jt=yt.bytesPerElement,j=Dt===i.INT||Dt===i.UNSIGNED_INT||k.gpuType===Ja;if(k.isInterleavedBufferAttribute){let st=k.data,Ct=st.stride,Rt=k.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<z.locationSize;At++)p(z.location+At,st.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<z.locationSize;At++)g(z.location+At);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let At=0;At<z.locationSize;At++)b(z.location+At,ct/z.locationSize,Dt,X,Ct*Jt,(Rt+ct/z.locationSize*At)*Jt,j)}else{if(k.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)p(z.location+st,k.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let st=0;st<z.locationSize;st++)g(z.location+st);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let st=0;st<z.locationSize;st++)b(z.location+st,ct/z.locationSize,Dt,X,ct*Jt,ct/z.locationSize*st*Jt,j)}}else if(O!==void 0){let X=O[K];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}S()}function F(){y();for(let _ in n){let M=n[_];for(let A in M){let C=M[A];for(let D in C)h(C[D].object),delete C[D];delete M[A]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;let M=n[_.id];for(let A in M){let C=M[A];for(let D in C)h(C[D].object),delete C[D];delete M[A]}delete n[_.id]}function T(_){for(let M in n){let A=n[M];if(A[_.id]===void 0)continue;let C=A[_.id];for(let D in C)h(C[D].object),delete C[D];delete A[_.id]}}function y(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:v,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function y_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function M_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Rn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let y=T===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xn&&!y)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:F,maxSamples:I}}function E_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,b=S*4,E=p.clippingState||null;l.value=E,E=h(m,u,b,f);for(let F=0;F!==b;++F)E[F]=e[F];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,E=f;b!==x;++b,E+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(g,E),g[E+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function b_(i){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=cs:a===$a&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ya||a===$a)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=4,Jd=[.125,.215,.35,.446,.526,.582],ms=20,yh=new ls,Kd=new Nt,Mh=null,Eh=0,bh=0,Sh=!1,ps=(1+Math.sqrt(5))/2,lr=1/ps,jd=[new L(-ps,lr,0),new L(ps,lr,0),new L(-lr,0,ps),new L(lr,0,ps),new L(0,ps,-lr),new L(0,ps,lr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],S_=new L,Ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r;Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,Eh,bh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,Pl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ni,format:Rn,colorSpace:ts,depthBuffer:!1},s=Qd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=T_(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,yh)}_sceneToCubeUV(t,e,n,s,r){let l=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Kd),d.toneMapping=Ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Pe({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new Zt(new De,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Kd),p=!0);for(let b=0;b<6;b++){let E=b%3;E===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):E===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let F=this._cubeSize;Pl(s,E*F,b>2?F:0,F,F),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cs||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Pl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jd[(s-r-1)%jd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Zt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ms-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ms;g>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);let p=[],S=0;for(let T=0;T<ms;++T){let y=T/x,v=Math.exp(-y*y/2);p.push(v),T===0?S+=v:T<g&&(S+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;let E=this._sizeLods[s],F=3*E*(s>b-cr?s-b+cr:0),I=4*(this._cubeSize-E);Pl(e,F,I,3*E,2*E),l.setRenderTarget(e),l.render(d,yh)}};function w_(i){let t=[],e=[],n=[],s=i,r=i-cr+1+Jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-cr?l=Jd[o-i+cr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*f),b=new Float32Array(g*m*f),E=new Float32Array(p*m*f);for(let I=0;I<f;I++){let T=I%3*2/3-1,y=I>2?0:-1,v=[T,y,0,T+2/3,y,0,T+2/3,y+1,0,T,y,0,T+2/3,y+1,0,T,y+1,0];S.set(v,x*m*I),b.set(u,g*m*I);let _=[I,I,I,I,I,I];E.set(_,p*m*I)}let F=new ce;F.setAttribute("position",new Re(S,x)),F.setAttribute("uv",new Re(b,g)),F.setAttribute("faceIndex",new Re(E,p)),t.push(F),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qd(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T_(i,t,e){let n=new Float32Array(ms),s=new L(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function tf(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ef(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function A_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ya||l===$a,h=l===cs||l===hs;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ll(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ll(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let b=0,E=S.length;b<E;b+=3){let F=S[b+0],I=S[b+1],T=S[b+2];u.push(F,I,I,T,T,F)}}else if(m!==void 0){let S=m.array;x=m.version;for(let b=0,E=S.length/3-1;b<E;b+=3){let F=b+0,I=b+1,T=b+2;u.push(F,I,I,T,T,F)}}else return;let g=new(ph(u)?Vr:Hr)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function F_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function I_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P_(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let E=a.attributes.position.count*b,F=1;E>t.maxTextureSize&&(F=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let I=new Float32Array(E*F*4*d),T=new zr(I,E,F,d);T.type=Xn,T.needsUpdate=!0;let y=b*4;for(let _=0;_<d;_++){let M=g[_],A=p[_],C=S[_],D=E*F*4*_;for(let B=0;B<M.count;B++){let O=B*y;f===!0&&(s.fromBufferAttribute(M,B),I[D+O+0]=s.x,I[D+O+1]=s.y,I[D+O+2]=s.z,I[D+O+3]=0),m===!0&&(s.fromBufferAttribute(A,B),I[D+O+4]=s.x,I[D+O+5]=s.y,I[D+O+6]=s.z,I[D+O+7]=0),x===!0&&(s.fromBufferAttribute(C,B),I[D+O+8]=s.x,I[D+O+9]=s.y,I[D+O+10]=s.z,I[D+O+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new ut(E,F)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Mf=new on,nf=new Zr(1,1),Ef=new zr,bf=new _a,Sf=new Wr,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),ze(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),ze(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),ze(e,n)}}function H_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function X_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nf.compareFunction=dh,r=nf):r=Mf,e.setTexture2D(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sf,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ef,s)}function Q_(i){switch(i){case 5126:return L_;case 35664:return U_;case 35665:return B_;case 35666:return N_;case 35674:return O_;case 35675:return k_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return j_}}function tv(i,t){i.uniform1fv(this.addr,t)}function ev(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function nv(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function iv(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function sv(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ov(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function av(i,t){i.uniform1iv(this.addr,t)}function lv(i,t){i.uniform2iv(this.addr,t)}function cv(i,t){i.uniform3iv(this.addr,t)}function hv(i,t){i.uniform4iv(this.addr,t)}function uv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function fv(i,t){i.uniform3uiv(this.addr,t)}function pv(i,t){i.uniform4uiv(this.addr,t)}function mv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mf,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bf,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sf,r[o])}function vv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ef,r[o])}function xv(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q_(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cf(e,c===void 0?new Th(a,i,t):new Ah(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ch(a),cf(e,d)),e=d}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mv=37297,Ev=0;function bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uf=new Qt;function Sv(i){ae._getMatrix(uf,ae.workingColorSpace,i);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function df(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bv(i.getShaderSource(t),a)}else return r}function wv(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(i,t){let e;switch(t){case bd:e="Linear";break;case Sd:e="Reinhard";break;case wd:e="Cineon";break;case Td:e="ACESFilmic";break;case Cd:e="AgX";break;case qa:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new L;function Av(){ae.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bo(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(Iv,Dv)}var Pv=new Map;function Dv(i,t){let e=te[t];if(e===void 0){let n=Pv.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(Lv,Uv)}function Uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===go?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Nv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ov(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function kv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xa:t="ENVMAP_BLENDING_MULTIPLY";break;case Md:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function zv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Bv(e),c=Nv(e),h=Ov(e),d=kv(e),u=zv(e),f=Cv(e),m=Rv(r),x=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(g=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?te.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=Rh(o),o=ff(o,e),o=pf(o,e),a=Rh(a),a=ff(a,e),a=pf(a,e),o=mf(o),a=mf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+g+o,E=S+p+a,F=hf(s,s.VERTEX_SHADER,b),I=hf(s,s.FRAGMENT_SHADER,E);s.attachShader(x,F),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(M){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(F)||"",D=s.getShaderInfoLog(I)||"",B=A.trim(),O=C.trim(),K=D.trim(),z=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,F,I);else{let X=df(s,F,"vertex"),ct=df(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+B+`
`+X+`
`+ct)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||K==="")&&(k=!1);k&&(M.diagnostics={runnable:z,programLog:B,vertexShader:{log:O,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(F),s.deleteShader(I),y=new hr(s,x),v=Fv(s,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Mv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=I,this}var Vv=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Gv(i,t,e,n,s,r,o){let a=new Zs,l=new Fh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,_,M,A,C){let D=A.fog,B=C.geometry,O=v.isMeshStandardMaterial?A.environment:null,K=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),z=K&&K.mapping===_o?K.image.height:null,k=m[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=X!==void 0?X.length:0,yt=0;B.morphAttributes.position!==void 0&&(yt=1),B.morphAttributes.normal!==void 0&&(yt=2),B.morphAttributes.color!==void 0&&(yt=3);let Pt,Dt,Jt,j;if(k){let ie=ii[k];Pt=ie.vertexShader,Dt=ie.fragmentShader}else Pt=v.vertexShader,Dt=v.fragmentShader,l.update(v),Jt=l.getVertexShaderID(v),j=l.getFragmentShaderID(v);let st=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Rt=C.isInstancedMesh===!0,At=C.isBatchedMesh===!0,Kt=!!v.map,Wt=!!v.matcap,U=!!K,at=!!v.aoMap,rt=!!v.lightMap,it=!!v.bumpMap,nt=!!v.normalMap,_t=!!v.displacementMap,dt=!!v.emissiveMap,xt=!!v.metalnessMap,Ht=!!v.roughnessMap,Vt=v.anisotropy>0,P=v.clearcoat>0,w=v.dispersion>0,V=v.iridescence>0,J=v.sheen>0,lt=v.transmission>0,Q=Vt&&!!v.anisotropyMap,Y=P&&!!v.clearcoatMap,W=P&&!!v.clearcoatNormalMap,ot=P&&!!v.clearcoatRoughnessMap,pt=V&&!!v.iridescenceMap,Z=V&&!!v.iridescenceThicknessMap,gt=J&&!!v.sheenColorMap,Bt=J&&!!v.sheenRoughnessMap,Mt=!!v.specularMap,vt=!!v.specularColorMap,Lt=!!v.specularIntensityMap,N=lt&&!!v.transmissionMap,ht=lt&&!!v.thicknessMap,ft=!!v.gradientMap,Et=!!v.alphaMap,et=v.alphaTest>0,tt=!!v.alphaHash,bt=!!v.extensions,It=Ei;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(It=i.toneMapping);let jt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Pt,fragmentShader:Dt,defines:v.defines,customVertexShaderID:Jt,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:At,batchingColor:At&&C._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&C.instanceColor!==null,instancingMorph:Rt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ts,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:Wt,envMap:U,envMapMode:U&&K.mapping,envMapCubeUVHeight:z,aoMap:at,lightMap:rt,bumpMap:it,normalMap:nt,displacementMap:u&&_t,emissiveMap:dt,normalMapObjectSpace:nt&&v.normalMapType===Pd,normalMapTangentSpace:nt&&v.normalMapType===uh,metalnessMap:xt,roughnessMap:Ht,anisotropy:Vt,anisotropyMap:Q,clearcoat:P,clearcoatMap:Y,clearcoatNormalMap:W,clearcoatRoughnessMap:ot,dispersion:w,iridescence:V,iridescenceMap:pt,iridescenceThicknessMap:Z,sheen:J,sheenColorMap:gt,sheenRoughnessMap:Bt,specularMap:Mt,specularColorMap:vt,specularIntensityMap:Lt,transmission:lt,transmissionMap:N,thicknessMap:ht,gradientMap:ft,opaque:v.transparent===!1&&v.blending===Ki&&v.alphaToCoverage===!1,alphaMap:Et,alphaTest:et,alphaHash:tt,combine:v.combine,mapUv:Kt&&x(v.map.channel),aoMapUv:at&&x(v.aoMap.channel),lightMapUv:rt&&x(v.lightMap.channel),bumpMapUv:it&&x(v.bumpMap.channel),normalMapUv:nt&&x(v.normalMap.channel),displacementMapUv:_t&&x(v.displacementMap.channel),emissiveMapUv:dt&&x(v.emissiveMap.channel),metalnessMapUv:xt&&x(v.metalnessMap.channel),roughnessMapUv:Ht&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:Y&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:W&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(v.sheenRoughnessMap.channel),specularMapUv:Mt&&x(v.specularMap.channel),specularColorMapUv:vt&&x(v.specularColorMap.channel),specularIntensityMapUv:Lt&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:ht&&x(v.thicknessMap.channel),alphaMapUv:Et&&x(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(nt||Vt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(Kt||Et),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===fe,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Le,flipSided:v.side===Xe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:bt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&v.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let M in v.defines)_.push(M),_.push(v.defines[M]);return v.isRawShaderMaterial===!1&&(S(_,v),b(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function S(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function b(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function E(v){let _=m[v.type],M;if(_){let A=ii[_];M=Gd.clone(A.uniforms)}else M=v.uniforms;return M}function F(v,_){let M;for(let A=0,C=h.length;A<C;A++){let D=h[A];if(D.cacheKey===_){M=D,++M.usedTimes;break}}return M===void 0&&(M=new Hv(i,_,v,r),h.push(M)),M}function I(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function T(v){l.remove(v)}function y(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:F,releaseProgram:I,releaseShaderCache:T,programs:h,dispose:y}}function Wv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Xv),n.length>1&&n.sort(u||_f),s.length>1&&s.sort(u||_f)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vf,i.set(n,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Nt};break;case"SpotLight":e={position:new L,direction:new L,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new Yv,e=$v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ne,o=new ne;function a(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,S=0,b=0,E=0,F=0,I=0,T=0;c.sort(Jv);for(let v=0,_=c.length;v<_;v++){let M=c[v],A=M.color,C=M.intensity,D=M.distance,B=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=A.r*C,d+=A.g*C,u+=A.b*C;else if(M.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(M.sh.coefficients[O],C);T++}else if(M.isDirectionalLight){let O=t.get(M);if(O.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let K=M.shadow,z=e.get(M);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=M.shadow.matrix,S++}n.directional[f]=O,f++}else if(M.isSpotLight){let O=t.get(M);O.position.setFromMatrixPosition(M.matrixWorld),O.color.copy(A).multiplyScalar(C),O.distance=D,O.coneCos=Math.cos(M.angle),O.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),O.decay=M.decay,n.spot[x]=O;let K=M.shadow;if(M.map&&(n.spotLightMap[F]=M.map,F++,K.updateMatrices(M),M.castShadow&&I++),n.spotLightMatrix[x]=K.matrix,M.castShadow){let z=e.get(M);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=B,E++}x++}else if(M.isRectAreaLight){let O=t.get(M);O.color.copy(A).multiplyScalar(C),O.halfWidth.set(M.width*.5,0,0),O.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=O,g++}else if(M.isPointLight){let O=t.get(M);if(O.color.copy(M.color).multiplyScalar(M.intensity),O.distance=M.distance,O.decay=M.decay,M.castShadow){let K=M.shadow,z=e.get(M);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=M.shadow.matrix,b++}n.point[m]=O,m++}else if(M.isHemisphereLight){let O=t.get(M);O.skyColor.copy(M.color).multiplyScalar(C),O.groundColor.copy(M.groundColor).multiplyScalar(C),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let y=n.hash;(y.directionalLength!==f||y.pointLength!==m||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==S||y.numPointShadows!==b||y.numSpotShadows!==E||y.numSpotMaps!==F||y.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=E+F-I,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=T,y.directionalLength=f,y.pointLength=m,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=S,y.numPointShadows=b,y.numSpotShadows=E,y.numSpotMaps=F,y.numLightProbes=T,n.version=Zv++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let b=c[p];if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function xf(i){let t=new Kv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xf(i),t.set(s,[a])):r>=o.length?(a=new xf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function ex(i,t,e){let n=new tr,s=new ut,r=new ut,o=new de,a=new Ta({depthPacking:Id}),l=new Aa,c={},h=e.maxTextureSize,d={[fi]:Xe,[Xe]:fi,[Le]:Le},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Qv,fragmentShader:tx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let p=this.type;this.render=function(I,T,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),A=i.state;A.setBlending(yi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=p!==ti&&this.type===ti,D=p===ti&&this.type!==ti;for(let B=0,O=I.length;B<O;B++){let K=I[B],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let k=z.getFrameExtents();if(s.multiply(k),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,z.mapSize.y=r.y)),z.map===null||C===!0||D===!0){let ct=this.type!==ti?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new pn(s.x,s.y,ct),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let X=z.getViewportCount();for(let ct=0;ct<X;ct++){let yt=z.getViewport(ct);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),A.viewport(o),z.updateMatrices(K,ct),n=z.getFrustum(),E(T,y,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===ti&&S(z,y),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,_,M)};function S(I,T){let y=t.update(x);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new pn(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(T,null,y,u,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(T,null,y,f,x,null)}function b(I,T,y,v){let _=null,M=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)_=M;else if(_=y.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let A=_.uuid,C=T.uuid,D=c[A];D===void 0&&(D={},c[A]=D);let B=D[C];B===void 0&&(B=_.clone(),D[C]=B,T.addEventListener("dispose",F)),_=B}if(_.visible=T.visible,_.wireframe=T.wireframe,v===ti?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let A=i.properties.get(_);A.light=y}return _}function E(I,T,y,v,_){if(I.visible===!1)return;if(I.layers.test(T.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===ti)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let C=t.update(I),D=I.material;if(Array.isArray(D)){let B=C.groups;for(let O=0,K=B.length;O<K;O++){let z=B[O],k=D[z.materialIndex];if(k&&k.visible){let X=b(I,k,v,_);I.onBeforeShadow(i,I,T,y,C,X,z),i.renderBufferDirect(y,null,C,X,I,z),I.onAfterShadow(i,I,T,y,C,X,z)}}}else if(D.visible){let B=b(I,D,v,_);I.onBeforeShadow(i,I,T,y,C,B,null),i.renderBufferDirect(y,null,C,B,I,null),I.onAfterShadow(i,I,T,y,C,B,null)}}let A=I.children;for(let C=0,D=A.length;C<D;C++)E(A[C],T,y,v,_)}function F(I){I.target.removeEventListener("dispose",F);for(let y in c){let v=c[y],_=I.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var nx={[Oa]:ka,[za]:Ga,[Ha]:Wa,[ji]:Va,[ka]:Oa,[Ga]:za,[Wa]:Ha,[Va]:ji};function ix(i,t){function e(){let N=!1,ht=new de,ft=null,Et=new de(0,0,0,0);return{setMask:function(et){ft!==et&&!N&&(i.colorMask(et,et,et,et),ft=et)},setLocked:function(et){N=et},setClear:function(et,tt,bt,It,jt){jt===!0&&(et*=It,tt*=It,bt*=It),ht.set(et,tt,bt,It),Et.equals(ht)===!1&&(i.clearColor(et,tt,bt,It),Et.copy(ht))},reset:function(){N=!1,ft=null,Et.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,ft=null,Et=null,et=null;return{setReversed:function(tt){if(ht!==tt){let bt=t.get("EXT_clip_control");tt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ht=tt;let It=et;et=null,this.setClear(It)}},getReversed:function(){return ht},setTest:function(tt){tt?st(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(tt){ft!==tt&&!N&&(i.depthMask(tt),ft=tt)},setFunc:function(tt){if(ht&&(tt=nx[tt]),Et!==tt){switch(tt){case Oa:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=tt}},setLocked:function(tt){N=tt},setClear:function(tt){et!==tt&&(ht&&(tt=1-tt),i.clearDepth(tt),et=tt)},reset:function(){N=!1,ft=null,Et=null,et=null,ht=!1}}}function s(){let N=!1,ht=null,ft=null,Et=null,et=null,tt=null,bt=null,It=null,jt=null;return{setTest:function(ie){N||(ie?st(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ie){ht!==ie&&!N&&(i.stencilMask(ie),ht=ie)},setFunc:function(ie,_n,Ve){(ft!==ie||Et!==_n||et!==Ve)&&(i.stencilFunc(ie,_n,Ve),ft=ie,Et=_n,et=Ve)},setOp:function(ie,_n,Ve){(tt!==ie||bt!==_n||It!==Ve)&&(i.stencilOp(ie,_n,Ve),tt=ie,bt=_n,It=Ve)},setLocked:function(ie){N=ie},setClear:function(ie){jt!==ie&&(i.clearStencil(ie),jt=ie)},reset:function(){N=!1,ht=null,ft=null,Et=null,et=null,tt=null,bt=null,It=null,jt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,b=null,E=null,F=null,I=null,T=new Nt(0,0,0),y=0,v=!1,_=null,M=null,A=null,C=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=K>=2);let k=null,X={},ct=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Pt=new de().fromArray(ct),Dt=new de().fromArray(yt);function Jt(N,ht,ft,Et){let et=new Uint8Array(4),tt=i.createTexture();i.bindTexture(N,tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<ft;bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(ht+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return tt}let j={};j[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(ji),it(!1),nt(th),st(i.CULL_FACE),at(yi);function st(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ct(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Rt(N,ht){return d[N]!==ht?(i.bindFramebuffer(N,ht),d[N]=ht,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(N,ht){let ft=f,Et=!1;if(N){ft=u.get(ht),ft===void 0&&(ft=[],u.set(ht,ft));let et=N.textures;if(ft.length!==et.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,bt=et.length;tt<bt;tt++)ft[tt]=i.COLOR_ATTACHMENT0+tt;ft.length=et.length,Et=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Et=!0);Et&&i.drawBuffers(ft)}function Kt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Wt={[Ui]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};Wt[od]=i.MIN,Wt[ad]=i.MAX;let U={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,ht,ft,Et,et,tt,bt,It,jt,ie){if(N===yi){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),N!==id){if(N!==g||ie!==v){if((p!==Ui||E!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,E=Ui),ie)switch(N){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,b=null,F=null,I=null,T.set(0,0,0),y=0,g=N,v=ie}return}et=et||ht,tt=tt||ft,bt=bt||Et,(ht!==p||et!==E)&&(i.blendEquationSeparate(Wt[ht],Wt[et]),p=ht,E=et),(ft!==S||Et!==b||tt!==F||bt!==I)&&(i.blendFuncSeparate(U[ft],U[Et],U[tt],U[bt]),S=ft,b=Et,F=tt,I=bt),(It.equals(T)===!1||jt!==y)&&(i.blendColor(It.r,It.g,It.b,jt),T.copy(It),y=jt),g=N,v=!1}function rt(N,ht){N.side===Le?Ct(i.CULL_FACE):st(i.CULL_FACE);let ft=N.side===Xe;ht&&(ft=!ft),it(ft),N.blending===Ki&&N.transparent===!1?at(yi):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;a.setTest(Et),Et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function nt(N){N!==td?(st(i.CULL_FACE),N!==M&&(N===th?i.cullFace(i.BACK):N===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),M=N}function _t(N){N!==A&&(O&&i.lineWidth(N),A=N)}function dt(N,ht,ft){N?(st(i.POLYGON_OFFSET_FILL),(C!==ht||D!==ft)&&(i.polygonOffset(ht,ft),C=ht,D=ft)):Ct(i.POLYGON_OFFSET_FILL)}function xt(N){N?st(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Ht(N){N===void 0&&(N=i.TEXTURE0+B-1),k!==N&&(i.activeTexture(N),k=N)}function Vt(N,ht,ft){ft===void 0&&(k===null?ft=i.TEXTURE0+B-1:ft=k);let Et=X[ft];Et===void 0&&(Et={type:void 0,texture:void 0},X[ft]=Et),(Et.type!==N||Et.texture!==ht)&&(k!==ft&&(i.activeTexture(ft),k=ft),i.bindTexture(N,ht||j[N]),Et.type=N,Et.texture=ht)}function P(){let N=X[k];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){Pt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Pt.copy(N))}function Bt(N){Dt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Dt.copy(N))}function Mt(N,ht){let ft=c.get(ht);ft===void 0&&(ft=new WeakMap,c.set(ht,ft));let Et=ft.get(N);Et===void 0&&(Et=i.getUniformBlockIndex(ht,N.name),ft.set(N,Et))}function vt(N,ht){let Et=c.get(ht).get(N);l.get(ht)!==Et&&(i.uniformBlockBinding(ht,Et,N.__bindingPointIndex),l.set(ht,Et))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,X={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,b=null,E=null,F=null,I=null,T=new Nt(0,0,0),y=0,v=!1,_=null,M=null,A=null,C=null,D=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Ct,bindFramebuffer:Rt,drawBuffers:At,useProgram:Kt,setBlending:at,setMaterial:rt,setFlipSided:it,setCullFace:nt,setLineWidth:_t,setPolygonOffset:dt,setScissorTest:xt,activeTexture:Ht,bindTexture:Vt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:pt,texImage3D:Z,updateUBOMapping:Mt,uniformBlockBinding:vt,texStorage2D:W,texStorage3D:ot,texSubImage2D:J,texSubImage3D:lt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Y,scissor:gt,viewport:Bt,reset:Lt}}function sx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return f?new OffscreenCanvas(P,w):kr("canvas")}function x(P,w,V){let J=1,lt=Vt(P);if((lt.width>V||lt.height>V)&&(J=V/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(J*lt.width),Y=Math.floor(J*lt.height);d===void 0&&(d=m(Q,Y));let W=w?m(Q,Y):d;return W.width=Q,W.height=Y,W.getContext("2d").drawImage(P,0,0,Q,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+Y+")."),W}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,V,J,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let Y=lt?Br:ae.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Y===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function E(P,w){let V;return P?w===null||w===Oi||w===or?V=i.DEPTH24_STENCIL8:w===Xn?V=i.DEPTH32F_STENCIL8:w===rr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===or?V=i.DEPTH_COMPONENT24:w===Xn?V=i.DEPTH_COMPONENT32F:w===rr&&(V=i.DEPTH_COMPONENT16),V}function F(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=P.target;w.removeEventListener("dispose",I),y(w),w.isVideoTexture&&h.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),_(w)}function y(P){let w=n.get(P);if(w.__webglInit===void 0)return;let V=P.source,J=u.get(V);if(J){let lt=J[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&v(P),Object.keys(J).length===0&&u.delete(V)}n.remove(P)}function v(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let V=P.source,J=u.get(V);delete J[w.__cacheKey],o.memory.textures--}function _(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let lt=0;lt<w.__webglFramebuffer[J].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[J][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=P.textures;for(let J=0,lt=V.length;J<lt;J++){let Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(P)}let M=0;function A(){M=0}function C(){let P=M;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),M+=1,P}function D(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function B(P,w){let V=n.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function O(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){j(V,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function K(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){j(V,P,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function z(P,w){let V=n.get(P);if(P.version>0&&V.__version!==P.version){st(V,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let k={[Qi]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},X={[dn]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ct={[Dd]:i.NEVER,[kd]:i.ALWAYS,[Ld]:i.LESS,[dh]:i.LEQUAL,[Ud]:i.EQUAL,[Od]:i.GEQUAL,[Bd]:i.GREATER,[Nd]:i.NOTEQUAL};function yt(P,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===Za||w.magFilter===vo||w.magFilter===ei||w.minFilter===Vn||w.minFilter===Za||w.minFilter===vo||w.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,k[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,k[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,k[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,X[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==vo&&w.minFilter!==ei||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I));let J=w.source,lt=u.get(J);lt===void 0&&(lt={},u.set(J,lt));let Q=D(w);if(Q!==P.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),lt[Q].usedTimes++;let Y=lt[P.__cacheKey];Y!==void 0&&(lt[P.__cacheKey].usedTimes--,Y.usedTimes===0&&v(w)),P.__cacheKey=Q,P.__webglTexture=lt[Q].texture}return V}function Dt(P,w,V){return Math.floor(Math.floor(P/V)/w)}function Jt(P,w,V,J){let Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,J,w.data);else{Q.sort((Z,gt)=>Z.start-gt.start);let Y=0;for(let Z=1;Z<Q.length;Z++){let gt=Q[Y],Bt=Q[Z],Mt=gt.start+gt.count,vt=Dt(Bt.start,w.width,4),Lt=Dt(gt.start,w.width,4);Bt.start<=Mt+1&&vt===Lt&&Dt(Bt.start+Bt.count-1,w.width,4)===vt?gt.count=Math.max(gt.count,Bt.start+Bt.count-gt.start):(++Y,Q[Y]=Bt)}Q.length=Y+1;let W=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Z=0,gt=Q.length;Z<gt;Z++){let Bt=Q[Z],Mt=Math.floor(Bt.start/4),vt=Math.ceil(Bt.count/4),Lt=Mt%w.width,N=Math.floor(Mt/w.width),ht=vt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Lt,N,ht,ft,V,J,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,W),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function j(P,w,V){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let lt=Pt(P,w),Q=w.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+V);let Y=n.get(Q);if(Q.version!==Y.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);let W=ae.getPrimaries(ae.workingColorSpace),ot=w.colorSpace===bi?null:ae.getPrimaries(w.colorSpace),pt=w.colorSpace===bi||W===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Z=x(w.image,!1,s.maxTextureSize);Z=Ht(w,Z);let gt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Mt=b(w.internalFormat,gt,Bt,w.colorSpace,w.isVideoTexture);yt(J,w);let vt,Lt=w.mipmaps,N=w.isVideoTexture!==!0,ht=Y.__version===void 0||lt===!0,ft=Q.dataReady,Et=F(w,Z);if(w.isDepthTexture)Mt=E(w.format===ar,w.type),ht&&(N?e.texStorage2D(i.TEXTURE_2D,1,Mt,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,Mt,Z.width,Z.height,0,gt,Bt,null));else if(w.isDataTexture)if(Lt.length>0){N&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,Mt,Lt[0].width,Lt[0].height);for(let et=0,tt=Lt.length;et<tt;et++)vt=Lt[et],N?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,vt.width,vt.height,gt,Bt,vt.data):e.texImage2D(i.TEXTURE_2D,et,Mt,vt.width,vt.height,0,gt,Bt,vt.data);w.generateMipmaps=!1}else N?(ht&&e.texStorage2D(i.TEXTURE_2D,Et,Mt,Z.width,Z.height),ft&&Jt(w,Z,gt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Mt,Z.width,Z.height,0,gt,Bt,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Mt,Lt[0].width,Lt[0].height,Z.depth);for(let et=0,tt=Lt.length;et<tt;et++)if(vt=Lt[et],w.format!==Rn)if(gt!==null)if(N){if(ft)if(w.layerUpdates.size>0){let bt=xh(vt.width,vt.height,w.format,w.type);for(let It of w.layerUpdates){let jt=vt.data.subarray(It*bt/vt.data.BYTES_PER_ELEMENT,(It+1)*bt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,It,vt.width,vt.height,1,gt,jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,vt.width,vt.height,Z.depth,gt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Mt,vt.width,vt.height,Z.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,vt.width,vt.height,Z.depth,gt,Bt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Mt,vt.width,vt.height,Z.depth,0,gt,Bt,vt.data)}else{N&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,Mt,Lt[0].width,Lt[0].height);for(let et=0,tt=Lt.length;et<tt;et++)vt=Lt[et],w.format!==Rn?gt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Mt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,vt.width,vt.height,gt,Bt,vt.data):e.texImage2D(i.TEXTURE_2D,et,Mt,vt.width,vt.height,0,gt,Bt,vt.data)}else if(w.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Mt,Z.width,Z.height,Z.depth),ft)if(w.layerUpdates.size>0){let et=xh(Z.width,Z.height,w.format,w.type);for(let tt of w.layerUpdates){let bt=Z.data.subarray(tt*et/Z.data.BYTES_PER_ELEMENT,(tt+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,Z.width,Z.height,1,gt,Bt,bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,gt,Bt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,Z.width,Z.height,Z.depth,0,gt,Bt,Z.data);else if(w.isData3DTexture)N?(ht&&e.texStorage3D(i.TEXTURE_3D,Et,Mt,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,gt,Bt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,Z.width,Z.height,Z.depth,0,gt,Bt,Z.data);else if(w.isFramebufferTexture){if(ht)if(N)e.texStorage2D(i.TEXTURE_2D,Et,Mt,Z.width,Z.height);else{let et=Z.width,tt=Z.height;for(let bt=0;bt<Et;bt++)e.texImage2D(i.TEXTURE_2D,bt,Mt,et,tt,0,gt,Bt,null),et>>=1,tt>>=1}}else if(Lt.length>0){if(N&&ht){let et=Vt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Mt,et.width,et.height)}for(let et=0,tt=Lt.length;et<tt;et++)vt=Lt[et],N?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,gt,Bt,vt):e.texImage2D(i.TEXTURE_2D,et,Mt,gt,Bt,vt);w.generateMipmaps=!1}else if(N){if(ht){let et=Vt(Z);e.texStorage2D(i.TEXTURE_2D,Et,Mt,et.width,et.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Bt,Z)}else e.texImage2D(i.TEXTURE_2D,0,Mt,gt,Bt,Z);g(w)&&p(J),Y.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function st(P,w,V){if(w.image.length!==6)return;let J=Pt(P,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let Q=n.get(lt);if(lt.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Y=ae.getPrimaries(ae.workingColorSpace),W=w.colorSpace===bi?null:ae.getPrimaries(w.colorSpace),ot=w.colorSpace===bi||Y===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,Z=w.image[0]&&w.image[0].isDataTexture,gt=[];for(let tt=0;tt<6;tt++)!pt&&!Z?gt[tt]=x(w.image[tt],!0,s.maxCubemapSize):gt[tt]=Z?w.image[tt].image:w.image[tt],gt[tt]=Ht(w,gt[tt]);let Bt=gt[0],Mt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),Lt=b(w.internalFormat,Mt,vt,w.colorSpace),N=w.isVideoTexture!==!0,ht=Q.__version===void 0||J===!0,ft=lt.dataReady,Et=F(w,Bt);yt(i.TEXTURE_CUBE_MAP,w);let et;if(pt){N&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Lt,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){et=gt[tt].mipmaps;for(let bt=0;bt<et.length;bt++){let It=et[bt];w.format!==Rn?Mt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,It.width,It.height,Mt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Lt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,It.width,It.height,Mt,vt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Lt,It.width,It.height,0,Mt,vt,It.data)}}}else{if(et=w.mipmaps,N&&ht){et.length>0&&Et++;let tt=Vt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Lt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Z){N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt[tt].width,gt[tt].height,Mt,vt,gt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Lt,gt[tt].width,gt[tt].height,0,Mt,vt,gt[tt].data);for(let bt=0;bt<et.length;bt++){let jt=et[bt].image[tt].image;N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,jt.width,jt.height,Mt,vt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Lt,jt.width,jt.height,0,Mt,vt,jt.data)}}else{N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt,vt,gt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Lt,Mt,vt,gt[tt]);for(let bt=0;bt<et.length;bt++){let It=et[bt];N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Mt,vt,It.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Lt,Mt,vt,It.image[tt])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),Q.__version=lt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ct(P,w,V,J,lt,Q){let Y=r.convert(V.format,V.colorSpace),W=r.convert(V.type),ot=b(V.internalFormat,Y,W,V.colorSpace),pt=n.get(w),Z=n.get(V);if(Z.__renderTarget=w,!pt.__hasExternalTextures){let gt=Math.max(1,w.width>>Q),Bt=Math.max(1,w.height>>Q);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,ot,gt,Bt,w.depth,0,Y,W,null):e.texImage2D(lt,Q,ot,gt,Bt,0,Y,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,lt,Z.__webglTexture,0,_t(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,lt,Z.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(P,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let J=w.depthTexture,lt=J&&J.isDepthTexture?J.type:null,Q=E(w.stencilBuffer,lt),Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_t(w);dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,P)}else{let J=w.textures;for(let lt=0;lt<J.length;lt++){let Q=J[lt],Y=r.convert(Q.format,Q.colorSpace),W=r.convert(Q.type),ot=b(Q.internalFormat,Y,W,Q.colorSpace),pt=_t(w);V&&dt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,ot,w.width,w.height):dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let lt=J.__webglTexture,Q=_t(w);if(w.depthTexture.format===Xs)dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(w.depthTexture.format===ar)dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Kt(P){let w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=P.texture.mipmaps;J&&J.length>0?At(w.__webglFramebuffer[0],P):At(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),Rt(w.__webglDepthbuffer[J],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Q)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Rt(w.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,w,V){let J=n.get(P);w!==void 0&&Ct(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Kt(P)}function U(P){let w=P.texture,V=n.get(P),J=n.get(w);P.addEventListener("dispose",T);let lt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Y=lt.length>1;if(Y||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[W]=[];for(let ot=0;ot<w.mipmaps.length;ot++)V.__webglFramebuffer[W][ot]=i.createFramebuffer()}else V.__webglFramebuffer[W]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)V.__webglFramebuffer[W]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Y)for(let W=0,ot=lt.length;W<ot;W++){let pt=n.get(lt[W]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&dt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let W=0;W<lt.length;W++){let ot=lt[W];V.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[W]);let pt=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),gt=b(ot.internalFormat,pt,Z,ot.colorSpace,P.isXRRenderTarget===!0),Bt=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,V.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),yt(i.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Ct(V.__webglFramebuffer[W][ot],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ot);else Ct(V.__webglFramebuffer[W],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let W=0,ot=lt.length;W<ot;W++){let pt=lt[W],Z=n.get(pt),gt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),yt(gt,pt),Ct(V.__webglFramebuffer,P,pt,i.COLOR_ATTACHMENT0+W,gt,0),g(pt)&&p(gt)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(W=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,J.__webglTexture),yt(W,w),w.mipmaps&&w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Ct(V.__webglFramebuffer[ot],P,w,i.COLOR_ATTACHMENT0,W,ot);else Ct(V.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,W,0);g(w)&&p(W),e.unbindTexture()}P.depthBuffer&&Kt(P)}function at(P){let w=P.textures;for(let V=0,J=w.length;V<J;V++){let lt=w[V];if(g(lt)){let Q=S(P),Y=n.get(lt).__webglTexture;e.bindTexture(Q,Y),p(Q),e.unbindTexture()}}}let rt=[],it=[];function nt(P){if(P.samples>0){if(dt(P)===!1){let w=P.textures,V=P.width,J=P.height,lt=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(P),W=w.length>1;if(W)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let ot=P.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let Z=n.get(w[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,lt,i.NEAREST),l===!0&&(rt.length=0,it.length=0,rt.push(i.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(rt.push(Q),it.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let Z=n.get(w[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function dt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ht(P,w){let V=P.colorSpace,J=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ts&&V!==bi&&(ae.getTransfer(V)===fe?(J!==Rn||lt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=Wt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=dt}function rx(i,t){function e(n,s=bi){let r,o=ae.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Rn)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===xo||n===yo||n===Mo||n===Eo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ll)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===El||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Cl||n===Rl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:ox,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ph,p={},S=e.getContextAttributes(),b=null,E=null,F=[],I=[],T=new ut,y=null,v=new Oe;v.viewport=new de;let _=new Oe;_.viewport=new de;let M=[v,_],A=new Na,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=F[j];return st===void 0&&(st=new Js,F[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=F[j];return st===void 0&&(st=new Js,F[j]=st),st.getGripSpace()},this.getHand=function(j){let st=F[j];return st===void 0&&(st=new Js,F[j]=st),st.getHandSpace()};function B(j){let st=I.indexOf(j.inputSource);if(st===-1)return;let Ct=F[st];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||o),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let j=0;j<F.length;j++){let st=I[j];st!==null&&(I[j]=null,F[j].disconnect(st))}C=null,D=null,g.reset();for(let j in p)delete p[j];t.setRenderTarget(b),f=null,u=null,d=null,s=null,E=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Rt=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=S.stencil?ar:Xs,Rt=S.stencil?or:Oi);let Kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new pn(u.textureWidth,u.textureHeight,{format:Rn,type:Wn,depthTexture:new Zr(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new pn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(j){for(let st=0;st<j.removed.length;st++){let Ct=j.removed[st],Rt=I.indexOf(Ct);Rt>=0&&(I[Rt]=null,F[Rt].disconnect(Ct))}for(let st=0;st<j.added.length;st++){let Ct=j.added[st],Rt=I.indexOf(Ct);if(Rt===-1){for(let Kt=0;Kt<F.length;Kt++)if(Kt>=I.length){I.push(Ct),Rt=Kt;break}else if(I[Kt]===null){I[Kt]=Ct,Rt=Kt;break}if(Rt===-1)break}let At=F[Rt];At&&At.connect(Ct)}}let z=new L,k=new L;function X(j,st,Ct){z.setFromMatrixPosition(st.matrixWorld),k.setFromMatrixPosition(Ct.matrixWorld);let Rt=z.distanceTo(k),At=st.projectionMatrix.elements,Kt=Ct.projectionMatrix.elements,Wt=At[14]/(At[10]-1),U=At[14]/(At[10]+1),at=(At[9]+1)/At[5],rt=(At[9]-1)/At[5],it=(At[8]-1)/At[0],nt=(Kt[8]+1)/Kt[0],_t=Wt*it,dt=Wt*nt,xt=Rt/(-it+nt),Ht=xt*-it;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),At[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Vt=Wt+xt,P=U+xt,w=_t-Ht,V=dt+(Rt-Ht),J=at*U/P*Vt,lt=rt*U/P*Vt;j.projectionMatrix.makePerspective(w,V,J,lt,Vt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,Ct=j.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),A.near=_.near=v.near=st,A.far=_.far=v.far=Ct,(C!==A.near||D!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,D=A.far),A.layers.mask=j.layers.mask|6,v.layers.mask=A.layers.mask&3,_.layers.mask=A.layers.mask&5;let Rt=j.parent,At=A.cameras;ct(A,Rt);for(let Kt=0;Kt<At.length;Kt++)ct(At[Kt],Rt);At.length===2?X(A,v,_):A.projectionMatrix.copy(v.projectionMatrix),yt(j,A,Rt)};function yt(j,st,Ct){Ct===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(j){return p[j]};let Pt=null;function Dt(j,st){if(h=st.getViewerPose(c||o),m=st,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Rt=!1;Ct.length!==A.cameras.length&&(A.cameras.length=0,Rt=!0);for(let U=0;U<Ct.length;U++){let at=Ct[U],rt=null;if(f!==null)rt=f.getViewport(at);else{let nt=d.getViewSubImage(u,at);rt=nt.viewport,U===0&&(t.setRenderTargetTextures(E,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(E))}let it=M[U];it===void 0&&(it=new Oe,it.layers.enable(U),it.viewport=new de,M[U]=it),it.matrix.fromArray(at.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(at.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(rt.x,rt.y,rt.width,rt.height),U===0&&(A.matrix.copy(it.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Rt===!0&&A.cameras.push(it)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(Ct[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<Ct.length;U++){let at=Ct[U].camera;if(at){let rt=p[at];rt||(rt=new Jr,p[at]=rt);let it=d.getCameraImage(at);rt.sourceTexture=it}}}}for(let Ct=0;Ct<F.length;Ct++){let Rt=I[Ct],At=F[Ct];Rt!==null&&At!==void 0&&At.update(Rt,st,c||o)}Pt&&Pt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let Jt=new yf;Jt.setAnimationLoop(Dt),this.setAnimationLoop=function(j){Pt=j},this.dispose=function(){}}},fs=new an,lx=new ne;function cx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,b,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),b=S.envMap,E=S.envMapRotation;b&&(g.envMap.value=b,fs.copy(E),fs.x*=-1,fs.y*=-1,fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(fs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let E=b.program;n.uniformBlockBinding(S,E)}function c(S,b){let E=s[S.id];E===void 0&&(m(S),E=h(S),s[S.id]=E,S.addEventListener("dispose",g));let F=b.program;n.updateUBOMapping(S,F);let I=t.render.frame;r[S.id]!==I&&(u(S),r[S.id]=I)}function h(S){let b=d();S.__bindingPointIndex=b;let E=i.createBuffer(),F=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,F,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let b=s[S.id],E=S.uniforms,F=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,T=E.length;I<T;I++){let y=Array.isArray(E[I])?E[I]:[E[I]];for(let v=0,_=y.length;v<_;v++){let M=y[v];if(f(M,I,v,F)===!0){let A=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],D=0;for(let B=0;B<C.length;B++){let O=C[B],K=x(O);typeof O=="number"||typeof O=="boolean"?(M.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,A+D,M.__data)):O.isMatrix3?(M.__data[0]=O.elements[0],M.__data[1]=O.elements[1],M.__data[2]=O.elements[2],M.__data[3]=0,M.__data[4]=O.elements[3],M.__data[5]=O.elements[4],M.__data[6]=O.elements[5],M.__data[7]=0,M.__data[8]=O.elements[6],M.__data[9]=O.elements[7],M.__data[10]=O.elements[8],M.__data[11]=0):(O.toArray(M.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,E,F){let I=S.value,T=b+"_"+E;if(F[T]===void 0)return typeof I=="number"||typeof I=="boolean"?F[T]=I:F[T]=I.clone(),!0;{let y=F[T];if(typeof I=="number"||typeof I=="boolean"){if(y!==I)return F[T]=I,!0}else if(y.equals(I)===!1)return y.copy(I),!0}return!1}function m(S){let b=S.uniforms,E=0,F=16;for(let T=0,y=b.length;T<y;T++){let v=Array.isArray(b[T])?b[T]:[b[T]];for(let _=0,M=v.length;_<M;_++){let A=v[_],C=Array.isArray(A.value)?A.value:[A.value];for(let D=0,B=C.length;D<B;D++){let O=C[D],K=x(O),z=E%F,k=z%K.boundary,X=z+k;E+=k,X!==0&&F-X<K.storage&&(E+=F-X),A.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=E,E+=K.storage}}}let I=E%F;return I>0&&(E+=F-I),S.__size=E,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ul=class{constructor(t={}){let{canvas:e=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1;this._outputColorSpace=rn;let I=0,T=0,y=null,v=-1,_=null,M=new de,A=new de,C=null,D=new Nt(0),B=0,O=e.width,K=e.height,z=1,k=null,X=null,ct=new de(0,0,O,K),yt=new de(0,0,O,K),Pt=!1,Dt=new tr,Jt=!1,j=!1,st=new ne,Ct=new L,Rt=new de,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Wt(){return y===null?z:1}let U=n;function at(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",et,!1),U===null){let H="webgl2";if(U=at(H,R),U===null)throw at(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let rt,it,nt,_t,dt,xt,Ht,Vt,P,w,V,J,lt,Q,Y,W,ot,pt,Z,gt,Bt,Mt,vt,Lt;function N(){rt=new C_(U),rt.init(),Mt=new rx(U,rt),it=new M_(U,rt,t,Mt),nt=new ix(U,rt),it.reversedDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),_t=new I_(U),dt=new Wv,xt=new sx(U,rt,nt,dt,it,Mt,_t),Ht=new b_(E),Vt=new A_(E),P=new Nm(U),vt=new x_(U,P),w=new R_(U,P,_t,vt),V=new D_(U,w,P,_t),Z=new P_(U,it,xt),W=new E_(dt),J=new Gv(E,Ht,Vt,rt,it,vt,W),lt=new cx(E,dt),Q=new qv,Y=new jv(rt),pt=new v_(E,Ht,Vt,nt,V,f,l),ot=new ex(E,V,it),Lt=new hx(U,_t,it,nt),gt=new y_(U,rt,_t),Bt=new F_(U,rt,_t),_t.programs=J.programs,E.capabilities=it,E.extensions=rt,E.properties=dt,E.renderLists=Q,E.shadowMap=ot,E.state=nt,E.info=_t}N();let ht=new Dh(E,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(O,K,!1))},this.getSize=function(R){return R.set(O,K)},this.setSize=function(R,H,q=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,K=H,e.width=Math.floor(R*z),e.height=Math.floor(H*z),q===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(O*z,K*z).floor()},this.setDrawingBufferSize=function(R,H,q){O=R,K=H,z=q,e.width=Math.floor(R*q),e.height=Math.floor(H*q),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,H,q,$){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,H,q,$),nt.viewport(M.copy(ct).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,H,q,$){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,q,$),nt.scissor(A.copy(yt).multiplyScalar(z).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(R){nt.setScissorTest(Pt=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,q=!0){let $=0;if(R){let G=!1;if(y!==null){let mt=y.texture.format;G=mt===nl||mt===el||mt===tl}if(G){let mt=y.texture.type,Tt=mt===Wn||mt===Oi||mt===rr||mt===or||mt===Ka||mt===ja,Ut=pt.getClearColor(),Ft=pt.getClearAlpha(),Gt=Ut.r,qt=Ut.g,kt=Ut.b;Tt?(m[0]=Gt,m[1]=qt,m[2]=kt,m[3]=Ft,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Gt,x[1]=qt,x[2]=kt,x[3]=Ft,U.clearBufferiv(U.COLOR,0,x))}else $|=U.COLOR_BUFFER_BIT}H&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",et,!1),pt.dispose(),Q.dispose(),Y.dispose(),dt.dispose(),Ht.dispose(),Vt.dispose(),V.dispose(),vt.dispose(),Lt.dispose(),J.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ve),ht.removeEventListener("sessionend",Ai),vn.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let R=_t.autoReset,H=ot.enabled,q=ot.autoUpdate,$=ot.needsUpdate,G=ot.type;N(),_t.autoReset=R,ot.enabled=H,ot.autoUpdate=q,ot.needsUpdate=$,ot.type=G}function et(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tt(R){let H=R.target;H.removeEventListener("dispose",tt),bt(H)}function bt(R){It(R),dt.remove(R)}function It(R){let H=dt.get(R).programs;H!==void 0&&(H.forEach(function(q){J.releaseProgram(q)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,q,$,G,mt){H===null&&(H=At);let Tt=G.isMesh&&G.matrixWorld.determinant()<0,Ut=yp(R,H,q,$,G);nt.setMaterial($,Tt);let Ft=q.index,Gt=1;if($.wireframe===!0){if(Ft=w.getWireframeAttribute(q),Ft===void 0)return;Gt=2}let qt=q.drawRange,kt=q.attributes.position,se=qt.start*Gt,pe=(qt.start+qt.count)*Gt;mt!==null&&(se=Math.max(se,mt.start*Gt),pe=Math.min(pe,(mt.start+mt.count)*Gt)),Ft!==null?(se=Math.max(se,0),pe=Math.min(pe,Ft.count)):kt!=null&&(se=Math.max(se,0),pe=Math.min(pe,kt.count));let Ie=pe-se;if(Ie<0||Ie===1/0)return;vt.setup(G,$,Ut,q,Ft);let Me,_e=gt;if(Ft!==null&&(Me=P.get(Ft),_e=Bt,_e.setIndex(Me)),G.isMesh)$.wireframe===!0?(nt.setLineWidth($.wireframeLinewidth*Wt()),_e.setMode(U.LINES)):_e.setMode(U.TRIANGLES);else if(G.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),nt.setLineWidth(zt*Wt()),G.isLineSegments?_e.setMode(U.LINES):G.isLineLoop?_e.setMode(U.LINE_LOOP):_e.setMode(U.LINE_STRIP)}else G.isPoints?_e.setMode(U.POINTS):G.isSprite&&_e.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))_e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let zt=G._multiDrawStarts,Te=G._multiDrawCounts,le=G._multiDrawCount,xn=Ft?P.get(Ft).bytesPerElement:1,Ts=dt.get($).currentProgram.getUniforms();for(let yn=0;yn<le;yn++)Ts.setValue(U,"_gl_DrawID",yn),_e.render(zt[yn]/xn,Te[yn])}else if(G.isInstancedMesh)_e.renderInstances(se,Ie,G.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,zt);_e.renderInstances(se,Ie,Te)}else _e.render(se,Ie)};function jt(R,H,q){R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,Uo(R,H,q),R.side=fi,R.needsUpdate=!0,Uo(R,H,q),R.side=Le):Uo(R,H,q)}this.compile=function(R,H,q=null){q===null&&(q=R),p=Y.get(q),p.init(H),b.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==q&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let Ut=mt[Tt];jt(Ut,q,G),$.add(Ut)}else jt(mt,q,G),$.add(mt)}),p=b.pop(),$},this.compileAsync=function(R,H,q=null){let $=this.compile(R,H,q);return new Promise(G=>{function mt(){if($.forEach(function(Tt){dt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){G(R);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ie=null;function _n(R){ie&&ie(R)}function Ve(){vn.stop()}function Ai(){vn.start()}let vn=new yf;vn.setAnimationLoop(_n),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(R){ie=R,ht.setAnimationLoop(R),R===null?vn.stop():vn.start()},ht.addEventListener("sessionstart",Ve),ht.addEventListener("sessionend",Ai),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,H,y),p=Y.get(R,b.length),p.init(H),b.push(p),st.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Dt.setFromProjectionMatrix(st,Hn,H.reversedDepth),j=this.localClippingEnabled,Jt=W.init(this.clippingPlanes,j),g=Q.get(R,S.length),g.init(),S.push(g),ht.enabled===!0&&ht.isPresenting===!0){let mt=E.xr.getDepthSensingMesh();mt!==null&&hc(mt,H,-1/0,E.sortObjects)}hc(R,H,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(k,X),Kt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Kt&&pt.addToRenderList(g,R),this.info.render.frame++,Jt===!0&&W.beginShadows();let q=p.state.shadowsArray;ot.render(q,R,H),Jt===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){let mt=H.cameras;if(G.length>0)for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){let Ft=mt[Tt];vu($,G,R,Ft)}Kt&&pt.render(R);for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){let Ft=mt[Tt];_u(g,R,Ft,Ft.viewport)}}else G.length>0&&vu($,G,R,H),Kt&&pt.render(R),_u(g,R,H);y!==null&&T===0&&(xt.updateMultisampleRenderTarget(y),xt.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(E,R,H),vt.resetDefaultState(),v=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],Jt===!0&&W.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function hc(R,H,q,$){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Dt.intersectsSprite(R)){$&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let Tt=V.update(R),Ut=R.material;Ut.visible&&g.push(R,Tt,Ut,q,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Dt.intersectsObject(R))){let Tt=V.update(R),Ut=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Rt.copy(Tt.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Ut)){let Ft=Tt.groups;for(let Gt=0,qt=Ft.length;Gt<qt;Gt++){let kt=Ft[Gt],se=Ut[kt.materialIndex];se&&se.visible&&g.push(R,Tt,se,q,Rt.z,kt)}}else Ut.visible&&g.push(R,Tt,Ut,q,Rt.z,null)}}let mt=R.children;for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++)hc(mt[Tt],H,q,$)}function _u(R,H,q,$){let G=R.opaque,mt=R.transmissive,Tt=R.transparent;p.setupLightsView(q),Jt===!0&&W.setGlobalState(E.clippingPlanes,q),$&&nt.viewport(M.copy($)),G.length>0&&Lo(G,H,q),mt.length>0&&Lo(mt,H,q),Tt.length>0&&Lo(Tt,H,q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function vu(R,H,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new pn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?ni:Wn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let mt=p.state.transmissionRenderTarget[$.id],Tt=$.viewport||M;mt.setSize(Tt.z*E.transmissionResolutionScale,Tt.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),Ft=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(mt),E.getClearColor(D),B=E.getClearAlpha(),B<1&&E.setClearColor(16777215,.5),E.clear(),Kt&&pt.render(q);let qt=E.toneMapping;E.toneMapping=Ei;let kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Jt===!0&&W.setGlobalState(E.clippingPlanes,$),Lo(R,q,$),xt.updateMultisampleRenderTarget(mt),xt.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let pe=0,Ie=H.length;pe<Ie;pe++){let Me=H[pe],_e=Me.object,zt=Me.geometry,Te=Me.material,le=Me.group;if(Te.side===Le&&_e.layers.test($.layers)){let xn=Te.side;Te.side=Xe,Te.needsUpdate=!0,xu(_e,q,$,zt,Te,le),Te.side=xn,Te.needsUpdate=!0,se=!0}}se===!0&&(xt.updateMultisampleRenderTarget(mt),xt.updateRenderTargetMipmap(mt))}E.setRenderTarget(Ut,Ft,Gt),E.setClearColor(D,B),kt!==void 0&&($.viewport=kt),E.toneMapping=qt}function Lo(R,H,q){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,mt=R.length;G<mt;G++){let Tt=R[G],Ut=Tt.object,Ft=Tt.geometry,Gt=Tt.group,qt=Tt.material;qt.allowOverride===!0&&$!==null&&(qt=$),Ut.layers.test(q.layers)&&xu(Ut,H,q,Ft,qt,Gt)}}function xu(R,H,q,$,G,mt){R.onBeforeRender(E,H,q,$,G,mt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(E,H,q,$,R,mt),G.transparent===!0&&G.side===Le&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,E.renderBufferDirect(q,H,$,G,R,mt),G.side=fi,G.needsUpdate=!0,E.renderBufferDirect(q,H,$,G,R,mt),G.side=Le):E.renderBufferDirect(q,H,$,G,R,mt),R.onAfterRender(E,H,q,$,G,mt)}function Uo(R,H,q){H.isScene!==!0&&(H=At);let $=dt.get(R),G=p.state.lights,mt=p.state.shadowsArray,Tt=G.state.version,Ut=J.getParameters(R,G.state,mt,H,q),Ft=J.getProgramCacheKey(Ut),Gt=$.programs;$.environment=R.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(R.isMeshStandardMaterial?Vt:Ht).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",tt),Gt=new Map,$.programs=Gt);let qt=Gt.get(Ft);if(qt!==void 0){if($.currentProgram===qt&&$.lightsStateVersion===Tt)return Mu(R,Ut),qt}else Ut.uniforms=J.getUniforms(R),R.onBeforeCompile(Ut,E),qt=J.acquireProgram(Ut,Ft),Gt.set(Ft,qt),$.uniforms=Ut.uniforms;let kt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=W.uniform),Mu(R,Ut),$.needsLights=Ep(R),$.lightsStateVersion=Tt,$.needsLights&&(kt.ambientLightColor.value=G.state.ambient,kt.lightProbe.value=G.state.probe,kt.directionalLights.value=G.state.directional,kt.directionalLightShadows.value=G.state.directionalShadow,kt.spotLights.value=G.state.spot,kt.spotLightShadows.value=G.state.spotShadow,kt.rectAreaLights.value=G.state.rectArea,kt.ltc_1.value=G.state.rectAreaLTC1,kt.ltc_2.value=G.state.rectAreaLTC2,kt.pointLights.value=G.state.point,kt.pointLightShadows.value=G.state.pointShadow,kt.hemisphereLights.value=G.state.hemi,kt.directionalShadowMap.value=G.state.directionalShadowMap,kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,kt.spotShadowMap.value=G.state.spotShadowMap,kt.spotLightMatrix.value=G.state.spotLightMatrix,kt.spotLightMap.value=G.state.spotLightMap,kt.pointShadowMap.value=G.state.pointShadowMap,kt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=qt,$.uniformsList=null,qt}function yu(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=hr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Mu(R,H){let q=dt.get(R);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function yp(R,H,q,$,G){H.isScene!==!0&&(H=At),xt.resetTextureUnits();let mt=H.fog,Tt=$.isMeshStandardMaterial?H.environment:null,Ut=y===null?E.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:ts,Ft=($.isMeshStandardMaterial?Vt:Ht).get($.envMap||Tt),Gt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color,Ie=Ei;$.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=Me!==void 0?Me.length:0,zt=dt.get($),Te=p.state.lights;if(Jt===!0&&(j===!0||R!==_)){let nn=R===_&&$.id===v;W.setState($,R,nn)}let le=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Te.state.version||zt.outputColorSpace!==Ut||G.isBatchedMesh&&zt.batching===!1||!G.isBatchedMesh&&zt.batching===!0||G.isBatchedMesh&&zt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&zt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&zt.instancing===!1||!G.isInstancedMesh&&zt.instancing===!0||G.isSkinnedMesh&&zt.skinning===!1||!G.isSkinnedMesh&&zt.skinning===!0||G.isInstancedMesh&&zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&zt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&zt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&zt.instancingMorph===!1&&G.morphTexture!==null||zt.envMap!==Ft||$.fog===!0&&zt.fog!==mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==W.numPlanes||zt.numIntersection!==W.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==qt||zt.morphTargets!==kt||zt.morphNormals!==se||zt.morphColors!==pe||zt.toneMapping!==Ie||zt.morphTargetsCount!==_e)&&(le=!0):(le=!0,zt.__version=$.version);let xn=zt.currentProgram;le===!0&&(xn=Uo($,H,G));let Ts=!1,yn=!1,Mr=!1,Ae=xn.getUniforms(),Tn=zt.uniforms;if(nt.useProgram(xn.program)&&(Ts=!0,yn=!0,Mr=!0),$.id!==v&&(v=$.id,yn=!0),Ts||_!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(U,"projectionMatrix",R.projectionMatrix),Ae.setValue(U,"viewMatrix",R.matrixWorldInverse);let un=Ae.map.cameraPosition;un!==void 0&&un.setValue(U,Ct.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,yn=!0,Mr=!0)}if(G.isSkinnedMesh){Ae.setOptional(U,G,"bindMatrix"),Ae.setOptional(U,G,"bindMatrixInverse");let nn=G.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ae.setValue(U,"boneTexture",nn.boneTexture,xt))}G.isBatchedMesh&&(Ae.setOptional(U,G,"batchingTexture"),Ae.setValue(U,"batchingTexture",G._matricesTexture,xt),Ae.setOptional(U,G,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",G._indirectTexture,xt),Ae.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",G._colorsTexture,xt));let An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Z.update(G,q,xn),(yn||zt.receiveShadow!==G.receiveShadow)&&(zt.receiveShadow=G.receiveShadow,Ae.setValue(U,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tn.envMap.value=Ft,Tn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Tn.envMapIntensity.value=H.environmentIntensity),yn&&(Ae.setValue(U,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&Mp(Tn,Mr),mt&&$.fog===!0&&lt.refreshFogUniforms(Tn,mt),lt.refreshMaterialUniforms(Tn,$,z,K,p.state.transmissionRenderTarget[R.id]),hr.upload(U,yu(zt),Tn,xt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(hr.upload(U,yu(zt),Tn,xt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(U,"center",G.center),Ae.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ae.setValue(U,"normalMatrix",G.normalMatrix),Ae.setValue(U,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let nn=$.uniformsGroups;for(let un=0,uc=nn.length;un<uc;un++){let Wi=nn[un];Lt.update(Wi,xn),Lt.bind(Wi,xn)}}return xn}function Mp(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ep(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,H,q){let $=dt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),dt.get(R.texture).__webglTexture=H,dt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let q=dt.get(R);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let bp=U.createFramebuffer();this.setRenderTarget=function(R,H=0,q=0){y=R,I=H,T=q;let $=!0,G=null,mt=!1,Tt=!1;if(R){let Ft=dt.get(R);if(Ft.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Ft.__webglFramebuffer===void 0)xt.setupRenderTarget(R);else if(Ft.__hasExternalTextures)xt.rebindTextures(R,dt.get(R.texture).__webglTexture,dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let kt=R.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&dt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Tt=!0);let qt=dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?G=qt[H][q]:G=qt[H],mt=!0):R.samples>0&&xt.useMultisampledRTT(R)===!1?G=dt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?G=qt[q]:G=qt,M.copy(R.viewport),A.copy(R.scissor),C=R.scissorTest}else M.copy(ct).multiplyScalar(z).floor(),A.copy(yt).multiplyScalar(z).floor(),C=Pt;if(q!==0&&(G=bp),nt.bindFramebuffer(U.FRAMEBUFFER,G)&&$&&nt.drawBuffers(R,G),nt.viewport(M),nt.scissor(A),nt.setScissorTest(C),mt){let Ft=dt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,q)}else if(Tt){let Ft=H;for(let Gt=0;Gt<R.textures.length;Gt++){let qt=dt.get(R.textures[Gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,q,Ft)}}else if(R!==null&&q!==0){let Ft=dt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,q)}v=-1},this.readRenderTargetPixels=function(R,H,q,$,G,mt,Tt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ft=Ft[Tt]),Ft){nt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{let Gt=R.textures[Ut],qt=Gt.format,kt=Gt.type;if(!it.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-$&&q>=0&&q<=R.height-G&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(H,q,$,G,Mt.convert(qt),Mt.convert(kt),mt))}finally{let Gt=y!==null?dt.get(y).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,H,q,$,G,mt,Tt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ft=Ft[Tt]),Ft)if(H>=0&&H<=R.width-$&&q>=0&&q<=R.height-G){nt.bindFramebuffer(U.FRAMEBUFFER,Ft);let Gt=R.textures[Ut],qt=Gt.format,kt=Gt.type;if(!it.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(H,q,$,G,Mt.convert(qt),Mt.convert(kt),0);let pe=y!==null?dt.get(y).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,pe);let Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hd(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(se),U.deleteSync(Ie),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,q=0){let $=Math.pow(2,-q),G=Math.floor(R.image.width*$),mt=Math.floor(R.image.height*$),Tt=H!==null?H.x:0,Ut=H!==null?H.y:0;xt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Tt,Ut,G,mt),nt.unbindTexture()};let Sp=U.createFramebuffer(),wp=U.createFramebuffer();this.copyTextureToTexture=function(R,H,q=null,$=null,G=0,mt=null){mt===null&&(G!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=G,G=0):mt=0);let Tt,Ut,Ft,Gt,qt,kt,se,pe,Ie,Me=R.isCompressedTexture?R.mipmaps[mt]:R.image;if(q!==null)Tt=q.max.x-q.min.x,Ut=q.max.y-q.min.y,Ft=q.isBox3?q.max.z-q.min.z:1,Gt=q.min.x,qt=q.min.y,kt=q.isBox3?q.min.z:0;else{let An=Math.pow(2,-G);Tt=Math.floor(Me.width*An),Ut=Math.floor(Me.height*An),R.isDataArrayTexture?Ft=Me.depth:R.isData3DTexture?Ft=Math.floor(Me.depth*An):Ft=1,Gt=0,qt=0,kt=0}$!==null?(se=$.x,pe=$.y,Ie=$.z):(se=0,pe=0,Ie=0);let _e=Mt.convert(H.format),zt=Mt.convert(H.type),Te;H.isData3DTexture?(xt.setTexture3D(H,0),Te=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(xt.setTexture2DArray(H,0),Te=U.TEXTURE_2D_ARRAY):(xt.setTexture2D(H,0),Te=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let le=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ts=U.getParameter(U.UNPACK_SKIP_PIXELS),yn=U.getParameter(U.UNPACK_SKIP_ROWS),Mr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let Ae=R.isDataArrayTexture||R.isData3DTexture,Tn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let An=dt.get(R),nn=dt.get(H),un=dt.get(An.__renderTarget),uc=dt.get(nn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,un.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,uc.__webglFramebuffer);for(let Wi=0;Wi<Ft;Wi++)Ae&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(R).__webglTexture,G,kt+Wi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(H).__webglTexture,mt,Ie+Wi)),U.blitFramebuffer(Gt,qt,Tt,Ut,se,pe,Tt,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||dt.has(R)){let An=dt.get(R),nn=dt.get(H);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Sp),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,wp);for(let un=0;un<Ft;un++)Ae?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,An.__webglTexture,G,kt+un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,An.__webglTexture,G),Tn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,mt,Ie+un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,mt),G!==0?U.blitFramebuffer(Gt,qt,Tt,Ut,se,pe,Tt,Ut,U.COLOR_BUFFER_BIT,U.NEAREST):Tn?U.copyTexSubImage3D(Te,mt,se,pe,Ie+un,Gt,qt,Tt,Ut):U.copyTexSubImage2D(Te,mt,se,pe,Gt,qt,Tt,Ut);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Te,mt,se,pe,Ie,Tt,Ut,Ft,_e,zt,Me.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,mt,se,pe,Ie,Tt,Ut,Ft,_e,Me.data):U.texSubImage3D(Te,mt,se,pe,Ie,Tt,Ut,Ft,_e,zt,Me):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,se,pe,Tt,Ut,_e,zt,Me.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,se,pe,Me.width,Me.height,_e,Me.data):U.texSubImage2D(U.TEXTURE_2D,mt,se,pe,Tt,Ut,_e,zt,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,le),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ts),U.pixelStorei(U.UNPACK_SKIP_ROWS,yn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Mr),mt===0&&H.generateMipmaps&&U.generateMipmap(Te),nt.unbindTexture()},this.initRenderTarget=function(R){dt.get(R).__webglFramebuffer===void 0&&xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xt.setTextureCube(R,0):R.isData3DTexture?xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xt.setTexture2DArray(R,0):xt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){I=0,T=0,y=null,nt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function Uh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ce,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=wf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let m=wf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var So=new L;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;So.copy(t),So[n]=0,So.normalize();let c=.5*o/(o+a),h=1-So.angleTo(i)/l;return Math.sign(So[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Nl=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new L,g=.5/o;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[S+0]=Fn(x,c,"z","y",r,n),f[S+1]=1-Fn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[S+0]=1-Fn(x,c,"z","y",r,n),f[S+1]=1-Fn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[S+0]=1-Fn(x,c,"x","z",r,t),f[S+1]=Fn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[S+0]=1-Fn(x,c,"x","z",r,t),f[S+1]=1-Fn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[S+0]=1-Fn(x,c,"x","y",r,t),f[S+1]=1-Fn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[S+0]=Fn(x,c,"x","y",r,t),f[S+1]=1-Fn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Se(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var he=(i,t,e)=>i+(t-i)*e,we=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),cn=i=>(i=we(i),i*i*(3-2*i)),ue=Math.PI*2,kl={uRim:{value:new Nt("#ffffff")},uRimK:{value:.35}};function Nh(i={}){let t=new ln({vertexColors:!0,...i});return t.onBeforeCompile=e=>{e.uniforms.uRim=kl.uRim,e.uniforms.uRimK=kl.uRimK,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim; uniform float uRimK;`).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
         outgoingLight += uRim * rimF * uRimK * (0.35 + 0.65 * diffuseColor.rgb);
         #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"solid-rim",t}var ux=Nh(),dx=new Pe({vertexColors:!0}),Ol=new Nt,Tf=new ne,fx=new fn,px=new an,mx=new L,gx=new L,Xt=class{constructor(){this.parts=[],this.glows=[]}_push(t,e,n,s={}){let r=e.index?e.toNonIndexed():e.clone();s.flat&&(r.deleteAttribute("normal"),r.computeVertexNormals());for(let g of Object.keys(r.attributes))g!=="position"&&g!=="normal"&&r.deleteAttribute(g);let o=r.attributes.position.count,a=new Float32Array(o*3),l=r.attributes.position;r.computeBoundingBox();let c=r.boundingBox.min.y,h=Math.max(1e-4,r.boundingBox.max.y-c),d=s.ao==null?t===this.parts?.8:1:s.ao;Ol.set(n);let u=s.power||1;for(let g=0;g<o;g++){let p=he(d,1,we((l.getY(g)-c)/h*1.6))*u;a[g*3]=Ol.r*p,a[g*3+1]=Ol.g*p,a[g*3+2]=Ol.b*p}r.setAttribute("color",new Re(a,3));let f=s.p||[0,0,0],m=s.r||[0,0,0],x=s.s==null?[1,1,1]:Array.isArray(s.s)?s.s:[s.s,s.s,s.s];return Tf.compose(mx.set(...f),fx.setFromEuler(px.set(...m)),gx.set(...x)),r.applyMatrix4(Tf),s.m&&r.applyMatrix4(s.m),t.push(r),this}add(t,e,n){return this._push(this.parts,t,e,n)}glow(t,e,n){return this._push(this.glows,t,e,n)}raw(t){return this.parts.push(t),this}box(t,e,n,s,r,o={}){return this.add(new De(t,e,n),s,{p:r,...o})}rbox(t,e,n,s,r,o,a={}){return this.add(new Nl(t,e,n,3,Math.min(s,t/2.01,e/2.01,n/2.01)),r,{p:o,...a})}cyl(t,e,n,s,r,o={}){return this.add(new mn(t,e,n,o.seg||20),s,{p:r,...o})}ball(t,e,n,s={}){return this.add(new Gn(t,s.d==null?2:s.d),e,{p:n,...s})}cone(t,e,n,s,r={}){return this.add(new vi(t,e,r.seg||8),n,{p:s,...r})}torus(t,e,n,s,r={}){return this.add(new We(t,e,r.ts||8,r.seg||28,r.arc||ue),n,{p:s,...r})}beam(t,e,n,s,r={}){let o=new L(...t),a=new L(...e),l=a.clone().sub(o),c=l.length(),h=new ne().compose(o.clone().add(a).multiplyScalar(.5),new fn().setFromUnitVectors(new L(0,1,0),l.normalize()),new L(1,1,1)),d=r.round?new mn(n/2,n/2,c,8):new De(n,c,r.t2||n);return this._push(r.glow?this.glows:this.parts,d,s,{...r,m:h,ao:1})}build(t={}){let e=new Yt;if(this.parts.length){let n=new Zt(Uh(this.parts),t.mat||ux);n.castShadow=t.cast!==!1,n.receiveShadow=t.receive!==!1,e.add(n),e.solid=n}if(this.glows.length){let n=new Zt(Uh(this.glows),t.glowMat||dx);e.add(n),e.glow=n}return this.parts=[],this.glows=[],e}};function wn(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d");e(r,i,t);let o=new $r(s);return o.colorSpace=rn,o.anisotropy=4,Object.assign(o,n),o.redraw=a=>{a(r,i,t),o.needsUpdate=!0},o}var Af;function _x(){return Af||(Af=wn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.45,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}))}function ge(i,t,e=1){let n=new Yr(new js({map:_x(),color:i,transparent:!0,opacity:e,depthWrite:!1,blending:Mi,fog:!1}));return n.scale.setScalar(t),n}var vs={sword(i){i.moveTo(0,-46),i.lineTo(9,-34),i.lineTo(9,14),i.lineTo(26,14),i.lineTo(26,24),i.lineTo(7,24),i.lineTo(7,44),i.lineTo(-7,44),i.lineTo(-7,24),i.lineTo(-26,24),i.lineTo(-26,14),i.lineTo(-9,14),i.lineTo(-9,-34)},shield(i){i.moveTo(0,-44),i.lineTo(36,-30),i.bezierCurveTo(36,10,26,32,0,46),i.bezierCurveTo(-26,32,-36,10,-36,-30)},flame(i){i.moveTo(4,-46),i.bezierCurveTo(12,-20,34,-8,30,18),i.bezierCurveTo(27,38,12,46,0,46),i.bezierCurveTo(-18,46,-30,34,-30,14),i.bezierCurveTo(-30,-2,-18,-10,-14,-24),i.bezierCurveTo(-8,-16,-4,-12,-2,-6),i.bezierCurveTo(6,-18,6,-32,4,-46)},heart(i){i.moveTo(0,42),i.bezierCurveTo(-60,0,-40,-42,-16,-38),i.bezierCurveTo(-6,-36,0,-28,0,-20),i.bezierCurveTo(0,-28,6,-36,16,-38),i.bezierCurveTo(40,-42,60,0,0,42)},bolt(i){i.moveTo(12,-46),i.lineTo(-26,8),i.lineTo(-4,8),i.lineTo(-12,46),i.lineTo(26,-10),i.lineTo(4,-10)},gem(i){i.moveTo(0,-44),i.lineTo(32,-10),i.lineTo(0,44),i.lineTo(-32,-10)},star(i){for(let t=0;t<10;t++){let e=t%2?19:45,n=-Math.PI/2+t*Math.PI/5;i[t?"lineTo":"moveTo"](Math.cos(n)*e,Math.sin(n)*e)}},drop(i){i.moveTo(0,-46),i.bezierCurveTo(14,-16,30,0,30,18),i.bezierCurveTo(30,36,16,46,0,46),i.bezierCurveTo(-16,46,-30,36,-30,18),i.bezierCurveTo(-30,0,-14,-16,0,-46)}},Cf=[["sword","#E5484D"],["shield","#3E7BFA"],["flame","#F2762E"],["heart","#E0457B"],["bolt","#E0A100"],["gem","#7B5CFF"],["drop","#0FA3A3"],["star","#2BA35B"]],gs=(i,t,e,n,s,r)=>{i.beginPath(),i.roundRect(t,e,n,s,r)};function Oh(i,t,e,n){let[s,r]=Cf[n%Cf.length];i.fillStyle="#FBF6EA",i.fillRect(0,0,t,e),i.fillStyle=r,gs(i,t*.07,e*.05,t*.86,e*.9,t*.07),i.fill(),i.fillStyle="#FBF6EA",gs(i,t*.12,e*.085,t*.76,e*.83,t*.05),i.fill(),i.globalAlpha=.16,i.fillStyle=r,gs(i,t*.17,e*.12,t*.66,e*.5,t*.04),i.fill(),i.globalAlpha=1,i.save(),i.translate(t/2,e*.37);let o=t/190;i.scale(o,o),i.beginPath(),vs[s](i),i.closePath(),i.fillStyle=r,i.fill(),i.restore(),i.fillStyle="#2A2440",i.globalAlpha=.75,gs(i,t*.2,e*.68,t*.6,e*.035,3),i.fill(),i.globalAlpha=.35,gs(i,t*.2,e*.75,t*.52,e*.025,3),i.fill(),gs(i,t*.2,e*.8,t*.4,e*.025,3),i.fill(),i.globalAlpha=1}function vx(i,t,e){i.fillStyle="#FBF6EA",i.fillRect(0,0,t,e),i.fillStyle="#2C2160",gs(i,t*.07,e*.05,t*.86,e*.9,t*.07),i.fill(),i.strokeStyle="#8F79FF",i.lineWidth=t*.018;for(let n=0;n<5;n++){let s=t*(.1+n*.07);i.beginPath(),i.moveTo(t/2,e/2-s*1.35),i.lineTo(t/2+s,e/2),i.lineTo(t/2,e/2+s*1.35),i.lineTo(t/2-s,e/2),i.closePath(),i.stroke()}}var Bh;function Rf(){if(Bh)return Bh;let i=192,t=270;return Bh=wn(i*9,t,e=>{for(let n=0;n<9;n++)e.save(),e.translate(n*i,0),e.beginPath(),e.rect(0,0,i,t),e.clip(),n<8?Oh(e,i,t,n):vx(e,i,t),e.restore()})}function kh(i,t=1,e=1.4){let n=new De(t,e,.03),s=n.attributes.uv;for(let r=0;r<6;r++)for(let o=0;o<4;o++){let a=r*4+o;r===4?s.setXY(a,(i+s.getX(a))/9,s.getY(a)):r===5?s.setXY(a,(8+s.getX(a))/9,s.getY(a)):s.setXY(a,8.01/9,.01)}return n}var Ff,zh=()=>Ff||(Ff=new ln({map:Rf(),emissive:"#ffffff",emissiveMap:Rf(),emissiveIntensity:.22}));function wo(i,t,e){let n=new Zt(kh(i%8,t,e),zh());return n.castShadow=!0,n}function _s(i,t,e=0){let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function fr(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return he(he(_s(n,s,e),_s(n+1,s,e),a),he(_s(n,s+1,e),_s(n+1,s+1,e),a),l)}function In(i,{r:t=15,depth:e=17,top:n="#7CC36A",edge:s="#A6DB86",rock:r="#8C7A8E",rock2:o="#6E5E7A",deep:a="#4B3F63",seed:l=1,bump:c=.5,flat:h=.72}){let u=_=>t*(.9+.2*fr(Math.cos(_)*1.6+9,Math.sin(_)*1.6+9,l)+.05*fr(Math.cos(_)*6+9,Math.sin(_)*6+9,l)),f=[],m=[0,.3,.55,h,.86,.95,1],x=new Nt(n),g=new Nt(s),p=new Nt(r),S=new Nt(o),b=new Nt(a);m.forEach(_=>f.push({k:_,y:M=>_<h+.01?0:(fr(Math.cos(M)*4+5,Math.sin(M)*4+5,l+3)-.3)*c*(_-h)*6-(_===1?.35:0),c:_>.9?g:x})),f.push({k:1.015,y:()=>-1,c:g});let E=11;for(let _=1;_<=E;_++){let M=_/E,A=Math.pow(1-M,.72)*(_%2?.98:.86)+.02,C=_;f.push({k:A,jit:.2,y:D=>-1-e*Math.pow(M,1.15)*(.8+.45*fr(Math.cos(D)*2.2+3,Math.sin(D)*2.2+3,l+7)),c:M<.5?p.clone().lerp(S,C%2*.8):S.clone().lerp(b,(M-.5)*2),j:C})}let F=(_,M)=>{let A=f[_],C=M%56/56*ue,D=A.k;A.jit&&(D*=1+A.jit*(_s(M%56,_,l)-.5)*1.6);let B=u(C)*D;return[Math.cos(C)*B,A.y(C)+(A.jit?(_s(M%56,_+50,l)-.5)*1.1:0),Math.sin(C)*B]},I=[],T=[],y=(_,M,A,C)=>{I.push(..._,...M,...A);let D=.94+.12*_s(_[0],A[2],l);for(let B=0;B<3;B++)T.push(C.r*D,C.g*D,C.b*D)};for(let _=0;_<f.length-1;_++)for(let M=0;M<56;M++){let A=F(_,M),C=F(_,M+1),D=F(_+1,M),B=F(_+1,M+1),O=f[_+1].c;_>0&&y(A,C,D,O),y(C,B,D,O)}let v=new ce;return v.setAttribute("position",new $t(I,3)),v.setAttribute("color",new $t(T,3)),v.computeVertexNormals(),i.raw(v),{radial:u}}function zl(i,t,e,n=1,s="round",r=["#4FA35A","#6CBF63"],o=1,a=0){let l=Se(o*97+Math.round(t*13+e*7)),c=[(l()-.5)*.12,l()*6,(l()-.5)*.12];if(i.cyl(.13*n,.22*n,1.5*n,"#7A5642",[t,a+.7*n,e],{seg:6}),s==="pine")for(let h=0;h<3;h++)i.cone((1.25-h*.3)*n,1.5*n,r[h%r.length],[t,a+(1.6+h*.85)*n,e],{r:c,flat:!0,seg:7,ao:.65});else for(let h=0;h<4;h++)i.ball((.95-h*.12)*n,r[h%r.length],[t+(l()-.5)*1.2*n,a+(1.9+h*.42)*n,e+(l()-.5)*1.2*n],{d:1,flat:!0,ao:.62})}function If(i,t,e,n,s,r=1,o=0){let a=Se(r*31+Math.round(t*17+e*5));i.ball(n,s,[t,o+n*.3,e],{d:0,flat:!0,r:[a()*3,a()*3,a()*3],s:[1,.75,1.1]})}function Hl(i,t,e){let n=new ve(i,t,6,24);n.translate(0,-t/2,0);let s=n.attributes.position;for(let a=0;a<s.count;a++){let l=-s.getY(a)/t;s.setZ(a,Math.sqrt(l)*2.4+Math.cos(s.getX(a)/i*3)*.25),s.setX(a,s.getX(a)*(1+l*.35))}let r=new be({transparent:!0,depthWrite:!1,side:Le,uniforms:{uT:e,uC:{value:new Nt("#dff6ff")}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float uT; uniform vec3 uC;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float s=n(vec2(vU.x*14.,vU.y*5.+uT*2.6))*.6+n(vec2(vU.x*30.,vU.y*9.+uT*4.))*.4;
        float a=smoothstep(.0,.12,vU.x)*smoothstep(1.,.88,vU.x)*smoothstep(0.,.55,vU.y);
        gl_FragColor=vec4(uC*(.72+.5*step(.52,s)),a*(.5+.4*s));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new Zt(n,r);return o.renderOrder=3,o}var je=i=>new Nt(i),Fe=i=>({grid:0,aur:0,...i,gc:je(i.gc||i.hor),top:je(i.top),mid:je(i.mid),hor:je(i.hor),sun:je(i.sun),cl:je(i.cl),cs:je(i.cs),hs:je(i.hs),hg:je(i.hg),dir:new L(...i.dir).normalize()}),Qe={entrance:Fe({top:"#0B4FC4",mid:"#3E9DF2",hor:"#BFE6FF",sun:"#FFE9BF",cl:"#FFFFFF",cs:"#6F9BEA",hs:"#CFE6FF",hg:"#C9C0D8",dir:[-.75,.5,.75],k:2.9,h:1.4,stars:0,fog:.0015}),morning:Fe({top:"#1F6BD6",mid:"#69B4F5",hor:"#FFD9B0",sun:"#FFE2AE",cl:"#FFF9F0",cs:"#7FA2E6",hs:"#CFE6FF",hg:"#E8C9B8",dir:[-.75,.5,.75],k:2.7,h:1.35,stars:0,fog:.0017}),dusk:Fe({top:"#2B1C6B",mid:"#8B4FC0",hor:"#FF9FA8",sun:"#FFC2A3",cl:"#FFC4CF",cs:"#5F3FA6",hs:"#B59CFF",hg:"#C76C9A",dir:[.85,.36,.35],k:2.7,h:1.35,stars:.45,fog:.0026}),night:Fe({top:"#050823",mid:"#101C5C",hor:"#3C57B4",sun:"#BFD2FF",cl:"#8CA6EE",cs:"#141E58",hs:"#6F8BEA",hg:"#33407F",dir:[-.6,.62,.45],k:1.7,h:1.15,stars:1,fog:.0024}),aurora:Fe({top:"#041A33",mid:"#0A4560",hor:"#2F9C98",sun:"#D6FFE9",cl:"#8FE0D2",cs:"#0A3049",hs:"#8DE6E0",hg:"#2E7180",dir:[.55,.6,.6],k:2.6,h:1.5,stars:.9,fog:.0024,aur:1}),sunrise:Fe({top:"#3F45B0",mid:"#EE6F7C",hor:"#FFC468",sun:"#FFC36B",cl:"#FFE0A8",cs:"#C25F7E",hs:"#FFC6A0",hg:"#B96A74",dir:[-.75,.42,.7],k:3.1,h:1.5,stars:.05,fog:.0024}),noon:Fe({top:"#1673D8",mid:"#5DB8F5",hor:"#D9F6FF",sun:"#FFF6DC",cl:"#FFFFFF",cs:"#93BDEB",hs:"#D6F1FF",hg:"#B9D8A8",dir:[.5,.85,.6],k:3,h:1.6,stars:0,fog:.0019}),space:Fe({top:"#030414",mid:"#0D0A34",hor:"#46309A",sun:"#D9C6FF",cl:"#6F5CCB",cs:"#120D3C",hs:"#8C7BF0",hg:"#3A2A80",dir:[.4,.5,.8],k:1.6,h:1.1,stars:1.4,fog:.0019}),dawn:Fe({top:"#2746B4",mid:"#E9779C",hor:"#FFBE82",sun:"#FFDB9A",cl:"#FFDDB4",cs:"#8E5AA8",hs:"#FFD9D0",hg:"#D99AA6",dir:[-.3,.2,-.95],k:3.2,h:1.9,stars:.2,fog:.00125})},re={uTop:{value:je("#000")},uMid:{value:je("#000")},uHor:{value:je("#000")},uSun:{value:je("#000")},uDir:{value:new L(0,1,0)},uCl:{value:je("#000")},uCs:{value:je("#000")},uT:{value:0},uStars:{value:0},uFog:{value:.002},uN:{value:null},uAur:{value:0},uGrid:{value:0},uGridC:{value:je("#000")}},Hh=`
uniform vec3 uTop,uMid,uHor,uSun,uDir;
vec3 skyCol(vec3 d){
  float y=max(d.y,0.); vec3 c=mix(uHor,uMid,smoothstep(0.,.13,y)); c=mix(c,uTop,smoothstep(.08,.5,y));
  float s=max(dot(d,uDir),0.); c+=uSun*(pow(s,5.)*.13+pow(s,48.)*.28); return c; }`,xx=`
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float wor(vec2 p,float n){ vec2 i=floor(p),f=fract(p); float m=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=h2(mod(i+g,n)); vec2 r=g+o-f; m=min(m,dot(r,r)); } return 1.-sqrt(m); }
float vn(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=h2(mod(i,n)).x,b=h2(mod(i+vec2(1,0),n)).x,c=h2(mod(i+vec2(0,1),n)).x,d=h2(mod(i+vec2(1,1),n)).x; return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);} `;function Pf(i){let t=new pn(512,512,{type:ni,wrapS:Qi,wrapT:Qi,generateMipmaps:!0,minFilter:ei,depthBuffer:!1}),e=new gi,n=new ls(-1,1,1,-1,0,1);return e.add(new Zt(new ve(2,2),new be({vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vU; ${xx} void main(){ vec2 u=vU; float a=wor(u*6.,6.)*.55+wor(u*13.+3.,13.)*.27+wor(u*29.+7.,29.)*.12+wor(u*61.,61.)*.06; float b=vn(u*4.,4.)*.5+vn(u*9.,9.)*.3+vn(u*21.,21.)*.2; gl_FragColor=vec4(a,b,a*b,1.); }`}))),i.setRenderTarget(t),i.render(e,n),i.setRenderTarget(null),re.uN.value=t.texture,t.texture}function Df(i,{low:t}){let e=new Yt;i.add(e);let n=new Zt(new Je(900,32,24),new be({side:Xe,depthWrite:!1,depthTest:!1,uniforms:re,vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; ${Hh} uniform sampler2D uN; uniform float uT,uAur,uStars; uniform vec3 uCl;
      float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d);
        float s=max(dot(d,uDir),0.); c+=uSun*smoothstep(.9988,.9993,s)*1.6;
        if(d.y>.02){ vec2 u=d.xz/(d.y+.18); float n=texture2D(uN,u*vec2(.09,.03)+uT*.0004).g*texture2D(uN,u*vec2(.31,.12)+3.).g;
          c=mix(c,uCl,smoothstep(.24,.55,n)*smoothstep(.02,.25,d.y)*.42*(1.-.55*min(uStars,1.)));
          if(uAur>.01){ float a=texture2D(uN,vec2(u.x*.07+uT*.002,.3)).g; float w=d.y-.16-a*.35; float band=smoothstep(0.,.03,w)*exp(-w*6.)*(.55+.45*sin(u.x*26.+a*30.+uT*.4)); c+=vec3(.15,1.,.62)*band*uAur*1.15+vec3(.4,.2,1.)*band*w*3.*uAur; } }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n.renderOrder=-10,n.frustumCulled=!1,i.add(n);let s=Se(5),r=[],o=[];for(let u=0;u<(t?800:1900);u++){let f=s()*ue,m=Math.pow(s(),.8)*.98+.02,x=Math.sqrt(1-m*m);r.push(Math.cos(f)*x*850,m*850,Math.sin(f)*x*850),o.push(Math.pow(s(),5)*3.2+.9,s()*9)}let a=new ce;a.setAttribute("position",new $t(r,3)),a.setAttribute("aS",new $t(o,2));let l={value:1},c=new es(a,new be({transparent:!0,depthWrite:!1,depthTest:!0,blending:Mi,uniforms:{uT:re.uT,uStars:re.uStars,uPx:l},vertexShader:"attribute vec2 aS; varying float vA; uniform float uT,uStars,uPx; void main(){ vA=uStars*(.65+.35*sin(uT*1.4+aS.y*7.))*smoothstep(15.,130.,position.y); gl_PointSize=aS.x*uPx*1.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.96,.9,smoothstep(.5,.0,d)*vA); }"}));c.frustumCulled=!1,c.renderOrder=-9,i.add(c);let h=t?90:230,d=new Zt(new ve(1500,1500,h,h).rotateX(-Math.PI/2),new be({uniforms:re,vertexShader:`uniform sampler2D uN; uniform float uT; varying vec3 vW; varying float vH;
      float H(vec2 p){ return textureLod(uN,p*.0032+uT*.0002,2.).r*24.+textureLod(uN,p*.0011-uT*.0001,0.).g*20.; }
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=H(w.xz); w.y+=vH; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Hh} uniform vec3 uCl,uCs,uGridC; uniform sampler2D uN; uniform float uT,uFog,uGrid; varying vec3 vW; varying float vH;
      float H(vec2 p){ return texture2D(uN,p*.0032+uT*.0002,1.5).r*24.+texture2D(uN,p*.0011-uT*.0001).g*20.+texture2D(uN,p*.011+uT*.0004,2.).r*2.2; }
      void main(){ vec2 p=vW.xz; float e=2.4,h=H(p); vec3 n=normalize(vec3(h-H(p+vec2(e,0.)),e*1.15,h-H(p+vec2(0.,e))));
        float l=dot(n,uDir)*.5+.5; float hh=smoothstep(14.,32.,h);
        vec3 c=mix(uCs,uCl,smoothstep(.28,.86,l)*(.45+.55*hh)+.1*hh);
        vec3 v=vW-cameraPosition; float dist=length(v); v/=dist; c+=uSun*pow(max(dot(v,uDir),0.),7.)*.22;
        if(uGrid>.01){ vec2 q=p/26.,w=fwidth(q); vec2 g=abs(fract(q-.5)-.5)/max(w,vec2(1e-4)); float line=1.-min(min(g.x,g.y)/1.5,1.),soft=exp(-min(g.x*w.x,g.y*w.y)*16.);
          float far=exp(-dist*.0032),wave=.55+.45*sin(length(p)*.045-uT*1.1); c=mix(c,uGridC,line*far*uGrid*.9); c+=uGridC*soft*far*wave*uGrid*.3; }
        float f=1.-exp(-pow(dist*uFog*1.05,1.7)); vec3 fc=skyCol(normalize(vec3(v.x,.015,v.z)));
        gl_FragColor=vec4(mix(c,fc,clamp(f,0.,1.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return d.position.y=-46,d.frustumCulled=!1,e.add(d),{world:e,dome:n,stars:c,sea:d,px:l,follow(u){n.position.copy(u.position),c.position.copy(u.position);let f=1500/h;d.position.x=Math.round(u.position.x/f)*f,d.position.z=Math.round(u.position.z/f)*f}}}function Lf(i,t=3,e=!1){let n=Se(t),s=[];i.forEach(([a,l,c,h])=>{let d=(e?8:11)+Math.floor(n()*(e?4:6)),u=n()*3.1;for(let f=0;f<d;f++){let m=(f/(d-1)-.5)*2,x=h*(.7-Math.abs(m)*.42)*(.55+n()*.6),g=m*h*1.7+(n()-.5)*h*.5,p=(n()-.5)*h*1.1;s.push([a+Math.cos(u)*g-Math.sin(u)*p,l+x*.62+n()*h*.18,c+Math.sin(u)*g+Math.cos(u)*p,x,a,c])}});let r=new _i(new Gn(1,e?2:3),new be({uniforms:re,vertexShader:`uniform float uT; varying vec3 vN,vW; varying float vY; uniform sampler2D uN;
      void main(){ vec3 p=position; vec4 c=instanceMatrix*vec4(0.,0.,0.,1.); float n=textureLod(uN,p.xy*.17+p.z*.23+c.xz*.013,1.).r; p*=1.+(n-.45)*.2; p.y*=p.y<0.?.55:1.; vY=position.y; vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); w.y+=sin(uT*.25+c.x*.05)*.6; vN=normalize(mat3(instanceMatrix)*position); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Hh} uniform vec3 uCl,uCs; uniform float uFog; varying vec3 vN,vW; varying float vY;
      void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); n=normalize(mix(vN,n,.25)); float l=dot(n,uDir)*.5+.5; vec3 v=vW-cameraPosition; float dist=length(v); v/=dist;
        vec3 c=mix(uCs,uCl,smoothstep(.2,.8,l*.7+(vY*.5+.5)*.3)); c+=uCl*.12*pow(1.-max(dot(-v,vN),0.),2.);
        float f=1.-exp(-pow(dist*uFog*1.05,1.7)); gl_FragColor=vec4(mix(c,skyCol(normalize(vec3(v.x,max(v.y,.015),v.z))),clamp(f,0.,1.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s.length),o=new xe;return s.forEach((a,l)=>{o.position.set(a[0],a[1],a[2]),o.scale.set(a[3]*1.1,a[3]*.82,a[3]),o.rotation.y=l,o.updateMatrix(),r.setMatrixAt(l,o.matrix)}),r.frustumCulled=!1,r}function Uf(i,t,e=8){let n=Se(e),s=new Yt,r=Math.ceil(i/8),o=[],a=new xe;for(let c=0;c<8;c++){let h=new _i(kh(c,1.5,2.1),zh(),r);h.frustumCulled=!1,s.add(h),o.push(h)}let l=[];for(let c=0;c<r*8;c++)l.push({a:Math.floor(n()*5)/5*ue+Math.pow(n(),1.4)*.75,rr:(n()-.5)*11,y:(n()-.5)*9,sp:.03+n()*.004,w:n()*9,tw:.6+n()*1.4});return s.update=c=>{l.forEach((h,d)=>{let u=h.a+c*h.sp,f=Math.sin(u*5+1)*24,m=t-42+f+h.rr;a.position.set(Math.cos(u)*m,38+Math.sin(u*3)*16+h.y+Math.sin(c*.9+h.w)*1.2,Math.sin(u)*m),a.rotation.set(Math.sin(c*h.tw+h.w)*.7,-u+Math.sin(c*.7+h.w)*.6,c*.35*h.tw+h.w),a.updateMatrix(),o[d%8].setMatrixAt(Math.floor(d/8),a.matrix)}),o.forEach(h=>{h.instanceMatrix.needsUpdate=!0})},s}function Bf(i,t,e,n,s){let r=(o,a)=>o.value.copy(i[a]).lerp(t[a],e);r(re.uTop,"top"),r(re.uMid,"mid"),r(re.uHor,"hor"),r(re.uSun,"sun"),r(re.uCl,"cl"),r(re.uCs,"cs"),re.uDir.value.copy(i.dir).lerp(t.dir,e).normalize(),re.uStars.value=he(i.stars,t.stars,e),re.uFog.value=he(i.fog,t.fog,e),re.uAur.value=he(i.aur,t.aur,e),re.uGrid.value=he(i.grid,t.grid,e),r(re.uGridC,"gc"),s.fog.color.copy(re.uHor.value).lerp(re.uMid.value,.25),s.fog.density=re.uFog.value*.95,n.sun.color.copy(re.uSun.value),n.sun.intensity=he(i.k,t.k,e),n.hemi.color.copy(i.hs).lerp(t.hs,e),n.hemi.groundColor.copy(i.hg).lerp(t.hg,e),n.hemi.intensity=he(i.h,t.h,e),kl.uRim.value.copy(re.uMid.value).lerp(re.uSun.value,.4)}var To={arcade:{pillars:"blocks",fly:["cards","invaders"],entry:Fe({top:"#1C1062",mid:"#8A3BD0",hor:"#FF7DB4",sun:"#FFC08A",cl:"#F0A2E4",cs:"#40259A",hs:"#C3A8FF",hg:"#B8559F",dir:[-.7,.42,.75],k:2.7,h:1.4,stars:.6,fog:.0018,grid:1,gc:"#7FF0FF"}),moods:[Fe({top:"#20125F",mid:"#8242C4",hor:"#FF86AE",sun:"#FFC2A3",cl:"#EFA0D8",cs:"#46299A",hs:"#B59CFF",hg:"#C76C9A",dir:[.85,.36,.35],k:2.7,h:1.35,stars:.7,fog:.0024,grid:1,gc:"#7FF0FF"}),Fe({top:"#3A2796",mid:"#E0527F",hor:"#FFBE5C",sun:"#FFC36B",cl:"#FFCB98",cs:"#8E3B86",hs:"#FFC6A0",hg:"#B96A74",dir:[-.75,.42,.7],k:3.1,h:1.5,stars:.25,fog:.0023,grid:1,gc:"#FFE27A"})],gate:Fe({top:"#0D0736",mid:"#43208F",hor:"#F0609E",sun:"#FFB0C8",cl:"#B56BD0",cs:"#241460",hs:"#A98CFF",hg:"#8A3C86",dir:[.4,.5,.8],k:2.3,h:1.35,stars:1.2,fog:.0021,grid:1,gc:"#6FE3FF"})},circuit:{pillars:"racks",fly:["packets"],entry:Fe({top:"#063A78",mid:"#1E8CC8",hor:"#B4F1EC",sun:"#F2FFFB",cl:"#E9FBFF",cs:"#3D86BE",hs:"#CDEFFF",hg:"#9CC6C8",dir:[-.75,.5,.75],k:2.8,h:1.45,stars:.1,fog:.0017,grid:.6,gc:"#35D6D0"}),moods:[Fe({top:"#0A4C9C",mid:"#2E9CD6",hor:"#C6F4EA",sun:"#FFF6DC",cl:"#F1FDFF",cs:"#4C8FC6",hs:"#D2EFFF",hg:"#BFD8C8",dir:[-.75,.5,.75],k:2.8,h:1.45,stars:0,fog:.0018,grid:.6,gc:"#27CFC6"}),Fe({top:"#041A33",mid:"#0A4560",hor:"#2F9C98",sun:"#D6FFE9",cl:"#8FE0D2",cs:"#0A3049",hs:"#8DE6E0",hg:"#2E7180",dir:[.55,.6,.6],k:2.6,h:1.5,stars:.9,fog:.0024,aur:1,grid:.6,gc:"#5CF2C8"})],gate:Fe({top:"#030F2A",mid:"#0B3566",hor:"#3FA5C4",sun:"#CFF2FF",cl:"#6FB4DC",cs:"#0A2348",hs:"#8CC8F0",hg:"#2C5C80",dir:[.4,.5,.8],k:2.3,h:1.4,stars:1.1,fog:.0021,grid:.9,gc:"#4CF0E0"})},breeze:{pillars:"green",fly:["bubbles"],entry:Fe({top:"#36A9D6",mid:"#7FE3CB",hor:"#DDF9D2",sun:"#FFF3D0",cl:"#FFFFFF",cs:"#A6D3DC",hs:"#E2FFF6",hg:"#CFE3B4",dir:[-.6,.65,.7],k:3,h:1.55,stars:0,fog:.0016}),moods:[Fe({top:"#2AA0D2",mid:"#74DDCB",hor:"#D6F8D6",sun:"#FFF6DC",cl:"#FFFFFF",cs:"#9FD0DE",hs:"#DCFBF4",hg:"#BFDDA6",dir:[.5,.8,.6],k:3,h:1.6,stars:0,fog:.0018}),Fe({top:"#3F9EDC",mid:"#A5E2D6",hor:"#FFE3B0",sun:"#FFE3A8",cl:"#FFF1E2",cs:"#A9C4D6",hs:"#F2F6E6",hg:"#E3BE9C",dir:[-.75,.46,.7],k:3,h:1.5,stars:0,fog:.0019})],kinds:{cinema:Fe({top:"#241C62",mid:"#6F5BB8",hor:"#F2A6B4",sun:"#F0CCE0",cl:"#C9AEE8",cs:"#3D347F",hs:"#A5A0F0",hg:"#7A5C9C",dir:[-.6,.5,.45],k:1.9,h:1.2,stars:.8,fog:.0022})},gate:Fe({top:"#2C6FB4",mid:"#7CC7D2",hor:"#FFD0B0",sun:"#FFDDB0",cl:"#FFEFE4",cs:"#7FA6C4",hs:"#DFF2F6",hg:"#C79AA6",dir:[.4,.45,.8],k:2.7,h:1.45,stars:.4,fog:.0019})},polar:{pillars:"rocks",fly:["packets","cards"],entry:Qe.aurora,moods:[Qe.aurora,Qe.night],gate:Qe.space},sunset:{pillars:"rocks",fly:["cards"],entry:Qe.sunrise,moods:[Qe.sunrise,Qe.dusk],gate:Qe.dawn},info:{pillars:"rocks",fly:["cards"],entry:Qe.entrance,moods:[Qe.dusk,Qe.morning],kinds:{archive:Qe.morning,skills:Qe.space,library:Qe.dusk},gate:Qe.dawn}};var Of={rocks(i,t,e=["#5FA565","#79BA68"],n=["#8D7C98","#7E7395","#957F8E"]){let s=new mn(6,9,90,11,14),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getY(a),c=Math.atan2(r.getZ(a),r.getX(a)),h=1+(fr(Math.cos(c)*2+7,Math.sin(c)*2+l*.09+40,i)-.5)*.85;Math.hypot(r.getX(a),r.getZ(a))>.1&&(r.setX(a,r.getX(a)*h),r.setZ(a,r.getZ(a)*h))}let o=new Xt;o.add(s,n[i],{flat:!0,ao:.55,p:[0,0,0]});for(let a=0;a<9;a++)o.ball(2.4+t()*2.6,e[a%2],[(t()-.5)*9,45+t()*1.5,(t()-.5)*9],{d:1,flat:!0,s:[1,.6,1]});for(let a=0;a<4;a++)zl(o,(t()-.5)*6,(t()-.5)*6,2.2,"pine",["#3F8B57","#55A262"],a+3,45);return o},green:(i,t)=>Of.rocks(i,t,["#63C08A","#9BD97C"],["#B9A79C","#A99CA6","#C2AE9A"]),blocks(i,t){let e=new Xt,n=["#7B5CFF","#FF6FB5","#3FC8E8","#FFC14D","#5CD69A"],s=5.4,r=-46;for(let o=0;o<17;o++,r+=s){let a=n[(o+i*2+(o>>1))%5];for(let l=0;l<2;l++)for(let c=0;c<2;c++)(o<13||t()>.45)&&e.box(s*.94,s*.94,s*.94,(l+c+o)%3?"#4A34A0":a,[(l-.5)*s,r,(c-.5)*s],{ao:.8});o%5===i&&e.box(s*.94,s*.94,s*.94,a,[s*(i%2?1.5:-1.5),r,s/2])}return e},racks(i,t){let e=new Xt,n=[11,8.6,13][i];e.rbox(n,92,9,.5,["#2C4A72","#34587F","#274468"][i],[0,0,0],{ao:.6});for(let s=0;s<22;s++){let r=-34+s*3.6;for(let o of[1,-1]){e.box(n*.86,2.5,.4,s%2?"#1C3252":"#223B5E",[0,r,o*4.6],{ao:1});for(let a=0;a<4;a++)t()<.62&&e.glow(new De(a?.6:n*.28,.55,.2),["#5CF2C8","#6FE3FF","#FFD166"][Math.floor(t()*3)],{p:[-n*.36+(a?n*.3+a*1.4:n*.1),r,o*4.9],power:1.1})}}return e.beam([n*.25,46,0],[n*.25,55,0],.35,"#9DB8D6").glow(new Je(.8,8,6),"#FF7C6B",{p:[n*.25,55.4,0],power:1.3}),e}},Nf={};function kf(i,{low:t,avoid:e}){let n=new Yt,s=Se(21),r=Nf[i]||(Nf[i]=[0,1,2].map(h=>Of[i](h,s).build({cast:!1,receive:!1}))),o=t?6:15,a=new xe,l=Se(33),c=i==="racks"||i==="blocks";return r.forEach(h=>{let d=[];for(let u=0;u<o;u++){let f=l()*ue,m=285+Math.pow(l(),.7)*330,x=.8+l()*1.5;if(a.position.set(Math.cos(f)*m,-34+l()*18+x*8,Math.sin(f)*m),e(a.position.x,a.position.z)){u--;continue}a.scale.set(x,x*(.75+l()*.6),x),a.rotation.y=c?-f+Math.PI/2+(l()-.5)*.6:l()*6,a.updateMatrix(),d.push(a.matrix.clone())}[h.solid,h.glow].forEach(u=>{if(!u)return;let f=new _i(u.geometry,u.material,o);d.forEach((m,x)=>f.setMatrixAt(x,m)),f.frustumCulled=!1,n.add(f)})}),n}var yx=()=>new ln({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.06});function Vh(i,t,e,n){let s=new Yt,r=Se(e),o=new xe,a=i.map(l=>{let c=l.build({cast:!1,receive:!1,mat:yx()});return{ms:[c.solid,c.glow].filter(Boolean).map(d=>{let u=new _i(d.geometry,d.material,t);return u.frustumCulled=!1,s.add(u),u}),S:Array.from({length:t},()=>({a:r()*ue,b:r(),c:r(),e:r()}))}});return s.update=l=>a.forEach(({ms:c,S:h},d)=>{h.forEach((u,f)=>{o.rotation.set(0,0,0),o.scale.setScalar(1),n(o,u,l,d),o.updateMatrix(),c.forEach(m=>m.setMatrixAt(f,o.matrix))}),c.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}),s}var Mx=[["..#...#..","...#.#...","..#####..",".##.#.##.","#########","#.#####.#","#.#...#.#","...#.#..."],["...###...",".#######.","#########","##..#..##","#########","..##.##..",".##.#.##.","##.....##"]],Ex={cards:(i,t)=>Uf(i?48:190,t),invaders(i,t){let e=Mx.map((n,s)=>{let r=new Xt;return n.forEach((o,a)=>[...o].forEach((l,c)=>{l==="#"&&r.box(.92,.92,.92,["#5CF2C8","#FFD34F"][s],[c-4,4-a,0],{ao:.92})})),r});return Vh(e,i?6:16,5,(n,s,r,o)=>{let a=Math.floor(r*1.4+s.b*4),l=s.a+Math.sin(a*.5)*.05+r*.004,c=t+(s.c-.35)*110;n.position.set(Math.cos(l)*c,46+s.e*52+a%2*1.1+o*5,Math.sin(l)*c),n.rotation.y=-l-Math.PI/2+Math.sin(r*.5+s.b*9)*.3,n.scale.setScalar(.36+s.b*.42)})},packets(i,t){let e=["#5CF2C8","#6FE3FF","#FFD166"].map(n=>{let s=new Xt;return s.glow(new De(3.4,.34,.34),n,{power:1.25}).glow(new De(.9,.9,.9),"#FFFFFF",{p:[2,0,0],power:1.1}),s});return Vh(e,i?18:70,9,(n,s,r,o)=>{let a=Math.floor(s.b*7),l=a%2?1:-1,c=s.a+l*r*(.045+a*.006),h=t-46+a*17+(a>2?14:0),d=30+a*6.5+Math.sin(c*3+a)*13;n.position.set(Math.cos(c)*h,d+o*.9,Math.sin(c)*h),n.rotation.y=-c-l*Math.PI/2,n.rotation.z=Math.cos(c*3+a)*.22,n.scale.setScalar(.62+s.c*.5)})},bubbles(i,t){let e=(r,o)=>{let a=new Xt;if(a.rbox(4.6,2.7,.7,.34,r,[0,0,0],{ao:.92}).add(new vi(.62,1.3,4),r,{p:[-1.3,-1.6,0],r:[0,0,2.75],s:[1,1,.5]}),o)for(let l=0;l<3;l++)for(let c of[-.4,.4])a.ball(.33,"#FFFFFF",[(l-1)*1.15,0,c],{d:2,ao:1});else for(let l of[-.4,.4])a.rbox(3.1,.34,.12,.05,"#FFFFFF",[-.2,.45,l],{ao:1}).rbox(2.1,.34,.12,.05,"#FFFFFF",[-.7,-.4,l],{ao:1});return a},n=new Xt,s=(r,o)=>{let a=new ce;a.setAttribute("position",new $t([...r,...r.slice(6),...r.slice(3,6),...r.slice(0,3)],3)),a.computeVertexNormals(),n.add(a,o,{ao:1})};return s([2.8,0,0,-2,.5,-1.9,-2,.1,-.25],"#FFFFFF"),s([2.8,0,0,-2,.1,.25,-2,.5,1.9],"#F3FAFF"),s([2.8,0,0,-2,.1,-.25,-2,-.95,0],"#C9DCE8"),s([2.8,0,0,-2,-.95,0,-2,.1,.25],"#D9E8F0"),Vh([e("#2FB9A2",!0),e("#FF8E72",!1),e("#5E8CF0",!0),n],i?6:17,12,(r,o,a,l)=>{if(l===3){let u=o.a+a*(.05+o.b*.02),f=t-34+(o.c-.4)*96;r.position.set(Math.cos(u)*f,40+o.e*40+Math.sin(u*5+o.b*9)*7,Math.sin(u)*f),r.rotation.set(Math.sin(a*.7+o.b*9)*.4,-u-Math.PI/2,Math.cos(u*5+o.b*9)*.3,"YXZ"),r.scale.setScalar(.8+o.b*.5);return}let c=(o.b+a*(.008+o.c*.006))%1,h=o.a+Math.sin(a*.1+o.c*9)*.04,d=t+(o.e-.42)*130;r.position.set(Math.cos(h)*d,4+c*104,Math.sin(h)*d),r.rotation.y=-h+Math.PI/2+Math.sin(a*.4+o.c*9)*.45,r.rotation.z=Math.sin(a*.8+o.e*9)*.1,r.scale.setScalar((.7+o.c*.8)*Math.min(1,c*7,(1-c)*7)+.001)})}};function zf(i,t,e){let n=new Yt,s=i.map(r=>Ex[r](t,e));return n.add(...s),n.update=r=>s.forEach(o=>o.update(r)),n}var Wl={};Ap(Wl,{archive:()=>$h,battle:()=>wx,cinema:()=>Tx,gates:()=>Yh,generic:()=>Xh,gym:()=>Fx,hardware:()=>Ax,library:()=>Wh,orrery:()=>qh,platformer:()=>Rx,screenMat:()=>pr,tower:()=>bx,towerApp:()=>Sx});var si=L,Vl=()=>({v:0,k:0,hit(){this.k=1},step(i){return this.k=Math.max(0,this.k-i*.9),Math.sin(this.k*18)*this.k*this.k}}),He=(i,t,e,n,s,r)=>{i.beginPath(),i.roundRect(t,e,n,s,r),i.fill()};function Pn(i,t,e,n,s,r,o,a={}){let l=Se(n),c=0;for(let h=0;h<400&&c<e;h++){let d=l()*ue,u=he(a.min||5,a.max||13.2,Math.sqrt(l())),f=Math.cos(d)*u,m=Math.sin(d)*u;s(f,m)||(r==="rock"?If(i,f,m,.3+l()*.7,o[c%o.length],c):zl(i,f,m,(a.s||.9)*(.75+l()*.6),r,o,c+n),c++)}}function Gh(i,t=1){let e=new Xt;e.cyl(.18,.42,.9,i,[0,.45,0],{seg:12}).ball(.3,"#FFE0C2",[0,1.12,0]).cyl(.44,.48,.12,i,[0,.06,0],{seg:12});let n=e.build();return n.scale.setScalar(t),n}function pr(i){return new Pe({map:i})}function Gl(i,t,e,n="#1D2036"){let s=new Yt,r=new Xt;r.rbox(i,t,.5,.5,n,[0,0,0],{ao:1}).box(.08,t*.12,.2,"#4A5070",[i/2+.02,t*.18,0]),s.add(r.build());let o=new Zt(new ve(i*.9,t*.93),pr(e));return o.position.z=.262,s.add(o),s}function Hf(){let i=new Yt,t=[];return["star","bolt","shield","gem","flame","heart"].forEach((e,n)=>{let s=["#F4C430","#C9D2E3","#D98A55"][n%3],r=new Xt;r.cyl(1.15,1.15,.28,s,[0,0,0],{seg:6,r:[Math.PI/2,0,0],ao:1}).cyl(.88,.88,.36,new Nt(s).multiplyScalar(.72),[0,0,0],{seg:6,r:[Math.PI/2,0,0],ao:1});let o=new Qn;vs[e](o),r.add(new xi(o,{depth:46,bevelEnabled:!1}),"#FFFBEA",{s:[.0125,-.0125,.0105],p:[0,0,-.24],ao:1});let a=r.build({mat:void 0});a.solid.material=a.solid.material.clone(),a.solid.material.side=Le,i.add(a),t.push(a)}),{badges:i,B:t}}function Vf(){let i=new Xt,t=new Qn;return vs.star(t),i.glow(new xi(t,{depth:14,bevelEnabled:!0,bevelSize:3,bevelThickness:4,bevelSegments:1}).translate(0,0,-7),"#FFD54A",{s:[.036,-.036,.036],power:1.2}),i.build({glowMat:new Pe({vertexColors:!0,side:Le})})}function bx(i){let t=new Yt,e=new Xt,n=In(e,{r:15.5,depth:20,top:"#86CC6C",edge:"#B8E58A",rock:"#B08D86",rock2:"#8E7084",deep:"#5D4A78",seed:4}),s=["#C2410C","#E98A1F","#F4C430","#2FA98C","#4C6FE8"],r=[[5.6,3.6],[4.7,3.5],[3.9,3.4],[3.1,3.3],[2.3,3.2]],o=0,a=[];e.cyl(7.6,8.1,.7,"#D9C7B4",[0,.35,0],{seg:10,flat:!0}),o=.7,r.forEach(([y,v],_)=>{e.cyl(y*.93,y,v,"#FFF1DD",[0,o+v/2,0],{seg:10,flat:!0,ao:.72}),e.cyl(y+.35,y+.2,.5,s[_],[0,o+v,0],{seg:10,flat:!0});for(let M=0;M<10;M++){let A=(M+.5)/10*ue,C=y*.955;_===0&&M===2||e.glow(new De(.62,1.25,.16),"#FFD98A",{p:[Math.cos(A)*C*.965,o+v*.52,Math.sin(A)*C*.965],r:[0,-A+Math.PI/2,0],power:1.15})}o+=v,a.push(o)});let l=o;e.cyl(.1,.1,3.4,"#8B5E3C",[0,l+1.8,0]);let c=[],h=92,d=y=>{let v=.7;for(let[_,M]of r){if(y<v+M)return _+.95;v+=M}return 3.2};for(let y=0;y<h;y++){let v=.9+y/h*(l-.7),_=1.2+y/h*ue*2.6,M=0;for(let C=-4;C<=4;C++)M+=d(v+C*.35)/9;let A=[Math.cos(_)*M,v,Math.sin(_)*M];c.push(new si(...A)),e.box(1.7,.26,.62,y%2?"#E9D3BC":"#F6E5D2",A,{r:[0,-_,0]})}[[0,2.6,"#F4C430"],[-2.1,1.8,"#C9D2E3"],[2.1,1.2,"#D98A55"]].forEach(([y,v,_],M)=>{e.box(2,v,2,_,[y-8.2,v/2,7.6+Math.abs(y)*.12])});let u=8.4,f=7.4;e.rbox(3.2,.24,5.4,.1,"#1E2A3E",[u,.5,f],{r:[0,-.35,0]}).box(1.9,.42,2.1,"#C7CEDA",[u+.3,.8,f-1],{r:[0,-.35,0]}).box(1,.34,.8,"#AEB6C6",[u-.75,.75,f+2.3],{r:[0,-.35,0]});for(let y=0;y<9;y++)for(let v of[-1,1]){let _=v*1.4,M=-2.2+y*.55,A=Math.cos(.35),C=Math.sin(.35);e.cyl(.07,.07,.7,"#F0C24B",[u+_*A-M*C,.35,f+_*C+M*A],{seg:6})}let m=(y,v)=>Math.hypot(y,v)<8.6||Math.hypot(y-u,v-f)<4||Math.hypot(y+8.2,v-7.6)<4;Pn(e,n,15,7,m,"round",["#4FAE63","#7CCB62","#A5DB6A"],{min:9,max:13.6}),Pn(e,n,9,9,m,"rock",["#B49C96","#9A8593"],{min:9,max:14}),t.add(e.build());let{badges:x,B:g}=Hf(),p=Vf();t.add(x),p.position.y=l+4.6,t.add(p);let S=ge("#FFC94A",13,.55);S.position.copy(p.position),t.add(S);let b=["#C2410C","#4C6FE8","#2FA98C","#8E4EC6","#E0457B","#E98A1F"].map((y,v)=>{let _=Gh(y,.95);return t.add(_),{p:_,o:v/6}});[[0,2.6,"#8E4EC6"],[-2.1,1.8,"#4C6FE8"],[2.1,1.2,"#C2410C"]].forEach(([y,v,_])=>{let M=Gh(_,1.05);M.position.set(y-8.2,v,7.6),t.add(M)});let E=[0,1,2].map(()=>{let y=new Zt(new We(1,.05,6,40),new Pe({color:"#4CF0D0",transparent:!0,depthWrite:!1}));return y.rotation.x=Math.PI/2,y.position.set(u,1,f),t.add(y),y}),F=Hl(3.4,24,re.uT);F.position.set(-10.6,-.2,9.6),F.rotation.y=-.8,t.add(F);let I=Vl(),T=0;return{group:t,look:9,dist:50,poke(){I.hit(),T=1},update(y,v){let _=I.step(v);T=Math.max(0,T-v*.35),x.rotation.y+=v*(.16+T*2.4),g.forEach((M,A)=>{let C=A/6*ue;M.position.set(Math.cos(C)*9.4,7.5+A*1.9+Math.sin(y*.8+A)*.6,Math.sin(C)*9.4),M.rotation.y=-C+Math.PI/2+Math.sin(y*.6+A)*.5+T*6,M.scale.setScalar(1.15+_*.3)}),p.rotation.y=y*.7,p.scale.setScalar(1+_*.4+Math.sin(y*2)*.03),b.forEach(({p:M,o:A})=>{let C=(y*.021+A)%1*(c.length-1),D=Math.floor(C),B=C-D,O=cn(we(B*2.2)),K=c[D],z=c[Math.min(D+1,c.length-1)];M.position.lerpVectors(K,z,O),M.position.y+=.13+Math.sin(O*Math.PI)*.42}),E.forEach((M,A)=>{let C=(y*.4+A/3)%1;M.scale.setScalar(.4+C*4),M.position.y=1+C*3.2,M.material.opacity=(1-C)*.85})}}}function Sx(i){let t=new Yt,e=new Xt,n=8,s=16,r=1.5,o=r+s/2,a=In(e,{r:15.5,depth:19,top:"#8ED08A",edge:"#C6EE9E",rock:"#C09A8C",rock2:"#9C7C8E",deep:"#5D4A78",seed:14}),l=["#C2410C","#E98A1F","#F4C430","#2FA98C","#4C6FE8"];e.cyl(8.6,9.1,.6,"#EADBC9",[0,.3,0],{seg:40}).cyl(6.6,6.9,.6,"#C2410C",[0,.8,0],{seg:40}).cyl(5.6,5.8,.5,"#FFF1DD",[0,1.25,0],{seg:40});let c=[],h=30;for(let M=0;M<h;M++){let A=M/(h-1),C=.9+A*ue*1.55,D=[Math.cos(C)*7.1,1+A*(s+.6),Math.sin(C)*7.1];c.push(new si(...D)),e.rbox(2.5,.34,1.7,.16,l[Math.min(4,Math.floor(A*5))],D,{r:[0,-C,0],ao:1}).rbox(1.2,.06,.24,.02,"#FFF6E8",[D[0],D[1]+.19,D[2]],{r:[0,-C,0],ao:1})}let d=(M,A)=>Math.hypot(M,A)<9.8||A>8&&Math.abs(M)<7;Pn(e,a,14,27,d,"round",["#4FAE63","#7CCB62","#A5DB6A"],{min:10,max:13.6}),Pn(e,a,7,19,d,"rock",["#C4A698","#A98F98"],{min:10,max:14}),t.add(e.build());let u=(M,A,C,D)=>{M.beginPath();for(let B=0;B<6;B++)M.lineTo(A+Math.cos(B*ue/6+ue/12)*D,C+Math.sin(B*ue/6+ue/12)*D);M.closePath(),M.fill()},f=M=>(A,C,D)=>{A.fillStyle="#FFF8F0",A.fillRect(0,0,C,D),A.fillStyle="#C2410C",A.fillRect(0,0,C,210),A.fillStyle="#fff",A.globalAlpha=.95,He(A,30,52,150,20,9),A.globalAlpha=.6,He(A,30,84,210,12,6),A.globalAlpha=1,A.fillStyle="#FFD9BF",A.beginPath(),A.arc(C-62,74,30,0,7),A.fill(),A.fillStyle="#8E4EC6",A.beginPath(),A.arc(C-62,66,11,0,7),A.fill(),A.beginPath(),A.arc(C-62,98,20,Math.PI,0),A.fill();let B=M*.09%1,O=cn(we(B*1.25));A.fillStyle="#fff",He(A,24,136,C-48,150,24),A.lineWidth=15,A.lineCap="round",A.strokeStyle="#F6E3D3",A.beginPath(),A.arc(96,211,45,0,7),A.stroke(),A.strokeStyle="#E98A1F",A.beginPath(),A.arc(96,211,45,-Math.PI/2,-Math.PI/2+O*ue*.999+.01),A.stroke(),A.save(),A.translate(96,211),A.scale(.52,.52),A.fillStyle="#F4C430",A.beginPath(),vs.star(A),A.closePath(),A.fill(),A.restore(),A.fillStyle="#EADFD6",He(A,168,180,140,15,7),A.fillStyle="#F6E3D3",He(A,168,212,164,24,12),A.fillStyle="#2FA98C",He(A,168,212,26+138*O,24,12),["star","bolt","shield","gem","flame","heart"].forEach((K,z)=>{let k=72+z%3*108,X=360+Math.floor(z/3)*108,ct=B*7>z+.4,yt=ct?1+Math.max(0,.35-(B*7-z-.4))*.8:1;A.fillStyle=ct?["#F4C430","#9FB0CC","#D98A55"][z%3]:"#EDE4DC",u(A,k,X,45*yt),A.save(),A.translate(k,X),A.scale(.5*yt,.5*yt),A.fillStyle=ct?"#fff":"#D9CEC4",A.beginPath(),vs[K](A),A.closePath(),A.fill(),A.restore()}),["#8E4EC6","#4C6FE8","#2FA98C"].forEach((K,z)=>{let k=548+z*58;A.fillStyle="#fff",He(A,24,k,C-48,48,14),A.fillStyle=K,A.beginPath(),A.arc(52,k+24,14,0,7),A.fill(),A.globalAlpha=.85,He(A,80,k+17,(.86-z*.2)*230+Math.sin(M*.7+z*2)*14,14,7),A.globalAlpha=1})},m=wn(360,740,f(4)),x=Gl(n,s,m,"#2B2340");x.position.set(0,o,0),t.add(x);let g=new Xt;g.rbox(n*.94,s*.96,.2,.08,"#4C6FE8",[0,0,-.24],{ao:.9}).rbox(1.9,1.9,.24,.1,"#2B2340",[-2.4,5.9,-.34]),x.add(g.build());let{badges:p,B:S}=Hf(),b=Vf();t.add(p),b.position.y=r+s+3.6,t.add(b);let E=ge("#FFC94A",12,.5);E.position.copy(b.position),t.add(E);let F=ge("#FFE2C4",20,.22);F.position.set(0,o,2.5),t.add(F);let I=["#C2410C","#4C6FE8","#2FA98C","#8E4EC6","#E0457B"].map((M,A)=>{let C=Gh(M,1.05);return t.add(C),{p:C,o:A/5}}),T=Hl(3,23,re.uT);T.position.set(-12.4,-.2,7.6),T.rotation.y=-1,t.add(T);let y=Vl(),v=0,_=0;return{group:t,look:8.6,dist:47,poke(){y.hit(),v=1},update(M,A){let C=y.step(A);v=Math.max(0,v-A*.35),(M-_>.08||M<_)&&(_=M,m.redraw(f(M))),p.rotation.y+=A*(.14+v*2.4),S.forEach((D,B)=>{let O=B/6*ue;D.position.set(Math.cos(O)*10.6,6+B*2+Math.sin(M*.8+B)*.6,Math.sin(O)*10.6),D.rotation.y=-O+Math.PI/2+Math.sin(M*.6+B)*.5+v*6,D.scale.setScalar(1.1+C*.3)}),b.rotation.y=M*.7,b.scale.setScalar(1+C*.4+Math.sin(M*2)*.03),x.rotation.y=Math.sin(M*.35)*.16+C*.3,x.position.y=o+Math.sin(M*.8)*.12,I.forEach(({p:D,o:B})=>{let O=(M*.024+B)%1*(h-1),K=Math.floor(O),z=O-K,k=cn(we(z*2));D.position.lerpVectors(c[K],c[Math.min(K+1,h-1)],k),D.position.y+=.17+Math.sin(k*Math.PI)*.9})}}}function wx(i){let t=new Yt,e=new Xt,n=In(e,{r:15.5,depth:19,top:"#6B58A8",edge:"#9A7FD6",rock:"#5B4785",rock2:"#46366F",deep:"#2A1F55",seed:11});e.cyl(10.2,10.8,.6,"#A693D8",[0,.3,.4],{seg:14,flat:!0}).cyl(9.2,9.2,.16,"#C9BAEE",[0,.66,.4],{seg:14,flat:!0});for(let y=0;y<14;y++){let v=y/14*ue;e.box(.12,.05,8.8,"#9382C6",[Math.cos(v)*4.4,.75,.4+Math.sin(v)*4.4],{r:[0,-v+Math.PI/2,0],ao:1})}e.glow(new We(3.6,.07,6,60),"#FFB36B",{p:[0,.8,.4],r:[Math.PI/2,0,0],power:1.4}).glow(new We(8.7,.06,6,80),"#8F79FF",{p:[0,.78,.4],r:[Math.PI/2,0,0],power:1.5});let s=15,r=11.4,o=7.4,a=-7.4;e.rbox(s+2.6,1.3,3,.5,"#4B3C96",[0,o+r/2+.6,a]).rbox(s+2.6,1.7,3.2,.5,"#4B3C96",[0,o-r/2-.6,a]).rbox(1.4,r+1.6,3,.5,"#4B3C96",[-s/2-.6,o,a]).rbox(1.4,r+1.6,3,.5,"#4B3C96",[s/2+.6,o,a]),e.rbox(9,.9,5,.3,"#3A2D78",[0,.6,a]);for(let y=0;y<3;y++)e.glow(new mn(.16,.16,.2,10),["#FF6B6B","#FFD166","#4CF0B0"][y],{p:[s/2-.4-y*.62,o-r/2-.6,a+1.62],r:[Math.PI/2,0,0],power:1.4});e.beam([-3,o+r/2+1,a],[-6.4,o+r/2+5.4,a-.4],.16,"#4B3C96",{round:1}).beam([-2,o+r/2+1,a],[1.4,o+r/2+5.8,a-.4],.16,"#4B3C96",{round:1}).ball(.34,"#8F79FF",[-6.4,o+r/2+5.4,a-.4]).ball(.34,"#8F79FF",[1.4,o+r/2+5.8,a-.4]),[[-11.6,3,5.4],[11.8,2.4,3.2],[-12.4,-3.4,7.4],[12.2,-4,6.2]].forEach(([y,v,_],M)=>{e.cyl(.85,.95,_,"#B7A6E4",[y,_/2,v],{seg:9,flat:!0}).cyl(1.25,1.25,.5,"#CDBFF2",[y,.25,v],{seg:9}),M%2&&e.cyl(1.2,.9,.5,"#CDBFF2",[y,_,v],{seg:9})});let l=Se(4);for(let y=0;y<16;y++){let v=l()*ue,_=11.6+l()*2.2,M=.8+l()*2;e.glow(new vi(.28+l()*.3,M,5),y%2?"#B48CFF":"#FF8FC0",{p:[Math.cos(v)*_,M*.4,Math.sin(v)*_],r:[(l()-.5)*.7,0,(l()-.5)*.7],power:.95})}Pn(e,n,7,5,(y,v)=>Math.hypot(y,v)<11.4||Math.abs(y)<7,"pine",["#7D4FC4","#A562D8"],{min:11,max:13.8,s:1.1});for(let y=0;y<9;y++)e.box(1.9,.09,2.6,y%2?"#FBF6EA":"#D8CBEF",[7,.8+y*.1,4.6],{r:[0,.3+y%3*.03,0],ao:1});t.add(e.build());let c=new Zt(new ve(s,r),new be({transparent:!0,side:Le,uniforms:{uT:re.uT,uN:re.uN},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float uT; uniform sampler2D uN; void main(){ vec2 p=(vU-.5)*vec2(1.3,1.); float r=length(p), a=atan(p.y,p.x); float n=texture2D(uN,vec2(a/6.283*2.+r*.5-uT*.012,log(r+.02)*.22+uT*.05)).r; float m=texture2D(uN,vec2(a/6.283*1.-uT*.02,r*.6-uT*.04)).g;
      vec3 c=mix(vec3(.09,.03,.32),vec3(.72,.18,.75),smoothstep(.3,.95,n+m*.35)); c=mix(vec3(1.7,1.05,.75),c,smoothstep(.0,.42,r+m*.06)); c*=.86+.14*sin(vU.y*260.); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));c.position.set(0,o,a+.3),t.add(c);let h=ge("#C86BFF",30,.4);h.position.set(0,o,a+1.4),t.add(h);let d=new Yt,u=new Xt;u.ball(2.5,"#241850",[0,2.2,0],{d:4,s:[1,1.02,.9],ao:.6}).ball(1.1,"#241850",[-2,.9,.5],{d:3}).ball(1.2,"#241850",[2,.9,.4],{d:3}).cone(.55,1.8,"#3A2A78",[-1.3,5,0],{r:[0,0,.35],seg:6}).cone(.55,1.8,"#3A2A78",[1.3,5,0],{r:[0,0,-.35],seg:6}),u.glow(new Je(.44,14,10),"#FFE27A",{p:[-.85,2.9,2],s:[1,1.25,.5],power:1.7}).glow(new Je(.44,14,10),"#FFE27A",{p:[.85,2.9,2],s:[1,1.25,.5],power:1.7});for(let y=0;y<6;y++)u.cone(.2,.5,"#FFF4E0",[-.95+y*.38,1.62-Math.abs(y-2.5)*-.06,2.12],{r:[Math.PI,0,0],seg:4,ao:1});d.add(u.build()),d.position.set(0,.7,-3.2),t.add(d);let f=new Yt;{let y=new Xt,v=new Qn;vs.sword(v),y.glow(new xi(v,{depth:10,bevelEnabled:!1}),"#FF5D6C",{s:[.026,-.026,.026],power:1.5}),f.add(y.build({glowMat:new Pe({vertexColors:!0,side:Le})})),f.add(ge("#FF5D6C",5,.5))}t.add(f);let m=new Yt,x=[];[0,1,2,3,4].forEach(y=>{let v=wo(y,2.5,3.5);m.add(v),x.push(v)}),m.position.set(0,3.1,11.4),t.add(m);let g=[0,1,2].map(y=>{let v=new Xt;v.glow(new lo(.55),"#6FE3FF",{s:[1,1.5,1],power:1.1});let _=v.build();return _.add(ge("#6FE3FF",3,.6)),t.add(_),_}),p=ge("#FFB36B",5,0);t.add(p);let S=-1,b=0,E=0,F=0,I=new si,T=new si(0,4,-1);return{group:t,look:6.6,dist:43,poke(){S<0&&(S=0,b=(b+1)%5)},update(y,v){F+=v,F>5&&(F=0,S<0&&(S=0,b=(b+1)%5)),S>=0&&(S+=v*.8,S>=1&&(S=-1,E=1)),E=Math.max(0,E-v*1.4),x.forEach((M,A)=>{let C=(A-2)*.17,D=(A-2)*2.25;if(M.position.set(D,-Math.pow(Math.abs(A-2),1.7)*.32+Math.sin(y*1.1+A*.8)*.16,A*.09),M.rotation.set(-.12,0,-C),M.scale.setScalar(1),S>=0&&A===b){let B=cn(S);I.copy(M.position),M.position.lerpVectors(I,T.clone().sub(m.position),B),M.position.y+=Math.sin(B*Math.PI)*3.4,M.rotation.z+=B*ue,M.rotation.x-=B*1.2,M.scale.setScalar(1-B*.75)}else E>0&&A===b&&M.scale.setScalar(1-E)}),p.position.set(0,4,-.6),p.material.opacity=E,p.scale.setScalar(5+(1-E)*13);let _=Math.sin(y*1.6)*.05;d.scale.set(1.45*(1+_+E*.12),1.45*(1-_-E*.2),1.45*(1+_)),d.position.x=Math.sin(y*.5)*.8+Math.sin(E*40)*E*.5,f.position.set(d.position.x,12+Math.sin(y*2)*.25,-2.6),f.rotation.y=Math.sin(y*.8)*.4,g.forEach((M,A)=>{M.position.set(-8.2+A*1.5,3+Math.sin(y*1.4+A)*.25,6.2),M.rotation.y=y+A})}}}function Tx(i){let t=new Yt,e=new Xt,n=In(e,{r:15.5,depth:18,top:"#3E6E78",edge:"#5C9A94",rock:"#4E4F7E",rock2:"#3C3B6B",deep:"#23224F",seed:17});e.cyl(11.6,12,.4,"#5B5488",[0,.2,1],{seg:40});let s=17,r=9.4,o=7.6,a=-7.6;e.rbox(s+1.2,r+1.2,.8,.3,"#241C44",[0,o,a-.5]),[-6.6,6.6].forEach(C=>{e.beam([C,0,a-.6],[C,o,a-.6],.6,"#3A3068").beam([C,.2,a-4.4],[C,o,a-.7],.34,"#3A3068")}),[-1,1].forEach(C=>{for(let D=0;D<5;D++)e.cyl(.44,.52,r+1.4,D%2?"#B0213F":"#D42E4E",[C*(s/2+.7+D*.5),o,a-.1+D%2*.18],{seg:10})}),e.rbox(s+7,1.2,1.5,.3,"#D42E4E",[0,o+r/2+.7,a]);for(let C=0;C<13;C++)e.ball(.8,C%2?"#B0213F":"#D42E4E",[-10.2+C*1.7,o+r/2+.05,a+.3],{d:2,s:[1,.75,.6]});let l=Se(9),c=[];for(let C=0;C<4;C++)for(let D=0;D<9-(C===3?2:0);D++){let B=9-(C===3?2:0),O=(D-(B-1)/2)*.135,K=9.4+C*2.3,z=Math.sin(O)*K,k=a+Math.cos(O)*K+.3,X=.4+C*.42;Math.abs(z)>8.8||(e.box(1.2,.42*C+.1,1.7,"#4B4478",[z,(.42*C+.1)/2+.36,k],{r:[0,O,0]}).rbox(1,.35,.95,.14,"#E23B57",[z,X+.45,k],{r:[0,O,0]}).rbox(1,1.15,.28,.14,"#C42C49",[z+Math.sin(O)*.5,X+.95,k+.52*Math.cos(O)],{r:[-.12,O,0]}),l()<.42&&c.push([z,X+.6,k,O]))}c.forEach(([C,D,B],O)=>e.ball(.34,["#FFD7B0","#C98A62","#F3C39B"][O%3],[C,D+1.05,B],{d:2}).ball(.38,["#3A2440","#7A3E2A","#E7B64A","#23224F"][O%4],[C,D+1.18,B+.1],{d:2,s:[1,.85,1]}).cyl(.26,.4,.8,["#5CC8E8","#FFC857","#9EE07A","#F58FB8"][O%4],[C,D+.45,B],{seg:10}));for(let C=0;C<12;C++){let D=C/12*ue;e.box(.86,3,.2,C%2?"#FFF6EA":"#E23B57",[-10.8+Math.cos(D)*1.5,1.7,5.4+Math.sin(D)*1.5],{r:[0,-D+Math.PI/2,0],ao:.85})}let h=Se(3);for(let C=0;C<26;C++){let D=h()*ue,B=Math.sqrt(h())*1.35;e.ball(.42,C%3?"#FFF3CF":"#FFDF8E",[-10.8+Math.cos(D)*B,3.2+h()*.5+(1.35-B)*.45,5.4+Math.sin(D)*B],{d:1,flat:!0})}e.rbox(4.4,3,3,.3,"#33295F",[9.8,1.8,8.2],{r:[0,.5,0]}).box(4.9,.3,3.5,"#E23B57",[9.8,3.45,8.2],{r:[0,.5,0]}),e.cyl(.5,.65,1.3,"#8C86B8",[8.4,4.4,6.9],{r:[Math.PI/2-.05,0,.44]}).rbox(1.5,1.4,2,.2,"#575087",[8.9,4.4,7.9],{r:[0,.5,0]}),Pn(e,n,10,6,(C,D)=>Math.hypot(C,D-1)<12.4||D>6,"pine",["#2B6A6E","#3A8580"],{min:12,max:14,s:1.2});let d=[[-12.6,7.5,3],[-11.8,9.6,-7],[11.8,9.6,-7],[12.8,7.5,2.4]];[[d[0],d[1]],[d[2],d[3]]].forEach(([C,D])=>{let B=null;for(let O=0;O<=14;O++){let K=O/14,z=[he(C[0],D[0],K),he(C[1],D[1],K)-Math.sin(K*Math.PI)*1.8,he(C[2],D[2],K)];B&&e.beam(B,z,.05,"#1B1840",{round:1}),e.glow(new Je(.17,8,6),["#FFD98A","#FF9FB2","#9BE7FF"][O%3],{p:[z[0],z[1]-.2,z[2]],power:1.7}),B=z}}),e.beam([-12.6,0,3],[-12.6,7.6,3],.2,"#3A3068",{round:1}).beam([12.8,0,2.4],[12.8,7.6,2.4],.2,"#3A3068",{round:1}),t.add(e.build());let u={value:0},f=new Zt(new ve(s,r),new be({uniforms:{uT:re.uT,uK:u},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float uT,uK; float h(float n){return fract(sin(n*127.1)*43758.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}
      float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
      vec3 ride(vec2 p,float t){ vec3 c=mix(vec3(1.,.62,.32),vec3(.36,.16,.5),smoothstep(-.1,.55,p.y)); float s=length(p-vec2(.25,.13)); c=mix(vec3(1.4,1.15,.7),c,smoothstep(.16,.168,s)); c+=vec3(.7,.3,.1)*exp(-s*5.);
        for(int i=0;i<4;i++){ float f=float(i); float y=-.02-f*.085+(ns(p.x*(2.2+f*.9)+t*(.12+f*.22)+f*17.)-.5)*(.34-f*.05); c=mix(c,mix(vec3(.55,.2,.42),vec3(.07,.03,.16),f/3.),smoothstep(y+.004,y,p.y)); }
        vec2 q=p-vec2(-.22,-.17+.012*sin(t*9.)); float car=step(abs(q.x),.1)*step(abs(q.y),.022)+step(abs(q.x+.005),.05)*step(abs(q.y-.035),.022); c=mix(c,vec3(.95,.25,.3),min(car,1.)); c=mix(c,vec3(.03),smoothstep(.024,.02,min(length(q-vec2(.055,-.026)),length(q-vec2(-.055,-.026))))); c+=vec3(1.,.8,.4)*smoothstep(.22,0.,q.x-.1)*step(.1,q.x)*smoothstep(.03+.18*(q.x-.1),0.,abs(q.y))*.6; return c; }
      vec3 count(vec2 p,float t){ float r=length(p); float a=atan(p.x,p.y)/6.2832; a=fract(a+1.); vec3 c=mix(vec3(.93,.86,.72),vec3(.68,.6,.48),step(a,fract(t))); c=mix(c,vec3(.12),smoothstep(.008,.004,abs(r-.33))+smoothstep(.008,.004,abs(r-.27))+smoothstep(.004,.002,min(abs(p.x),abs(p.y)))); vec2 q=p; float tri=step(-.1,q.x)*step(abs(q.y),(.16-(q.x+.1))*.75)*step(q.x,.16); return mix(c,vec3(.12),tri); }
      void main(){ vec2 p=(vU-.5)*vec2(1.81,1.); vec3 c=mix(ride(p,uT),count(p,uT*.7),step(.001,uK)); c*=.92+.1*h2(floor(vU*vec2(320.,180.))+floor(uT*18.)); c*=1.-.5*dot(vU-.5,vU-.5)*2.; gl_FragColor=vec4(c*1.25,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.position.set(0,o,a+.02),t.add(f);let m=ge("#FFB08A",34,.28);m.position.set(0,o-1,a+3),t.add(m);let x=new si(8.1,4.6,6.3),g=[[-s/2,o+r/2],[s/2,o+r/2],[s/2,o-r/2],[-s/2,o-r/2]],p=[],S=[];g.forEach((C,D)=>{let B=g[(D+1)%4];p.push(x.x,x.y,x.z,C[0],C[1],a,B[0],B[1],a),S.push(0,1,1)});let b=new ce;b.setAttribute("position",new $t(p,3)),b.setAttribute("aD",new $t(S,1));let E=new Zt(b,new be({transparent:!0,depthWrite:!1,side:Le,blending:Mi,uniforms:{uT:re.uT},vertexShader:"attribute float aD; varying float vD; varying vec3 vP; void main(){ vD=aD; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vD; varying vec3 vP; uniform float uT; void main(){ float f=.8+.2*sin(uT*21.)*sin(uT*7.3); gl_FragColor=vec4(vec3(1.,.86,.66)*(.34*pow(1.-vD,1.3)+.035)*f,1.); }"}));E.renderOrder=4,t.add(E);let F=ge("#FFE2B0",5,.9);F.position.copy(x),t.add(F);let I=wn(300,620,C=>{C.fillStyle="#12122B",C.fillRect(0,0,300,620),C.fillStyle="#E23B57",He(C,24,40,150,20,8),C.fillStyle="#5B5A8C",He(C,24,72,210,12,6),C.fillStyle="#FFD98A",C.beginPath(),C.moveTo(40,130),C.quadraticCurveTo(150,104,260,130),C.lineTo(260,136),C.quadraticCurveTo(150,112,40,136),C.fill();let D=Se(7);for(let B=0;B<7;B++)for(let O=0;O<7;O++)C.fillStyle=D()<.3?"#3A3966":B===4&&(O===3||O===4)?"#FFC857":"#6E7BFF",He(C,30+O*35,165+B*38,26,26,7);C.fillStyle="#E23B57",He(C,24,520,252,58,18),C.fillStyle="#fff",He(C,90,543,120,13,6)}),T=Gl(3.2,6.6,I);T.position.set(-5.4,4.4,10.4),T.rotation.set(-.12,.42,.05),t.add(T);let y=ge("#7F8BFF",9,.25);y.position.set(-5.4,4.4,9.8),t.add(y);let v=[],_=new Gn(.36,1),M=new ln({color:"#FFF1C4",emissive:"#6b5a30"});for(let C=0;C<18;C++){let D=new Zt(_,M);D.visible=!1,t.add(D),v.push({m:D,v:new si})}let A=0;return{group:t,look:5.4,dist:45,poke(){u.value=1,A=3;let C=Math.random;v.forEach(D=>{D.m.visible=!0,D.m.position.set(-10.8,4,5.4),D.v.set((C()-.5)*7,9+C()*7,(C()-.5)*7)})},update(C,D){A-=D,A<=0&&(u.value=0),T.position.y=4.4+Math.sin(C*.9)*.25,T.rotation.y=.42+Math.sin(C*.5)*.12,v.forEach(B=>{B.m.visible&&(B.v.y-=16*D,B.m.position.addScaledVector(B.v,D),B.m.rotation.x+=D*6,B.m.position.y<-30&&(B.m.visible=!1))})}}}function Ax(i){let t=new Yt,e=new Xt;In(e,{r:14.8,depth:18,top:"#2E7F78",edge:"#59B59C",rock:"#3D6276",rock2:"#2F4C65",deep:"#1B2D4C",seed:23});let n=21;e.rbox(n,.7,n*.92,.3,"#12564E",[0,.5,0],{ao:1}).rbox(n+.7,.4,n*.92+.7,.2,"#C9A24B",[0,.22,0],{ao:1});let s=.86;[[-9.6,-8.8],[9.6,-8.8],[-9.6,8.8],[9.6,8.8]].forEach(([T,y])=>e.cyl(.5,.5,.1,"#E4C477",[T,s+.02,y]).cyl(.26,.26,.14,"#0A3A36",[T,s+.03,y])),e.rbox(6.4,.5,6.4,.15,"#DDE5EC",[-1.6,s+.2,-1.6]);for(let T=0;T<15;T++)e.box(5.6,.16,4,T%2?"#B8C6D2":"#D9E4EC",[-1.6,s+1.1+T*.44,-1.9],{ao:1});[-3.6,-2.3,-.9,.4].forEach(T=>e.cyl(.18,.18,7.4,"#D9854A",[T,s+4,-1.9],{seg:10})),e.rbox(6,6.6,.5,.3,"#1A2438",[-1.6,s+4.1,.42]);let r=[];for(let T=0;T<4;T++){let y=4.2+T*1.35;e.box(.75,.6,9.4,"#0B1628",[y,s+.25,-2.4]).rbox(.42,4.2,8.8,.1,T%2?"#26324E":"#323F61",[y,s+2.5,-2.4]),r.push([y,s+4.75,-2.4])}e.rbox(11.4,2.3,4.2,.35,"#222C46",[-3.6,s+1.5,6]).rbox(11.6,.35,4.4,.15,"#8FA3BE",[-3.6,s+.4,6]).box(.25,3,4.4,"#B9C6D6",[-9.4,s+1.7,6]),e.glow(new De(7,.16,.08),"#5CF2C8",{p:[-3.6,s+1.5,8.13],power:1.5});let o=Se(6);for(let T=0;T<9;T++)e.cyl(.42,.42,1.5,"#3A6FD8",[-8.8+T%3*1.05,s+.75,-7.6+Math.floor(T/3)*1.05],{seg:14}).cyl(.4,.42,.1,"#D5DEEA",[-8.8+T%3*1.05,s+1.52,-7.6+Math.floor(T/3)*1.05],{seg:14});[[-8.4,.6,1.5],[6.2,5,2.4],[8.6,7.2,1.2],[1.6,-7.4,2],[-3.6,-7.2,1.3]].forEach(([T,y,v])=>{e.box(v,.36,v,"#0D1830",[T,s+.18,y]);for(let _=0;_<5;_++)for(let M of[-1,1])e.box(.1,.12,.34,"#D7DEE8",[T+(_-2)*v*.2,s+.06,y+M*(v/2+.12)],{ao:1})});let a=6,l=7.4;e.rbox(4.2,2.6,2.6,.12,"#FFF1DB",[a,s+1.4,l]);for(let T=0;T<7;T++)e.box(.62,.16,1.5,T%2?"#FFFFFF":"#2B59C3",[a-1.86+T*.62,s+2.6,l+1.8],{r:[.45,0,0],ao:1});e.glow(new De(2,1.1,.1),"#FFE6A3",{p:[a-.7,s+1.35,l+1.3],power:1.2}).box(.9,1.8,.1,"#2B59C3",[a+1.35,s+1,l+1.32]).box(4.5,.25,2.9,"#2B59C3",[a,s+2.8,l]);let c=[[[-1.6,1.6],[-1.6,3.4],[.8,3.4]],[[1.6,-1],[3.6,-1]],[[1.6,-2.4],[3.6,-2.4]],[[1.6,-3.8],[3.6,-3.8]],[[-4.8,-1.8],[-7.4,-1.8],[-7.4,0]],[[-4.8,-3.4],[-6.4,-3.4],[-6.4,-5]],[[-1,-4.8],[-1,-6.4],[.4,-7.4]],[[2.6,6],[3.4,6],[3.8,7]],[[-2.6,-4.8],[-3.6,-6.4]],[[.8,3.4],[6.2,3.4],[6.2,3.8]],[[-8.4,1.5],[-8.4,3.6]]];c.forEach(T=>T.slice(1).forEach((y,v)=>e.beam([T[v][0],s+.02,T[v][1]],[y[0],s+.02,y[1]],.16,"#E9C76A",{t2:.16}))),t.add(e.build());let h=(T,y,v,_,M,A)=>{let C=new Yt,D=new Xt;for(let K=0;K<9;K++){let z=K/9*ue;D.box(T*.86,.08,T*.42,A,[Math.cos(z)*T*.52,0,Math.sin(z)*T*.52],{m:void 0,r:[.5,-z,0],ao:1})}D.cyl(T*.24,T*.24,.3,"#E8EFF7",[0,.05,0]);let B=D.build();C.add(B);let O=new Zt(new We(T,.1,8,48).rotateX(Math.PI/2),new Pe({color:"#5CF2C8"}));return C.add(O),C.position.set(y,v,_),C.rotation.x=M,t.add(C),{sp:B,ring:O}},d=[h(2.65,-1.6,s+4.1,.78,Math.PI/2,"#93A8C8"),h(1.65,-6.6,s+2.75,6,0,"#93A8C8"),h(1.65,-.8,s+2.75,6,0,"#93A8C8")],u=r.map(([T,y,v])=>{let _=new Zt(new De(.46,.42,8.8),new Pe({color:"#fff"}));return _.position.set(T,y,v),t.add(_),_}),f=ge("#5CF2C8",16,.3);f.position.set(-1.6,5,1.6),t.add(f);let m=ge("#8F7BFF",15,.35);m.position.set(6.2,5.6,-2.4),t.add(m);let x=c.map(T=>{let y=T.map(M=>new si(M[0],s+.16,M[1])),v=0,_=y.slice(1).map((M,A)=>{let C=M.distanceTo(y[A]);return v+=C,C});return{v:y,seg:_,L:v}}),g=[];x.forEach((T,y)=>{for(let v=0;v<2;v++){let _=new Zt(new Je(.17,8,6),new Pe({color:"#D9FFF1"}));_.add(ge("#5CF2C8",1.7,.9)),t.add(_),g.push({m:_,p:T,o:v/2+y*.13})}});let p=[];new Xt().rbox(1.2,1,1.2,.1,"#D9A066",[0,0,0]).box(.26,1.03,1.23,"#F3D9A8",[0,0,0],{ao:1});let b=[0,1,2].map(T=>{let y=new Xt;y.rbox(1.1,.9,1.1,.08,"#D9A066",[0,0,0]).box(.24,.93,1.13,"#F3D9A8",[0,0,0],{ao:1});let v=y.build();return t.add(v),v}),E=.6,F=0,I=new Nt;return{group:t,look:6.2,dist:41,high:4,poke(){F=1},update(T,y){F=Math.max(0,F-y*.3),E=he(E,5+F*40,we(y*2)),d.forEach((v,_)=>{v.sp.rotation.y+=y*E*(_?1.2:1),v.ring.material.color.setHSL((.44+Math.sin(T*.3+_)*.06+F*.3)%1,.85,.65)}),u.forEach((v,_)=>{I.setHSL((.45+.28*(.5+.5*Math.sin(T*.9-_*.6))+F*T)%1,.9,.62),v.material.color.copy(I)}),g.forEach(({m:v,p:_,o:M})=>{let A=(T*(.35+F)+M)%1*_.L,C=0;for(;C<_.seg.length-1&&A>_.seg[C];)A-=_.seg[C],C++;v.position.lerpVectors(_.v[C],_.v[C+1],we(A/_.seg[C]))}),b.forEach((v,_)=>{let M=(T*.07+_/3)%1;v.position.set(a-.6+Math.sin(M*9)*.4,s+1+cn(M)*22,l+3),v.rotation.y=M*7,v.scale.setScalar(Math.min(1,M*12)*Math.min(1,(1-M)*6)+.001)})}}}var Cx=["......................","...G......H......G....","######H###H####H######","......H........H......","..G...H--------H...G..","###H#####....#####H###","...H......G.......H...","...H...-------....H...","######H########H######","......H........H......","..G...H...G....H...G..","######################"];function Rx(i){let t=new Yt,e=new Xt,n=22,s=12,r=1.12,o=In(e,{r:15.8,depth:18,top:"#E0975E",edge:"#F6C27C",rock:"#A65A5C",rock2:"#874561",deep:"#51305C",seed:31}),a=y=>(y-(n-1)/2)*r,l=y=>(s-1-y)*r+.6;e.rbox(n*r+1.6,s*r+1.4,.7,.25,"#6A3F86",[0,l(5.5),-1.3],{ao:.9});let c=Se(2);for(let y=0;y<60;y++)e.box(1.2,.5,.1,y%2?"#7A4C98":"#5F377A",[(c()-.5)*n*r,.6+c()*(s-1.4)*r,-.94],{ao:1});let h=(y,v)=>v<0?".":v>=s||y<0||y>=n?"#":Cx[v][y],d=[];for(let y=0;y<s;y++)for(let v=0;v<n;v++){let _=h(v,y),M=a(v),A=l(y);if(_==="#"){let C=r*.96;e.rbox(C,C,1.7,.08,(y+v)%2?"#D9583F":"#C94A3A",[M,A,0],{ao:.78}).box(C,.07,1.74,"#8F2E33",[M,A-.04,0],{ao:1}).box(.07,C/2,1.74,"#8F2E33",[M+(v%2?.2:-.2),A+.26,0],{ao:1}),h(v,y-1)!=="#"&&h(v,y-1)!==void 0&&e.box(C,.14,1.76,"#FFB65C",[M,A+C/2,0],{ao:1})}if(_==="H"){for(let C of[-1,1])e.box(.13,r,.16,"#F7E3B0",[M+C*.36,A,.25],{ao:1});for(let C=0;C<3;C++)e.box(.72,.12,.14,"#F7E3B0",[M,A-.38+C*.37,.25],{ao:1})}_==="-"&&e.beam([M-r/2,A+.42,.25],[M+r/2,A+.42,.25],.12,"#F7E3B0",{round:1}),_==="G"&&d.push([v,y])}let u=(y,v)=>Math.abs(v)<3&&Math.abs(y)<14||v>9&&Math.abs(y)<6;[[-9,6.4,3.6],[9.4,6,2.6],[-6,9.4,1.6],[11.6,4.4,1.6],[6,10,1.4]].forEach(([y,v,_],M)=>{e.rbox(1.1,_,1.1,.5,"#4FA36B",[y,_/2,v]).ball(.24,"#FF7FA0",[y,_+.1,v]),_>2.4&&e.rbox(.6,.6,1.6,.28,"#4FA36B",[y,_*.5,v+1]).rbox(.6,1.4,.6,.28,"#4FA36B",[y,_*.5+.5,v+1.5])}),Pn(e,o,16,12,u,"rock",["#C97A5C","#B0625C","#E3A06C"],{min:6,max:14}),t.add(e.build());let f=d.map(([y,v])=>{let _=new Xt;_.box(.62,.3,.42,"#FFCB3D",[-.1,-.35,0],{ao:.9}).box(.5,.28,.4,"#FFE07A",[.08,-.08,0],{ao:.9});let M=_.build();return M.position.set(a(y),l(v),.3),M.add(ge("#FFC93D",2.6,.5)),t.add(M),{m:M,c:y,r:v,back:0}}),m=(y,v,_)=>{let M=new Yt,A=new Xt;return A.rbox(.5,.5,.4,.1,y,[0,.02,0]).rbox(.44,.4,.42,.1,v,[0,.46,0]).box(.5,.14,.48,_,[0,.66,0]).box(.09,.1,.05,"#1B1230",[.1,.46,.22],{ao:1}).box(.09,.1,.05,"#1B1230",[-.08,.46,.22],{ao:1}),M.add(A.build()),M.legs=[-1,1].map(C=>{let D=new Xt;D.box(.18,.36,.2,"#2A1C44",[0,-.18,0],{ao:1});let B=D.build();return B.position.set(C*.13,-.2,0),M.add(B),B}),M.scale.setScalar(1.3),t.add(M),M},x=(y,v)=>h(y,v)!=="#"&&v>=0,g=(y,v)=>{let _=h(y,v),M=h(y,v+1);return _==="H"||_==="-"||M==="#"||M==="H"},p=(y,v)=>{if(!g(y,v))return[[y,v+1]];let _=[];return x(y-1,v)&&_.push([y-1,v]),x(y+1,v)&&_.push([y+1,v]),h(y,v)==="H"&&x(y,v-1)&&_.push([y,v-1]),x(y,v+1)&&_.push([y,v+1]),_};function S(y,v){let _=(C,D)=>D*n+C,M=new Map([[_(...y),null]]),A=[y];for(;A.length;){let C=A.shift();if(v(C)){let D=C,B=C;for(;M.get(_(...D));)B=D,D=M.get(_(...D));return B}for(let D of p(...C))M.has(_(...D))||(M.set(_(...D),C),A.push(D))}return y}let b=[{m:m("#2FA8FF","#FFE6CC","#FFFFFF"),a:[2,10],b:[2,10],u:1,s:4.6,me:!0},{m:m("#FF5D8F","#FFD9C2","#FFC93D"),a:[19,1],b:[19,1],u:1,s:2.7},{m:m("#FF5D8F","#FFD9C2","#FFC93D"),a:[2,1],b:[2,1],u:1,s:2.3}],E={playing:!1,dir:null,score:0,onScore:null,reset(){[[2,10],[19,1],[2,1]].forEach((y,v)=>{b[v].a=b[v].b=y,b[v].u=1}),E.score=0,E.onScore&&E.onScore(0)}},F=0,I=ge("#FF5A4A",6,0);t.add(I);let T=y=>{let[v,_]=y.b;if(y.a=y.b,y.me)if(f.forEach(M=>{M.m.visible&&M.c===v&&M.r===_&&(M.m.visible=!1,M.back=7,E.score++,E.onScore&&E.onScore(E.score))}),E.playing){let M=p(v,_),A=null;g(v,_)?E.dir&&(A=M.find(C=>C[0]-v===E.dir[0]&&C[1]-_===E.dir[1])):A=M[0],y.b=A||y.b}else y.b=S([v,_],M=>f.some(A=>A.m.visible&&A.c===M[0]&&A.r===M[1]));else y.b=S([v,_],M=>M[0]===b[0].b[0]&&M[1]===b[0].b[1]);y.u=0};return{group:t,look:6.6,dist:39,high:1.5,game:E,poke(){f.forEach(y=>{y.back=0,y.m.visible=!0})},update(y,v){v=Math.min(v,.05),f.forEach((_,M)=>{_.m.visible||(_.back-=v,_.back<=0&&(_.m.visible=!0)),_.m.rotation.y=Math.sin(y*1.5+M)*.5,_.m.position.y=l(_.r)+Math.sin(y*2.4+M)*.05}),b.forEach(_=>{let M=!g(..._.a);_.u+=v*(M?9:_.s),_.me&&E.playing&&_.a[0]===_.b[0]&&_.a[1]===_.b[1]&&(_.u=1),_.u>=1&&T(_);let A=we(_.u),C=he(a(_.a[0]),a(_.b[0]),A),D=he(l(_.a[1]),l(_.b[1]),A),B=_.a[0]!==_.b[0]||_.a[1]!==_.b[1],O=h(..._.a)==="-"&&h(..._.b)==="-";_.m.position.set(C,D+(O?-.28:.1)+(B&&!M?Math.abs(Math.sin(y*13))*.05:0),.42);let K=B?Math.sin(y*13)*.8:0;_.m.legs[0].rotation.x=K,_.m.legs[1].rotation.x=-K;let z=Math.sign(_.b[0]-_.a[0]);_.m.rotation.y=he(_.m.rotation.y,_.b[1]<_.a[1]?Math.PI:z*.95,we(v*12))}),F=Math.max(0,F-v*1.6),I.material.opacity=F;for(let _=1;_<3;_++)if(b[_].m.position.distanceTo(b[0].m.position)<.7){F=1,I.position.copy(b[0].m.position),E.reset();break}}}}function Fx(i){let t=new Yt,e=new Xt,n=In(e,{r:16,depth:19,top:"#78C85A",edge:"#ADE070",rock:"#9A8F93",rock2:"#7C7488",deep:"#50507C",seed:41,bump:.2,flat:.86}),s=(m,x,g,p)=>{let S=new is(m,x,72);S.rotateX(-Math.PI/2),e.add(S,p,{p:[0,g,0],ao:1})};s(9.9,13.3,.06,"#D9573C"),[9.95,11,12.1,13.2].forEach(m=>s(m,m+.1,.09,"#FFF3E4")),e.box(3.4,.05,.34,"#FFF3E4",[11.6,.1,0],{ao:1}),e.cyl(8.2,8.5,.5,"#EDE6DA",[0,.25,0],{seg:48}).cyl(7.6,7.6,.1,"#3D4663",[0,.52,0],{seg:48}),[-3.3,3.3].forEach(m=>{e.box(.5,7,.5,"#2E3654",[m,4,-1.6]).box(.5,7,.5,"#2E3654",[m,4,-4]).box(.4,.4,2.8,"#F2B632",[m,7.4,-2.8]).box(.8,.35,.9,"#F2B632",[m,4.2,-1.1]).box(.7,.35,3.4,"#2E3654",[m,.7,-2.8])}),e.box(7,.5,.5,"#F2B632",[0,7.4,-4]).box(7,.4,.4,"#F2B632",[0,7.4,-1.6]),e.rbox(1.7,.5,5,.2,"#E0457B",[0,1.9,2.2]).box(.4,1.3,.4,"#2E3654",[0,1.1,.4]).box(.4,1.3,.4,"#2E3654",[0,1.1,4]).box(1.8,.2,.4,"#2E3654",[0,.65,.4]).box(1.8,.2,.4,"#2E3654",[0,.65,4]),[[-5.4,3.4,1.15,"#4C6FE8"],[-3.4,5.6,.85,"#F2B632"],[5.6,3,1,"#2FA98C"]].forEach(([m,x,g,p])=>e.ball(g,p,[m,.5+g*.85,x],{d:3}).torus(g*.55,g*.17,"#3A4264",[m,.5+g*1.95,x]).cyl(g*.6,g*.7,.2,p,[m,.6,x]));for(let m=0;m<4;m++){let x=4.8+m*.05,g=3+m*.95;e.cyl(.12,.12,1.3,"#C9D2E3",[g,1.05,x],{r:[Math.PI/2,0,0],seg:8});for(let p of[-1,1])e.cyl(.42,.42,.42,["#E0457B","#4C6FE8","#F2B632","#2FA98C"][m],[g,1.05,x+p*.62],{r:[Math.PI/2,0,0],seg:6})}Pn(e,n,12,14,(m,x)=>Math.hypot(m,x)<13.9||x>7,"round",["#3F9E55","#67BE58","#8FD161"],{min:13.9,max:14.8,s:.85}),t.add(e.build());let r=new Yt,o=new Xt;o.cyl(.16,.16,15,"#DCE4F0",[0,0,0],{r:[0,0,Math.PI/2],ao:1}),[[1.9,.6,"#E0457B"],[1.65,.5,"#4C6FE8"],[1.25,.45,"#F2B632"]].forEach(([m,x,g],p)=>{for(let S of[-1,1]){let b=S*(4.5+p*.66);o.cyl(m,m,x,g,[b,0,0],{r:[0,0,Math.PI/2],seg:30,ao:.85}).cyl(m*.6,m*.6,x+.08,new Nt(g).multiplyScalar(.7),[b,0,0],{r:[0,0,Math.PI/2],seg:24,ao:1})}}),r.add(o.build()),t.add(r);let a=["#FF4F7B","#FFC531","#3FE0B0"].map((m,x)=>{let g=4.7-x*.95,p=new Zt(new We(g,.33,10,90),new ln({color:m,transparent:!0,opacity:.28})),S=new Zt(new We(g,.36,12,120).rotateZ(Math.PI/2).scale(-1,1,1),new Pe({color:m,side:Le})),b=new Yt;return b.add(p,S),b.position.set(0,14.4,-5.6),t.add(b),{w:b,m:S,n:S.geometry.index.count,i:x}}),l=(m,x)=>{let g=new Yt,p=new Xt;return p.rbox(.62,.8,.42,.16,m,[0,1.35,0]).ball(.33,"#FFDDBE",[0,2.08,0]).ball(.35,x,[0,2.17,-.05],{s:[1,.85,1]}),g.add(p.build()),g.l=[0,1,2,3].map(S=>{let b=new Xt;S<2?b.box(.2,.95,.24,"#2E3654",[0,-.45,0]).box(.24,.16,.42,"#fff",[0,-.9,.08]):b.box(.15,.62,.17,"#FFDDBE",[0,-.3,0]);let E=b.build();return E.position.set((S%2?1:-1)*(S<2?.17:.42),S<2?1:1.65,0),g.add(E),E}),t.add(g),g},c=[["#4C6FE8","#4B2E2A",10.5,.26,0],["#E0457B","#E7B64A",11.6,.23,1.9],["#F2B632","#1D1B3A",12.6,.3,3.6],["#2FA98C","#7A3E2A",11.1,.2,4.9]].map(([m,x,g,p,S])=>({m:l(m,x),r:g,s:p,o:S})),h=wn(300,620,m=>{m.fillStyle="#FFFFFF",m.fillRect(0,0,300,620),m.fillStyle="#0B7F70",m.fillRect(0,0,300,120),m.fillStyle="#fff",He(m,24,48,130,18,8),m.globalAlpha=.6,He(m,24,78,180,11,5),m.globalAlpha=1,m.lineWidth=20,m.lineCap="round",m.strokeStyle="#E3F2EE",m.beginPath(),m.arc(150,225,66,0,7),m.stroke(),m.strokeStyle="#E0457B",m.beginPath(),m.arc(150,225,66,-1.57,2.6),m.stroke(),[90,130,70,160,110,180,140].forEach((x,g)=>{m.fillStyle=g===5?"#F2B632":"#5FC7B2",He(m,30+g*36,480-x*.75,22,x*.75,7)}),m.fillStyle="#0B7F70",He(m,24,520,252,56,18)}),d=Gl(3.3,6.8,h,"#26304E");d.position.set(8,5,6.8),d.rotation.set(-.1,-.4,-.05),t.add(d);let u=Hl(2.6,22,re.uT);u.position.set(-14.6,-.3,4),u.rotation.y=-1.25,t.add(u);let f=0;return{group:t,look:7,dist:50,poke(){f=1},update(m,x){f=Math.max(0,f-x*.45);let g=.5-.5*Math.cos(m*1.1);r.position.set(0,4.75+g*1.7+Math.sin(f*Math.PI)*5,-.9),r.rotation.x=Math.sin(f*Math.PI)*4,r.rotation.z=Math.sin(m*1.1)*.015,a.forEach(({w:p,m:S,n:b,i:E})=>{let F=we(.5-.5*Math.cos(m*.35+E*.9))*.75+.22;S.geometry.setDrawRange(0,0);let I=120,T=Math.floor(F*I);Ix(S,T),p.rotation.y=Math.sin(m*.4)*.22}),c.forEach(({m:p,r:S,s:b,o:E})=>{let F=-(m*b*(1+f*2)+E);p.position.set(Math.cos(F)*S,.1+Math.abs(Math.sin(m*7+E))*.16,Math.sin(F)*S),p.rotation.y=-F+Math.PI;let I=Math.sin(m*7+E);p.l[0].rotation.x=I*.9,p.l[1].rotation.x=-I*.9,p.l[2].rotation.x=-I*.9,p.l[3].rotation.x=I*.9}),d.position.y=5+Math.sin(m)*.25,d.rotation.y=-.4+Math.sin(m*.6)*.1}}}function Ix(i,t){let e=i.geometry;if(!e.userData.ord){let n=e.index.array,s=12,r=120,o=new n.constructor(n.length),a=0;for(let l=0;l<r;l++)for(let c=0;c<s;c++)for(let h=0;h<6;h++)o[a++]=n[(c*r+l)*6+h];e.setIndex(new Re(o,1)),e.userData.ord=1}e.setDrawRange(0,t*12*6)}function Wh(i,t=0){let e=new Yt,n=new Xt,s=[["#C9A7E8","#E6CBF2"],["#8FC7E8","#C2E6F2"],["#E8B58F","#F2D9C2"]][t%3],r=In(n,{r:14,depth:17,top:s[0],edge:s[1],rock:"#7B6BA6",rock2:"#5F528E",deep:"#352C66",seed:51+t}),o=["#E5484D","#3E7BFA","#F4C430","#2BA35B","#7B5CFF","#F2762E","#0FA3A3"],a=Se(3+t),l=0,c=(g,p,S,b,E,F,I,T)=>{n.box(b,E,F,I,[g,p+E/2,S],{r:[0,T,0],ao:.9});let y=new ne().makeRotationY(T),v=new si(.16*b*.3+.12,0,0).applyMatrix4(y);n.box(b*.98,E*.72,F*.94,"#FFF7E8",[g+v.x,p+E/2,S+v.z],{r:[0,T,0],ao:.95})};for(let g=0;g<6;g++){let p=1.1+a()*.7;c((a()-.5)*.9,l,(a()-.5)*.9,10-g*.7,p,7.4-g*.45,o[(g+t)%7],(a()-.5)*.5),l+=p}let h=0;for(let g=0;g<3;g++)c(-8.4,h,4.6,5-g*.5,.8,3.6-g*.3,o[(g+4+t)%7],.5+(a()-.5)*.5),h+=.8;[[8.4,3.4],[10.6,-1.4],[9.4,-6],[-9.6,-4.6]].forEach(([g,p],S)=>{let b=[6.4,8,7.2,7.6][S];n.cyl(.75,.85,b,"#F6EEFF",[g,b/2+.4,p],{seg:12,flat:!0}).box(2.3,.5,2.3,"#E3D6F5",[g,.25,p]).box(2.2,.55,2.2,"#E3D6F5",[g,b+.6,p])}),n.beam([10.6,8.95,-1.4],[9.4,8.15,-6],.9,"#E3D6F5"),Pn(n,r,9,8,(g,p)=>Math.hypot(g,p)<8||g>6||g<-5&&p>1,"pine",["#5B4FA8","#7A6BC8"],{min:8,max:12.6,s:1.1}),e.add(n.build());let d=new Yt,u=new Xt;u.cyl(1.9,1.9,1.3,"#1F1B44",[0,0,0],{seg:20}).box(5.4,.28,5.4,"#2B2560",[0,.8,0],{r:[0,Math.PI/4,0],ao:1}).cyl(.22,.22,.2,"#F4C430",[0,1.02,0]).beam([0,1,0],[2.9,.98,1.4],.12,"#F4C430",{round:1}).beam([2.9,.98,1.4],[3,-1.1,1.5],.12,"#F4C430",{round:1}).cone(.3,.9,"#F4C430",[3,-1.4,1.5]),d.add(u.build()),e.add(d);let f=ge("#FFD98A",15,.35);e.add(f);let m=[];for(let g=0;g<14;g++){let p=new Zt(new ve(1.1,1.5),new ln({color:"#FFFBF0",side:Le,emissive:"#555066"}));e.add(p),m.push(p)}let x=Vl();return{group:e,look:8,dist:43,high:2,poke(){x.hit()},update(g,p){let S=x.step(p);d.position.y=l+2.6+Math.sin(g)*.35+x.k*x.k*5,d.rotation.set(.08,g*.35+x.k*6,.06+S*.3),f.position.y=l+2.6,m.forEach((b,E)=>{let F=(g*.035+E/14)%1,I=F*11+E;b.position.set(Math.cos(I)*(4+F*5),2+F*20,Math.sin(I)*(4+F*5)),b.rotation.set(g*.7+E,I,g*.4),b.scale.setScalar(Math.min(1,F*8)*Math.min(1,(1-F)*5)+.001)})}}}function Px(i,t,e,n){let s=new Yt,r=new Xt,o=In(r,{r:14.5,depth:18,top:e,edge:n,seed:t});return{g:s,k:r,isl:o}}function Xh(i,t,e){let n=[["#7CC36A","#A6DB86"],["#E0A05E","#F6CC8C"],["#6FA8D8","#A8D4F0"],["#A78BD8","#CDB8F0"]][t%4],{g:s,k:r,isl:o}=Px(null,60+t*7,...n),a=new Nt(e||"#6B4EFF"),l="#232845";r.cyl(7.4,7.9,.6,"#EFE7DC",[0,.3,0],{seg:12,flat:!0});let c=wn(512,384,(u,f,m)=>{u.fillStyle="#"+a.clone().multiplyScalar(.25).getHexString(),u.fillRect(0,0,f,m),u.fillStyle="#"+a.getHexString(),He(u,30,30,300,40,12);for(let x=0;x<6;x++)u.globalAlpha=.9-x*.1,u.fillStyle=x%2?"#FFFFFF":"#FFD98A",He(u,30+x%3*24,100+x*42,160+x*97%230,20,8);u.globalAlpha=1}),h=null;if(i==="mobile"){let u=Gl(6,12,c,l);u.position.set(0,7.2,0),s.add(u),h=u}else if(i==="backend")for(let u=0;u<3;u++){let f=(u-1)*4.4;r.rbox(3.6,9-Math.abs(u-1)*1.6,3.4,.2,l,[f,.6+(9-Math.abs(u-1)*1.6)/2,0]);for(let m=0;m<6-Math.abs(u-1);m++){r.box(3.1,.9,.14,"#3C456E",[f,1.8+m*1.35,1.74],{ao:1});for(let x=0;x<3;x++)r.glow(new De(.2,.2,.1),x===1?"#5CF2C8":"#FFD166",{p:[f-1.2+x*.4,1.8+m*1.35,1.86],power:1.4})}}else if(i==="game"){r.rbox(6,11,4.4,.4,a,[0,6.1,-.4]).box(5,3.8,.4,l,[0,8.2,1.8]).box(6,.8,2.6,l,[0,4.9,2.6],{r:[.2,0,0]}).cyl(.13,.13,1.4,"#DCE4F0",[-1.4,5.9,2.8]).ball(.42,"#E5484D",[-1.4,6.7,2.8]),[0,1,2].forEach(f=>r.cyl(.32,.32,.3,["#FFD166","#4CF0B0","#6FE3FF"][f],[.4+f*.85,5.4,2.8]));let u=new Zt(new ve(4.6,3.4),pr(c));u.position.set(0,8.2,2.02),s.add(u)}else{r.rbox(14,9.4,.8,.4,l,[0,8,0]).box(1.4,3,.8,"#8C94B8",[0,2.2,-.3]).rbox(6,.4,3,.15,"#8C94B8",[0,.8,0]).rbox(9,.4,2.8,.15,"#DDE3F2",[0,.85,4.4]);let u=new Zt(new ve(13.2,8.6),pr(c));u.position.set(0,8,.42),s.add(u)}Pn(r,o,12,t+3,(u,f)=>Math.hypot(u,f)<8.6,"round",["#4FA35A","#6CBF63","#8FD161"],{min:9,max:13}),s.add(r.build());let d=Vl();return{group:s,look:7,dist:46,poke(){d.hit()},update(u,f){let m=d.step(f);s.scale.setScalar(1+m*.03),h&&(h.rotation.y=Math.sin(u*.5)*.3+m,h.position.y=7.4+Math.sin(u)*.25)}}}function qh(i){let t=new Yt,e=new Yt;t.add(e);let n=["#FFD166","#FF7FA0","#6FE3FF","#8CF29B","#C79BFF","#FF9E6B","#7FA8FF","#5CF2C8"],s=new Xt;s.glow(new Gn(2.3,1),"#FFE7A8",{power:1.25});let r=s.build();e.add(r),e.add(ge("#FFC46B",20,.75)),e.add(ge("#FF7FA0",42,.25));let o=i.map((c,h)=>{let d=new Yt,u=4.4+h*1.62,f=n[h%8],m=(c.items||[]).length;d.rotation.set(Math.sin(h*1.7)*.32,0,Math.cos(h*2.3)*.32),e.add(d);let x=new Zt(new We(u,.035,5,120).rotateX(Math.PI/2),new Pe({color:f,transparent:!0,opacity:.45,depthWrite:!1}));d.add(x);let g=new Yt;d.add(g);let p=[];for(let S=0;S<m;S++){let b=c.items[S],E=typeof b=="string",F=E?.5:.32,I=new Zt(new Gn(F,1),new ln({color:f,emissive:f,emissiveIntensity:.5,flatShading:!0})),T=S/m*ue;I.position.set(Math.cos(T)*u,0,Math.sin(T)*u),I.add(ge(f,F*6,.5)),g.add(I),p.push(I)}return{o:d,sp:g,line:x,P:p,s:.3/(1+h*.32)*(h%2?-1:1),k:0}}),a=-1,l=0;return{group:t,look:2,dist:44,high:-9,poke(){l=1},highlight(c){a=c},update(c,h){l=Math.max(0,l-h*.4),e.rotation.x=.42+Math.sin(c*.2)*.06,r.rotation.y=c*.3,o.forEach((d,u)=>{d.k=he(d.k,u===a?1:0,we(h*7)),d.sp.rotation.y+=h*d.s*(1+l*14),d.line.material.opacity=(a>=0?.22:.45)+d.k*.75,d.P.forEach(f=>f.scale.setScalar(1+d.k*.9))})}}}function Yh(i){let t=new Yt,e=new Xt,n=i.length,s=[],r=In(e,{r:15.5,depth:17,top:"#7F78B8",edge:"#A9A2DE",rock:"#6A5F96",rock2:"#544A80",deep:"#312A5C",seed:71});e.cyl(11.4,12,.5,"#C9C2EC",[0,.25,0],{seg:48}).cyl(9.4,9.4,.14,"#E3DEFA",[0,.56,0],{seg:48}),e.glow(new We(10.3,.08,6,90),"#FFD27A",{p:[0,.6,0],r:[Math.PI/2,0,0],power:1.3});let o=6.2,a=4.65,l=(n-1)/2,c="#E9DDC9",h="#CDBDA8";Pn(e,r,9,33,(f,m)=>Math.hypot(f,m)<12.4||m>3,"pine",["#5F55AE","#8076CE"],{min:12.4,max:14,s:1.1}),t.add(e.build()),i.forEach((f,m)=>{let x=m-l,g=new Yt,p=new Xt,S=6.4+(n>2&&Math.abs(x)<.6?2.6:0);p.rbox(o+1.5,.85,1.3,.3,c,[0,a/2+.4,0]).rbox(o+1.5,1.25,1.3,.3,c,[0,-a/2-.6,0]).rbox(.9,a+1.6,1.3,.3,c,[-o/2-.35,0,0]).rbox(.9,a+1.6,1.3,.3,c,[o/2+.35,0,0]).rbox(o*.92,a*.92,2,.4,h,[0,0,-1.4]).rbox(o*.6,a*.6,1.6,.4,h,[0,0,-2.8]),p.glow(new Je(.13,8,6),"#5CF2A0",{p:[o/2-.1,-a/2-.6,.68],power:1.8}),g.add(p.build());let b="#"+new Nt(f.color).getHexString(),E=_=>(M,A,C)=>{let D=M.createLinearGradient(0,0,0,C);D.addColorStop(0,"#"+new Nt(f.color).multiplyScalar(.35).getHexString()),D.addColorStop(1,b),M.fillStyle=D,M.fillRect(0,0,A,C),_&&M.drawImage(_,A/2-92,44,184,184),M.fillStyle="#fff",M.textAlign="center";let B=62;do M.font="700 "+B+'px Tektur, "Trebuchet MS", sans-serif',B-=3;while(M.measureText(f.title).width>A-50&&B>20);M.fillText(f.title,A/2,312),M.fillStyle="rgba(0,0,0,.10)";for(let O=0;O<C;O+=6)M.fillRect(0,O,A,2)},F=wn(512,384,E()),I=new Image;I.onload=()=>F.redraw(E(I)),I.src="data:image/svg+xml,"+encodeURIComponent(f.svg);let T=new Zt(new ve(o,a),pr(F));T.position.z=.3,T.userData.dest=m,g.add(T),s.push(T);let y=ge(f.color,15,.34);y.position.z=.6,g.add(y);let v=n>3?6.1:8.4;g.position.set(x*v,S,-1.5+Math.abs(x)*2.4),g.rotation.y=-x*.3,g.userData={y:S,o:m*1.7},g.scale.setScalar(n>3?.72:1),t.add(g)});let d=[];for(let f=0;f<16;f++){let m=ge("#FFD27A",1.5,.7);t.add(m),d.push(m)}let u=-1;return{group:t,look:6.4,dist:46,screens:s,poke(){},hover(f){u=f},target(f,m,x){let g=s[f];g.updateWorldMatrix(!0,!1),x.setFromMatrixPosition(g.matrixWorld),m.set(0,0,1).transformDirection(g.matrixWorld).multiplyScalar(2.2).add(x)},update(f,m){s.forEach((x,g)=>{let p=x.parent,S=p.userData;p.position.y=S.y+Math.sin(f*.8+S.o)*.35;let b=he(p.scale.z,(n>3?.72:1)*(g===u?1.09:1),we(m*9));p.scale.setScalar(b)}),d.forEach((x,g)=>{let p=(f*.07+g/16)%1,S=g*2.4+p*3;x.position.set(Math.cos(S)*(10.3-p*3),.6+p*13,Math.sin(S)*(10.3-p*3)),x.material.opacity=Math.sin(p*Math.PI)*.7})}}}function $h(i){let t=new Yt,e=new Xt,n=[],s="#FFC22E",r="#EE9A16",o=In(e,{r:15.5,depth:18,top:"#7FB7E8",edge:"#B4DBF7",rock:"#6A6AA8",rock2:"#525089",deep:"#2F2B60",seed:87});e.cyl(10.6,11.2,.5,"#D9E6FA",[0,.25,0],{seg:48}),e.rbox(15,7.6,.8,.35,r,[0,4.2,-1.6]).rbox(5.4,2,.8,.35,r,[-4.6,8.2,-1.6]),[["#FFFFFF",13.6,7.7,-.9],["#E9E4F9",13.2,7.3,-.3],["#FFFFFF",13.4,6.9,.3]].forEach(([T,y,v,_],M)=>e.box(y,1.6,.16,T,[M%2?.2:-.1,v,_],{ao:.95}));let a=new ne().makeRotationX(.2).setPosition(0,.5,2.3),l=T=>({...T,m:a});e.rbox(15.4,6.8,.8,.35,s,[0,3.4,0],l()),e.box(1.5,6.7,.2,"#7A4A05",[0,3.4,.38],l({ao:1}));for(let T=0;T<13;T++)e.box(.62,.24,.26,T%2?"#F4F6FC":"#C6CDDF",[T%2?.2:-.2,.5+T*.49,.5],l({ao:1}));e.rbox(1.1,1.1,.5,.18,"#DCE2F0",[0,6.1,.66],l({ao:1})),e.torus(.42,.14,"#F4F6FC",[0,5.1,.86],l({s:[1,1.5,1],ao:1}));let c=(T,y,v,_,M)=>{let A=new ne().compose(new si(T,y,v),new fn().setFromEuler(new an(..._)),new si(1,1,1)),C={m:A,ao:1};e.rbox(3.4,3.4,.34,.14,M,[0,0,0],C).box(1.7,1.1,.42,"#D5DBEA",[.1,1.1,0],C).box(.4,.75,.46,M,[.45,1.1,0],C).box(2.5,1.5,.4,"#FFFBF0",[0,-.8,0],C)};c(-10.4,1.9,4.4,[-.22,.5,.08],"#5B3FE0"),c(-8.4,.75,7.6,[-Math.PI/2,0,.5],"#E5484D"),c(10.6,1.9,4.2,[-.22,-.5,-.06],"#0FA38A"),Pn(e,o,9,41,(T,y)=>Math.hypot(T,y)<12||y>3,"pine",["#3F6FB8","#5C93D6"],{min:12,max:14,s:1.1}),t.add(e.build());let h=i.length,d=h>3?2:1,u=Math.ceil(h/d),f=6.6,m=4.2,x=Math.min(1,3/u);i.forEach((T,y)=>{let v=new Yt,_=new Xt,M=Math.floor(y/u),A=Math.min(u,h-M*u),C=y%u-(A-1)/2;_.rbox(f+.6,m+.6,.5,.24,"#F7F4FF",[0,0,0],{ao:1}).rbox(f+.6,.5,.56,.2,T.color,[0,-m/2-.12,0],{ao:1}),v.add(_.build());let D=K=>(z,k,X)=>{let ct=z.createLinearGradient(0,0,0,X);ct.addColorStop(0,"#"+new Nt(T.color).multiplyScalar(.4).getHexString()),ct.addColorStop(1,T.color),z.fillStyle=ct,z.fillRect(0,0,k,X),K&&z.drawImage(K,k/2-80,34,160,160),z.fillStyle="#fff",z.textAlign="center";let yt=52;do z.font="700 "+yt+'px Tektur, "Trebuchet MS", sans-serif',yt-=2;while(z.measureText(T.title).width>k-40&&yt>18);z.fillText(T.title,k/2,268)},B=wn(512,326,D()),O=new Zt(new ve(f,m),pr(B));O.position.z=.27,O.userData.dest=y,v.add(O),n.push(O),v.userData={x:C*8*x,y:d>1?M?10.6:15.8:12.6,z:.4+Math.abs(C)*1.9,r:-C*.24,o:y*1.7,k:0,hot:0,d:T,tex:B,plain:D},t.add(v)});let g=T=>new Promise(y=>{let v=new Image;v.onload=()=>y(v),v.onerror=()=>y(null),v.src=T});async function p({d:T,tex:y,plain:v}){let _=await g("data:image/svg+xml,"+encodeURIComponent(T.svg));_&&y.redraw(v(_));let M=(await Promise.all(T.pics.map(g))).filter(Boolean);if(!M.length)return;let A=M[0].height>M[0].width*1.3,C=(D,B,O)=>{let K=(z,k,X,ct,yt)=>{let Pt=Math.max(ct/z.width,yt/z.height);D.drawImage(z,0,0,ct/Pt,yt/Pt,k,X,ct,yt)};if(D.fillStyle=T.color,D.fillRect(0,0,B,O),!A)K(M[0],0,0,B,O);else{let z=M.slice(0,3),k=132,X=22,ct=(B-z.length*k-(z.length-1)*X)/2;z.forEach((yt,Pt)=>K(yt,ct+Pt*(k+X),Pt===1?14:30,k,O))}};try{let D=Object.assign(document.createElement("canvas"),{width:512,height:326}),B=D.getContext("2d");C(B,512,326),B.getImageData(0,0,1,1)}catch{return}y.redraw(C)}let S=ge("#FFD27A",26,.4);S.position.set(0,8.6,-.6),t.add(S);let b=[];for(let T=0;T<16;T++){let y=ge("#FFE3A0",1.4,.7);t.add(y),b.push(y)}let E=-1,F=0,I=!1;return{group:t,look:9.2,dist:50,high:1,far:112,tall:23,stay:50,screens:n,poke(){},hover(T){E=T},target(T,y,v){let _=n[T];_.updateWorldMatrix(!0,!1),v.setFromMatrixPosition(_.matrixWorld),y.set(0,0,1).transformDirection(_.matrixWorld).multiplyScalar(2).add(v)},update(T,y,v=0){let _=this.stay;I||(I=!0,n.forEach(M=>p(M.parent.userData))),F=v>_*2.2?0:v<_*1.5?Math.min(1.9,F+y*1.1):F,n.forEach((M,A)=>{let C=M.parent,D=C.userData,B=cn(F-A*.13),O=Math.sin(B*Math.PI)*2.2;D.hot=he(D.hot,A===E?1:0,we(y*9)),C.position.set(D.x*B,he(5,D.y,B)+O+Math.sin(T*.8+D.o)*.28*B,he(-.6,D.z,B)+D.hot*1.4),C.rotation.set(0,D.r*B,(1-B)*.5),C.scale.setScalar(Math.max(.001,he(.35,1,B)*x*(1+D.hot*.1)))}),b.forEach((M,A)=>{let C=(T*.08+A/16)%1,D=A*2.4;M.position.set(Math.cos(D)*(2+C*9),7.5+C*12,.4+Math.sin(D)*(1+C*4)),M.material.opacity=Math.sin(C*Math.PI)*.7})}}}var tn={w:1.12,h:.84,x:0,y:1.3,z:0},Zh=(i,t,e=24)=>new co(new ir(i.map(n=>new L(...n))),e,t,8);function Dx(i,t,e,n){let s=a=>new ao(a.map(([l,c])=>new ut(l,c)),40),r=[t,e,n];i.add(s([[0,.001],[.048,.001],[.053,.004],[.057,.014],[.062,.05],[.0645,.09],[.0655,.121],[.0648,.1245],[.063,.126]]),"#E5484D",{p:r}),i.add(s([[.063,.126],[.0608,.1248],[.0598,.121],[.058,.1]]),"#FFF0DC",{p:r,ao:1}),i.add(Zh([[-.06,.102,0],[-.088,.107,0],[-.107,.092,0],[-.108,.066,0],[-.092,.042,0],[-.058,.032,0]],.0085,28),"#E5484D",{p:r,ao:1});let o=(a,l,c,h,d=0,u=0)=>i.add(new is(a,l,40),h,{p:[t+d,e+c,n+u],r:[-Math.PI/2,0,0],ao:1});o(0,.0605,.1185,"#4A2010"),o(.0515,.0605,.1189,"#F0C48A"),o(.02,.028,.1189,"#C98A50",.006,-.004),[[-.03,.02,.005],[-.022,.028,.0035],[.034,.014,.004]].forEach(([a,l,c])=>o(0,c,.1191,"#FFDDAE",a,l))}function Lx(i,t,e,n,s){let c=new ne().makeRotationY(s).setPosition(t,e,n),h={m:c,ao:1},d=(y,v)=>{let _=Math.min(1,(Math.abs(y/.052)**2.5+Math.abs(v/.084)**2.5)**.4);return .014+(.032-1.1*(v+.02)**2)*(1-_**3)**.5},u=(y,v=1)=>{let _=Math.cos(y),M=Math.sin(y),A=v/(Math.abs(_)**2.5+Math.abs(M)**2.5)**(1/2.5);return[.052*A*_,.084*A*M]},f=16,m=48,x=[],g=[];for(let y=0;y<=f;y++)for(let v=0;v<=m;v++){let[_,M]=u(-v/m*Math.PI*2,Math.sin(y/f*Math.PI/2));x.push(_,d(_,M),M)}for(let y=0;y<f;y++)for(let v=0;v<m;v++){let _=y*(m+1)+v,M=_+m+1;g.push(_,M,M+1,_,M+1,_+1)}let p=new ce;p.setAttribute("position",new $t(x,3)),p.setIndex(g),p.computeVertexNormals(),i.add(p,"#F6EEDF",h);let S=new Qn(Array.from({length:120},(y,v)=>new ut(...u(v/120*Math.PI*2,.985)))),b=new xi(S,{depth:.014,bevelEnabled:!1,curveSegments:1});b.rotateX(Math.PI/2),b.translate(0,.014,0),i.add(b,"#B7A6C9",h);let E=(y,v)=>i.add(Zh(y.map(([_,M])=>[_,d(_,M),M]),v,28),"#4A3F63",h);E(Array.from({length:9},(y,v)=>[0,-.079+v*.0108]),.0014),E(Array.from({length:13},(y,v)=>[-.0505+v*.0505/6,.0075]),.0014);let F=-.034;i.add(new mn(.015,.015,.012,24),"#FF9E6B",{p:[0,d(0,F)-.004,F],r:[0,0,Math.PI/2],m:c,ao:1}),i.add(new Je(.0085,16,10),"#8F79FF",{p:[0,d(0,.044)-5e-4,.044],s:[1,.25,1],r:[.25,0,0],m:c,ao:1});let I=new L(0,.012,-.084+.004).applyMatrix4(c),T=new L(0,.007,-.084-.05).applyMatrix4(c);i.add(Zh([I.toArray(),T.toArray(),[t-.1,e-.004,n-.2],[t-.09,e-.004,n-.29],[t-.13,e-.004,n-.42]],.0038,40),"#CDBDA8",{ao:1})}function Gf(i){let t=new gi;t.background=new Nt("#0B0A1E");let e=Nh(),n=new Xt,s=.78;n.box(9,.1,6,"#3B2B52",[0,-.05,1.4],{ao:1});for(let k=0;k<16;k++)n.box(.02,.012,6,"#2C2040",[-4.2+k*.56,.002,1.4],{ao:1});n.box(9,4.4,.1,"#4A3F7A",[0,2.2,-.95],{ao:.8}).box(9,.16,.14,"#6A5CA0",[0,.08,-.88]),n.box(.1,4.4,6,"#433970",[4.3,2.2,1.4],{ao:.8}).box(.1,4.4,6,"#433970",[-4.4,2.2,1.4],{ao:.8}),n.rbox(3.7,.08,1.35,.03,"#A86B4C",[0,s-.04,.12],{ao:1}),[[-1.7,-.4],[1.7,-.4],[-1.7,.65],[1.7,.65]].forEach(([k,X])=>n.box(.08,s-.06,.08,"#5E3B3A",[k,(s-.06)/2,X])),n.rbox(.62,.56,1,.03,"#8A5540",[1.35,s-.38,.12]).box(.24,.03,.04,"#F2C879",[1.35,s-.26,.64]).box(.24,.03,.04,"#F2C879",[1.35,s-.5,.64]);let r=tn,o="#E9DDC9",a="#CDBDA8",l=-.02,c=r.w+.24,h=r.h+.3;n.rbox(c,.13,.2,.05,o,[0,r.y+r.h/2+.06,l],{ao:1}).rbox(c,.2,.2,.05,o,[0,r.y-r.h/2-.095,l],{ao:1}).rbox(.14,h,.2,.05,o,[-r.w/2-.06,r.y-.03,l],{ao:1}).rbox(.14,h,.2,.05,o,[r.w/2+.06,r.y-.03,l],{ao:1}),n.rbox(c*.94,h*.94,.3,.06,a,[0,r.y-.03,-.24]).rbox(c*.7,h*.7,.34,.1,a,[0,r.y-.05,-.5]),n.rbox(.62,.06,.5,.03,a,[0,s+.03,-.14]),n.cyl(.026,.026,.03,"#8F79FF",[r.w/2-.02,r.y-r.h/2-.1,.085],{r:[Math.PI/2,0,0]}).cyl(.026,.026,.03,"#B9A890",[r.w/2-.12,r.y-r.h/2-.1,.085],{r:[Math.PI/2,0,0]}),n.glow(new Je(.011,8,6),"#5CF2A0",{p:[-r.w/2+.02,r.y-r.h/2-.1,.085],power:2}),n.rbox(.92,.045,.32,.02,"#D9CCB8",[0,s+.025,.46],{ao:1});let d=["#F6EEDF","#8F79FF","#FF9E6B"];for(let k=0;k<4;k++)for(let X=0;X<14;X++)k===3&&X>3&&X<9||n.rbox(.05,.03,.055,.01,k===0&&X===0?d[2]:X===13?d[1]:d[0],[-.41+X*.063+k*.004,s+.06,.36+k*.067]);n.rbox(.3,.03,.055,.01,d[0],[-0,s+.06,.561]),n.rbox(.42,.008,.36,.004,"#2E2657",[.72,s+.005,.46]),Lx(n,.72,s+.009,.45,.42),Dx(n,-.86,s,.42);let u=s;[["#3E7BFA",.05],["#F4C430",.04],["#2BA35B",.055],["#E0457B",.035]].forEach(([k,X],ct)=>{n.box(.34-ct*.02,X,.24,k,[1.32,u+X/2,.02],{r:[0,.2-ct*.12,0],ao:1}).box(.33-ct*.02,X*.7,.236,"#FFF5E2",[1.327,u+X/2,.02],{r:[0,.2-ct*.12,0],ao:1}),u+=X}),n.cyl(.1,.12,.025,"#2E2657",[-1.45,s+.012,-.12]).beam([-1.45,s,-.12],[-1.58,s+.46,-.18],.022,"#2E2657",{round:1}).beam([-1.58,s+.46,-.18],[-1.28,s+.72,-.05],.022,"#2E2657",{round:1}).add(new mn(.05,.13,.16,18,1,!1),"#FF9E6B",{p:[-1.24,s+.68,-.03],r:[0,0,.5]}),n.cyl(.075,.055,.12,"#F6EEDF",[1.34,u+.06,.02]);let f=Se(4);for(let k=0;k<12;k++){let X=f()*6.28;n.cone(.026,.24,k%2?"#3FA36B":"#63C07C",[1.34+Math.cos(X)*.05,u+.2,.02+Math.sin(X)*.05],{r:[Math.sin(X)*.55,0,-Math.cos(X)*.55],seg:5})}let m=-2.55,x=2.15;n.box(1.5,1.66,.08,"#7C6CB8",[m,x,-.9],{ao:1}).box(1.7,.07,.24,"#8E7ECB",[m,x-.86,-.82],{ao:1}),n.rbox(1.8,.05,.26,.02,"#A86B4C",[2.45,1.9,-.76],{ao:1}),["#E5484D","#3E7BFA","#F4C430","#7B5CFF","#2BA35B","#F2762E","#0FA3A3"].forEach((k,X)=>n.box(.075,.34-X%3*.03,.2,k,[1.7+X*.085,2.09-X%3*.015,-.76],{r:[0,0,X===6?-.18:0]})),n.rbox(.3,.2,.14,.03,"#2A2440",[2.62,2.03,-.76]).glow(new ve(.22,.12),"#7FE0C0",{p:[2.62,2.04,-.685]}).cyl(.07,.03,.12,"#F4C430",[3.02,2.1,-.76]).cyl(.05,.06,.04,"#8A5540",[3.02,1.95,-.76]).cyl(.012,.012,.08,"#F4C430",[3.02,2,-.76]),n.rbox(.42,.62,.6,.03,"#1B1838",[-1.3,.32,.14]).glow(new We(.13,.012,8,32),"#8F79FF",{p:[-1.3,.42,.45],power:1.6}).glow(new We(.13,.012,8,32),"#5CF2C8",{p:[-1.3,.17,.45],power:1.6,s:.7}),t.add(n.build({mat:e}));let g=.66,p=new Zt(new ve(1.36,1.52),new Pe({map:wn(512,572,(k,X,ct)=>{let yt=k.createLinearGradient(0,0,0,ct);yt.addColorStop(0,"#0B0B30"),yt.addColorStop(1,"#4A3A8C"),k.fillStyle=yt,k.fillRect(0,0,X,ct);let Pt=Se(8);k.fillStyle="#fff";for(let Dt=0;Dt<70;Dt++)k.globalAlpha=Pt(),k.fillRect(Pt()*X,Pt()*ct*.6,2,2);k.globalAlpha=1,k.fillStyle="#FFF0CF",k.beginPath(),k.arc(370,120,38,0,7),k.fill(),k.fillStyle="#12113C",k.beginPath(),k.arc(354,112,34,0,7),k.fill();for(let Dt=0;Dt<2;Dt++)for(let Jt=0;Jt<9;Jt++){let j=50+Pt()*40,st=90+Pt()*170-Dt*50,Ct=Jt*62-20;k.fillStyle=Dt?"#0D0B2C":"#231C58",k.fillRect(Ct,ct-st,j,st),k.fillStyle="#FFCF7A";for(let Rt=0;Rt<5;Rt++)for(let At=0;At<st/20;At++)Pt()<.24&&k.fillRect(Ct+7+Rt*11,ct-st+9+At*18,5,8)}})}));p.position.set(m,x,-.855),t.add(p);let S=new Xt;S.box(.05,1.52,.05,"#7C6CB8",[m,x,-.84],{ao:1}).box(1.36,.05,.05,"#7C6CB8",[m,x+.1,-.84],{ao:1}),t.add(S.build({mat:e}));let b=new Zt(new ve(.62,.87),new ln({map:wn(384,540,(k,X,ct)=>Oh(k,X,ct,5))}));b.position.set(1.42,2.5,-.89),b.rotation.z=.03,t.add(b),[[-.62,.62,.5,3],[-.72,.7,.9,0],[-.5,.71,.15,5],[1.05,.62,-.4,2]].forEach(([k,X,ct,yt],Pt)=>{let Dt=wo(yt,.15,.21);Dt.scale.z=.15,Dt.position.set(k,s+.004+Pt*.005,X),Dt.rotation.set(-Math.PI/2,0,ct),t.add(Dt)});for(let k=0;k<7;k++){let X=wo(k,.15,.21);X.scale.z=.4,X.position.set(-1.12,s+.008+k*.012,.5),X.rotation.set(Math.PI/2,0,.3+k*.03),t.add(X)}let E=wn(64,64,(k,X,ct)=>{let yt=k.createRadialGradient(X/2,ct/2,4,X/2,ct/2,X/2);yt.addColorStop(0,"rgba(12,4,20,.75)"),yt.addColorStop(.5,"rgba(12,4,20,.45)"),yt.addColorStop(1,"rgba(12,4,20,0)"),k.fillStyle=yt,k.fillRect(0,0,X,ct)});[[-.85,.0015,.44,.24,.2,0],[.72,.0105,.46,.17,.25,.42]].forEach(([k,X,ct,yt,Pt,Dt])=>{let Jt=new Zt(new ve(yt,Pt),new Pe({map:E,transparent:!0,depthWrite:!1}));Jt.rotation.set(-Math.PI/2,0,Dt),Jt.position.set(k,s+X,ct),t.add(Jt)});let F={tP:{value:i},uR:{value:new ut(1,1)},uNear:{value:0},uT:{value:0},uFl:{value:0}},I=new Zt(new ve(r.w,r.h),new be({uniforms:F,vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tP; uniform vec2 uR; uniform float uNear,uT,uFl; varying vec2 vU; void main(){ vec2 s=gl_FragCoord.xy/uR; s.x+=uFl*.03*sin(vU.y*38.+uT*60.)*step(.35,fract(vU.y*3.+uT*5.)); vec3 c=texture2D(tP,s).rgb; float k=1.-uNear; vec2 q=vU-.5; float v=smoothstep(.0,.03,vU.x)*smoothstep(1.,.97,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);
      c*=mix(1.,.9+.1*sin(vU.y*540.),k); c*=mix(1.,(.25+.75*v)*(1.-dot(q,q)*.55),k); c+=vec3(.7,.8,1.)*.07*k*smoothstep(.5,.0,abs(q.x+q.y*.6+.22))*step(.0,q.y+.1); c+=.05*k*smoothstep(.02,0.,abs(fract(vU.y-uT*.09)-.5)); if(uFl>.01){ float n=fract(sin(dot(floor(vU*vec2(150.,112.))+floor(uT*40.),vec2(12.98,78.23)))*43758.5); c=mix(c,vec3(n)*vec3(.75,.85,1.),uFl*.75); } gl_FragColor=vec4(c*1.04,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));I.position.set(r.x,r.y,r.z),t.add(I),t.add(new os("#7C74D8","#3A2450",.95));let T=new fo("#BFE0FF",26,9,1.25,.9,1.6);T.position.set(0,r.y+.1,.12),T.target.position.set(0,.7,2.2),t.add(T,T.target);let y=new as("#A9CCFF",1.7,5,1.6);y.position.set(0,1.5,.75),t.add(y);let v=new as("#FFB27A",2.6,3.2,1.5);v.position.set(-1.16,s+.52,.12),t.add(v);let _=new as("#8F79FF",3,4,1.5);_.position.set(2.7,1.2,.2),t.add(_);let M=ge("#FFB27A",.75,.5);M.position.set(-1.2,s+.6,.02),t.add(M);let A=ge("#8FC4F4",3.6,.22);A.position.set(0,r.y,.14),t.add(A);let C=90,D=new Float32Array(C*3),B=Se(12);for(let k=0;k<C;k++)D[k*3]=(B()-.5)*3.6,D[k*3+1]=.8+B()*1.7,D[k*3+2]=.3+B()*1.8;let O=new ce;O.setAttribute("position",new Re(D,3));let K=new es(O,new er({color:"#BFD8FF",size:.006,transparent:!0,opacity:.45,depthWrite:!1}));t.add(K);let z=[0,1,2].map(()=>{let k=ge("#D8CCFF",.1,.12);return t.add(k),k});return{scene:t,uPortal:F,halo:A,flick(){F.uFl.value=1},update(k,X,ct=0){F.uFl.value=Math.max(0,F.uFl.value-ct*3.2),F.uNear.value=X,F.uT.value=k,A.material.opacity=.22*(1-X),K.position.y=Math.sin(k*.15)*.06,K.rotation.y=Math.sin(k*.05)*.05,z.forEach((yt,Pt)=>{let Dt=(k*.22+Pt/3)%1;yt.position.set(-.86+Math.sin(Dt*5+Pt)*.02,s+.13+Dt*.22,.42),yt.scale.setScalar(.06+Dt*.12),yt.material.opacity=.16*Math.sin(Dt*Math.PI)})}}}var ye=L,Xl=14,ki=150,Jh=class{constructor(t){this.k=t}at(t,e,n){let s=this.k;t=we(t,s[0].t,s[s.length-1].t);let r=0;for(;r<s.length-2&&t>s[r+1].t;)r++;let o=s[r],a=s[r+1],l=a.t-o.t,c=l?(t-o.t)/l:0,h=f=>{let m=s[Math.max(0,f-1)],x=s[Math.min(s.length-1,f+1)];return new ye().subVectors(x[n],m[n]).divideScalar(Math.max(1e-4,x.t-m.t))},d=c*c,u=d*c;return e.set(0,0,0).addScaledVector(o[n],2*u-3*d+1).addScaledVector(h(r),(u-2*d+c)*l).addScaledVector(a[n],-2*u+3*d).addScaledVector(h(r+1),(u-d)*l)}};function Wf(i,t,e){let n=Math.min(innerWidth,innerHeight)<620,s=n||(navigator.hardwareConcurrency||8)<=4&&innerWidth<1100,r=new Ul({canvas:i,antialias:!s||(devicePixelRatio||1)<2,powerPreference:"high-performance"});r.toneMapping=qa,r.toneMappingExposure=.82,r.shadowMap.enabled=!0,r.shadowMap.type=go,s&&(r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0);let o=Math.min(devicePixelRatio||1,s?1.35:1.75),a=1,l=1,c=new gi;c.fog=new Xr("#fff",.002);let h={sun:new po("#fff",3),hemi:new os("#fff","#fff",1)};c.add(h.sun,h.sun.target,h.hemi);let d=h.sun;d.castShadow=!0,d.shadow.mapSize.setScalar(s?512:2048),Object.assign(d.shadow.camera,{left:-23,right:23,top:26,bottom:-20,near:10,far:150}),d.shadow.bias=-6e-4,d.shadow.normalBias=.05,d.shadow.radius=3,Pf(r);let u=()=>a/l<.8,f=new ye(-6,42,300),m=Df(c,{low:s}),x=new Map,g=null,p=[],S=[],b=null,E=null;function*F(Y){let W=To[Y.theme]||To.info,ot=Y.stops.filter(et=>et.kind!=="hero"&&et.kind!=="contact"),pt=ot.length,Z=Math.min(.75,ue*.89/Math.max(1,pt)),gt=Math.PI/2+(ue-(pt-1)*Z)/2,Bt=pt>2?gt:Math.PI/2+Math.PI,Mt={group:new Yt,isles:ot,contactPos:new ye(Math.cos(Bt)*300,74,Math.sin(Bt)*300)},vt=[],Lt=Se(77+pt),N=0,ht=0,ft=0;Mt.group.visible=!1,c.add(Mt.group);for(let et=0;et<pt;et++){let tt=ot[et],bt=Math.PI/2-et*Z,It=new ye(Math.cos(bt)*ki,14+et*3.4+Math.sin(et*2.1)*4,Math.sin(bt)*ki),jt=tt.kind,ie=jt==="skills"?qh(tt.groups||[]):jt==="library"?Wh({},ft++):jt==="gates"?Yh(tt.dests):jt==="archive"?$h(tt.dests):Wl[jt]?Wl[jt]({low:s}):Xh(jt,++ht,tt.color);ie.group.position.copy(It),ie.group.rotation.y=Math.PI/2-bt,ie.group.updateMatrixWorld(!0),Mt.group.add(ie.group);let _n={...jt==="gates"?W.gate:W.kinds&&W.kinds[jt]||W.moods[N++%W.moods.length]};_n.dir=_n.dir.clone().applyAxisAngle(new ye(0,1,0),Math.PI/2-bt),Object.assign(tt,{a:bt,c:It,b:ie,mood:_n});for(let Ve=0;Ve<(s?2:5);Ve++){let Ai=bt+(Lt()-.5)*.5,vn=ki+(Ve<2?16:-30)+(Lt()-.5)*34;vt.push([Math.cos(Ai)*vn,It.y-25-Lt()*8,Math.sin(Ai)*vn,5+Lt()*7])}for(let Ve=0;Ve<2;Ve++){let Ai=bt-(Ve?.34:-.3),vn=ki-34-Lt()*50;vt.push([Math.cos(Ai)*vn,It.y+2+Lt()*24,Math.sin(Ai)*vn,4+Lt()*6])}yield}for(let et=0;et<Math.max(0,7-pt)*(s?1:2);et++){let tt=Math.PI/2-pt*Z-(et+Lt())/(s?7:14)*(ue-pt*Z),bt=ki+(Lt()-.5)*120;vt.push([Math.cos(tt)*bt,2+Lt()*34,Math.sin(tt)*bt,6+Lt()*8])}[[30,24,232,8],[-34,30,214,9],[46,48,190,7],[-52,12,180,10]].forEach(et=>vt.push(et)),Mt.group.add(Lf(vt,3+pt,s)),yield,Mt.group.add(kf(W.pillars,{low:s,avoid:(et,tt)=>Math.abs(et)<80&&tt>200||Math.abs(Math.atan2(Math.sin(Math.atan2(tt,et)-Bt),Math.cos(Math.atan2(tt,et)-Bt)))<.42})),yield,Mt.fly=zf(W.fly,s,ki),Mt.group.add(Mt.fly),Y.stops[0].mood=W.entry;let Et=Y.stops[Y.stops.length-1];return Et.kind==="contact"&&(Et.mood={...W.gate,dir:Mt.contactPos.clone().multiplyScalar(-1).setY(0).normalize().setY(.1).normalize()}),Mt}function I(Y){let W=x.get(Y.id);return W||(W={gen:F(Y)},x.set(Y.id,W)),W}function T(Y){let W=I(Y);if(W.r)return!0;let ot=W.gen.next();return ot.done&&(W.r=ot.value,W.r.group.traverse(pt=>{pt.updateMatrixWorld()})),!!ot.done}function y(Y){if(g!==Y){for(;!T(Y););b&&(b.group.visible=!1),g=Y,b=I(Y).r,b.group.visible=!0,p=Y.stops,S=b.isles,E=b.contactPos,M=null,yt.flick(),O()}}{let Y=new Xt,W=tn.w*Xl,ot=tn.h*Xl;Y.rbox(W+3.4,1.8,2.8,.7,"#E9DDC9",[0,ot/2+.9,0]).rbox(W+3.4,2.8,2.8,.7,"#E9DDC9",[0,-ot/2-1.3,0]).rbox(2,ot+4,2.8,.7,"#E9DDC9",[-W/2-.8,0,0]).rbox(2,ot+4,2.8,.7,"#E9DDC9",[W/2+.8,0,0]).glow(new ve(W,ot),"#5B48B8",{p:[0,0,0],power:.9});let pt=Y.build({glowMat:new Pe({vertexColors:!0,side:Le})});pt.position.copy(f),c.add(pt),c.userData.frame=pt}let v=(Y,W,ot)=>new ye(Y-tn.x,W-tn.y,ot-tn.z).multiplyScalar(Xl).add(f),_,M=null,A=2.75,C=()=>Math.tan((u()?50:42)*Math.PI/360),D={w:1.4,h:1.2};function B(Y){let W=p[0]&&p[0].free;return W?we(l/(2*C()*Math.min(W.w/D.w,W.h/D.h)),2.1,5.2):Y?3.5:2.75}function O(){let Y=[],W=u(),ot=(Z,gt,Bt)=>{let Mt=new ye().subVectors(Bt,gt).normalize();Y.push({t:Z,p:gt,l:gt.clone().addScaledVector(Mt,46)})},pt=A=B(W);ot(0,v(.02,1.5,pt),v(0,1.28,0)),ot(.5,v(0,1.42,pt*.84),v(0,1.3,0)),ot(.78,v(0,1.3,.02),v(0,1.3,-4)),p.forEach((Z,gt)=>{if(Z.kind==="hero")return;if(Z.kind==="contact"){let ft=W&&S[1]?S[1].c.clone().add(new ye(30,26,0)):S.length<3?new ye(0,40,60):new ye(0,36,0);ot(gt,E.clone().multiplyScalar(W?1.12:1),ft),ot(gt+.5,E.clone().multiplyScalar(W?1.18:1.05).add(new ye(0,6,0)),ft);return}let Bt=(ft,Et,et)=>new ye(Math.cos(Z.a+Et)*ft,et,Math.sin(Z.a+Et)*ft),Mt=W?Math.max(Z.b.dist*1.42,Math.min(Z.b.far||84,(Z.b.tall||22)/(2*C()*(Z.free||.5)))):Z.b.dist,vt=7.5+(Z.b.high||0),Lt=Z.c.clone().add(new ye(0,Z.b.look,0));Z.b.stay=Mt;let N=ft=>Z.c.clone().add(Bt(Mt,ft,vt));ot(gt,N(.3),Lt),ot(gt+.25,N(0),Lt),ot(gt+.5,N(-.3),Lt);let ht=p[gt+1];if(ht&&ht.c){let ft=(Z.a+ht.a)/2,Et=Math.max(Z.c.y,ht.c.y)+21;ot(gt+.76,new ye(Math.cos(ft)*(ki+74),Et,Math.sin(ft)*(ki+74)),ht.c.clone().add(new ye(0,4,0)))}else ht&&ot(gt+.74,new ye(Math.cos(Z.a-.25)*250,74,Math.sin(Z.a-.25)*250),new ye(0,30,0))}),_=new Jh(Y)}let K=1,z=!0,k=new Oe(42,1,.5,1600),X=new Oe(42,1,.008,30),ct=new pn(4,4,{type:ni,samples:s?0:2}),yt=Gf(ct.texture),Pt={x:0,y:0},Dt={x:0,y:0,sx:0,sy:0};function Jt(){a=i.clientWidth||innerWidth,l=i.clientHeight||innerHeight,r.setPixelRatio(o),r.setSize(a,l,!1),ct.setSize(Math.round(a*o),Math.round(l*o));for(let Y of[k,X])Y.aspect=a/l,Y.fov=u()?50:42;m.px.value=o*we(l/900,.7,1.4),O()}let j=new ye,st=new ye,Ct=new ye,Rt=new ye(0,0,-1),At=0,Kt=0,Wt=0,U=0,at=0,rt=0,it={};function nt(Y,W){let ot=p[we(Y,0,p.length-1)],pt=p[we(Y+1,0,p.length-1)];Bf(ot.mood,pt.mood,W,h,c)}function _t(Y){Kt+=Y,re.uT.value=Kt;let W=Math.floor(Wt),ot=Wt-W;if(_.at(Wt,j,"p"),_.at(Wt,st,"l"),M){M.u=Math.min(1,M.u+Y/M.time);let It=M.u*M.u*(3-2*M.u);j.lerp(M.p,It),st.lerp(M.l,Math.min(1,It*1.6))}Dt.sx+=(Dt.x-Dt.sx)*Math.min(1,Y*3),Dt.sy+=(Dt.y-Dt.sy)*Math.min(1,Y*3);let pt=Wt<1?1-cn((Wt-.45)/.3):0,Z=j.z>f.z+.02&&Wt<1,gt=Ct.set(0,1,0).cross(Rt).normalize().clone(),Bt=M?0:Wt<1?1.4*(Z?pt:cn((Wt-.8)/.2)):2.2;j.addScaledVector(gt,-Dt.sx*Bt),j.y+=-Dt.sy*Bt*.6,k.position.copy(j),k.up.set(0,1,0),k.lookAt(st),z&&Rt.copy(st).sub(j).normalize();let Mt=st.clone().sub(j).normalize(),vt=Rt.x*Mt.z-Rt.z*Mt.x;Y>0&&(At+=(we(vt/Y*.16,-.16,.16)-At)*Math.min(1,Y*2.5)),Rt.copy(Mt),k.rotateZ(-At);let Lt=p[we(W,0,p.length-1)].shift||{x:0,y:0},N=p[we(W+1,0,p.length-1)].shift||{x:0,y:0},ht=cn((ot-.5)/.5),ft=he(Lt.x,N.x,ht),Et=he(Lt.y,N.y,ht);if(W===0){let It=1-cn((ot-.42)/.24),jt=cn((ot-.82)/.18);ft=Lt.x*It+N.x*jt,Et=Lt.y*It+N.y*jt}(e.center||M)&&(ft=0,Et=0);let et=Y&&!z?Math.min(1,Y*7):1;Pt.x+=(ft-Pt.x)*et,Pt.y+=(Et-Pt.y)*et,z=!1,K+=((e.center&&!u()?1.22:1)-K)*(Y?Math.min(1,Y*4):1),k.zoom=K;for(let It of[k,X])It.setViewOffset(a,l,-Pt.x*a,-Pt.y*l,a,l);k.updateMatrixWorld(),nt(W,cn((ot-.52)/.42));let tt=null,bt=1e9;S.forEach(It=>{let jt=It.c.distanceTo(j);It.d=jt,jt<bt&&(bt=jt,tt=It)}),tt&&(h.sun.target.position.copy(tt.c),h.sun.position.copy(tt.c).addScaledVector(re.uDir.value,75),h.sun.castShadow=bt<120),S.forEach(It=>{(It.d<175||Wt>p.length-1.6&&U%2)&&It.b.update(Kt,Math.min(Y,.05),It.d)}),b.fly.update(Kt),m.follow(k),c.userData.frame.visible=!Z&&j.z<f.z-6||Wt>=1,Z?(rt=cn((Wt-.5)/.24),yt.update(Kt,rt,Y),r.setRenderTarget(ct),r.render(c,k),r.setRenderTarget(null),X.position.copy(k.position).sub(f).divideScalar(Xl).add(new ye(tn.x,tn.y,tn.z)),X.quaternion.copy(k.quaternion),r.getDrawingBufferSize(yt.uPortal.uR.value),r.render(yt.scene,X),e.onScreen&&e.onScreen(xt())):(r.render(c,k),e.onScreen&&e.onScreen(null)),U++,s&&(r.shadowMap.needsUpdate=U%3===0)}let dt=new ye;function xt(){let Y=tn.w/2,W=tn.h/2;return[[-Y,W],[Y,W],[Y,-W],[-Y,-W]].map(([ot,pt])=>(dt.set(tn.x+ot,tn.y+pt,tn.z).project(X),[(dt.x+1)/2*a,(1-dt.y)/2*l]))}let Ht=0,Vt=0,P=0,w=!1,V=0;function J(Y){Ht=requestAnimationFrame(J);let W=we((Y-Vt)/1e3||.016,0,.1);Vt=Y,!w&&(U>40&&(at=he(at||W,W,.05),at>1/34?V++:V=Math.max(0,V-1),V>50&&o>.75&&(o=Math.max(.75,o*.82),V=0,at=0,Jt())),Wt=e.still?P:he(Wt,P,1-Math.exp(-W*5.5)),_t(e.still?1e-4:W),e.onFrame&&e.onFrame(Wt))}let lt=new mo,Q=(Y,W)=>{if(Wt<.9||M)return null;lt.setFromCamera(new ut(Y/a*2-1,1-W/l*2),k);let ot=S.find(Z=>Z.b.screens&&Z.d<Math.max(90,Z.b.stay*1.15));if(ot){let Z=lt.intersectObjects(ot.b.screens,!1)[0];return ot.b.hover(Z?Z.object.userData.dest:-1),Z?{gate:ot,dest:Z.object.userData.dest}:null}return S.find(Z=>Z.d<90&&lt.ray.distanceToPoint(Z.c.clone().add(new ye(0,6,0)))<14)||null};return y(t),Jt(),{setRoute:y,advance:T,get deskWidth(){return tn.w*l/(2*C()*A)},get route(){return g},dive(Y,W){let ot=S.find(Z=>Z.b.screens);if(!ot)return;let pt={p:new ye,l:new ye,u:0,time:W/1e3};ot.b.target(Y,pt.p,pt.l),M=pt},resize:Jt,get p(){return Wt},setTarget(Y){P=Y},get camera(){return k},get shift(){return Pt},get diving(){return!!M},snap(Y){P=Wt=Y,M=null,At=0,z=!0},start(){Ht||(Vt=performance.now(),Ht=requestAnimationFrame(J))},stop(){cancelAnimationFrame(Ht),Ht=0},pause(Y){w=Y},pointer(Y,W){Dt.x=Y,Dt.y=W},hit:Q,poke(Y){Y.b.poke()},get stops(){return p},renderer:r,game:()=>{let Y=S.find(W=>W.b.game);return Y&&Y.b.game},point(Y){let W=S.find(ot=>ot.b.screens);W&&W.b.hover(Y)},highlight(Y){let W=S.find(ot=>ot.b.highlight);W&&W.b.highlight(Y)},frame(Y,W,ot=0){Wt=P=Y,At=0;for(let pt=0;pt<ot;pt++)Kt+=.05,S.forEach(Z=>Z.b.update(Kt,.05));return W!=null&&(Kt=W),_.at(Wt,j,"p"),_.at(Wt,st,"l"),Rt.copy(st).sub(j).normalize(),Dt.sx=Dt.sy=0,_t(0),r.info.render}}}var zi=i=>440*Math.pow(2,(i-69)/12),ql={room:{gain:.85,bar:9,chords:[[41,57,60,64],[45,55,60,64],[38,57,60,65],[43,55,58,62]],pad:["triangle",520,.075],air:["lowpass",190,.16,.1],notes:[69,72,76,77,81],pluck:["sine",1.5,.42,.05,2.6,2200]},arcade:{gain:2.1,bar:5.2,chords:[[45,52,60,64],[41,53,57,60],[48,55,60,64],[43,55,59,62]],pad:["sawtooth",480,.042],air:["bandpass",900,.008,.4],notes:[0,1,2,3,2,1],up:24,pluck:["square",.325,.86,.017,.3,1500],run:!0},circuit:{gain:1.05,bar:8,chords:[[38,57,62,64],[43,57,62,66],[35,54,61,66],[40,55,59,66]],pad:["triangle",760,.066],air:["bandpass",2600,.01,.25],notes:[74,78,81,83,86,90],pluck:["sine",.5,.46,.034,.75,5200]},breeze:{gain:1.2,bar:6.4,chords:[[48,55,64,67],[45,52,60,67],[41,57,60,65],[43,55,62,65]],pad:["triangle",900,.056],air:["lowpass",520,.06,.7],notes:[72,74,76,79,81,84],pluck:["marimba",.4,.5,.05,.7,4200]},polar:{gain:.95,bar:10,chords:[[36,55,60,63],[44,56,60,63],[41,56,60,65],[43,55,58,62]],pad:["triangle",640,.07],air:["bandpass",1300,.02,.6],notes:[75,79,82,84,87],pluck:["sine",1,.36,.04,2.8,4e3]},sunset:{gain:1.9,bar:7,chords:[[43,55,59,66],[40,55,59,62],[48,55,59,64],[38,54,57,60]],pad:["sawtooth",420,.045],air:["lowpass",420,.05,.5],notes:[71,74,76,78,81],pluck:["marimba",.7,.45,.045,1.1,3e3]},info:{gain:.95,bar:11,chords:[[36,55,62,64],[41,57,60,67],[33,52,59,64],[43,55,60,62]],pad:["triangle",600,.072],air:["lowpass",300,.06,.4],notes:[76,79,83,84,88],pluck:["sine",1.1,.34,.036,3.2,5e3]}};function Ux(i,t){let e=i.createBuffer(1,t*i.sampleRate,i.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return e}function Bx(i){let t=Math.floor(i.sampleRate*2.6),e=i.createBuffer(2,t,i.sampleRate);for(let n=0;n<2;n++){let s=e.getChannelData(n);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/t,3.2)}return e}function Nx(i){let t=i.createGain(),e=i.createDynamicsCompressor(),n=i.createGain(),s=i.createGain(),r=i.createGain(),o=i.createConvolver(),a=i.createGain();return e.threshold.value=-14,e.ratio.value=8,e.release.value=.2,o.buffer=Bx(i),a.gain.value=.5,n.gain.value=.4,r.gain.value=1,n.connect(t),r.connect(t),s.gain.value=.4,s.connect(o),o.connect(a),a.connect(t),t.connect(e),e.connect(i.destination),{ctx:i,master:t,music:n,fx:r,hall:o,send:s,noise:Ux(i,4)}}function qn(i,t,e,n,s,r,o,a,l={}){let{ctx:c}=i,h=c.createGain(),d=c.createOscillator(),u=s+o+a,f=d;if(d.type=e,d.frequency.setValueAtTime(n,s),l.to&&d.frequency.exponentialRampToValueAtTime(l.to,s+(l.glide||o+a)),l.detune&&(d.detune.value=l.detune),l.cut){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=l.cut,d.connect(m),f=m}if(h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(r,s+o),l.hold&&h.gain.setValueAtTime(r,s+o+l.hold),h.gain.exponentialRampToValueAtTime(1e-4,u+(l.hold||0)),f.connect(h),h.connect(t),l.hall){let m=c.createGain();m.gain.value=l.hall,h.connect(m),m.connect(l.bus||i.hall)}d.start(s),d.stop(u+(l.hold||0)+.05)}function Kh(i,t,e,n,s,r,o,a,l,c){let{ctx:h}=i,d=h.createBufferSource(),u=h.createBiquadFilter(),f=h.createGain();d.buffer=i.noise,d.loop=!0,u.type=e,u.Q.value=s,u.frequency.setValueAtTime(n,r),c&&c.forEach(([m,x])=>u.frequency.exponentialRampToValueAtTime(m,r+x)),f.gain.setValueAtTime(1e-4,r),f.gain.exponentialRampToValueAtTime(o,r+a),f.gain.exponentialRampToValueAtTime(1e-4,r+a+l),d.connect(u),u.connect(f),f.connect(t),d.start(r,Math.random()*2),d.stop(r+a+l+.05)}var Yl=class{constructor(t,e,n,s){let{ctx:r}=t,o=this.T=ql[e]||ql.info;this.mx=t,this.nextBar=this.nextStep=n+.05,this.bar=0,this.step=0,this.out=r.createGain(),this.out.connect(t.music),this.echo=r.createGain(),this.echo.connect(t.send),[this.out,this.echo].forEach(g=>{g.gain.setValueAtTime(0,n),g.gain.linearRampToValueAtTime(o.gain,n+s)});let[a,l,c,h]=o.air,d=this.air=r.createBufferSource(),u=r.createBiquadFilter(),f=r.createGain(),m=this.lfo=r.createOscillator(),x=r.createGain();d.buffer=t.noise,d.loop=!0,u.type=a,u.frequency.value=l,u.Q.value=.6,f.gain.value=c,m.frequency.value=.09,x.gain.value=c*h*.8,m.connect(x),x.connect(f.gain),d.connect(u),u.connect(f),f.connect(this.out),d.start(n),m.start(n)}schedule(t){let{mx:e,T:n}=this,s=e.ctx.currentTime;for(this.nextBar<s-1&&(this.nextBar=s+.05),this.nextStep<s-1&&(this.nextStep=s+.05);this.nextBar<t;){let r=n.chords[this.bar%n.chords.length],[o,a,l]=n.pad;this.chord=r,r.forEach((c,h)=>[-5,5].forEach(d=>qn(e,this.out,o,zi(c),this.nextBar,l*(h?.62:.8),n.bar*.34,n.bar*.5,{hold:n.bar*.4,detune:d+h,cut:a,hall:.35,bus:this.echo}))),this.bar++,this.nextBar+=n.bar}for(;this.nextStep<t;){let[r,o,a,l,c,h]=n.pluck,d=this.step++,u=this.nextStep;if(this.nextStep+=o,Math.random()>a)continue;let f=n.run?(this.chord||n.chords[0])[n.notes[d%n.notes.length]]+(n.up||0)-(n.notes[d%n.notes.length]===0?-12:0):n.notes[Math.floor(Math.random()*n.notes.length)],m=l*(.6+Math.random()*.4);r==="marimba"?(qn(e,this.out,"sine",zi(f),u,m,.006,c,{hall:.5,bus:this.echo}),qn(e,this.out,"sine",zi(f)*3.93,u,m*.25,.004,c*.22)):qn(e,this.out,r,zi(f),u,m,r==="sine"?.02:.008,c,{cut:h,hall:.6,bus:this.echo})}}stop(t,e){[this.out.gain,this.echo.gain].forEach(n=>{let s=n.value;n.cancelScheduledValues(t),n.setValueAtTime(s,t),n.linearRampToValueAtTime(0,t+e)}),this.air.stop(t+e+.1),this.lfo.stop(t+e+.1),setTimeout(()=>{this.out.disconnect(),this.echo.disconnect()},(e+.4)*1e3)}},Ox={dive(i,t){Kh(i,i.fx,"bandpass",180,.9,t,.5,.62,.95,[[2600,.68],[260,1.55]]),qn(i,i.fx,"sine",210,t,.2,.3,1.1,{to:44}),[76,83,88].forEach((e,n)=>qn(i,i.fx,"sine",zi(e),t+.66+n*.07,.035,.02,1.3,{hall:.9}))},flip(i,t){Kh(i,i.fx,"bandpass",1500,.8,t,.2,.05,.11,[[4200,.12]]),Kh(i,i.fx,"highpass",2600,.5,t+.15,.17,.004,.05),qn(i,i.fx,"triangle",230,t+.15,.07,.004,.07,{to:120})},poke(i,t,e){let n=e&&e.length>2?e:[72,76,79];qn(i,i.fx,"sine",150,t,.16,.006,.18,{to:70}),[0,1,2].forEach(s=>qn(i,i.fx,"triangle",zi(n[s]),t+s*.065,.085,.006,.5,{cut:3600,hall:.6}))},gold(i,t){[[83,0,.07],[90,.07,.34]].forEach(([e,n,s])=>{qn(i,i.fx,"square",zi(e),t+n,.085,.004,s,{cut:4200}),qn(i,i.fx,"sine",zi(e)*2,t+n,.07,.004,s*1.3,{hall:.4})})}},Xf="portfolio-sound",jh=2.4;function qf(i){let t=!1,e=null,n=null,s="room",r=0,o=!1;try{t=localStorage.getItem(Xf)==="on"}catch{}let a=()=>{i.setAttribute("aria-pressed",t?"true":"false"),i.title=t?"Sound is on":"Sound is off"},l=(m,x)=>{let g=e.master.gain,p=e.ctx.currentTime;g.cancelScheduledValues(p),g.setValueAtTime(g.value,p),g.linearRampToValueAtTime(m,p+x)},c=()=>{n&&e.ctx.state==="running"&&n.schedule(e.ctx.currentTime+1.4)},h=()=>t&&!document.hidden,d=0;function u(){if(!h())return;if(clearTimeout(d),!e){let x=window.AudioContext||window.webkitAudioContext;if(!x)return;e=Nx(new x),e.master.gain.value=0}let m=()=>{h()&&(n||(n=new Yl(e,s,e.ctx.currentTime,jh)),clearInterval(r),r=setInterval(c,300),c(),l(o?0:1,.5))};e.ctx.resume().then(m,()=>{})}function f(){clearInterval(r),e&&(l(0,.12),clearTimeout(d),d=setTimeout(()=>{h()||e.ctx.suspend()},160))}return i.addEventListener("click",()=>{t=!t;try{localStorage.setItem(Xf,t?"on":"off")}catch{}a(),t?u():f()}),document.addEventListener("visibilitychange",()=>document.hidden?f():u()),addEventListener("pagehide",f),addEventListener("pageshow",()=>{e&&u()}),["pointerdown","touchend","click","keydown"].forEach(m=>addEventListener(m,x=>{t&&!(x.target.closest&&x.target.closest(".sound"))&&!(e&&e.ctx.state==="running")&&u()},{passive:!0})),a(),{get on(){return t},get state(){return e?e.ctx.state:"none"},get track(){return n?s:null},get mixer(){return e},scene(m){if(ql[m]||(m="info"),m===s||(s=m,!n))return;let x=e.ctx.currentTime;n.stop(x,jh),n=new Yl(e,m,x,jh),c()},play(m){if(!h()||!e||e.ctx.state!=="running"||o)return;let x=ql[s];Ox[m](e,e.ctx.currentTime+.01,x.run?null:x.notes)},hush(m){o=m,e&&h()&&l(m?0:1,.4)}}}var en={github:'<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',mail:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',phone:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z"/></svg>',play:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/></svg>',link:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>',download:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',pin:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',sun:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',moon:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>'};en.home='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 11.500 12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-6h4v6"/></svg>';en.flip='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14.5-2.5L20 8M20 4v4h-4M20 15a8 8 0 0 1-14.5 2.5L4 16M4 20v-4h4"/></svg>';en.image='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m4 17 5-5 4 4 2.500-2.500L20 17"/><circle cx="15.500" cy="9.500" r="1.400"/></svg>';en.pad='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 7h9a5 5 0 0 1 4.900 4l.9 4.500a2.500 2.500 0 0 1-4.400 2L16 15H8l-1.900 2.500a2.500 2.500 0 0 1-4.400-2L2.600 11a5 5 0 0 1 4.900-4ZM8 9.500v3M6.500 11h3M15.500 11h.01M17.500 11h.01"/></svg>';var qe=i=>`<svg viewBox="0 0 32 32" aria-hidden="true">${i}</svg>`,Dn={archive:qe('<path d="M4 9.500A2.500 2.500 0 0 1 6.500 7H12l3 3.500h10.500A2.500 2.500 0 0 1 28 13v11a2.500 2.500 0 0 1-2.500 2.500h-19A2.500 2.500 0 0 1 4 24z"/><path d="M21 10.500v2.200M21 15v2.200M19.500 19.500h3v3h-3z"/>'),skills:qe('<path d="M10.500 19.500a7 7 0 1 1 9.500 1.500"/><path d="M10 14.500c-4 3-6 6-5.200 7.400 1.300 2.200 8.300.6 14.200-3s9.500-8.200 8.200-10.300c-.8-1.300-3.200-1.300-6.200-.2"/>'),about:qe('<circle cx="16" cy="10.500" r="5.500"/><path d="M5 27.500c1-6.500 5.500-9.500 11-9.500s10 3 11 9.500"/>'),contact:qe('<rect x="4" y="7" width="24" height="18" rx="3"/><path d="m5 9 11 9 11-9"/>'),section:qe('<path d="M7 4.500h18v23H7zM11.500 11h9M11.500 16h9M11.500 21h5"/>'),room:qe('<path d="M4.500 15 16 5l11.500 10M8 12.500V27h16V12.500M13 27v-8h6v8"/>'),tower:qe('<path d="M5 27h22M8 27v-6h6v-6h6V9h5v18M22 9V4l4 1.500L22 7"/>'),battle:qe('<rect x="4.500" y="9" width="11" height="16" rx="2" transform="rotate(-14 10 17)"/><rect x="16.500" y="9" width="11" height="16" rx="2" transform="rotate(14 22 17)"/><rect x="10.500" y="6" width="11" height="16" rx="2" fill="var(--c)"/><path d="m16 10.500 2.500 3.500-2.500 3.500-2.500-3.500z"/>'),cinema:qe('<rect x="4.500" y="12" width="23" height="14" rx="2"/><path d="m4.500 12 22-6M11 10.200l2.500-4M17.500 8.500 20 4.600M13.500 16.500v5l4.500-2.500z"/>'),hardware:qe('<rect x="9" y="9" width="14" height="14" rx="2"/><rect x="13" y="13" width="6" height="6"/><path d="M12 9V5M16 9V5M20 9V5M12 27v-4M16 27v-4M20 27v-4M9 12H5M9 16H5M9 20H5M27 12h-4M27 16h-4M27 20h-4"/>'),platformer:qe('<path d="M3.500 27h25M3.500 14h9M19.500 14h9M12.500 6v21M19.500 6v21M12.500 9.500h7M12.500 14h7M12.500 18.500h7M12.500 23h7"/>'),gym:qe('<path d="M11 16h10M8 9.500v13M11 7.500v17M24 9.500v13M21 7.500v17M5 13v6M27 13v6"/>'),mobile:qe('<rect x="9.500" y="4" width="13" height="24" rx="3"/><path d="M14.500 24.500h3"/>'),web:qe('<rect x="4" y="6" width="24" height="20" rx="2.500"/><path d="M4 12h24"/>'),desktop:qe('<rect x="4" y="5" width="24" height="16" rx="2"/><path d="M11 27h10M16 21v6"/>'),backend:qe('<ellipse cx="16" cy="8" rx="10" ry="3.500"/><path d="M6 8v16c0 2 4.500 3.500 10 3.500S26 26 26 24V8M6 16c0 2 4.500 3.500 10 3.500S26 18 26 16"/>'),game:qe('<path d="M10 10h12a6 6 0 0 1 6 6l1 6a3.200 3.200 0 0 1-6 1.500L21 20H11l-2 3.500A3.200 3.200 0 0 1 3 22l1-6a6 6 0 0 1 6-6ZM11 13v4M9 15h4M21 15h.01"/>')},xs=(i,t)=>(t||document).querySelector(i),oe=i=>Array.isArray(i)?i:i?[i]:[],wt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Yn=i=>{let t=String(i??"").trim();return/^(javascript|data|vbscript):/i.test(t)?"#":t},Yf=i=>/^https?:\/\//i.test(i),hn=i=>wt(i).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(t,e,n)=>{let s=Yn(n);return`<a href="${s}"${Yf(s)?' target="_blank" rel="noopener"':""}>${e}</a>`}),Ao=i=>String(i||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"item",mr=i=>oe(i.category),kx=i=>/github\.com/i.test(i)?en.github:/^mailto:/i.test(i)?en.mail:/\.(pdf|docx?)$/i.test(i)?en.download:en.link,$f=i=>Yf(i)?' target="_blank" rel="noopener"':"",Qh=(i,t,e,n="")=>`<a class="btn ${n}" href="${wt(Yn(i))}"${$f(Yn(i))}>${e||kx(i)}<span>${wt(t)}</span></a>`;function Zf(i,t){let e="";return oe(i.resumes).forEach(n=>{n&&n.file&&(e+=`<a class="btn btn--main" href="${wt(Yn(n.file))}" download>${en.download}<span>${wt(n.label||"Download CV")}</span></a>`)}),t&&i.email&&(e+=Qh("mailto:"+i.email,"Email me",en.mail,e?"":"btn--main")),oe(i.links).forEach(n=>{n&&n.url&&(e+=Qh(n.url,n.label||n.url))}),e}var Jf=(i,t)=>`<a class="${t}" href="#${wt(i.id)}" data-world="${wt(i.id)}" style="--c:${wt(i.color)}"><span class="${t}__tile">${Dn[i.icon]||Dn.desktop}</span><span class="${t}__name">${wt(i.title)}</span></a>`,zx=(i,t)=>`<a class="${t} ${t}--small${i.icon==="archive"?` ${t}--zip`:""}" href="#${wt(i.id)}"><span class="${t}__tile">${Dn[i.icon]}</span><span class="${t}__name">${wt(i.nav)}</span></a>`,Hx=(i,t)=>{let e=t.map(n=>zx(n,"dicon"));return`<div class="desk" id="desk"><nav class="desk__icons" style="--n:${i.length<5?i.length:Math.ceil(i.length/2)}" aria-label="Worlds">${i.map(n=>Jf(n,"dicon")).join("")}</nav><nav class="desk__icons desk__icons--small" style="--n:${e.length<5?e.length:Math.ceil(e.length/2)}" aria-label="Sections">${e.join("")}</nav><p class="desk__bar" aria-hidden="true"><time id="desk-time"></time></p></div>`},gr=()=>`<a class="btn btn--room" href="#top">${en.home}<span>Back to the room</span></a>`,Kf=(i,t)=>`<div class="panel panel--gates"><h2>${i.length>1?"Next worlds":"Next world"}</h2><div class="gates">${i.map(e=>Jf(e,"gate")).join("")}</div><nav class="btns" aria-label="Sections">${t.map(e=>`<a class="btn" href="#${wt(e.id)}"><span class="btn__icon">${Dn[e.icon]}</span><span>${wt(e.nav)}</span></a>`).join("")}</nav>${gr()}</div>`,$l=(i,t)=>(Dn[i]||Dn.desktop).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="368" height="368" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ').replace("var(--c)",t);function jf(i,t,e){return`<div class="shade" aria-hidden="true"></div><div class="hero"><h1 class="hero__name">${String(i.name||"").split(" ").map(s=>`<span>${wt(s)}</span>`).join(" ")}</h1>${i.role?`<p class="hero__role">${wt(i.role)}</p>`:""}${i.headline?`<p class="hero__line">${hn(i.headline)}</p>`:""}<div class="btns">${Zf(i,!0)}</div></div>${t.length?Hx(t,e):""}<p class="cue" aria-hidden="true"><span class="cue__w"></span><span>${t.length>1?"Choose a world on the screen or scroll to enter":"Scroll to enter"} <b id="cue-world"></b></span></p>`}function Vx(i){let t=oe(i&&i.items).filter(e=>e&&e.value!=null&&e.value!=="");return t.length?`<div class="stats"><ul aria-label="Project statistics">${t.map(e=>`<li><b>${wt(e.value)}</b> <span>${wt(e.label||"")}</span></li>`).join("")}</ul>${i.note?`<p>${hn(i.note)}</p>`:""}</div>`:""}var Qf={},tu=i=>typeof i=="string"?i:i&&i.src||"";function tp(i,t){let e=i.id||Ao(i.title),n=mr(i),s=(t[n[0]]||{}).color||"#6B4EFF",r=[];i.cover&&r.push({src:i.cover,caption:i.coverCaption||i.title}),oe(i.gallery).forEach(u=>{tu(u)&&r.push({src:tu(u),caption:u.caption||""})}),Qf[e]={title:i.title,imgs:r};let o=[i.role,i.team,i.period].filter(Boolean),a=oe(i.highlights),l=oe(i.tech),c=oe(i.teamTech),h=a.length||c.length||i.note,d="";return i.world==="platformer"&&(d+=`<button class="btn btn--main gl-only" type="button" data-play>${en.pad}<span>Play a mini-level</span></button>`),oe(i.demos).forEach(u=>{u&&u.url&&(d+=`<button class="btn btn--demo" type="button" data-label="${wt(u.label||"")}" data-video="${wt(Yn(u.url))}" data-title="${wt(i.title+": "+(u.label||"Demo"))}">${en.play}<span>${wt(u.label||"Watch demo")}</span></button>`)}),r.length&&(d+=`<button class="btn" type="button" data-gallery="${wt(e)}" data-index="0">${en.image}<span>Screenshots</span></button>`),oe(i.links).forEach(u=>{u&&u.url&&(d+=Qh(u.url,u.label||"Link"))}),`<article class="pcard" style="--c:${wt(s)}"><div class="pcard__in">
    <div class="pcard__side pcard__front"><header class="pcard__head"><h2>${wt(i.title)}</h2></header><div class="pcard__body"><div class="pcard__scroll">
      <p class="pcard__type"><span>${wt(n.map(u=>(t[u]||{}).label||u).join(" / "))}</span>${i.status?`<strong>${wt(i.status)}</strong>`:""}</p>
      ${i.cover?`<button class="pcard__cover" type="button" data-gallery="${wt(e)}" data-index="0" aria-label="Open images of ${wt(i.title)}"><img src="${wt(Yn(i.cover))}" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>`:""}
      ${i.summary?`<p class="pcard__text">${hn(i.summary)}</p>`:""}${o.length?`<p class="pcard__facts">${o.map(wt).join("<br>")}</p>`:""}${Vx(i.stats)}
      ${l.length?`<ul class="chips" aria-label="Technologies">${l.map(u=>`<li data-tech="${wt(u)}">${wt(u)}</li>`).join("")}</ul>`:""}</div><div class="btns">${d}</div></div>${h?`<button class="flip" type="button" data-flip>${en.flip}What I built</button>`:""}</div>
    <div class="pcard__side pcard__back"><header class="pcard__head"><h3>What I built</h3></header><div class="pcard__body" tabindex="-1">
      ${i.subtitle?`<p class="pcard__sub">${hn(i.subtitle)}</p>`:""}${a.length?`<ul class="hl">${a.map(u=>`<li>${hn(u)}</li>`).join("")}</ul>`:""}${i.note?`<p class="pcard__note">${hn(i.note)}</p>`:""}
      ${c.length?`<p class="pcard__note">Built by the rest of the team</p><ul class="chips chips--soft">${c.map(u=>`<li>${wt(u)}</li>`).join("")}</ul>`:""}</div>
      <button class="flip" type="button" data-flip>${en.flip}Turn back</button></div></div></article>`}var ep=i=>`<div class="panel"><h2>Skills</h2><dl class="skills">${i.map((t,e)=>`<div data-group="${e}"><dt>${wt(t.group)}</dt><dd>${oe(t.items).map(n=>typeof n=="string"?`<b>${wt(n)}</b>`:`<span>${wt(n.name)}${n.level?` <i>${wt(n.level)}</i>`:""}</span>`).join(", ")}</dd></div>`).join("")}</dl>${gr()}</div>`,np=(i,t)=>`<div class="panel"><h2>About</h2>${oe(i.about).map(e=>`<p>${hn(e)}</p>`).join("")}${oe(t.education).length?`<h3>Education</h3>${oe(t.education).map(e=>`<p>${[e.degree&&`<strong>${hn(e.degree)}</strong>`,hn(e.place||""),hn(e.period||""),hn(e.text||"")].filter(Boolean).join("<br>")}</p>`).join("")}`:""}${oe(t.languages).length?`<h3>Languages</h3><dl class="langs">${oe(t.languages).map(e=>`<div><dt>${wt(e.name)}</dt><dd>${wt(e.level)}</dd></div>`).join("")}</dl>`:""}${gr()}</div>`;function ip(i){let t=oe(i.items).map(e=>typeof e=="string"?i.type==="text"?{text:e}:{title:e}:e);return`<div class="panel"><h2>${wt(i.title||"")}</h2>${i.intro?`<p>${hn(i.intro)}</p>`:""}<div class="items">${t.map(e=>`<div class="item">${e.image?`<img src="${wt(Yn(e.image))}" alt="${wt(e.title||"")}" loading="lazy">`:""}${e.title?`<h3>${hn(e.title)}</h3>`:""}${e.subtitle||e.date?`<p class="item__meta">${[e.subtitle,e.date].filter(Boolean).map(hn).join(", ")}</p>`:""}${e.text?`<p>${hn(e.text)}</p>`:""}${oe(e.tags).length?`<ul class="chips">${oe(e.tags).map(n=>`<li>${wt(n)}</li>`).join("")}</ul>`:""}${e.link?`<a href="${wt(Yn(e.link))}"${$f(Yn(e.link))}>${wt(e.linkLabel||"Open")}</a>`:""}</div>`).join("")}</div>${gr()}</div>`}var sp=i=>`<div class="panel panel--contact"><h2>Contact</h2>${i.email?`<a class="mail" href="mailto:${wt(i.email)}">${wt(i.email)}</a>`:""}${i.phone?`<p><a href="tel:${wt(String(i.phone).replace(/[^+\d]/g,""))}">${wt(i.phone)}</a></p>`:""}${i.location?`<p>${wt(i.location)}</p>`:""}<div class="btns">${Zf(i,!1)}</div>${gr()}</div>`;function Gx(i){i=String(i);let t=i.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);return t?"https://drive.google.com/file/d/"+t[1]+"/preview":(t=i.match(/(?:youtube\.com\/watch\?[^#]*v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/i),t?"https://www.youtube-nocookie.com/embed/"+t[1]:(t=i.match(/vimeo\.com\/(\d+)/i),t?"https://player.vimeo.com/video/"+t[1]:null))}var Wx=i=>/drive\.google/i.test(i)?"Google Drive":/youtu/i.test(i)?"YouTube":/vimeo/i.test(i)?"Vimeo":"the original site",eu=i=>[i.cover,...oe(i.gallery).map(tu)].filter(Boolean).slice(0,3).map(Yn),rp=i=>`<div class="panel panel--files"><div class="files__bar"><span class="files__icon" aria-hidden="true">${Dn.archive}</span><h2>Projects.zip</h2>${gr()}</div><div class="files">${i.map(({p:t,id:e,color:n,icon:s,worlds:r},o)=>`<a class="file" href="#${wt(e)}" data-file="${o}" style="--c:${wt(n)}"><span class="file__pic" aria-hidden="true"><span class="file__icon">${s}</span>${eu(t).map(a=>`<img src="${wt(a)}" alt="" loading="lazy">`).join("")}</span><span class="file__text"><strong>${wt(t.title)}</strong><span class="file__worlds">${r.map(a=>`<span style="--w:${wt(a.color)}">${wt(a.title)}</span>`).join("")}</span></span></a>`).join("")}</div></div>`;function op(i,t){let e=xs("#viewer"),n=xs("#viewer-stage"),s=xs("#viewer-title"),r=xs("#viewer-caption"),o=xs("#viewer-prev"),a=xs("#viewer-next"),l=null,c=null,h=()=>{e.open||(c=document.activeElement,e.showModal(),t(!0))},d=()=>{n.innerHTML="",l=null,e.open&&e.close(),t(!1),c&&c.focus({preventScroll:!0})},u=(f,m)=>{let x=Qf[f];if(!x||!x.imgs.length)return;m=(m+x.imgs.length)%x.imgs.length,l={id:f,i:m};let g=document.createElement("img");g.alt=x.imgs[m].caption||"",g.onerror=()=>{n.innerHTML=`<p class="viewer__missing">Image not found: ${wt(x.imgs[m].src)}. Check the file name and path in data/content.js.</p>`},g.src=Yn(x.imgs[m].src),n.replaceChildren(g),s.textContent=x.title,r.textContent=(x.imgs[m].caption?x.imgs[m].caption+"  ":"")+(x.imgs.length>1?`(${m+1} of ${x.imgs.length})`:""),o.hidden=a.hidden=x.imgs.length<2};document.addEventListener("click",f=>{let m=f.target.closest("[data-video]"),x=f.target.closest("[data-gallery]");if(m){let g=m.dataset.video,p=Gx(g);if(!p){window.open(g,"_blank","noopener");return}l=null,s.textContent=m.dataset.title||"Demo",n.innerHTML=`<iframe class="viewer__frame" src="${wt(p)}" title="${wt(m.dataset.title||"Demo video")}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe>`,r.innerHTML=`If the video does not start, <a href="${wt(g)}" target="_blank" rel="noopener">open it on ${wt(Wx(g))}</a>.`,o.hidden=a.hidden=!0,h()}else x&&(u(x.dataset.gallery,+x.dataset.index||0),h())}),xs("#viewer-close").addEventListener("click",d),o.addEventListener("click",()=>l&&u(l.id,l.i-1)),a.addEventListener("click",()=>l&&u(l.id,l.i+1)),e.addEventListener("cancel",f=>{f.preventDefault(),d()}),e.addEventListener("click",f=>{f.target===e&&d()}),addEventListener("keydown",f=>{!e.open||!l||(f.key==="ArrowLeft"&&u(l.id,l.i-1),f.key==="ArrowRight"&&u(l.id,l.i+1))})}var Ln=window.PORTFOLIO||{},vr=Ln.profile||{},mp=Ln.categories||{},Be=(i,t)=>(t||document).querySelector(i),Nn=document.documentElement,Ms=matchMedia("(prefers-reduced-motion: reduce)").matches,ap=["tower","towerApp","battle","cinema","hardware","platformer","gym","mobile","web","desktop","backend","game"],Io=i=>ap.includes(i.world)?i.world:ap.includes(mr(i)[0])?mr(i)[0]:"desktop",ws=i=>i.id||Ao(i.title),wi=oe(Ln.projects),Ye=oe(Ln.spheres).map(i=>({...i,id:i.id||Ao(i.title),title:i.title||i.id,color:i.color||"#6B4EFF"}));Ye.length||(Ye=[{id:"projects",title:"Projects",color:"#6B4EFF",icon:"desktop"}]);var Xx=i=>{let t=oe(i.sphere),e=t.filter(s=>Ye.some(r=>r.id===s));return t.length>e.length&&console.warn(`[portfolio] "${i.title}": there is no world "${t.filter(s=>!e.includes(s)).join('", "')}" in the spheres list of data/content.js`),e.length?e:[(Ye.filter(s=>mr(i).some(r=>oe(s.categories).includes(r)))[0]||Ye[0]).id]},Kl=new Map(wi.map(i=>[i,Xx(i)]));Ye.forEach(i=>{let t=oe(i.order),e=n=>{let s=t.indexOf(ws(n));return s<0?t.length:s};i.projects=wi.filter(n=>Kl.get(n).includes(i.id)).sort((n,s)=>e(n)-e(s))});Ye=Ye.filter(i=>i.projects.length);{let i=new Set(Ye.map(n=>n.theme)),t=["polar","sunset","breeze","circuit","arcade"].filter(n=>!i.has(n)),e=0;Ye.forEach(n=>{(!To[n.theme]||n.theme==="info")&&(n.theme=t.length?t[e++%t.length]:"polar")})}var sc=(i,t)=>{let e=document.createElement("template");return e.innerHTML=`<section class="stop stop--${i.kind==="hero"||i.kind==="contact"?i.kind:i.project?"project":"panel"}" id="${wt(i.id)}" aria-label="${wt(i.title)}" tabindex="-1"><div class="stop__pin">${t}</div></section>`,e.content.firstChild},jl=i=>i%2?"r":"l",rc=i=>(mp[mr(i)[0]]||{}).color||"#6B4EFF",oc=[];{let i=(e,n)=>{e.el=sc(e,n),oc.push(e)},t=Ye.flatMap(e=>e.projects.filter(n=>Kl.get(n)[0]===e.id)).map(e=>({p:e,id:ws(e),color:rc(e),icon:Dn[Io(e)]||Dn.desktop,worlds:Kl.get(e).map(n=>Ye.find(s=>s.id===n))}));t.length>1&&i({id:Ye.concat(t).some(e=>e.id==="projects")?"all-projects":"projects",kind:"archive",title:"Projects",side:"r",nav:"Projects",icon:"archive",dests:t.map(e=>({id:e.id,title:e.p.title,color:e.color,svg:$l(Io(e.p),e.color),pics:eu(e.p)}))},rp(t)),oe(Ln.skills).length&&i({id:"skills",kind:"skills",title:"Skills",groups:oe(Ln.skills),side:"l",nav:"Skills",icon:"skills"},ep(oe(Ln.skills))),(oe(Ln.education).length||oe(Ln.languages).length||oe(vr.about).length)&&i({id:"education",kind:"library",title:"About",side:"r",nav:"About",icon:"about"},np(vr,Ln)),oe(Ln.sections).forEach((e,n)=>i({id:e.id||Ao(e.title),kind:"library",title:e.title,side:jl(n),nav:e.nav===!1?"":e.navLabel||e.title,icon:"section"},ip(e))),i({id:"contact",kind:"contact",title:"Contact",side:"l",nav:"Contact",icon:"contact"},sp(vr))}var lu=oc.filter(i=>i.nav),Po=oc.find(i=>i.kind==="archive"),Es={id:"top",kind:"hero",title:"Start"};Es.el=sc(Es,jf(vr,Ye,lu));var cu=new Map(wi.map(i=>{let t={id:ws(i),title:i.title,project:i};return[i,sc(t,tp(i,mp))]})),bs=Ye.map((i,t)=>{let e=[{...Es}];i.projects.forEach((r,o)=>{let a=(r.focus||{})[i.id];e.push({id:ws(r),kind:Io(a&&a.world?{...r,world:a.world}:r),title:r.title,project:r,focus:a,color:rc(r),el:cu.get(r),side:jl(o)})});let n=Ye.slice(t+1).concat(Ye.slice(0,t)).slice(0,3),s={id:"next-"+i.id,kind:"gates",title:"Next world",side:jl(i.projects.length),dests:n.map(r=>({id:r.id,title:r.title,color:r.color,svg:$l(r.icon,r.color)})).concat({id:"top",title:"Room",color:"#5B48B8",svg:$l("room","#5B48B8")})};return s.el=sc(s,Kf(n,lu)),e.push(s),{id:i.id,theme:i.theme,sphere:i,stops:e}}),yr={id:"*info",theme:"info",stops:[{...Es},...oc]},Ql=bs.concat(yr),ac=bs[0]||yr;vr.name&&(document.title=vr.name+" \u2013 Portfolio");Be("#nav-list").innerHTML=(bs.length?'<li class="nav-home"><a href="#top">Worlds</a></li>':"")+bs.map(i=>`<li class="nav-world"><a href="#${wt(i.id)}" data-world="${wt(i.id)}">${wt(i.sphere.title)}</a></li>`).join("")+lu.map(i=>`<li${i===Po?' class="nav-files"':""}><a href="#${wt(i.id)}">${wt(i.nav)}</a></li>`).join("");var tc=Be("#deck");tc.innerHTML=wi.map(i=>`<a class="mini" href="#${wt(ws(i))}" style="--c:${wt(rc(i))}" aria-label="${wt(i.title)}"><span class="mini__face">${Dn[Io(i)]||Dn.desktop}</span><span class="mini__tip">${wt(i.title)}</span></a>`).join("");var iu=[...tc.querySelectorAll(".mini")],Zl=Be("#main"),Jl=Be("#veil"),Ti=qf(Be("#sound")),Ot=null,Bn=-1,Ss=!1,hu=ac,Ne=ac,$n=Ne.stops,Si=[],gn=[];function su(i){Ne=i,$n=i.stops,Si=$n.map(n=>n.el),Bn=-1,$n.forEach(n=>{if(n.el.classList.remove("side-l","side-r"),n.el.classList.add("side-"+(n.side||"l")),n.project){let s=n.focus||{};n.el.querySelectorAll("[data-label]").forEach(r=>r.classList.toggle("btn--main",!!s.demo&&r.dataset.label===s.demo)),n.el.querySelectorAll("[data-tech]").forEach(r=>r.classList.toggle("is-focus",oe(s.tech).includes(r.dataset.tech)))}}),[...Zl.children].forEach(n=>{Si.includes(n)||(n.classList.remove("is-on"),n.remove())}),Si.forEach((n,s)=>{Zl.children[s]!==n&&Zl.insertBefore(n,Zl.children[s]||null)}),document.querySelectorAll(".dicon").forEach(n=>n.classList.toggle("is-picked",n.dataset.world===i.id));let t=$n.filter(n=>n.project).map(n=>n.project);iu.forEach((n,s)=>{n.hidden=!t.includes(wi[s])}),t.forEach((n,s)=>{let r=iu[wi.indexOf(n)];r.style.setProperty("--i",s-(t.length-1)/2),tc.append(r)}),tc.hidden=!t.length;let e=i.sphere||ac.sphere;e&&Be("#cue-world")&&(Be("#cue-world").textContent=e.title),i.sphere&&(hu=i)}function Ro(i){i===Ne&&Si.length||(su(i),nc(),ec(),Ot&&Ot.setRoute(i))}var qx=document.body.appendChild(Object.assign(document.createElement("i"),{className:"probe"})),uu=()=>qx.offsetHeight||innerHeight;function ec(){let i=uu();gn=Si.map(t=>{let e=t.offsetTop;return[e,e+Math.max(1,t.offsetHeight-i)]})}function xr(i){for(let t=0;t<gn.length;t++){let[e,n]=gn[t];if(i<=n||t===gn.length-1){if(i<e&&t>0){let s=gn[t-1][1];return t-.5+.5*(i-s)/Math.max(1,e-s)}return t+.5*Math.min(1,Math.max(0,(i-e)/(n-e)))}}return 0}var _r=i=>gn[i][0]+(i?(gn[i][1]-gn[i][0])*.35:0);function nc(){let i=innerWidth,t=uu(),e=Be("#world").clientHeight||t,n=matchMedia("(max-width:859px) and (orientation:portrait)").matches;Nn.style.setProperty("--vh",t+"px");let s=Be(".topbar").getBoundingClientRect().bottom;$n.forEach((r,o)=>{let a=Si[o].querySelector(".pcard,.panel,.hero");if(!a)return;let l=a.offsetWidth,c=a.offsetTop;if(r.kind==="hero"){let h=a.parentNode.querySelector(".cue").offsetTop,d=1.4,u=n?6:a.offsetLeft+l+14,f=i-6-(n?0:Math.max(0,i-Be(".topbar").lastElementChild.getBoundingClientRect().right-14)),m=n?c+a.offsetHeight+8:t<520?s:0,x=n?h-4:t-(t<520?4:0);r.free={w:f-u,h:x-m};let g=Math.min(r.free.w/d,r.free.h/1.2,e/(2*Math.tan((i/e<.8?50:42)*Math.PI/360)*(n||t<520?2.1:2.75)));r.free={w:g*d,h:g*1.2};let p=g*d/2,S=n?i/2:Math.max(u+p,Math.min(f-p,i*.7)),b=n||t<520?(m+x)/2:e*.52;r.shift={x:S/i-.5,y:b/e-.5}}else if(n)r.free=Math.max(.15,(c-s)/e),r.shift={x:0,y:(s+c)/2/e-.5};else{let h=Math.min(.27,(l+i*.05)/i/2);r.shift={x:r.side==="r"?-h:h,y:0}}})}var ic=0;function lc(i){let t=Math.max(0,Math.min($n.length-1,Math.floor(i+.3)));if(ic<.34&&i>=.34&&Ti.play("dive"),ic=i,Ti.scene(i<.6&&Ot?"room":Ne.theme),Si.forEach((n,s)=>{let r=i>s-.16&&i<s+(s?.66:.54);r!==n.classList.contains("is-on")&&n.classList.toggle("is-on",r)}),t===Bn)return;Bn=t,_p();let e=$n[t];Nn.dataset.stop=e.kind,iu.forEach((n,s)=>{let r=!!e.project&&e.project===wi[s];n.classList.toggle("is-now",r),r?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")}),document.querySelectorAll("#nav-list a").forEach(n=>{let s=n.getAttribute("href").slice(1),r=n.dataset.world?t>0&&n.dataset.world===Ne.id:s==="top"?t>0&&!!Ne.sphere:s===e.id;n.classList.toggle("is-now",r)}),Ss&&e.kind!=="platformer"&&cc()}var du=i=>Ms?Math.round(i-.2)+.25:i;function ru(){let i=xr(scrollY);Ot&&Ot.setTarget(du(i)),(!Ot||Ms)&&lc(i)}var Fo=0,lp=0,Gi=!1,ou=location.href,fu=()=>!location.hash||location.hash==="#top";function gp(i){let t=i?"#"+$n[i].id:location.pathname+location.search,e=fu()===!i?"replaceState":"pushState";try{history[e]({world:Ne.id},"",t)}catch{}ou=location.href}var cp=0;function _p(){clearTimeout(cp),cp=setTimeout(()=>{if(Gi||!Si.length||Ne===ys&&!Ot)return Gi?_p():void 0;Bn===0&&!Ne.sphere&&Ot&&scrollY<4&&Ro(hu);let i=Bn?"#"+$n[Bn].id:"";(fu()?Bn:location.hash!==i)&&gp(Bn)},450)}var nu=i=>Si[i].focus({preventScroll:!0});function hp(i,t){let e=scrollY,n=performance.now();cancelAnimationFrame(Fo),Gi=!0;let s=r=>{let o=Math.max(0,Math.min(1,(r-n)/t)),a=o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;scrollTo(0,e+(i-e)*a),o<1?Fo=requestAnimationFrame(s):Gi=!1};Fo=requestAnimationFrame(s)}function up(i){scrollTo(0,i);let t=xr(scrollY);Ot&&Ot.snap(du(t)),lc(t)}function Do(i,t=Ne,e=-1,n=!1){let s=++lp,r=h=>()=>{s===lp&&h()};i=Math.max(0,Math.min(t.stops.length-1,i)),!i&&!t.sphere&&t!==ys&&(t=hu),cancelAnimationFrame(Fo),Be("#viewer").open&&Be("#viewer-close").click(),Nn.classList.remove("is-diving"),Ss&&cc();let o=t===Ne,a=()=>{n||gp(i)};if(!Ot||Ms){Ro(t),a(),up(_r(i)),nu(i);return}let l=!Ot.diving&&Ot.p<.3&&scrollY<innerHeight*.3;if(l&&!o&&Ro(t),!Ot.diving&&e<0&&(o||l)&&Math.abs(i+.2-xr(scrollY))<=1.35){a(),Jl.classList.remove("is-on"),hp(_r(i),i===1&&l?2700:2300),setTimeout(r(()=>nu(i)),2300);return}Gi=!0;let c=()=>{Jl.classList.add("is-on"),setTimeout(r(()=>{let h=e>=0&&i===1;Nn.classList.remove("is-diving"),Ro(t),a(),ic=1,up(h?gn[0][1]+(gn[1][0]-gn[0][1])*.62:Math.max(0,_r(i)-(i?innerHeight*.12:0))),nu(i),requestAnimationFrame(()=>requestAnimationFrame(r(()=>{Jl.classList.remove("is-on"),hp(_r(i),h?1900:700)})))}),330)};e>=0?(Ti.play("dive"),Nn.classList.add("is-diving"),Ot.dive(e,1150),setTimeout(r(c),800)):((!o||l)&&Ti.play("dive"),c())}["wheel","touchstart"].forEach(i=>addEventListener(i,()=>{Jl.classList.contains("is-on")||Ot&&Ot.diving||(cancelAnimationFrame(Fo),Gi=!1)},{passive:!0}));function pu(i,t){let e="";try{e=decodeURIComponent(String(i||"").replace(/^#/,""))}catch{}if(!e||e==="top")return e?{r:Ne,i:0}:null;let n=a=>a?a.stops.findIndex(l=>l.id===e):-1;if(n(t)>0)return{r:t,i:n(t)};let s=wi.find(a=>ws(a)===e),r=s?Ql.find(a=>a.id===Kl.get(s)[0]):Ql.find(a=>n(a)>0);if(r)return{r,i:n(r)};let o=bs.find(a=>a.id===e);return o?Ne===ys?{r:ys,i:ys.stops.findIndex(a=>a.id===o.stops[1].id)}:{r:o,i:1}:null}function dp(i,t){let e=pu(i,Ne);if(!e)return!1;let n=$n[Bn],s=!t&&n&&n.dests&&(e.r!==Ne||!e.i)?n.dests.findIndex(r=>n===Po?r.id===e.r.stops[e.i].id:r.id===(e.i?e.r.id:"top")&&e.i<2):-1;return Do(e.i,e.r,s,t),!0}function Yx(){if(location.href===ou)return;ou=location.href;let i=(history.state||{}).world,t=Ql.find(n=>n.id===i);if(fu()){Do(0,Ne,-1,!0);return}let e=pu(location.hash,t||Ne);e&&Do(e.i,e.r,-1,!0)}["popstate","hashchange"].forEach(i=>addEventListener(i,Yx));document.addEventListener("click",i=>{let t=i.target.closest("[data-flip]");if(t){let s=t.closest(".pcard"),r=s.classList.toggle("is-flipped");Ti.play("flip"),vp(s);let o=s.querySelector(r?".pcard__back [data-flip]":".pcard__front [data-flip]");o&&o.focus({preventScroll:!0});return}if(i.target.closest("[data-play]")){Jx();return}if(i.target.closest("[data-stopgame]")){cc();return}let e=i.target.closest('a[href^="#"]');if(e){dp(e.getAttribute("href"))&&i.preventDefault();return}if(!Ot||i.target.closest("a,button,.pcard,.panel,dialog,.topbar,.deck,.pad"))return;let n=Ot.hit(i.clientX,i.clientY);if(n){if(n.gate){dp("#"+n.gate.dests[n.dest].id);return}Ot.poke(n),Ti.play("poke")}});var vp=i=>{let t=i.classList.contains("is-flipped");i.querySelector(".pcard__front").inert=t,i.querySelector(".pcard__back").inert=!t};cu.forEach(i=>vp(i.querySelector(".pcard")));var xp=Po?[...Po.el.querySelectorAll(".file")]:[],$x=i=>xp.forEach((t,e)=>t.classList.toggle("is-lit",e===i));xp.forEach((i,t)=>{i.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&Ot&&Ot.point(t)}),i.addEventListener("pointerleave",()=>{Ot&&Ot.point(-1)});let e=i.querySelector(".file__pic"),n=[...e.querySelectorAll("img")],s=()=>{n[0].naturalHeight>n[0].naturalWidth*1.3&&e.classList.add("is-phone")};n.forEach(r=>r.addEventListener("error",()=>r.remove())),n[0]&&(s(),n[0].addEventListener("load",s))});var Un=Es.el.querySelector("#desk");if(Un){let i=e=>{let n=e&&!Gi&&bs.find(s=>s.id===e.dataset.world);n&&Ot&&!Ms&&Ot.p<.25&&scrollY<innerHeight*.2&&Ro(n)};Un.addEventListener("pointerover",e=>{e.pointerType==="mouse"&&i(e.target.closest(".dicon"))}),Un.addEventListener("focusin",e=>{e.target.matches(":focus-visible")&&i(e.target.closest(".dicon"))}),Un.addEventListener("keydown",e=>{let n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!n)return;let s=[...Un.querySelectorAll(".dicon")],r=s.indexOf(document.activeElement);r<0||(e.preventDefault(),e.stopPropagation(),s[(r+n+s.length)%s.length].focus())});let t=()=>{let e=new Date,n=[e.getHours(),e.getMinutes()].map(r=>String(r).padStart(2,"0")).join(":"),s=Es.el.querySelector("#desk-time");s.textContent!==n&&(s.textContent=n)};t(),setInterval(t,1e3)}var Hi=0,Co=0,fp=null;function Zx(i){if(!Un)return;let t=Ot.p,e=!!i&&t<.5;if(e!==fp&&(fp=e,Un.classList.toggle("is-off",!e)),!e)return;Hi||(Hi=Math.round(Ot.deskWidth),Co=Math.round(Hi*.75),Un.style.width=Hi+"px",Un.style.height=Co+"px");let[n,s,r,o]=i,a=s[0]-r[0],l=o[0]-r[0],c=n[0]-s[0]+r[0]-o[0],h=s[1]-r[1],d=o[1]-r[1],u=n[1]-s[1]+r[1]-o[1],f=a*d-l*h,m=(c*d-l*u)/f,x=(a*u-c*h)/f;Un.style.transform=`matrix3d(${[(s[0]-n[0]+m*s[0])/Hi,(s[1]-n[1]+m*s[1])/Hi,0,m/Hi,(o[0]-n[0]+x*o[0])/Co,(o[1]-n[1]+x*o[1])/Co,0,x/Co,0,0,1,0,n[0],n[1],0,1].map(g=>g.toFixed(7)).join(",")})`,Un.style.opacity=Math.max(0,Math.min(1,(.4-t)/.2)),Un.inert=t>.3}var mu=Be("#pad"),au={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]},Vi=[];function Jx(){let i=Ot&&Ot.game();i&&(Ss=!0,i.playing=!0,i.dir=null,i.score=0,gu.center=!0,Nn.classList.add("is-playing"),Be("#pad-score").textContent="0",i.onScore=t=>{Be("#pad-score").textContent=t,t&&Ss&&Ti.play("gold")},i.reset(),mu.inert=!1,Be("[data-stopgame]").focus({preventScroll:!0}))}function cc(){let i=Ot&&Ot.game();i&&(i.playing=!1,i.dir=null),Ss=!1,gu.center=!1,Vi.length=0,Nn.classList.remove("is-playing"),mu.inert=!0}addEventListener("keydown",i=>{if(Ss){if(i.key==="Escape"){cc();return}au[i.code]&&(i.preventDefault(),Vi.includes(i.code)||Vi.unshift(i.code),Ot.game().dir=au[Vi[0]]);return}Be("#viewer").open||i.altKey||i.ctrlKey||i.metaKey||(i.key==="ArrowRight"&&(i.preventDefault(),Do(Bn+1)),i.key==="ArrowLeft"&&(i.preventDefault(),Do(Bn-1)))});addEventListener("keyup",i=>{let t=Vi.indexOf(i.code);t>=0&&Vi.splice(t,1),Ss&&(Ot.game().dir=Vi.length?au[Vi[0]]:null)});mu.querySelectorAll("[data-dir]").forEach(i=>{let t=i.dataset.dir.split(",").map(Number),e=n=>s=>{s.preventDefault();let r=Ot&&Ot.game();r&&(r.dir=n)};i.addEventListener("pointerdown",e(t)),["pointerup","pointerleave","pointercancel"].forEach(n=>i.addEventListener(n,e(null)))});!Ms&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",i=>{if(Ot){Ot.pointer(i.clientX/innerWidth*2-1,i.clientY/innerHeight*2-1);let n=(!i.target.closest||!i.target.closest("a,button,.pcard,.panel,dialog"))&&Ot.hit(i.clientX,i.clientY);Nn.classList.toggle("can-poke",!!n),$n[Bn]===Po&&$x(n&&n.gate?n.dest:-1)}let t=i.target.closest&&i.target.closest(".pcard");if(t){let e=t.getBoundingClientRect();t.style.setProperty("--ry",((i.clientX-e.left)/e.width-.5)*7+"deg"),t.style.setProperty("--rx",-((i.clientY-e.top)/e.height-.5)*5+"deg")}},{passive:!0});yr.stops.forEach(i=>i.el.querySelectorAll("[data-group]").forEach(t=>{let e=+t.dataset.group;t.addEventListener("pointerenter",n=>{n.pointerType==="mouse"&&Ot&&Ot.highlight(e)}),t.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&Ot&&Ot.highlight(-1)}),t.addEventListener("click",()=>{let n=!t.classList.contains("is-lit")&&matchMedia("(hover: none)").matches;t.parentNode.querySelectorAll(".is-lit").forEach(s=>s.classList.remove("is-lit")),matchMedia("(hover: none)").matches&&(t.classList.toggle("is-lit",n),Ot&&Ot.highlight(n?e:-1))})}));op(Ln,i=>{Ot&&Ot.pause(i),Ti.hush(i&&!!Be("#viewer iframe"))});var ys={id:"*plain",theme:"info",stops:[{...Es},...wi.map((i,t)=>({id:ws(i),kind:Io(i),title:i.title,project:i,color:rc(i),el:cu.get(i),side:jl(t)})),...yr.stops.slice(1)]},gu={center:!1,still:Ms,onFrame:i=>{Ms||lc(i)},onScreen:Zx};function pp(){nc(),ec(),Hi=0,Ot&&Ot.resize(),ru()}function Kx(){let i=bs.filter(n=>n!==Ne).concat(yr===Ne?[]:yr),t=window.requestIdleCallback?n=>requestIdleCallback(n,{timeout:1500}):n=>setTimeout(n,120),e=()=>{if(!i.length){Nn.dataset.worlds="ready";return}Ot.advance(i[0])&&i.shift(),t(e)};setTimeout(()=>t(e),1200)}function jx(){let i=null;try{i=Ql.find(r=>r.id===(history.state||{}).world)}catch{}let t=pu(location.hash,i);su(t&&t.i?t.r:ac),nc(),ec();let e=t?t.i:0;e>0&&scrollTo(0,_r(e));try{Ot=Wf(Be("#world"),Ne,gu)}catch(r){console.warn("[portfolio] 3D is not available, showing the page without it:",r),Nn.classList.add("no-gl"),Ot=null,su(ys),nc(),ec(),e>0&&(e=ys.stops.findIndex(o=>o.id===t.r.stops[t.i].id),e>0&&scrollTo(0,_r(e)))}if(Ot){window.__world=Ot;let r=du(xr(scrollY));ic=r,Ot.snap(r),/[?&]still/.test(location.search)||Ot.start(),requestAnimationFrame(()=>Nn.classList.add("is-ready")),Kx()}else Nn.classList.add("is-ready");lc(xr(scrollY)),addEventListener("scroll",ru,{passive:!0});let n=()=>[innerWidth,uu(),Be("#world").clientHeight].join(),s=n();addEventListener("resize",()=>{let r=n();if(r===s)return;s=r;let o=xr(scrollY);if(pp(),Ot&&!Gi){let a=Math.floor(o),l=o-a,c=gn[Math.min(a,gn.length-1)];scrollTo(0,l<=.5?c[0]+(c[1]-c[0])*l*2:c[1]+((gn[a+1]||c)[0]-c[1])*(l-.5)*2),ru()}}),pp()}window.__sound=Ti;"scrollRestoration"in history&&(history.scrollRestoration="manual");(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1200))]):Promise.resolve()).then(()=>setTimeout(jx,30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
