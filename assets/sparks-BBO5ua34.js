import{J as e,K as t,Ot as n,ft as r}from"./three-BPxjggR9.js";var i={glow:0,smoke:1,glitter:2,lamp:3,beam:4},a=`attribute vec4 a, b, c; attribute float k; uniform float uNow; varying vec2 vQ; varying vec4 vC; varying float vK;
void main() {
	float t = uNow - a.w, life = b.w; vQ = position.xy; vK = k; vC = vec4( c.rgb, 0. ); gl_Position = vec4( 2., 2., 2., 1. ); if ( t < 0. || t > life ) return;
	float q = t / life, drag = k < .5 ? 1.7 : k < 1.5 ? 2.4 : 1.3, fall = k < .5 ? -1.6 : k < 1.5 ? .12 : k < 2.5 ? -1.1 : 0., s = c.a, seed = fract( a.x * 7.13 + a.y * 3.71 + b.x * 11.3 + b.z * 5.9 );
	vec3 p = a.xyz + b.xyz * ( 1. - exp( - drag * t ) ) / drag; p.z += fall * t * t * .5;
	if ( k < .5 ) { vC.a = ( 1. - smoothstep( .55, 1., q ) ) * ( .8 + .2 * sin( t * 31. + seed * 40. ) ); s *= 1. - .35 * q; }
	else if ( k < 1.5 ) { vC.a = .5 * smoothstep( 0., .06, q ) * ( 1. - smoothstep( .3, 1., q ) ); s *= .5 + 1.9 * sqrt( q ); p.xy += .25 * t * vec2( .8, .6 ); }
	else if ( k < 2.5 ) { vC.a = ( 1. - smoothstep( .7, 1., q ) ) * step( .45, fract( t * ( 2.2 + 2. * seed ) + seed * 9. ) ); p.x += sin( t * 3. + seed * 30. ) * .12; }
	else if ( k < 3.5 ) vC.a = q < .92 ? step( .5, fract( t * 1.6 + .25 ) ) : 0.;
	else vC.a = smoothstep( 0., .05, t ) * .8;
	vec4 m = modelViewMatrix * vec4( p, 1. ); m.xy += position.xy * s; gl_Position = projectionMatrix * m;
}`,o=`varying vec2 vQ; varying vec4 vC; varying float vK; uniform float uShade;
void main() { float d = length( vQ ); if ( d > 1. || vC.a <= 0. ) discard; float o = 0., l; vec3 c = vC.rgb;
	if ( vK > .5 && vK < 1.5 ) { l = ( 1. - d * d ); l *= l * vC.a; o = l; c *= uShade * ( .82 + .25 * vQ.y ); }
	else { float core = ( 1. - smoothstep( .12, .34, d ) ), halo = ( 1. - d ) * ( 1. - d ); l = ( core * ( vK > 2.5 ? 2.4 : 1.5 ) + halo * .5 ) * vC.a; o = core * vC.a; c = mix( c, vec3( 1. ), core * .45 ); }
	gl_FragColor = vec4( c * l, o );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s=class{most;mesh;next=0;now=0;last=0;list;mat;constructor(i){this.most=i;let s=new r(2,2);this.mat=new n({vertexShader:a,fragmentShader:o,uniforms:{uNow:{value:0},uShade:{value:1}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),this.list=[[`a`,4],[`b`,4],[`c`,4],[`k`,1]].map(([e,n])=>{let r=new t(new Float32Array(i*n),n);return s.setAttribute(e,r),r}),this.mesh=new e(s,this.mat,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.name=`sparks`,this.mesh.visible=!1}add(e){if(!e.length)return;let[t,n,r,a]=this.list,o=this.next;for(let o of e){let e=this.next;this.next=(e+1)%this.most,t.setXYZW(e,...o.at,this.now+o.in),n.setXYZW(e,...o.v,o.life),r.setXYZW(e,o.color.r,o.color.g,o.color.b,o.size),a.setX(e,i[o.kind]),this.last=Math.max(this.last,this.now+o.in+o.life)}for(let t of this.list){let n=t.itemSize;o+e.length<=this.most?t.addUpdateRange(o*n,e.length*n):t.clearUpdateRanges(),t.needsUpdate=!0}if(o+e.length>this.most)for(let e of this.list)e.addUpdateRange(0,e.array.length);this.mesh.visible=!0}frame(e,t){this.mesh.visible&&(this.now+=e,this.mat.uniforms.uNow.value=this.now,this.mat.uniforms.uShade.value=t,this.now>this.last&&this.clear())}get busy(){return this.mesh.visible}clear(){this.list[0].array.fill(0),this.list[1].array.fill(0);for(let e of this.list)e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length),e.needsUpdate=!0;this.now=this.last=this.next=0,this.mesh.visible=!1}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.mesh.dispose()}};export{s as t};