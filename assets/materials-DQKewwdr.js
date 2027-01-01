const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pictures-hFZPlMHd.js","./rolldown-runtime-P3Pd_6ND.js","./raster-CU1_0c3A.js","./kit-Br8sHl0V.js","./base-ObZkAS8y.js","./earcut-DB1DmviB.js","./surfaces-CGF8peKW.js","./eac-B2u48CVa.js","./even-NmACKC1C.js","./palettes-BdD-60zn.js"])))=>i.map(i=>d[i]);
import{A as e,At as t,D as n,Et as r,Ft as i,It as a,K as o,L as s,Lt as c,Mt as l,Nt as u,O as d,Ot as f,Pt as ee,R as p,Rt as m,S as te,U as ne,_ as h,a as g,c as _,d as re,dt as v,g as ie,h as y,i as b,it as x,j as ae,jt as S,k as oe,kt as se,m as ce,mt as C,n as w,o as T,ot as le,r as E,rt as D,st as ue,t as O,ut as de,v as k,vt as et,w as tt,x as nt,yt as rt}from"./weaver-BR_F0Ry2.js";import{B as A,H as j,L as M,_t as it,o as at}from"./base-ObZkAS8y.js";import{D as ot}from"./plants-D-RKwdql.js";import{Bt as N,C as st,Dt as ct,H as P,K as lt,Lt as ut,M as dt,Mt as F,N as en,Nt as I,Ot as L,Pt as tn,Rt as nn,S as R,Vt as rn,_t as z,at as B,b as an,c as on,ft as sn,kt as V,mt as H,s as U,ut as cn,wt as ln,yt as W,zt as G}from"./three-BtgIW-13.js";import{C as un,X as K,et as dn,j as er,x as q}from"./surfaces-CGF8peKW.js";import{Q as J,S as tr,b as Y,v as nr,y as rr}from"./kit-Br8sHl0V.js";import{i as ir}from"./ration-f2jNJu8i.js";import{a as ar}from"./even-NmACKC1C.js";import{t as or}from"./glass-BWbXLZL8.js";var sr=`varying vec3 vFrost, vRearC; varying vec4 vRear;`,cr=`vec3 hwG = abs( normal ); vFrost = vec3( hwG.y > hwG.x ? position.x * sign( - normal.y ) : position.y * sign( normal.x ), position.z, aux.y / 255. ); vRear = uTint[ int( aux.w + .5 ) ];
vRearC = vec3( .42, .4, .36 ); if ( uv.x > 999.5 ) { float hwQ = floor( uv.x - 1000. + .5 ), hwB = floor( hwQ / 256. ); vRearC = vec3( hwQ - 256. * hwB, hwB, uv.y ) / 255.; vRearC *= vRearC; }
#ifdef HW_SLOTS
if ( aux.w > .5 ) vSlot = uSlot[ int( aux.w + .5 ) ];
#endif`,lr=`varying vec3 vFrost, vRearC; varying vec4 vRear; uniform vec3 uAmb, uSky, uLamp;
float fHash( vec2 p ) { p = fract( p * vec2( .1031, .1137 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 17.3 ); }
float fSoft( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( fHash( i ), fHash( i + vec2( 1., 0. ) ), f.x ), mix( fHash( i + vec2( 0., 1. ) ), fHash( i + 1. ), f.x ), f.y ); }
float fRelief( vec2 p, float kind ) {
	if ( kind > .85 ) return abs( sin( p.x * 262. ) );
	if ( kind > .5 ) return fSoft( vec2( p.x * 95. + 1.6 * fSoft( p * vec2( 30., 14. ) ), p.y * 17. ) ) * .75 + .25 * fSoft( p * vec2( 210., 60. ) );
	if ( kind > .15 ) { vec2 q = p * 105., i = floor( q ), f = fract( q ); float d = 1.; for ( int y = -1; y < 2; y++ ) for ( int x = -1; x < 2; x++ ) { vec2 g = vec2( float( x ), float( y ) ), o = vec2( fHash( i + g ), fHash( i + g + 17.7 ) ); vec2 r = g + o - f; d = min( d, dot( r, r ) ); } return 1. - smoothstep( 0., .8, d ); }
	return fSoft( p * 420. );
}
vec3 fSky( vec3 d ) { vec3 s = vec3( 0. ), a = normalize( cross( d, vec3( 0., 0., 1. ) ) + vec3( 1e-4 ) ), b = cross( a, d ); for ( int i = 0; i < 4; i++ ) { float t = float( i ) * 1.5708 + .4; vec3 v = normalize( d + ( a * cos( t ) + b * sin( t ) ) * .55 ); vec3 c = texture2D( uSkyMap, hwSkyAt( vec3( v.xy, max( v.z, .02 ) ) ) ).rgb; s += v.z > 0. ? c * mix( vec3( .42, .47, .34 ), vec3( 1. ), smoothstep( .02, .3, v.z ) ) : mix( c * vec3( .42, .47, .34 ), c * vec3( .27, .33, .16 ), smoothstep( 0., .2, - v.z ) ); } s *= .25; return mix( vec3( dot( s, vec3( .3, .5, .2 ) ) ) * vec3( 1.02, 1., .95 ), s, .3 ) * 1.4; }`,ur=`{ vec2 fP = vFrost.xy; float fK = vFrost.z, fW = fSoft( vec2( fP.x * 41., fP.y * 1.7 ) ) - .5, fine = 1. - smoothstep( .0016, .006, max( length( dFdx( fP ) ), length( dFdy( fP ) ) ) ), e = .0011, f0 = fRelief( fP, fK );
	vec2 fG = vec2( fRelief( fP + vec2( e, 0. ), fK ) - f0, fRelief( fP + vec2( 0., e ), fK ) - f0 ) * fine * ( fK < .15 ? .22 : 1. );
	vec3 fN = inverseTransformDirection( geometryNormal, viewMatrix ), fS = normalize( vec3( - fN.y, fN.x, 0. ) + vec3( 1e-5 ) ), fD = normalize( ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz );
	vec3 fV = normalize( mix( fD, - fN, .3 ) + fS * ( fG.x * 1.7 + fW * .34 ) + vec3( 0., 0., fG.y * 1.7 ) ), fL;
	if ( vAux.w < .5 ) fL = fSky( fV );
	else {
		#ifdef HW_VB
		fL = vLight.rgb * vRearC * .5;
		#else
		fL = ( uAmb * .4 + uSky * .012 + uLamp * vRear.w * vRear.rgb * .075 ) * ( .3 + vRearC * 1.4 );
		#endif
		#ifdef HW_SLOTS
		vec4 fA = hwAround( vSlot.x < - .5 ? - 1. : floor( vSlot.x + .5 ), ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition, fV, fK < .15 ? .46 : .38 ); fL = mix( fL, fA.rgb, fA.a * .6 );
		#endif
	}
	if ( vAux.z < .5 ) fL /= 1. + dot( uSky, vec3( .06 ) );
	float fE = 1. - saturate( dot( geometryNormal, geometryViewDir ) );
	outgoingLight = fL * diffuseColor.rgb * ( 1.04 - .34 * fE * fE ) * ( 1. + ( f0 - .5 ) * .3 * fine + fW * .16 ) + totalDiffuse * ( vAux.z < .5 ? .3 : .16 ) + totalSpecular * ( .32 + 1.4 * fine * abs( fG.x + fG.y ) ); }`,dr=`#ifdef HW_RELIEF
float hwLit = 0., hwFlat = 0.;
#endif
`,ei=`
	{ float hwK = dot( directLight.color, vec3( .3333 ) ); hwFlat += hwK * saturate( dot( nonPerturbedNormal, directLight.direction ) ); hwLit += hwK * saturate( dot( geometryNormal, directLight.direction ) ); }`,ti=`	{ float all = dot( hwL.rgb, vec3( .3333 ) ), e = hwFlat * .12 + .0004, lamps = clamp( ( hwLit + e ) / ( hwFlat + e ), .35, 2.2 ), rest = 1.;
	#if HW_TAPS > 5
	vec2 t = 1.5 / vec2( textureSize( uLight, 0 ) ); const vec3 W = vec3( .3333 ); vec2 g = vec2( dot( texture2D( uLight, vLm + vec2( t.x, 0. ) ).rgb - texture2D( uLight, vLm - vec2( t.x, 0. ) ).rgb, W ), dot( texture2D( uLight, vLm + vec2( 0., t.y ) ).rgb - texture2D( uLight, vLm - vec2( 0., t.y ) ).rgb, W ) ) * uLightK / max( .002, all );
	mat3 F = getTangentFrame( - vViewPosition, nonPerturbedNormal, vLm / t ); vec3 L = F[ 0 ] * g.x + F[ 1 ] * g.y; float l = length( L ); if ( l > .001 ) rest = clamp( 1. + dot( normal - nonPerturbedNormal * dot( normal, nonPerturbedNormal ), L * min( 1., 1.6 / l ) * 2.6 ), .55, 1.6 );
	#endif
	hwL.rgb *= mix( rest, lamps, .75 * hwFlat / ( hwFlat + all * .35 + .0001 ) ); }
`,ni=e=>`
	vec3 hwEven = inverseTransformDirection( nonPerturbedNormal, viewMatrix ); { vec3 v = vViewPosition, n = nonPerturbedNormal; float close = 1. - smoothstep( 2., 4., v.z ), turn = length( fwidth( n ) ), bend = - sign( dot( dFdx( n ), dFdx( v ) ) + dot( dFdy( n ), dFdy( v ) ) ) * turn / length( fwidth( v ) );
	if ( close > 0. ) { float bent = close * ( 1. - metalnessFactor ) * smoothstep( 35., 150., bend ) * step( turn, .6 )${e===`cloth`?` * float( uKind > 1 )`:``}; diffuseColor.rgb *= 1. + .5 * bent; roughnessFactor *= 1. - .35 * bent;
	${e===`hard`?`if ( uOf.z > .5 && roughnessFactor < .8 ) { vec3 p = ( ( vec4( - v, 0. ) * viewMatrix ).xyz + cameraPosition ) * 28.; roughnessFactor *= 1. - close * ( .28 + .13 * sin( p.x + 2. * sin( p.y ) ) * sin( p.z + 2. * sin( p.x ) ) ); }`:``} } }
`,ri=`
	hwL.rgb *= clamp( 1. + 1.5 * dot( hwN - hwEven, vec3( .5, .36, .78 ) ), .5, 1.45 );`;function X(e,t){let n=e.onUpdate;e.onUpdate=()=>{n?.(e),t()}}function ii(e,t,n){let{width:r,height:i}=e.image;e.generateMipmaps=!1,e.mipmaps=Array.from({length:Math.floor(Math.log2(Math.max(r,i)))+1},()=>({data:new Uint8Array,width:0,height:0})),X(e,()=>{if(oi.has(e)||n())return;let r=t.getContext();r.generateMipmap(r.TEXTURE_2D_ARRAY)})}function*ai(e,t){let n=e,r=n.image.depth??1;if(r<2||!n.addLayerUpdate)t.initTexture(e),yield;else{oi.add(e);for(let i=0;i<r;i++)i===r-1&&oi.delete(e),n.addLayerUpdate(i),n.needsUpdate=!0,t.initTexture(n),yield}}var oi=new WeakSet,si=65536,ci=8e3,li=class{queue=[];w=null;busy=!1;on=!1;gone=!1;clock;static worth(e,t){return e*t>=si&&!(e&3)&&!(t&3)}get idle(){return!this.busy&&!this.queue.length}take(e){this.gone||(this.queue.push(e),this.next())}go(){this.on=!0,this.next()}next(){if(!this.on||this.busy||this.gone)return;let e=this.queue.shift();for(;e&&!e.wanted();)e=this.queue.shift();if(clearTimeout(this.clock),!e){this.w&&(this.clock=setTimeout(()=>{this.w?.terminate(),this.w=null},ci));return}try{this.w??=new Worker(new URL(new URL(`chips.worker-DOc48oEQ.js`,import.meta.url).href),{type:`module`})}catch{this.dispose();return}let t=e;this.busy=!0;let n=this.w;n.onmessage=async e=>{await ir.wait?.(`packed`),this.busy=!1,this.gone||(t.wanted()&&t.put(e.data),this.next())},n.onerror=()=>{n.terminate(),this.dispose()},n.postMessage({px:t.px,w:t.w,h:t.h},[t.px.buffer])}dispose(){this.gone=!0,this.busy=!1,clearTimeout(this.clock),this.w?.terminate(),this.w=null,this.queue=[]}},ui=1<<20,di=new Map([[tn,35919],[I,37497]]),ea=40,ta=class{wet=new Map;row=[];page=-1;of=null;mark(e,t){let n=this.wet.get(e);n!==null&&(!t||n&&n.length>=ea?this.wet.set(e,null):n?n.push(t):this.wet.set(e,[t]))}sent(e){this.wet.delete(e),this.page===e&&this.stop()}get on(){return this.row.length>0}stop(){this.row=[],this.page=-1,this.of=null}clear(){this.wet.clear(),this.stop()}busy(e){return this.of!==e&&this.stop(),this.row.length?this.page:-1}begin(e,t,n){let r=e.mipmaps,i=this.wet.get(t),a=r[0].width,o=i??[{x:0,y:0,w:a,h:a}];this.wet.delete(t),this.page=t,this.of=e,this.row=[];for(let e=r.length-1;e>n;e--)this.row.push({level:e,x:0,y:0,w:Math.max(4,r[e].width),h:Math.max(4,r[e].width)});for(let e=Math.min(n,r.length-1);e>=0;e--)for(let t of o)if(t.w){let n=t.w>>e,r=t.h>>e,i=Math.max(4,Math.floor(ui/n/4)*4);for(let a=0;a<r;a+=i)this.row.push({level:e,x:t.x>>e,y:(t.y>>e)+a,w:n,h:Math.min(i,r-a)})}}hand(e){let t=this.of;if(!t)return!0;let n=e.properties.get(t).__webglTexture,r=di.get(t.format),i=e.getContext();if(!n||!r)return this.stop(),!0;e.state.activeTexture(i.TEXTURE0),e.state.bindTexture(i.TEXTURE_2D_ARRAY,n);let a=ui,o=t.mipmaps;for(;this.row.length;){let{level:e,x:t,y:n,w:s,h:c}=this.row[0];if(s*c>a&&a<1048576)break;this.row.shift(),a-=s*c;let l=o[e],u=Math.max(4,l.width),d=this.page*u*u,f;if(s===u)f=l.data.subarray(d+n*u,d+(n+c)*u);else{f=new Uint8Array(s*c);for(let e=0;e<c;e+=4){let r=d+(n+e)*u+t*4;f.set(l.data.subarray(r,r+s*4),e*s)}}i.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,e,t,n,this.page,Math.min(s,l.width),Math.min(c,l.width),1,r,f)}return e.state.unbindTexture(),!this.row.length&&(this.stop(),!0)}};function na(e,t){let n=t.source.dataReady;t.source.dataReady=!1,e.initTexture(t),t.source.dataReady=n}var ra=class{anisotropy;packed;changed;texture;store;owed=new Set;size=j;done=new Map;jobs=[];hands=[];pages=new Set;timer=0;alone=!1;book=null;turn=-1;gone=!1;levels=3;rest=[];depth=0;wanted=j;fresh=!0;constructor(e,t,n){this.anisotropy=e,this.packed=t,this.changed=n,t!==!0&&(this.size=j/2),this.texture=this.store=this.blank(0)}static fits(e){return e.extensions.has(`WEBGL_compressed_texture_s3tc`)&&e.extensions.has(`WEBGL_compressed_texture_s3tc_srgb`)||!x.on&&e.extensions.has(`WEBGL_compressed_texture_etc`)&&`etc`}get bytes(){return this.size*this.size*this.depth*(this.packed?1:4)*1.34}get shared(){return this.book??new A}get idle(){return!this.parcels.on&&!this.jobs.length&&!this.asked.size&&!this.pages.size&&!this.owed.size&&this.hands.every(e=>!e.busy)}quality(e){let t=this.packed===!0?e:Math.min(e,j/2);t!==this.wanted&&(this.wanted=t,t!==this.size&&(this.size=t,this.done.clear(),this.stale.clear(),this.asked.clear(),this.orders=[],this.later.clear(),this.parcels.clear(),this.turn=-1,this.depth=0,this.book&&this.show(this.book)))}show(e){for(let t of this.showing(e));}*showing(e){if(e===this.book&&e.turn===this.turn)return;this.book=e,this.turn=e.turn;let t=this.size/j;this.levels=Math.log2(32*t/4),e.pages>this.depth&&this.grow(e.pages);let n=e=>`${e.page}|${e.x}|${e.y}|${e.w}|${e.h}`,r=new Map([...e.slots.values()].map(e=>[n(e),e.key]));for(let[e,t]of this.done)r.get(e)!==t&&this.done.delete(e);this.jobs=this.jobs.filter(n=>e.slots.get(n.slot.key)===n.slot&&n.w===Math.max(1,n.slot.w*t));let i=this.packed?this.levels:void 0,a=this.packed===`etc`;for(let r of e.slots.values()){if(this.done.get(n(r))===r.key)continue;this.done.set(n(r),r.key);let e=nr(r.spec),o=Math.max(1,r.w*t),s=Math.max(1,r.h*t);this.tint(r,e,o,s),yield,o*s>16384&&this.jobs.push({slot:r,w:o,h:s,draft:!0,levels:i,etc:a}),this.jobs.push({slot:r,w:o,h:s,draft:!1,levels:i,etc:a})}this.jobs.sort((e,t)=>Number(t.draft)-Number(e.draft)||e.w*e.h-t.w*t.h),this.work()}grow(e){let t=this.store,n=this.depth>0,r=this.blank(e);n&&(this.packed?r.mipmaps.forEach((e,n)=>e.data.set(t.mipmaps[n].data)):r.image.data.set(t.image.data)),this.depth=e;let i=this.size>>this.levels;this.rest=Array.from({length:e},(e,t)=>n&&this.rest[t]?this.rest[t]:new Uint8Array(i*i*4)),t!==this.texture&&t.dispose(),this.store=r,n&&!this.fresh&&this.sent||!n&&this.packed&&this.card&&this.sent&&!this.patient&&!this.hasty?(this.owed=new Set(Array.from({length:e},(e,t)=>t)),this.soon()):this.take()}take(){if(this.texture!==this.store&&this.texture.dispose(),this.texture=this.store,this.owed.size||!this.taken){this.owed.clear(),this.fresh=!0;let e=this.texture;e.clearLayerUpdates(),X(e,()=>{e===this.texture&&(this.fresh=!1)}),e.needsUpdate=!0}this.taken=!1,this.changed()}taken=!1;soon(){this.timer||=window.setTimeout(()=>this.inTurn(),this.owed.size?16:350)}inTurn(){let e=ir.wait;e?e(`picture`).then(()=>this.send()):this.send()}blank(e){let t=e?this.size:4,n=Math.max(1,e),r;if(this.packed){let e=[];for(let r=t;r>=1;r>>=1){let t=Math.max(4,r);e.push({data:new Uint8Array(t*t*n),width:r,height:r})}r=new dt(e,t,t,n,this.packed===`etc`?I:tn,rn)}else{r=new sn(new Uint8Array(t*t*n*4),t,t,n),r.format=F,r.generateMipmaps=!0;let e=r;this.card&&ii(e,this.card,()=>!this.whole&&e===this.store&&this.pages.size+this.owed.size>0)}return r.colorSpace=N,r.magFilter=L,r.minFilter=V,r.wrapS=r.wrapT=ln,r.anisotropy=this.anisotropy,r.needsUpdate=!0,r}tint(e,t,n,r){let i=this.size/j,a=e.x*i,o=e.y*i;if(!this.packed)Y(this.store.image.data,t,((e.page*this.size+o)*this.size+a)*4,n*4,r,this.size*4);else{let i=this.packed===`etc`?ar(t[0],t[1],t[2],t[3]):tr(t),s=this.store.mipmaps;for(let t=0;t<=this.levels;t++){let c=this.size>>t;Y(s[t].data,i,e.page*c*c+(o>>t)*c+(a>>t)*4,(n>>t)*4,r>>t>>2,c*4)}let c=this.levels,l=this.size>>c;Y(this.rest[e.page],t,((o>>c)*l+(a>>c))*4,(n>>c)*4,r>>c,l*4),this.stale.add(e.page)}this.parcels.mark(e.page,{x:a,y:o,w:n,h:r}),this.pages.add(e.page),this.soon()}put(e,t,n,r){let i=this.size/j,a=e.x*i,o=e.y*i;if(t instanceof Uint8Array){let i=this.store.image.data;for(let s=0;s<r;s++)i.set(t.subarray(s*n*4,(s+1)*n*4),((e.page*this.size+o+s)*this.size+a)*4)}else{let i=this.store.mipmaps;t.levels.forEach((t,s)=>{let c=this.size>>s,l=n>>s,u=r>>s,d=i[s].data,f=e.page*c*c;for(let e=0;e<u;e+=4)d.set(t.subarray(e*l,(e+4)*l),f+((o>>s)+e)*c+(a>>s)*4)});let s=this.levels,c=this.size>>s,l=n>>s,u=r>>s,d=this.rest[e.page];for(let e=0;e<u;e++)d.set(t.rest.subarray(e*l*4,(e+1)*l*4),(((o>>s)+e)*c+(a>>s))*4);this.stale.add(e.page)}this.parcels.mark(e.page,{x:a,y:o,w:n,h:r}),this.pages.add(e.page),this.soon()}patient=!1;*open(e,t){if(!this.depth)return;let n=this.store,r=[...new Set([...t].filter(e=>e<this.depth).concat(Array.from({length:this.depth},(e,t)=>t)))];for(let[t,i]of r.entries()){if(n!==this.store)return;this.packed===`etc`?this.rough(i):this.packed&&this.small(i),this.pages.delete(i),this.parcels.sent(i),this.whole=t===r.length-1,n.addLayerUpdate(i),n.needsUpdate=!0,e.initTexture(n),this.whole=!1,yield}}halved(e){let t=this.parcels.busy(e);t>=0&&(this.parcels.sent(t),this.pages.add(t))}*now(){this.hasty=!0,this.halved(this.store);try{for(;!this.gone&&(this.pages.size||this.owed.size);)clearTimeout(this.timer),this.send(),yield}finally{this.hasty=!1,this.refine()}}hasty=!1;whole=!1;go(){this.patient=!1,this.refine(),(this.pages.size||this.owed.size||this.parcels.on)&&this.soon()}send(){if(this.timer=0,this.patient||this.gone||!this.pages.size&&!this.owed.size&&!this.parcels.on)return;let e=this.store,t=e!==this.texture;if(this.fresh&&!t){if(this.packed)for(let e of this.pages)this.packed===`etc`?this.rough(e):this.small(e);this.pages.clear(),this.parcels.clear(),e.needsUpdate=!0,this.refine();return}if(this.packed&&this.card&&this.sent&&!this.hasty&&this.piece(e,t))return;this.halved(e);let n=[...t?this.owed:this.pages],r=(this.hasty?n:n.filter(e=>!this.pages.has(e)||!this.waits(e))).slice(0,this.gently()?1:this.atOnce);if(r.length){for(let t of r)this.packed&&this.pages.has(t)&&(this.packed===`etc`?this.rough(t):this.small(t)),e.addLayerUpdate(t),this.pages.delete(t),this.owed.delete(t),this.parcels.sent(t);e.needsUpdate=!0,this.sent?.(e)===!1&&t?(this.owed.add(0),this.take()):(t&&!this.owed.size&&(this.taken=!0,this.take()),this.owed.size?this.soon():this.pages.size&&(this.timer=window.setTimeout(()=>this.inTurn(),120)))}}piece(e,t){let n=this.card;if(!n.properties.get(e).__webglTexture){if(!t)return!1;na(n,e)}if(this.sent(e)===!1)return!1;let r=this.parcels.busy(e);if(r<0){let n=[...t?this.owed:this.pages].find(e=>!this.pages.has(e)||!this.waits(e));if(n===void 0)return!0;r=n,this.pages.has(r)&&(this.packed===`etc`?this.rough(r):this.small(r)),this.pages.delete(r),t&&this.parcels.mark(r,null),this.parcels.begin(e,r,this.levels)}return this.parcels.hand(n)?(this.owed.delete(r),t&&!this.owed.size&&(this.taken=!0,this.fresh=!1,this.take()),this.owed.size?this.soon():this.pages.size&&(this.timer=window.setTimeout(()=>this.inTurn(),60)),!0):(this.timer=window.setTimeout(()=>this.inTurn(),0),!0)}stale=new Set;asked=new Set;small(e){this.stale.delete(e)&&this.lay(e,rr(this.rest[e],this.size>>this.levels))}lay(e,t){let n=this.store.mipmaps;t.forEach((t,r)=>{n[this.levels+1+r].data.set(t,e*t.length)})}waits(e){return this.packed!==`etc`||this.alone||!this.stale.has(e)&&!this.asked.has(e)?!1:this.asked.has(e)?!0:(this.stale.delete(e),this.asked.add(e),this.orders.push(e),this.work(),!this.alone)}orders=[];rough(e){if(!this.stale.has(e)&&!this.asked.has(e))return;let t=this.size>>this.levels,n=this.rest[e],r=[];for(let e=t>>1;e>=1;e>>=1){let i=Math.max(1,e>>2),a=t/i,o=new Uint8Array(i*i*16);for(let e=0;e<i;e++)for(let r=0;r<i;r++){let s=0,c=0,l=0,u=0;for(let i=0;i<4;i++){let o=(Math.floor((e+(i&2?.75:.25))*a)*t+Math.floor((r+(i&1?.75:.25))*a))*4;s+=n[o],c+=n[o+1],l+=n[o+2],u+=n[o+3]}ar(s/4,c/4,l/4,u>>2,o,(e*i+r)*16)}r.push(o)}this.lay(e,r),this.asked.delete(e),this.orders=this.orders.filter(t=>t!==e),this.stale.add(e),this.later.add(e)}later=new Set;refine(){if(!(this.patient||this.hasty||this.alone||!this.later.size)){for(let e of this.later)this.pages.add(e),this.parcels.mark(e,{x:0,y:0,w:0,h:0});this.later.clear(),this.soon()}}card=null;atOnce=2;parcels=new ta;sent=null;gently=()=>!1;work(){if(!(this.gone||!this.jobs.length&&!this.asked.size)){if(!this.hands.length)for(let e=0;e<Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-2));e++)try{this.hands.push({w:new Worker(new URL(new URL(`gallery.worker-CHfwBoLo.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),busy:!1})}catch{break}if(this.hands.length)for(let e of this.hands){if(e.busy)continue;if(this.gently()&&this.hands.some(e=>e.busy))return;let t=this.orders.shift();if(t!==void 0){let{size:n}=this,r=r=>{e.busy=!1,!this.gone&&n===this.size&&this.asked.delete(t)&&(r&&this.lay(t,r),this.parcels.mark(t,{x:0,y:0,w:0,h:0}),this.pages.add(t),this.soon()),this.work()};e.busy=!0,e.w.onmessage=e=>r(e.data),e.w.onerror=()=>r(null);let i=this.rest[t].slice();e.w.postMessage({small:i,side:n>>this.levels},[i.buffer]);continue}let n=this.jobs.shift();if(!n)return;e.busy=!0,e.w.onmessage=t=>{e.busy=!1,this.hang(n,t.data),this.work()},e.w.onerror=()=>{e.busy=!1,this.work()},e.w.postMessage(n)}else{if(this.alone)return;this.alone=!0;for(let e of this.asked)this.stale.add(e);this.asked.clear(),it(async()=>{let{finish:e}=await import(`./pictures-hFZPlMHd.js`).then(e=>e.t);return{finish:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url).then(({finish:e})=>{let t=this.jobs.shift();t&&!this.gone&&this.hang(t,e(t)),setTimeout(()=>{this.alone=!1,this.work()},30)},e=>{this.alone=!1,console.warn(`The pictures stay soft.`,e)})}}}hang(e,t){this.gone||this.book?.slots.get(e.slot.key)!==e.slot||e.w!==e.slot.w*this.size/2048||this.put(e.slot,t,e.w,e.h)}static pagesOf(e,t=new Set){for(let n=0;n<e.length;n+=2)t.add(Math.floor(e[n]*.5));return t}dispose(){this.gone=!0,clearTimeout(this.timer);for(let e of this.hands)e.w.terminate();this.hands=[],this.jobs=[],this.texture.dispose(),this.store!==this.texture&&this.store.dispose()}},Z=e=>e.toFixed(1),ia=[`solid`,`brick`,`board`,`shingle`,`pave`],aa=`varying highp vec3 vFront;
`,oa=`varying highp vec3 vFront; float hwFront = 1., hwShelter = 1.;
`,sa=`float hwDie( float n ) { return fract( sin( n * 91.17 ) * 4375.85 ); }
vec3 hwRoom( vec2 p, vec3 d, float n, float lit ) {
	float a = hwDie( n ), b = hwDie( n + 7.3 ), c = hwDie( n + 13.9 ), L = 1.1 + 1.6 * a, R = 1.1 + 1.6 * b, D = 3.1 + 1.9 * c;
	float tx = ( d.x > 0. ? R - p.x : L + p.x ) / max( abs( d.x ), 1e-4 ), ty = D / max( d.y, 1e-4 ), tz = ( d.z > 0. ? 2.45 - p.y : p.y ) / max( abs( d.z ), 1e-4 ), t = min( tx, min( ty, tz ) );
	vec3 q = vec3( p.x, 0., p.y ) + d * t, k = mix( vec3( .62, .56, .46 ), vec3( .5, .55, .55 ), step( .45, a ) );
	if ( tz < min( tx, ty ) ) k = d.z > 0. ? vec3( .75 ) : mix( vec3( .3, .2, .12 ), vec3( .42, .38, .33 ), step( .5, c ) );
	else if ( ty < tx ) {
		float x = q.x - ( a - .5 ) * 1.8; if ( abs( x ) < .42 && q.z < 2.05 ) k *= .28;
		vec2 g = abs( vec2( q.x + ( c > .5 ? 1.15 : -1.15 ) + ( a - .5 ), q.z - 1.55 ) ); if ( g.x < .38 && g.y < .27 ) k = vec3( .2, .27, .3 );
	}
	float e = 1.1 + 1.1 * b, s = e / max( d.y, 1e-4 ); if ( s < t ) { vec3 o = vec3( p.x, 0., p.y ) + d * s; float x = o.x + ( c - .5 ) * 1.6; if ( abs( x ) < .85 && o.z < .78 ) { k = mix( vec3( .26, .3, .33 ), vec3( .36, .24, .18 ), step( .5, c ) ); q = o; } else { float y = x - ( a > .5 ? 1.05 : -1.05 ); if ( a + c > .95 ) { if ( abs( y ) < .16 - .1 * ( o.z - 1. ) && abs( o.z - 1.15 ) < .16 ) { k = vec3( .95, .86, .66 ); q = o; } else if ( abs( y ) < .03 && o.z < 1. ) { k = vec3( .2 ); q = o; } } } }
	return k * lit / ( 1. + .55 * q.y * q.y );
}
vec3 hwPane( vec3 at, vec3 v, vec3 m, vec3 own, vec4 aux, vec3 sun, vec3 dome ) {
	float n = floor( vFront.x / ${Z(16)} + .5 ), hung = mod( n - 1., 4. ), r = floor( ( n - 1. ) / 4. ), W = aux.y / ${Z(50)}; vec2 p = vec2( vFront.x - n * ${Z(16)}, vFront.y - floor( ( vFront.y + 4. ) / ${Z(16)} ) * ${Z(16)} ); vec3 along = normalize( vec3( - m.y, m.x, 0. ) ), d = vec3( dot( v, along ), max( .02, - dot( v, m ) ), v.z );
	float lit = dot( dome, vec3( .333 ) ) * ( 1. - aux.w / 255. ); vec3 room = hwRoom( p, d, r, .36 * lit ), day = dome * .29 + sun * .13; vec2 w = fwidth( p );
	vec2 q = p + d.xz / d.y * .07; float seen = 1. - smoothstep( .004, .03, max( w.x, w.y ) );
	if ( hung > 1.5 && hung < 2.5 ) { float s = fract( q.y / .075 ), e = abs( fract( q.x / .42 + .5 ) - .5 ) * .42; room = own * day * ( e < .035 ? .85 : mix( .74, .55 + .4 * s, seen ) ); }
	else { if ( hung > .5 && hung < 1.5 ) { float side = W * ( .3 + .24 * hwDie( r + 3.1 ) ), e = abs( q.x ) - W + side + .02 * sin( q.y * 2.1 + r ); if ( e > 0. ) room = own * day * mix( .72, .68 + .24 * sin( q.x * 58. + 1.4 * sin( q.x * 17. + r ) ), seen ) * ( 1. - .35 * exp( - e * 30. ) ); else room *= .8 + .2 * smoothstep( 0., .12, - e ); }
		if ( aux.x < 254.5 && q.y > aux.x / ${Z(64)} ) room = own * day * mix( .78, .6 + .42 * smoothstep( .05, .3, fract( q.y / .05 ) ), seen ) * .92; }
	room *= .55 + .45 * smoothstep( 0., .13, W - .05 - abs( p.x ) );
	vec3 e2 = normalize( m + along * ( .05 * ( hwDie( r + 5.7 ) - .5 ) + .006 * sin( p.y * 3.1 + r ) ) + vec3( 0., 0., .06 * ( hwDie( r + 9.1 ) - .42 ) ) ), o = reflect( v, e2 ); float z = o.z / max( .05, length( o.xy ) ), g = atan( o.y, o.x ) + dot( at.xy, along.xy ) * .035, line = .045 + .04 * sin( g * 7. ) + .03 * sin( g * 17. + 1. ) + .02 * sin( g * 41. );
	vec3 sky = textureLod( uSkyMap, hwSkyAt( vec3( o.xy, max( o.z, .02 ) ) ), 1.5 ).rgb, low = z > - .04 ? dome * vec3( .05, .07, .035 ) : dome * vec3( .11, .125, .07 ); sky = mix( low, sky, smoothstep( line - .015, line + .02, z ) );
	float F = hung > 2.5 ? .55 : .2 + .8 * pow( 1. - saturate( - dot( v, m ) ), 5. ); return mix( room, sky * ( 1. - aux.w / 255. ), F );
}
vec3 hwWhole( vec3 c ) { return floor( ( c + .5 ) * .5 ); }
vec3 hwBarred( vec3 k ) { vec3 c = vec3( mod( floor( k.xy / 16. ), 16. ), floor( k.x / 256. ) + 4. * floor( k.y / 256. ) ) / 15.; return c * c; }
float hwLites( vec3 k, float wide ) {
	vec2 g = mod( k.xy, 16. ); float n = floor( vFront.x / ${Z(16)} + .5 ), high = floor( ( vFront.y + 4. ) / ${Z(16)} ) / 100., X = wide - ${or.toFixed(3)}; vec2 S = vec2( 2. * X, high ), p = vec2( vFront.x - n * ${Z(16)} + X, vFront.y - high * ${Z(1600)} - mod( k.z, 512. ) / 100. ), w = max( fwidth( p ), vec2( 1e-4 ) ), c = S / max( g, vec2( 1. ) );
	float close = k.z > 511.5 ? 1. : smoothstep( .0025, .006, max( w.x, w.y ) ), edge = max( smoothstep( - .5, .5, max( - p.x, p.x - S.x ) / w.x ), smoothstep( - .5, .5, max( - p.y, p.y - S.y ) / w.y ) ), t = .011;
	if ( g.x > ${Z(14.5)} ) { p = vec2( p.x + p.y, p.x - p.y ); w = max( fwidth( p ), vec2( 1e-4 ) ); c = vec2( .17 ); t = .0125; }
	vec2 r = max( vec2( t ), w * .45 ), d = abs( fract( p / c + .5 ) - .5 ) * c, a = clamp( ( r - d ) / w + .5, 0., 1. ); a = mix( min( vec2( .5 ), 2. * r / c ), a, smoothstep( 1.6, 3.4, c / w ) );
	return max( edge, close * max( a.x * step( 1.5, g.x ), a.y * step( 1.5, g.y ) ) );
}
`;function ca(e,t,n){let r=(t,n)=>{let r=e.fragmentShader.replace(t,()=>n);if(r===e.fragmentShader)throw Error(`No place: ${t}`);e.fragmentShader=r},i=a(t,n,ia,` if ( hwDeep > .5 && hwDeep < 253.5 ) {
	float r = ( hwDeep - 1. ) / ${Z(20)}; vec3 up = viewMatrix[ 2 ].xyz, flatly = normalize( vNormal ); float level = dot( flatly, up ); hwShelter = 1. - .6 * exp( - 1.1 * r );
	#if NUM_DIR_LIGHTS > 0
	if ( abs( level ) < .5 ) { vec3 L = directionalLights[ 0 ].direction, h = normalize( flatly - up * level ); float e = max( .03, dot( L, h ) ), t = max( 0., dot( L, up ) ) / e; hwFront = smoothstep( - 1., 1., ( r - t ) / ( hwSoft + .035 + .02 * t ) ); }
	#endif
}`),o=a(t,n,[`brick`,`board`],` if ( hwDeep > .5 ) diffuseColor.rgb *= mix( vec3( 1. ), vec3( .7, .66, .6 ), .75 * exp( - 4.5 * max( 0., vFront.y - .08 ) ) );`),s=a(t,n,[`solid`],` if ( vFront.z > 254.5 ) { outgoingLight = hwPane( hwP, normalize( hwP - cameraPosition ), hwN, vColor.rgb - 2. * hwWhole( vColor.rgb ), vAux, directionalLights[ 0 ].color * saturate( dot( directionalLights[ 0 ].direction, geometryNormal ) ) * hwSunny, hwDome( hwN ) ) + ( vAux.w > 0. ? vec3( 0. ) : reflectedLight.directSpecular ); vec3 k = hwWhole( vColor.rgb ); if ( k.x > .5 ) outgoingLight = mix( outgoingLight, ( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse ) / ( 1. - vAux.y / 255. ), hwLites( k, vAux.y / ${Z(50)} ) ); }`);i&&(e.vertexShader=aa+e.vertexShader.replace(`vAux = aux;`,`vAux = aux; vAux.z = 0.; vFront = vec3( uv, aux.z );`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,()=>`${oa}${s?sa:``}void main() {`),r(`float hwSunny = 1.;`,`float hwDeep = vFront.z, hwSoft = fwidth( hwDeep ) / ${Z(20)};${i}
float hwSunny = 1.;`),r(`hwSunny = hwDapple( vDirectionalShadowCoord[ 0 ].xyz );`,`hwSunny = hwFront * hwDapple( vDirectionalShadowCoord[ 0 ].xyz );`),r(`float hwO = hwOpen( hwP, hwN )`,`float hwO = hwShelter * hwOpen( hwP, hwN )`),s&&r(`#include <color_fragment>`,`#include <color_fragment>
if ( vFront.z > 254.5 ) { vec3 k = hwWhole( vColor.rgb ); diffuseColor.rgb = k.x > .5 ? hwBarred( k ) : vColor.rgb - 2. * k; }`),o&&r(`#include <lights_physical_fragment>`,`{ float hwDeep = vFront.z;${o}
}
#include <lights_physical_fragment>`),s&&r(`#ifdef HW_OUT
	{ float hwG = hwAir(`,`#ifdef HW_OUT
${s}
	{ float hwG = hwAir(`))}var la=5,ua=new Set([`paint`,`plank`,`parquet`,`carpet`,`tile`,`concrete`,`stamped`,`marble`,`ply`,`brushed`,`peel`,`knock`]),da=(e,t=null,n=t&&i(t))=>`${un}vec3 hwDeal = vec3( 1. ); float hwLean = 0., hwTurn = 0., hwBleach = 0.;
${n?n.head:q[e]?.head??``}
void hwLay( vec2 m ) { hwDx = dFdx( m ); hwDy = dFdy( m ); ${n?n.body:q[e]?.glsl??`hwTake( m / uTile, 1. / uTile );`} }
`;function eo(e,t,[n,r]){t.byteOffset&3&&(t=t.slice());let i=new Uint32Array(t.buffer,t.byteOffset,t.length>>2),a=new Uint16Array(i.length),o=0;for(;o<i.length&&i[o]>=0xff000000;o++)a[o]=i[o];let s=o===i.length;return e.format=s?ut:F,e.image={data:s?new Uint8Array(a.buffer):t,width:n,height:r},e.unpackAlignment=s?1:4,e.needsUpdate=!0,e}var to=null,no=()=>to??=(()=>{let e=new Uint16Array(65536),t=49734321;for(let n=0;n<e.length;n++)t=Math.imul(t^t>>>15,739982445)+0x9e3779b9|0,e[n]=on.toHalfFloat(((t^t>>>13)>>>0)/4294967296);let n=new P(e,256,256,nn,ct);return n.wrapS=n.wrapT=G,n.minFilter=n.magFilter=L,n.needsUpdate=!0,{value:n}})(),Q={shingle:1.3,marble:.55,ply:.85},ro=new Set([`fabric`,`print`,`sheer`]),io={paint:.1,stamped:1,brushed:1,peel:1,knock:1,marble:0,plank:.8,parquet:.8,tile:1,tileset:1,carpet:1,concrete:1,shingle:1,timber:1,mulch:1,board:1,wood:.5,brick:1,grass:.7,stone:0},ao=(e,t=null)=>`
	{ float hwE = 1. - saturate( dot( geometryNormal, geometryViewDir ) ), hwW = ${e===null?`uKind == ${u(t,`fabric`)} ? vAux.w / 127. : 0.`:e===`fabric`?`vAux.w / 127.`:`0.`}, hwP = hwW <= 1.001 ? hwW : 0.; irradiance *= mix( 1. + .55 * hwE * hwE * hwE, .74 + .95 * hwE * hwE * ( 1. - .55 * hwE * hwE ), hwP );
	#ifdef HW_VB
	irradiance += uSky * PI * .085 * vAux.y / 255.;
	#endif
	}`,$=`
	{ float hwE = 1. - saturate( dot( geometryNormal, geometryViewDir ) ); irradiance *= 1. + .55 * hwE * hwE * hwE; }`,oo=`
	if ( vAux.y > 127.5 ) irradiance += uSky * PI * ( gl_FrontFacing ? .04 : .27 );${$}`,so=`pcPage = floor( vPic.x * .5 ); pcGrain = floor( vPic.y * .5 ); pcP = vPic - 2. * vec2( pcPage, pcGrain );   vec4 pcPx = pcPage < float( textureSize( uPages, 0 ).z ) ? texture( uPages, vec3( pcP, pcPage ) ) : vec4( .36, .33, .28, .5 ); diffuseColor.rgb *= pcPx.rgb;
if ( pcGrain == 1. ) { vec3 pcW = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition; vec2 q = pcW.xy * 420., i = floor( q ); float pcF = 1. - smoothstep( .35, 1.1, max( fwidth( q.x ), fwidth( q.y ) ) ); vec2 p = fract( i * vec2( .1031, .1137 ) ); p += dot( p, p.yx + 33.33 ); diffuseColor.rgb *= 1. + pcF * ( .34 * fract( ( p.x + p.y ) * p.x * 17.3 ) - .17 ); }`,co=`{ const float t = 1. / ${j}.; float pcDeep = pcGrain == 1. ? .0035 : pcGrain == 2. ? .006 : pcGrain == 3. ? .0002 : .0011; vec3 q0 = dFdx( - vViewPosition ), q1 = dFdy( - vViewPosition ); vec2 s0 = dFdx( pcP ), s1 = dFdy( pcP ); float pcD = s0.x * s1.y - s0.y * s1.x;
if ( abs( pcD ) > 1e-12 ) { vec3 pcU = ( q0 * s1.y - q1 * s0.y ) / pcD, pcV = ( q1 * s0.x - q0 * s1.x ) / pcD; float pcL = max( 0., .5 * log2( max( 1e-20, max( dot( s0, s0 ), dot( s1, s1 ) ) ) ) - log2( t ) - .5 ), lu = max( 1e-4, length( pcU ) ), lv = max( 1e-4, length( pcV ) ), gu = textureLod( uPages, vec3( pcP + vec2( t, 0. ), pcPage ), pcL ).a - textureLod( uPages, vec3( pcP - vec2( t, 0. ), pcPage ), pcL ).a, gv = textureLod( uPages, vec3( pcP + vec2( 0., t ), pcPage ), pcL ).a - textureLod( uPages, vec3( pcP - vec2( 0., t ), pcPage ), pcL ).a; normal = normalize( normal - pcU / lu * clamp( gu * pcDeep / ( 2. * t * lu ), -.9, .9 ) - pcV / lv * clamp( gv * pcDeep / ( 2. * t * lv ), -.9, .9 ) ); } }`,lo=e=>/^(brushed|stamped|peel|knock)$/.test(e)?`plaster`:/^(wood|oak|stone|stonewall|leather|bark\w*)$/.test(e)?`bare`:e,uo=[`lampshade`,`milk`],es=[`glass`,`slats`,`gauze`],ts=[`grass`,`road`,`glass`,`print`,`sheer`,`frost`,`milk`,`lampshade`],ns=[...ts,`fabric`,`slats`,`gauze`],rs=[...ns,`bark`,`barkplate`,`barksmooth`],is=`#ifdef USE_BATCHING
if ( uAir.z > 0. ) { vec4 hwA = batchingMatrix * vec4( transformed, 1. ); vec2 hwF = batchingMatrix[ 3 ].xy; transformed += inverse( mat3( batchingMatrix ) ) * hwTree( hwA.xyz, hwF, hwA.z - batchingMatrix[ 3 ].z, hwManner( aux.z ), hwPush( hwF ) ); }
#endif
#include <project_vertex>`,as=`vAcross = uv.x < 1.5 ? 0. : 1.; vShade = uv.x - 2. * vAcross; vBlur = vec4( 0., 0., 0., -1. );
if ( uv.y < -${(at-.5).toFixed(1)} ) { float hwQ = floor( - uv.y - ${at.toFixed(1)} + .5 ); vec2 hwO = vec2( mod( hwQ, 256. ), mod( floor( hwQ / 256. ), 256. ) ) / 127. - 1.; vec3 hwM = vec3( hwO, 1. - abs( hwO.x ) - abs( hwO.y ) ); if ( hwM.z < 0. ) hwM.xy = ( 1. - abs( hwM.yx ) ) * vec2( hwM.x < 0. ? -1. : 1., hwM.y < 0. ? -1. : 1. ); vBlur = vec4( normalize( normalMatrix * hwM ), floor( hwQ / 65536. ) / 100. ); }`,os=`hwThin = vBlur.w < 0. ? 0. : smoothstep( .18, .5, fwidth( vAcross ) ); diffuseColor.rgb *= mix( 1., vBlur.w / max( vShade, .05 ), hwThin );`,ss=`vec3 hwTo = pointLight.position - geometryPosition; if ( pointLight.distance <= 0. || dot( hwTo, hwTo ) < pointLight.distance * pointLight.distance ) {`,cs=(e,t)=>`( ${e} > .9 ? max( ${t}.x, 1.5 * ${t}.z ) : ${e} > .55 ? 0. : ${e} > .2 ? ${t}.y : ${t}.x )`;function ls(e){let t=dn(e),n=K(e),r=(t.era?[t.c,t.d,t.t]:n===`rock`||n===`granite`?(t.c??``).split(`,`):[]).filter(e=>/^#[0-9a-f]{6}$/i.test(e??``)).map(e=>M(e));if(!r.length)return[255,255,255];let i=(t.f??``).split(`,`).map(Number),a=r.reduce((e,t,n)=>e+(i[n]||1),0),o=new B(...[0,1,2].map(e=>{let n=r.reduce((t,n,r)=>t+n[e]*(i[r]||1),0)/a;return t.era?Math.min(1,n/Math.min(1,Math.max(.02,...r.map(t=>t[e]))*1.12)):n})).convertLinearToSRGB();return[o.r,o.g,o.b].map(e=>Math.round(e*255))}var us=class e{anisotropy;small;cache=new Map;tex=new Map;sifts=!0;half=!0;uniforms={...f(),...tt(),uLightK:{value:1},uShade:{value:(()=>{let e=new P(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e})()},uAmb:{value:new B},uSky:{value:new B},uLamp:{value:new B},uGlow:{value:new H(1,1,1,.3)},uPoolRoom:{value:[,,,,,].fill(-1)},uKin:{value:[]},uVeil:{value:[]},uDusk:{value:new B},uSunB:{value:new B(0,0,0)},uBakeSize:{value:new W(1,1)},uLight:{value:null},uDome:{value:Array.from({length:4},()=>new z)},uOpen:{value:null},uOpenA:{value:new z(0,0,-1e6)},uOpenB:{value:new z(1,1,1)},uTint:{value:[]},uGlowOut:{value:new H(1,1,1,.3)},uPane:{value:0},uSkyMap:{value:null},uWet:{value:0},uSnow:{value:0},uHaze:{value:new W(.007,0)},uWind:{value:new W},uAir:{value:new H(.923,.385,0,0)},uTime:{value:0},uMist:{value:new B},uMistAt:{value:new W},uPages:{value:null}};gallery;get card(){return this.gallery.card}set card(e){this.gallery.card=e}indoorEnv=null;yard;prints={uPrints:{value:null},uPrintM:{value:Array(64).fill(1)}};print(){if(this.from)return this.from.print();let e=x.on?256:512,t=J.length,n=this.prints.uPrints.value,r=this.longer?.t??n,i=r?this.printed:0,a=[];for(let e=0;e<t;e++)(e>=i||this.laid[e]!==E(e))&&a.push(e);if(!a.length)return;this.onprint?.();let o=e*e*4,s=r&&t<=r.image.depth,c=s?r.image.data:new Uint8Array(o*(r?Math.min(64,Math.ceil(t/4)*4):t));r&&!s&&c.set(r.image.data),this.printed=t;for(let t of a)if(this.laid[t]=E(t),this.pale.delete(t),this.prints.uPrintM.value[t]=J[t].metres[0],O(this.laid[t])){this.pale.add(t);let{ground:e,colors:n}=J[t].spec,r=new B(...M(e));n.length&&r.lerp(new B(...M(n[0])),.3),r.convertLinearToSRGB(),new Uint32Array(c.buffer,o*t,o/4).fill((255<<24|Math.round(r.b*255)<<16|Math.round(r.g*255)<<8|Math.round(r.r*255))>>>0)}else c.set(g(t,e),o*t);if(s){for(let e of a)this.layer(e);return}r!==n&&r.dispose();let l=new sn(c,e,e,c.length/o);l.format=F,l.colorSpace=N,l.wrapS=l.wrapT=G,l.magFilter=L,l.minFilter=V,l.generateMipmaps=!0,l.anisotropy=this.anisotropy,this.card&&!x.on&&ii(l,this.card,()=>this.longer?.t===l&&this.longer.owed.length>0),n&&this.shownPrints.has(n)&&this.steps?this.longer={t:l,owed:Array.from({length:l.image.depth},(e,t)=>t)}:(this.longer=null,n?.dispose(),this.prints.uPrints.value=l,X(l,()=>{this.shownPrints.add(l)}),l.needsUpdate=!0)}printed=0;laid=[];layer(e){let t=this.longer;if(t){t.owed.includes(e)||t.owed.push(e);return}let n=this.prints.uPrints.value;this.shownPrints.has(n)&&n.addLayerUpdate(e),n.needsUpdate=!0}onprint=null;onpattern=null;steps=!1;longer=null;get owing(){return this.steps=!0,!!this.longer}step(e,t=this.pace){this.steps=!0;let n=this.longer;if(!n)return!1;let{t:r,owed:i}=n;for(let e of i.splice(0,t))r.addLayerUpdate(e);return r.needsUpdate=!0,e.initTexture(r),i.length||(this.longer=null,this.prints.uPrints.value?.dispose(),this.prints.uPrints.value=r,this.shownPrints.add(r)),!0}pace=3;pale=new Set;shownPrints=new WeakSet;around=s();mirrored=!1;taps=6;told={uTaps:{value:la}};from=null;beside(e){this.from=e,this.prints=e.prints,this.yard.from=e.yard,this.half=e.half,this.sifts=e.sifts;let t=this.uniforms,n=t.uTint.value;for(let r=n.length;r<e.uniforms.uTint.value.length;r++)n.push(new H(1,1,1,1)),t.uKin.value.push(r),t.uVeil.value.push(1);return this.around.uSlot.value=p(n.length),this.nightly=e.nightly||e.lamplit,this.quality(e.mirrored,e.taps,e.soft),this}get grade(){return`${this.mirrored}|${this.taps}|${this.soft}`}get fine(){return this.soft}darkroom=new d(this.uniforms);soft=!1;constructor(e,t,n=!1,r=null,i=!1){this.anisotropy=e,this.small=i,this.yard=new C(e,r,i),o(),this.setOpen(null),this.setTints(t),this.gallery=new ra(e,n,()=>{this.uniforms.uPages.value=this.gallery.texture}),this.uniforms.uPages.value=this.gallery.texture}quality(e,t,n=!0){if(this.mirrored=e,this.around.uSlot.value.length||(this.around.uSlot.value=p(this.uniforms.uTint.value.length)),this.taps=t,this.told.uTaps.value=Math.min(la,t),n!==this.soft){this.soft=n;for(let e of this.cache.values())e.name.startsWith(`slats`)?e.alphaToCoverage=n:e instanceof st&&e.uniforms.leaf?.value&&(n?e.defines.HW_SOFT=``:delete e.defines.HW_SOFT,e.alphaToCoverage=n)}for(let e of[...this.cache.values(),...this.apart,...this.others])e.needsUpdate=!0}develop(e){this.darkroom.narrow=!this.half,this.darkroom.update(e)}learn(e){return this.darkroom.narrow=!this.half,this.darkroom.update(e,!0)??new Set}setOpen(e){let t=this.uniforms,n=new cn(e?e.data:new Uint8Array([255,128,128,128]),...e?.n??[1,1,1]);n.format=F,n.minFilter=n.magFilter=L,n.unpackAlignment=4,n.needsUpdate=!0,t.uOpen.value?.dispose(),t.uOpen.value=n,e?(t.uOpenA.value.set(...e.a),t.uOpenB.value.set(1/(e.b[0]-e.a[0]),1/(e.b[1]-e.a[1]),1/(e.b[2]-e.a[2]))):t.uOpenA.value.set(0,0,-1e6)}setKin(e){let t=this.uniforms.uKin.value;for(let n=0;n<t.length;n++)t[n]=e[n]??n}pictured(e){let t=this.make(`picture`,`vb`),n=t.onBeforeCompile;return t.name=`picture|elsewhere`,D(t)?t.uniforms.uPages=e:t.onBeforeCompile=(r,i)=>{n.call(t,r,i),r.uniforms.uPages=e},this.others.add(t),t.addEventListener(`dispose`,()=>this.others.delete(t)),t}others=new Set;get guest(){return this.uniforms.uTint.value.length-1}get loft(){return this.uniforms.uTint.value.length-2}glim=0;get dark(){return this.uniforms.uTint.value.length-3}setTints(e){let t=this.uniforms.uTint,n=t.value;t.value=Array.from({length:Math.max(n.length,x.on?x.kit.ROOMS:0,Math.ceil((e.length+3)/32)*32)},(t,r)=>new H(...e[r]??[1,1,1],n[r]?.w??1));let r=this.uniforms.uKin.value;for(let e=r.length;e<t.value.length;e++)r.push(e),this.uniforms.uVeil.value.push(1);if(x.on&&this.around.uSlot.value.length<t.value.length&&(this.around.uSlot.value=p(t.value.length,this.around.uSlot.value)),n.length&&n.length!==t.value.length)for(let e of this.cache.values())D(e)&&(e.defines.HW_ROOMS=t.value.length),e.needsUpdate=!0}static variant(e,t){return e.startsWith(`ext`)?`out`:e!==`door`&&!t.includes(`+`)&&(ua.has(K(t))||t.endsWith(`!`))?`lm`:`vb`}textures(e){if(this.from)return this.from.textures(e);let t=q[K(e)],n=v(e),r=this.tex.get(n);if(r)return r;!O(n)&&!T(n)&&this.onpattern?.(e);let i=O(n),a=(...e)=>new Uint8Array(e),o=i?{size:[1,1],metres:[1,1],mean:1,map:t?.masks?a(128,128,0,128):a(...ls(n),242),normal:t?.masks?a():a(128,128,255,255)}:this.drawn(e),s=(e,t)=>{let r=new P(e,o.size[0],o.size[1],F);return r.wrapS=r.wrapT=G,r.magFilter=L,r.minFilter=V,r.generateMipmaps=!0,r.anisotropy=this.anisotropy,t&&(r.colorSpace=N),r.onUpdate=()=>{let{data:e,width:i,height:a}=r.image;r.image.data=null,t&&e&&this.chip(n,r,e,i,a)},r.needsUpdate=!0,r};return this.tex.set(n,r={map:o.etc?x.kit.chipped(o,this.card):s(o.map,!t?.masks),normal:o.normal.length&&!x.on?eo(s(o.normal,!1),o.normal,o.size):null,worn:new Set,mean:o.mean,metres:o.metres,...x.on&&t?.masks&&!i?{raw:o}:{},...i||w(n)?{wait:[]}:{},...i?{plain:!0}:{}}),r}chips=null;chip(e,t,n,r,i){if(!this.chips||!this.card||!li.worth(r,i)||n.byteLength!==n.buffer.byteLength||w(e))return;let{version:a}=t,o=this.card;this.chips.take({px:n,w:r,h:i,wanted:()=>this.tex.get(e)?.map===t&&t.version===a,put:n=>{let a=this.tex.get(e),s=new en(n.map((e,t)=>({data:e,width:Math.max(1,r>>t),height:Math.max(1,i>>t)})),r,i,I);s.wrapS=s.wrapT=G,s.magFilter=t.magFilter,s.minFilter=t.minFilter,s.anisotropy=t.anisotropy,s.colorSpace=t.colorSpace,s.onUpdate=()=>{for(let e of s.mipmaps)e.data=null},s.needsUpdate=!0,o.initTexture(s),a.map=s;for(let e of a.worn)e.map=s;t.dispose()}})}bare(e){let t=e.material;if(Array.isArray(t)||!t.name)return!1;let n=t.name.split(`|`)[0].replace(`+`,``);if(K(n)===`print`){if(this.longer)return!0;if(!this.pale.size)return!1;let t=e.geometry.getAttribute(`aux`);if(t){for(let e=0;e<t.count;e+=3)if(this.pale.has(t.getW(e)))return!0}return!1}let r=v(n);return!!r&&!!this.tex.get(r)?.plain}get settled(){if(this.pale.size||this.longer)return!1;for(let e of this.tex.values())if(e.wait)return!1;return!0}stray(){for(let e of this.pale)if(!O(this.laid[e]))return this.laid[e];for(let[e,t]of this.tex)if(t.wait&&!O(e)&&!w(e)){if(t.plain||T(e))return e;delete t.wait}return null}drawn(e){let t=_(e);return this.small&&!t.half?er(t):t}fill(e){let t=b(e);if(t!==null){let n=x.on?256:512,r=this.longer?.t??this.prints.uPrints.value;r&&this.laid[t]===e&&this.pale.delete(t)&&(r.image.data.set(g(t,n),n*n*4*t),this.layer(t));return}let n=this.tex.get(e),r=n?.wait;if(!n||!r||!n.plain&&!T(e))return;w(e)||delete n.wait,delete n.plain;let i=this.drawn(e);i.etc?(n.map.dispose(),n.map=x.kit.chipped(i,this.card)):((e,t)=>{e&&(e.dispose(),e.image={data:t,width:i.size[0],height:i.size[1]},e.needsUpdate=!0)})(n.map,i.map),i.normal.length&&n.normal&&(n.normal.dispose(),eo(n.normal,i.normal,i.size)),n.mean=i.mean,n.metres=i.metres,x.on&&/^(veins|grains)/.test(e)&&(n.raw=i);for(let e of r)e()}send(e,t){let n=b(t)===null?this.tex.get(t):void 0;for(let t of n?[n.map,n.normal]:[this.prints.uPrints.value])t&&e.initTexture(t)}has=e=>{let t=b(e);return t===null?this.tex.has(e):(this.from??this).laid[t]===e};get(t,n,r=!1){let i=e.variant(t,n),a=n===`glass`&&t!==`ext:site`,o=`${n}|${i}|${a}${t===`ext:grove`?`|grove`:``}${r?`|many`:``}`;n===`print`&&this.print();let s=this.cache.get(o);return s||(this.cache.set(o,s=this.make(n,i,a,void 0,t===`ext:grove`)),s.name=o,t===`ext:grove`&&(D(s)?s.defines.HW_GRAIN=1:s instanceof st||this.grained(s))),s}nightly=!1;days=new Set;lamplit=!1;daylit(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey;return ec.set(e,{before:t,key:n}),this.days.add(e),e.addEventListener(`dispose`,()=>this.days.delete(e)),e.onBeforeCompile=(n,r)=>{t.call(e,n,r),this.lamplit||(n.fragmentShader=n.fragmentShader.replace(te,``).replace(nt,``))},e.customProgramCacheKey=()=>`${n.call(e)}${this.lamplit?``:`|day`}`,e}lamplight(e){return e===this.lamplit?[]:(this.lamplit=e,[...this.days])}grained(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`void main() {`,`${y}
void main() {`).replace(`#include <opaque_fragment>`,`	if ( hwHeld( vColor.a, gl_FragCoord.xy ) ) discard;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${n.call(e)}|grain`}shade=null;get leafShade(){if(!this.shade){let e=this.yard.sprays.clone();e.repeat.set(.25,.25),this.shade=new an({map:e,alphaTest:ot,side:2})}return this.shade}far(e){let t=h(`far`,e.target.texture,this.uniforms,5,this.soft);return t.uniforms.uAlbum={value:new W(8,e.rows)},t.uniforms.uSprays={value:this.yard.sprays},this.apart.add(t),t.addEventListener(`dispose`,()=>this.apart.delete(t)),t}rim(){let e=h(`woods`,null,this.uniforms,5,this.soft);return e.name=`woods|out|rim`,this.apart.add(e),e.addEventListener(`dispose`,()=>this.apart.delete(e)),e}apart=new Set;make(e,i,o=!1,s,d=!1){let f=K(e),p=q[f],g=ro.has(f),_=g||f===`lampshade`?`fabric`:f;if(x.on&&(i!==`out`||s||!k(f)))return x.kit.surface(this.couch,e,_,i,o,s?.uniforms);if(f===`core`)return new lt({colorWrite:!1,depthWrite:!1,side:2});let v=this.uniforms.uTint.value.length;if(f===`glow`){let e=new lt({vertexColors:!0,fog:!1});return e.customProgramCacheKey=()=>`hwglow|${+!!s}|${v}`,e.onBeforeCompile=e=>{e.uniforms.uTint=this.uniforms.uTint,e.uniforms.uGlow=i===`out`?this.uniforms.uGlowOut:this.uniforms.uGlow,e.vertexShader=`attribute vec4 aux; varying float vOn, vLit, vShape, vUp, vFlame; uniform vec4 uTint[ ${v} ];
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOn = aux.w / 255.; vFlame = aux.y; vUp = normalize( mat3( modelMatrix ) * normal ).z; vLit = ${s?`1.`:`uTint[ int( aux.z + .5 ) ].w`}; vShape = abs( dot( normalize( normalMatrix * normal ), normalize( ( modelViewMatrix * vec4( position, 1. ) ).xyz ) ) );`),e.fragmentShader=`uniform vec4 uGlow; varying float vOn, vLit, vShape, vUp, vFlame;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`// Lit glass is brightest where one looks straight through it and darker at the rim; unlit it is milk glass with light on it from above.
float hwOnNow = `+cs(`vOn`,`uGlow`)+`; if ( vFlame > .5 && hwOnNow < .04 ) discard; 
outgoingLight = mix( outgoingLight / max( .3, max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) ) ) * vec3( .97, 1., 1.03 ) * uGlow.w * ( .8 + .2 * vUp + .25 * pow( vShape, 8. ) ), outgoingLight * ( .5 + .6 * mix( vShape * vShape, 1., .85 * smoothstep( .8, .99, abs( vUp ) ) ) ) * ( 1.5 + .7 * vShape ) * hwOnNow, clamp( hwOnNow * vLit * 4. / max( .001, uGlow.z ), 0., 1. ) );
#include <opaque_fragment>`)},e}if(i===`out`&&!s&&k(f))return h(f,f===`blade`?null:f===`fallen`?this.yard.sheet:f===`woods`?this.yard.trees:this.yard.sprays,this.uniforms,5,this.soft);let y=new R({vertexColors:!0,roughness:1,metalness:1,fog:!1}),b=!1,C={},w=S(f,i,d),T=e=>w?ee(w).includes(e):f===e,E=i===`lm`&&(!!p?.relief||w===`floor`);if(f===`glass`)y.transparent=!0,y.depthWrite=!1,y.side=2,y.opacity=.1;else if(f===`leaf`||f===`twig`)y.map=this.yard.sprays,y.alphaTest=ot,y.alphaToCoverage=!0,y.side=2;else if(f===`veil`)y.transparent=!0,y.depthWrite=!1,y.side=2;else if(f===`gauze`)y.transparent=!0,y.depthWrite=!1,y.side=2;else if(f===`slats`)y.side=2,y.alphaToCoverage=this.soft;else if(f===`leafsolid`||f===`blade`)y.side=2;else if(de[_]||p){let t=this.textures(g||uo.includes(f)?_:e.replace(`+`,``)),n=dn(e);C={uTile:{value:new W(...t.metres)}};for(let[e,t]of Object.entries(p?.uniforms?.(n)??{}))C[e]={value:typeof t==`number`?t:t.length===4&&typeof t[0]==`number`?new H(...t):t.map(e=>new z(...e))};y.map=t.map;let{worn:r}=t;r.add(y),y.addEventListener(`dispose`,()=>r.delete(y)),y.color.setScalar(1/t.mean),b=!0;let i=n.era?1:io[f]??.8;C.uRelief={value:i&&t.normal||l()},i&&t.normal?(y.normalMap=l(),y.normalScale.set(i,i)):w&&w!==`stones`&&(y.normalMap=l(),y.normalScale.set(0,0)),t.wait?.push(()=>{C.uTile.value.set(...t.metres),y.color.setScalar(1/t.mean)})}return w&&Object.assign(C,m(w,f),{uPaned:{value:+o},uMoves:{value:+!!s}}),(g||f===`leather`)&&(y.side=2),f===`sheer`&&(y.transparent=!0,y.depthWrite=!1),y.transparent&&(y.forceSinglePass=!0),i===`out`&&!y.transparent&&(y.polygonOffset=!0,y.polygonOffsetFactor=/^(grass|road|pave|slab|paver|brickpave|concrete|mulch)$/.test(f)?1e-5:1,y.polygonOffsetUnits=0),y.shadowSide=f===`leaf`||f===`twig`||f===`leafsolid`?null:2,y.onBeforeCompile=e=>{let l=i===`out`||!this.mirrored?null:this.around,d=es.some(T),ee=uo.some(T),m=T(`milk`),h=!!w&&i===`vb`&&!!l,_=!!l&&this.soft&&/^(floor|hard|plain|stones|clear)$/.test(w);Object.assign(e.uniforms,this.uniforms,this.told,b?{uBroad:no()}:void 0,C,s?.uniforms,l,f===`print`||w===`cloth`?this.prints:void 0);let y=i===`out`||!!s&&!l,x=E&&this.soft,S=i===`vb`&&this.taps>5&&/^[hsp]|cloth/.test(w),D=`${w?`uniform int uKind; uniform vec4 uOf; uniform float uDeep;
`:``}#define HW_BROAD
${this.sifts?`#define HW_SHADE
`:``}${w?`#define HW_SHARED
`:/^(brick|tile|tileset)$/.test(f)?`#define HW_MASK
`:``}#define HW_SLOPES ${this.soft?`.03`:`.008`}
${this.soft?``:`#define HW_LITE
`}${this.soft?`#define HW_TAPS ${this.taps}`:`#define HW_TOLD
#define HW_TAPS ${la}`}
${l?`#define HW_SLOTS 16
`:``}${_?`#define HW_GLANCE
`:``}#define HW_${i.toUpperCase()}
#define HW_POOL 5
#define HW_ROOMS ${v}
${s||h?`#define HW_SKIN
`:``}${h?`#define HW_BOTH
uniform float uMoves;
`:``}${T(`glass`)?`#define HW_GLASS
`:``}${o||w===`clear`&&(!s||h)?`#define HW_PANE
`:``}${x?`#define HW_RELIEF
`:``}${f===`slats`&&this.soft?`#define HW_SOFT
`:``}${d?`#define HW_FINE
`:``}${f===`frost`&&i!==`out`?`#define HW_FROST
`:``}${ee?`#define HW_LIT
`:``}`;e.vertexShader=D+`attribute vec4 aux; centroid varying vec4 vAux; uniform float uKin[ HW_ROOMS ]; flat varying float vKin;
#ifdef HW_FINE
varying vec2 vPane;
#endif
#ifdef HW_SLOTS
uniform vec2 uSlot[ HW_ROOMS ]; varying vec2 vSlot;
#endif
#ifdef HW_LM
attribute vec2 lm; varying vec2 vLm; uniform vec2 uBakeSize;
#endif
#ifdef HW_VB
centroid varying vec4 vLight; uniform vec4 uTint[ HW_ROOMS ]; uniform float uVeil[ HW_ROOMS ]; ${oe}
#ifdef HW_LIT
varying vec4 vTint;
#endif
#ifdef HW_FROST
${sr}
#endif
#ifdef HW_SKIN
uniform vec3 uSkin, uSkinC, uSkinH, uSkinS; uniform float uSkinRoom;
#endif
#if ! defined( HW_SKIN ) || defined( HW_BOTH )
attribute vec4 bake, bakec, bakeh, bakes; ${n}
#endif
#endif
${T(`solid`)?`varying float vAcross, vShade; flat varying vec4 vBlur;
`:``}`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAux = aux;
${T(`solid`)?`${w?`vAcross = 0.; vShade = 1.; vBlur = vec4( 0., 0., 0., -1. );`:``}${a(w,f,[`solid`],as)}`:``}
#ifdef HW_FINE
vPane = uv;
#endif
#ifdef HW_SKIN
${h?`if ( uMoves > .5 ) `:``}vAux.z = uSkinRoom;
#endif
vKin = uKin[ int( vAux.z + .5 ) ];
#ifdef HW_SLOTS
vSlot = uSlot[ int( vAux.z + .5 ) ];
#endif
#ifdef HW_FROST
${cr}
#endif
#if defined( HW_LIT ) && defined( HW_VB )
vTint = uTint[ int( vAux.z + .5 ) ];
#endif
#ifdef HW_LM
vLm = lm / uBakeSize;
#endif
#ifdef HW_VB
#ifdef HW_SKIN
${h?`if ( uMoves > .5 ) `:``}vLight = vec4( hwMix( .7, uSkin * uVeil[ int( vAux.z + .5 ) ], uSkinC, uSkinH, uSkinS * uVeil[ int( vAux.z + .5 ) ], uTint[ int( vAux.z + .5 ) ].w ), .7 );
#endif
#if ! defined( HW_SKIN ) || defined( HW_BOTH )
${h?`if ( uMoves < .5 ) `:``}vLight = vec4( hwMix( .7, hwWide( bake ) * uVeil[ int( ${f===`frost`?`( vAux.w > .5 ? vAux.w : vAux.z )`:`vAux.z`} + .5 ) ], hwWide( bakec ), hwWide( bakeh ), hwWide( bakes ) * uVeil[ int( ${f===`frost`?`( vAux.w > .5 ? vAux.w : vAux.z )`:`vAux.z`} + .5 ) ], uTint[ int( ${f===`frost`?`( vAux.w > .5 ? vAux.w : vAux.z )`:`vAux.z`} + .5 ) ].w ), .7 );
#endif
#endif`);let O=i===`out`?a(w,f,[`fabric`],oo)+a(w,f,[`print`,`sheer`,`carpet`,`grass`,`blade`],$):w===`cloth`?a(w,f,[`fabric`,`print`],ao(null,w)):w?a(w,f,[`carpet`],$):g?ao(f):/carpet|grass|blade/.test(f)?$:``,de=U.lights_fragment_begin,k=(e,t,n)=>{let r=e.replace(t,n);if(r===e)throw Error(`three.js lights differently`);return r},tt=k(k(de,/#pragma unroll_loop_start\s+(for \( int i = 0; i < NUM_POINT_LIGHTS; i \+\+ \) \{[\s\S]*?\})\s+#pragma unroll_loop_end/,`$1`),/#if defined\( USE_SHADOWMAP \) && \( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS[^\n]*\n[\s\S]*?#endif/,``),A=i===`out`?k(tt,`#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )`,`#if 0`):k(tt,/pointLight = pointLights\[ i \];([\s\S]*?RE_Direct\([^;]*;)/,(i===`lm`&&!this.soft?`if ( false ) {`:`if ( abs( uPoolRoom[ i ] - vKin ) < .5 ) {`)+` pointLight = pointLights[ i ]; ${ss}$1 } }`);i!==`lm`&&i!==`out`&&f!==`leaf`&&f!==`blade`&&(A=k(A,/(pointLight = pointLights\[ i \];[\s\S]*?)(RE_Direct\([^;]*;)/,`$1if ( dot( geometryNormal, directLight.direction ) > 0. ) $2`)),i===`vb`&&(A=k(A,/(getPointLightInfo\( pointLight, geometryPosition, directLight \);)/,`$1 { vec3 hwQ = pointLight.position - geometryPosition; directLight.color *= min( 1., dot( hwQ, hwQ ) * 2. ); }`)),x&&(A=k(A,/(getPointLightInfo\( pointLight, geometryPosition, directLight \);)/,`$1${w?`
	if ( uDeep > .5 )`:``}${ei}`)),A=k(A,/getDirectionalLightInfo\( directionalLight, directLight \);([\s\S]*?RE_Direct\([^;]*;)/,`getDirectionalLightInfo( directionalLight, directLight );${y?` directLight.color *= hwSunny;`:``} if ( ${f===`leaf`||f===`blade`?`true`:`dot( geometryNormal, directLight.direction ) > 0.`} ) {$1 }`),A=k(A,`#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )`,`#ifdef HW_LM
	reflectedLight.directDiffuse = vec3( 0. );
#endif
#ifdef HW_VB
	reflectedLight.directDiffuse *= .4;
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )`),y&&(A=`float hwSunny = 1.;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	hwSunny = hwDapple( vDirectionalShadowCoord[ 0 ].xyz );${i===`out`?``:` if ( vAux.z > .5 ) hwSunny = 1.;`}
#endif
${A}`),T(`picture`)&&(e.vertexShader=`varying vec2 vPic;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPic = uv;`),e.fragmentShader=`uniform highp sampler2DArray uPages; varying vec2 vPic;
`+e.fragmentShader.replace(`#include <map_fragment>`,`float pcPage = 0., pcGrain = 0.; vec2 pcP = vec2( 0. );${a(w,f,[`picture`],so)}`).replace(`#include <normal_fragment_maps>`,a(w,f,[`picture`],co))),b&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`hwLay( vMapUv ); vec4 sampledDiffuseColor = vec4( hwC, hwR ); diffuseColor.rgb *= hwC;`+a(w,f,[`print`],` { int hwL = int( vAux.w + .5 ); diffuseColor.rgb *= texture( uPrints, vec3( vMapUv / uPrintM[ hwL ], float( hwL ) ) ).rgb; }`)).replace(`#include <normal_fragment_maps>`,U.normal_fragment_maps.replaceAll(`texture2D( normalMap, vNormalMapUv )`,`vec4( hwN * .5 + .5, 1. )`)+a(w,f,[`carpet`],`
{ vec3 hwW = normalize( ( vec4( vViewPosition, 0. ) * viewMatrix ).xyz ); diffuseColor.rgb *= 1. + ( .11 + .08 * uP.x ) * hwLean * ( .5 + .9 * dot( hwW.xy, vec2( cos( hwTurn ), sin( hwTurn ) ) ) ); }`))),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${a(w,f,[`brick`],`{ vec3 q = uMortar[ 0 ].x >= 0. ? uMortar[ 0 ] : mix( vec3( .4, .37, .33 ) * mix( .07, 1., smoothstep( .004, .05, dot( vColor.rgb, vec3( .3333 ) ) ) )  , vColor.rgb * .94, smoothstep( .3, .5, dot( vColor.rgb, vec3( .3333 ) ) ) ); if ( vAux.y > .5 && uW.x > 5. ) q *= mix( vec3( .525 ) + .225 * vColor.rgb / max( .001, dot( vColor.rgb, vec3( .2126, .7152, .0722 ) ) ), vec3( 1. ), smoothstep( .3, .5, dot( vColor.rgb, vec3( .3333 ) ) ) )  ; if ( vAux.y > 6.5 && vAux.y < 7.5 && uW.x > 5. ) q *= .34  ; diffuseColor.rgb = mix( q * hwC * diffuse, diffuseColor.rgb * hwDeal, hwO ); }`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${a(w,f,[`timber`],`diffuseColor.rgb = mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( .3, .55, .15 ) ) ) * vec3( 1.13, 1.12, 1.08 ) + .02, clamp( hwBleach, 0., .95 ) );`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${a(w,f,[`plank`,`parquet`],`diffuseColor.rgb *= 1. + 1.1 * ( 1. - smoothstep( .012, .11, dot( vColor.rgb, vec3( .3, .59, .11 ) ) ) );`)}`);for(let[t,n]of[[`tile`,`.46`],[`tileset`,`.68`]])e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${a(w,f,[t],`diffuseColor.rgb = mix( uGrout[ 0 ].x >= 0. ? uGrout[ 0 ] : vColor.rgb * ${n}, diffuseColor.rgb, hwO );`)}`);f===`slats`&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
	{ vec3 hwW = normalize( ( vec4( vNormal, 0. ) * viewMatrix ).xyz ), hwE = normalize( ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ); vec4 hwZ = hwSlat( vPane, hwE, hwW, vAux.w / 255. * 90. ); hwAlong = hwZ.g; float hwC = hwZ.r, hwS = fwidth( vPane.y ) * 1.4;
	diffuseColor.rgb *= mix( ( 1.08 - .55 * smoothstep( -.8, .95, hwZ.g ) ) * ( 1. - .5 * .2 / ( .2 + hwS ) * smoothstep( .8 - 1.5 * hwS, 1., hwZ.g ) ), .76, max( hwZ.b, smoothstep( .14, .4, hwS ) ) ); diffuseColor.rgb *= mix( vec3( 1. ), vec3( .8, .84, .9 ), smoothstep( 55., 75., vAux.w / 255. * 90. ) );
	if ( vAux.y > 127.5 ) { float hwX = vPane.x * ( vAux.y - 128. ) / 40., hwF = fwidth( hwX ) + 1e-5, hwL = clamp( ( .0016 - abs( abs( hwX ) - .32 * ( vAux.y - 128. ) / 40. ) ) / hwF + .5, 0., 1. ) * min( 1., .0032 / hwF ); diffuseColor.rgb *= 1. - .18 * hwL; hwC = max( hwC, hwL ); }
	#ifdef HW_SOFT
	if ( hwC < .04 ) discard; diffuseColor.a = hwC;
	#else
	if ( hwC < .5 ) discard;
	#endif
	}`)),T(`gauze`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+a(w,f,[`gauze`],`	{ vec2 hwX = vPane / .0016, hwF = fwidth( hwX ); vec2 hwC = smoothstep( .32 - hwF, .32 + hwF, abs( fract( hwX ) - .5 ) ); diffuseColor.a = mix( max( hwC.x, hwC.y ), .45, smoothstep( .15, .5, max( hwF.x, hwF.y ) ) ); }`))),f===`bars`&&(e.fragmentShader=e.fragmentShader.replace(`void main() {`,`void main() {
	if ( length( vViewPosition ) > ${7 .toFixed(1)} ) discard;`)),T(`solid`)&&(e.fragmentShader=`varying float vAcross, vShade; flat varying vec4 vBlur;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
float hwThin = 0.;`+a(w,f,[`solid`],os)).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
	if ( hwThin > 0. ) normal = normalize( mix( normal, vBlur.xyz, hwThin ) );`)),e.fragmentShader=D+`${dr}${f===`print`||w===`cloth`?`uniform sampler2DArray uPrints; uniform float uPrintM[ 64 ];
`:``}${g||w===`cloth`?`uniform vec3 uSky;
`:``} centroid varying vec4 vAux; flat varying float vKin; uniform float uPoolRoom[ HW_POOL ];
#ifdef HW_FINE
varying vec2 vPane;
#endif
${w===`clear`?`uniform float uPaned;`:``}${T(`glass`)?le:f===`slats`?`uniform vec3 uSky; ${ue} float hwAlong;`:``}
#ifdef HW_LIT
#ifdef HW_OUT
uniform vec4 uGlowOut;
#else
uniform vec4 uGlow; varying vec4 vTint;
#endif
#endif
#ifdef HW_PANE
uniform float uPane;
#endif
#ifndef HW_LM
uniform sampler2D uSkyMap; ${re} ${ce} ${te}
#endif
#ifdef HW_OUT
${ie}
#endif
${y?r:``}uniform vec3 uMist; uniform vec2 uMistAt;
#ifdef HW_LM
varying vec2 vLm; uniform sampler2D uLight; uniform float uLightK;
#endif
#ifdef HW_VB
centroid varying vec4 vLight;
#endif
#ifdef HW_SLOTS
varying vec2 vSlot; ${l?ae:``}${_?`${ne}float hwGlaze = 0.; vec3 hwSeen = vec3( 0. );`:``}
#endif
#ifdef HW_FROST
${lr}
#endif
`+e.fragmentShader.replace(`#include <normalmap_pars_fragment>`,`#include <normalmap_pars_fragment>
${b?da(f,w):``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp( ${w?`( uOf.x > .5 ? 1. : vAux.x / 255. )`:p?.gloss||f===`grass`||f===`road`?`1.`:`vAux.x / 255.`} * ${b&&f!==`road`?`hwR`:T(`solid`)?c(w,f,[`solid`],`1. + .8 * hwThin`,`1.`):`1.`}${w?Object.entries(Q).filter(([e])=>T(e)).map(([e,t])=>` * ${c(w,f,[e],String(t),`1.`)}`).join(``):Q[f]?` * ${Q[f]}`:``}, .045, 1. );`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = ${c(w,f,i===`out`?rs:ns,`0.`,`vAux.y / 255.`)};`).replace(`#include <lights_fragment_begin>`,A).replace(`#include <lights_fragment_maps>`,`vec3 hwN = inverseTransformDirection( geometryNormal, viewMatrix ), hwP = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition;
#ifdef HW_LM
	vec4 hwL = texture2D( uLight, vLm ); hwL.rgb *= uLightK;
${x?`${w?`	if ( uDeep > .5 )
`:``}${ti}`:``}#endif
#ifdef HW_VB
	vec4 hwL = vLight;${S?ri:``}
#endif
#ifndef HW_LM
	#ifdef HW_VB
	if ( vAux.z < .5 )
	#endif
	{
	float hwO = hwOpen( hwP, hwN )${` * ${c(w,f,ts,`1.`,`( 1. - vAux.w / 255. )`)}`.replace(/^ \* 1\.$/,``)}; irradiance = hwDome( hwN ) * hwO;${y?`   irradiance *= mix( vec3( 1. ), uLeafC.z * vec3( .99, 1., 1.02 ), hwLeafy );`:``}
	if ( material.roughness < ${w?`( uOf.y > .5 ? .36 : .6 )`:se.has(f)?`.36`:`.6`} ) { vec3 hwR = inverseTransformDirection( reflect( - geometryViewDir, geometryNormal ), viewMatrix ); vec3 hwK = textureLod( uSkyMap, hwSkyAt( vec3( hwR.xy, max( hwR.z, .02 ) ) ), material.roughness * 7. ).rgb; radiance = ( hwR.z > 0. ? hwK : mix( hwK * vec3( .16, .18, .1 ), hwK, exp( hwR.z * 30. ) ) ) * hwO; }
	else radiance = vec3( dot( irradiance, vec3( .07 ) ) );
${nt}	}
#endif
#ifndef HW_OUT
	#ifdef HW_VB
	if ( vAux.z > .5 )
	#endif
	{
	#ifdef HW_SLOTS
	#ifdef HW_GLANCE
	hwGlaze = hwGlance( hwP, inverseTransformDirection( nonPerturbedNormal, viewMatrix ), material.roughness ); if ( hwGlaze > 0. ) hwSeen = hwGlass( hwP, hwN - uGlassOn.xyz, material.roughness );
	#endif
	vec4 hwA = ${_?`hwGlaze < .99 && `:``}material.roughness < .8 ? hwAround( vSlot.x < - .5 ? - 1. : floor( vSlot.x + .5 ), hwP, inverseTransformDirection( reflect( - geometryViewDir, geometryNormal ), viewMatrix ), material.roughness ) : vec4( 0. );
	#else
	vec4 hwA = vec4( 0. );
	#endif
${w||t.has(f)?`	${w?`if ( uOf.z > .5 ) `:``}hwA.rgb *= mix( vec3( 1. ), diffuseColor.rgb / max( .02, max( diffuseColor.r, max( diffuseColor.g, diffuseColor.b ) ) ), .4 );
`:``}	#ifdef HW_VB
		irradiance = hwL.rgb * ( .9 + .1 * hwN.z ); radiance = mix( hwL.rgb * .19, hwA.rgb, hwA.a );
	#else
		irradiance = hwL.rgb; radiance = mix( hwL.rgb * .19, hwA.rgb * ( .35 + .65 * hwL.a ), hwA.a );
	#endif
	#ifdef HW_GLANCE
	radiance = mix( radiance, hwSeen, hwGlaze );
	#endif
	}
#endif${f===`slats`?`
	
	if ( vAux.y > 127.5 ) { if ( gl_FrontFacing ) irradiance += uSky * ( .14 + .05 * hwAlong ); else irradiance = max( irradiance, hwDome( hwN ) * .55 ); }`:``}${O}`).replace(`#include <opaque_fragment>`,`${f===`sheer`?`	{ float hwN3 = max( abs( dot( normal, normalize( vViewPosition ) ) ), .18 ); diffuseColor.a = 1. - pow( 1. - vAux.w / 255. * .96, 1. / hwN3 ); }
`:``}#ifdef HW_LIT
	${w?`if ( uKind == ${u(w,`lampshade`)} ) `:``}{
	#ifdef HW_OUT
	vec4 hwG3 = uGlowOut; vec3 hwHue = vec3( 1. ); float hwW3 = 1.;
	#else
	vec4 hwG3 = uGlow; float hwW3 = vTint.w; vec3 hwHue = mix( vec3( 1. ), vTint.rgb, .5 );
	#endif
	float hwOn = hwW3 * ${cs(`vAux.y / 255.`,`hwG3`)};
	${m?``:`outgoingLight *= 1. - .84 * min( 1., hwOn * .9 );`}
	outgoingLight += diffuseColor.rgb * hwHue * vAux.w / 255. * hwOn * ${m?`1.25`:`1.3`} * mix( ${m?`.2`:`.85`}, 1., saturate( abs( dot( normal, normalize( vViewPosition ) ) ) ) ); }
#endif
#ifdef HW_FROST
${ur}
#endif
#ifdef HW_GLASS
		float hwF = pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 4. );
	diffuseColor.a = clamp( .07 + .5 * hwF + .5 * max( max( totalSpecular.r, totalSpecular.g ), totalSpecular.b ), 0., .85 );
	outgoingLight = totalSpecular * 1.4 + totalDiffuse * .25;
	#ifdef HW_GLANCE
	{ float hwF = hwGlaze * ( .13 + .87 * pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 5. ) ); outgoingLight = mix( outgoingLight * diffuseColor.a, hwSeen, hwF ); diffuseColor.a = mix( diffuseColor.a, 1., hwF ); outgoingLight /= max( diffuseColor.a, .001 ); }
	#endif
	{ float hwSmoke = ( 1. - smoothstep( .008, .02, vColor.g ) ) * .87; outgoingLight *= 1. - .5 * hwSmoke; diffuseColor.a = max( diffuseColor.a, hwSmoke ); }
	#ifdef HW_SKIN
	if ( ${h?`uMoves > .5 && `:``}vAux.w > 0. ) { float hwM5 = vAux.w / 255. * ( .16 + .84 * pow( 1. - saturate( abs( dot( normal, normalize( vViewPosition ) ) ) ), 4. ) ), hwA5 = 1. - ( 1. - diffuseColor.a ) * ( 1. - hwM5 ); outgoingLight = ( outgoingLight * diffuseColor.a * ( 1. - hwM5 ) + radiance * hwM5 ) / hwA5; diffuseColor.a = hwA5; }
	#endif
	#ifdef HW_PANE
		${w?`if ( uPaned > .5 ) {`:``}
		vec3 hwV = normalize( vViewPosition ), hwR = inverseTransformDirection( reflect( - hwV, normal ), viewMatrix );
		vec3 hwE = texture2D( uSkyMap, hwSkyAt( vec3( hwR.xy, .03 ) ) ).rgb; float hwTop = .075 + .04 * sin( hwR.x * 9. + 1.7 ) + .04 * sin( hwR.y * 14. ) + .025 * sin( ( hwR.x - hwR.y ) * 31. );
		vec3 hwK = mix( mix( hwE * vec3( .27, .29, .18 ), hwE * vec3( .2, .23, .18 ), smoothstep( - .14, .03, hwR.z ) ), texture2D( uSkyMap, hwSkyAt( vec3( hwR.xy, max( hwR.z, .03 ) ) ) ).rgb, smoothstep( hwTop - .07, hwTop + .07, hwR.z ) );
		vec3 hwD = hwK * ( .125 + .63 * pow( 1. - saturate( dot( normal, hwV ) ), 5. ) ) / .75 + totalSpecular * .5;
		diffuseColor.a = mix( diffuseColor.a, mix( .75, .3, vAux.w / 255. ), uPane ); outgoingLight = mix( outgoingLight, hwD, uPane );${w?` }`:``}
	#endif
	{ vec2 hwM = vec2( floor( vAux.y / 16. + .01 ), mod( floor( vAux.y + .5 ), 16. ) ); float hwL = smoothstep( ${6.2.toFixed(1)}, ${7 .toFixed(1)}, length( vViewPosition ) );
	if ( hwM.x * hwM.y > 1.5 && hwL > 0. ) { vec3 hwT = normalize( cross( vec3( 0., 0., 1. ), hwN ) + vec3( 1e-6, 0., 0. ) ); float hwB2 = hwL * hwBars( vPane, hwM, hwP, vec3( 0., 0., 1. ), hwT ), hwA2 = hwB2 + ( 1. - hwB2 ) * diffuseColor.a; vec3 hwC2 = totalDiffuse;
		#ifdef HW_PANE
		hwC2 += ${w?`uPaned * `:``}uPane * vColor.rgb * hwDome( hwN ) * .27 * hwOpen( hwP, hwN );
		#endif
		outgoingLight = ( hwC2 * hwB2 + ( 1. - hwB2 ) * diffuseColor.a * outgoingLight ) / max( hwA2, .001 ); diffuseColor.a = hwA2; } }
	#if defined( HW_PANE ) && defined( HW_SLOTS )
	if ( ${w?`uPaned > .5 && `:``}vSlot.y > .001 ) {
		vec3 hwD3 = normalize( ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ), hwC3 = vSlot.x > - .5 ? hwLook( int( vSlot.x + .5 ), hwP + hwD3 * .12, hwD3, .1 ) : hwL.rgb * .12;
		float hwA3 = diffuseColor.a + ( 1. - diffuseColor.a ) * vSlot.y; outgoingLight = ( outgoingLight * diffuseColor.a + hwC3 * ( 1. - diffuseColor.a ) * vSlot.y ) / max( hwA3, .001 ); diffuseColor.a = hwA3; }
	#endif
#endif
#ifdef HW_OUT
	{ float hwG = hwAir( length( vViewPosition ) ); if ( hwG < 1. ) outgoingLight = mix( hwFar( uSkyMap, ( vec4( - vViewPosition, 0. ) * viewMatrix ).xy ), outgoingLight, hwG ); }
#endif
	if ( uMistAt.y > 0. ) outgoingLight = mix( outgoingLight, uMist, smoothstep( uMistAt.x, uMistAt.y, length( vViewPosition ) ) );
#include <opaque_fragment>`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`${S?ni(w):``}#include <lights_physical_fragment>
${a(w,f,[`shingle`],`	material.specularColor *= .3; material.specularColorBlended *= .3; material.specularF90 = .25; material.diffuseColor *= .88; material.diffuseContribution *= .88;`)}`),this.soft||(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
#undef RE_Direct
void hwPlain( const in IncidentLight directLight, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) { if ( material.roughness < .4 ) RE_Direct_Physical( directLight, p, n, v, c, material, reflectedLight ); else reflectedLight.directDiffuse += saturate( dot( n, directLight.direction ) ) * directLight.color * BRDF_Lambert( material.diffuseContribution ); }
#define RE_Direct hwPlain`)),/^(leaf|twig|blade|woods)$/.test(f)&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,U.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))),f===`water`&&(e.vertexShader=`varying vec4 vPool;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPool = vec4( position.xy, uv );`),e.fragmentShader=`varying vec4 vPool; uniform float uTime;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
	bool hwRuns = vColor.b < vColor.r * 1.15; if ( hwRuns ) { float d = length( vViewPosition ), k = 1. - smoothstep( 12., 40., d ); vec2 p = vec2( vPool.z * 4.6 - uTime * 1.9, vPool.w * 11. ); float a = sin( p.x + 1.7 * sin( p.y * .6 + p.x * .37 ) + p.y * .4 ), b = sin( p.x * 2.3 - .8 * p.y + 1.4 * sin( p.x * .8 + uTime * .9 ) ), c = sin( p.y * 1.7 + 2.1 * sin( p.x * .5 ) ), w = pow( saturate( .42 + .24 * a + .2 * b + .16 * c ), 9. ); diffuseColor.rgb = mix( diffuseColor.rgb * ( .72 + .16 * a * b * k ), vec3( .16, .125, .08 ), .55 * smoothstep( .35, .95, abs( vPool.w ) ) ); diffuseColor.rgb += vec3( .42, .44, .4 ) * w * k * .15; } else { float d = length( vViewPosition ), k = 1. - smoothstep( 14., 38., d ), w = 0.; if ( k > 0. ) { vec2 p = vPool.xy * 4.6; for ( int n = 0; n < 2; n ++ ) { float v = pow( saturate( abs( sin( p.x + 1.7 * sin( p.y * .8 + uTime * .7 ) + uTime * .5 ) + sin( p.y * 1.1 + 1.5 * sin( p.x * .9 - uTime * .6 ) - uTime * .4 ) ) * .5 ), .55 ); w += pow( saturate( 1. - v ), 4. ); p = mat2( .8, .6, - .6, .8 ) * p * 1.37 + 5.; } w *= k * ( .55 + .45 * sin( vPool.x * .9 + vPool.y * .6 + uTime * .25 ) ); } diffuseColor.rgb *= .94 + .06 * sin( vPool.x * .7 + uTime * .3 ) * k; diffuseColor.rgb += vec3( .5, .62, .6 ) * w * .3; }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
	{ float k = 1. - smoothstep( 20., 60., length( vViewPosition ) ); vec2 g = hwRuns ? .06 * vec2( sin( vPool.x * 7. + 2. * sin( vPool.y * 5. + uTime * 2.1 ) - uTime * 2.4 ), sin( vPool.y * 8. + 2. * sin( vPool.x * 4. - uTime * 1.7 ) + uTime * 1.9 ) ) * k : vec2( sin( vPool.x * 5.1 + vPool.y * 1.9 + uTime * 1.7 ) + .6 * sin( vPool.x * 11. - uTime * 2.6 ), sin( vPool.y * 5.7 - vPool.x * 2.3 - uTime * 1.5 ) + .6 * sin( vPool.y * 9.7 + uTime * 2.3 ) ) * .028 * k; normal = normalize( normal + mat3( viewMatrix ) * vec3( g, 0. ) ); }`)),(f===`leaf`||f===`blade`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
#undef RE_Direct
void hwLeaf( const in IncidentLight directLight, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) { RE_Direct_Physical( directLight, p, n, v, c, material, reflectedLight ); reflectedLight.directDiffuse += directLight.color * saturate( .3 - .8 * dot( n, directLight.direction ) ) * material.diffuseColor * ( material.diffuseColor.b > material.diffuseColor.g * .6 ? vec3( .3 ) : vec3( .4, .37, .13 ) ); }
#define RE_Direct hwLeaf`)),i===`out`&&!s&&w!==`trunk`&&ca(e,w,f),i===`out`&&!s&&(T(`solid`)||T(`fabric`))&&(e.vertexShader=et+e.vertexShader.replace(`vAux = aux;`,`vAux = aux; if ( aux.w > 127.5 ) vAux.w = 0.;`).replace(`#include <project_vertex>`,`${a(w,f,[`solid`,`fabric`],` if ( aux.w > 127.5 && uAir.z > 0. ) transformed += hwHang( transformed, aux.w );`)}
#include <project_vertex>`)),i===`out`&&w===`trunk`&&(e.vertexShader=rt+e.vertexShader.replace(`vAux = aux;`,`vAux = aux; vAux.z = 0.;`).replace(`#include <project_vertex>`,is)),this.yard.patch(f,s?`skin`:i,e,w)},y.customProgramCacheKey=()=>`hw|${i}|${w?``:this.yard.key(f,i)??``}|${f===`glass`&&!w?o?`p`:`g`:``}${b?`r`:``}${w?`one-${w}`:b||/^(leaf|twig|blade|woods|slats|bars|gauze|picture|frost|milk|water)$/.test(f)?lo(f):``}${f===`slats`&&this.soft?`+`:``}${s&&!(w&&i===`vb`&&this.mirrored)?`s`:``}|${v}|${this.soft?this.taps:`l`}|${i===`out`||!this.mirrored?0:1}`,i===`out`&&!s&&!d&&!this.nightly&&(w||ds(y,f))?this.daylit(y):y}bench=null;get couch(){return this.bench??={u:this.uniforms,slot:this.around.uSlot,prints:this.prints,yard:this.yard,words:C.words,anisotropy:this.anisotropy,sifts:()=>this.sifts,textures:e=>this.textures(e),get:(e,t)=>this.get(e,t),dyes:new Set}}get common(){return x.kit.common(this.couch)}first(){return x.kit.first(this.couch)}setBake(e,t=[]){this.uniforms.uBakeSize.value.set(e?.width??1,e?.height??1),this.darkroom.load(e,t)}get bytes(){let e=this.uniforms,t=e=>e?e.image.width*e.image.height*(e.isCompressedTexture?e.format===37492?.5:1:e.format===1030?2:4):0,n=this.darkroom.bytes+(e.uOpen.value?e.uOpen.value.image.data.byteLength:0);for(let e of this.tex.values())n+=(t(e.map)+t(e.normal))*1.34;let r=this.prints.uPrints.value;return r&&(n+=t(r)*r.image.depth*1.34),n+this.yard.bytes+this.gallery.bytes}setSun(e){this.darkroom.sun(e)}dispose(){this.chips?.dispose(),this.gallery.dispose(),this.yard.dispose();for(let e of this.cache.values())e.dispose();for(let e of this.bench?.dyes??[])e.dispose();for(let e of this.tex.values())e.map.dispose(),e.normal?.dispose();this.from||this.prints.uPrints.value?.dispose(),this.darkroom.dispose(),this.uniforms.uOpen.value?.dispose(),this.shade?.map?.dispose(),this.shade?.dispose(),this.shade=null,this.cache.clear(),this.tex.clear()}},ds=(e,t)=>e instanceof R&&!/^(leaf|leafsolid|twig|bark|woods|blade|glass|glow)/.test(t),ec=new WeakMap,tc=class{mats;shine;uniforms={uSkin:{value:new z(...e.values.slice(0,3))},uSkinC:{value:new z(...e.values.slice(3,6))},uSkinH:{value:new z},uSkinS:{value:new z},uSkinRoom:{value:0}};made=new Map;constructor(e,t){this.mats=e,this.shine=t}get gallery(){return this.mats.gallery}get(e){e===`print`&&this.mats.print();let t=this.made.get(e);return t||(this.made.set(e,t=this.mats.make(e,`vb`,!1,this)),t.userData.skin=this,this.shine&&(t instanceof R?t.emissive.copy(this.shine):D(t)&&t.uniforms.uEmit.value.copy(this.shine))),t}dispose(){for(let e of this.made.values())e.dispose()}};export{ra as a,ds as i,tc as n,li as o,ec as r,ai as s,us as t};