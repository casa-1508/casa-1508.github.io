import{D as e,o as t}from"./plants-CJ4OGCCp.js";import{Bt as n,C as r,G as i,H as a,It as o,Mt as s,N as c,Ot as l,Q as u,X as d,_t as f,at as p,kt as m,lt as h,mt as g,ot as _,yt as v,zt as y}from"./three-BtgIW-13.js";import{$ as b,X as ee,et as te,x}from"./surfaces-D0i2o4o2.js";import{t as S}from"./textures-Fgr8C-2t.js";import"./kit-tfh_1kKr.js";import{G as C,H as w,d as T,f as E,g as D,h as O,u as k}from"./materials-Btzln2Ch.js";import{n as A}from"./sky-Cp5fiRor.js";import{n as ne,r as re,t as j}from"./panes-CEGY3rmG.js";var ie=[[2,8],[5,17],[9,29],[13,42],[18,60],[24,80],[33,106],[47,183]];function M(e,t,n){let r=new Uint8Array(t*n*4),i=Math.ceil(t/4);for(let a=0;a*8<e.length;a++){let o=a*8,s=e[o+3],c=s&1,l=[0,1].map(t=>[0,1,2].map(n=>{let r=e[o+n];if(s&2){let e=r&7,n=(r>>3)+(t?e>3?e-8:e:0);return n<<3|n>>2}return(t?r&15:r>>4)*17})),u=e[o+4]<<8|e[o+5],d=e[o+6]<<8|e[o+7];for(let e=0;e<16;e++){let o=a%i*4+(e>>2),f=Math.floor(a/i)*4+(e&3);if(o>=t||f>=n)continue;let p=(c?e&3:e>>2)>>1,m=ie[p?s>>2&7:s>>5][d>>e&1]*(u>>e&1?-1:1),h=(f*t+o)*4;for(let e=0;e<3;e++)r[h+e]=Math.max(0,Math.min(255,l[p][e]+m));r[h+3]=255}}return r}var ae=64,N={uSunTo:{value:new f(0,0,1)},uSunC:{value:new p(0,0,0)},uCast:{value:null},uCastM:{value:new h},uCastP:{value:new g(1/1024,-4e-4,.02,0)},uLampAt:{value:Array.from({length:5},()=>new g(0,0,0,1))},uLampC:{value:Array.from({length:5},()=>new g)},uYardLamps:{value:0},uTorchAt:{value:new f},uTorchTo:{value:new f(1,0,0)},uTorchC:{value:new p(0,0,0)}},P=null;function F(e,t){let{sun:n,pool:r,torch:i}=e,o=n.shadow,s=N.uCastP.value;N.uSunTo.value.copy(n.position).sub(n.target.position).normalize(),N.uSunC.value.copy(n.color).multiplyScalar(n.intensity);let c=o.map?.depthTexture??null;N.uCast.value=c??(P??=(()=>{let e=new a(new Uint8Array(4).fill(255),1,1);return e.needsUpdate=!0,e})()),N.uCastM.value.copy(o.matrix),s.set(1/o.mapSize.x,o.bias,o.normalBias,+!!c);let l=0;r.forEach((e,n)=>{N.uLampAt.value[n].set(e.position.x,e.position.y,e.position.z,e.distance||9);let r=e.intensity>.001;N.uLampC.value[n].set(e.color.r*e.intensity,e.color.g*e.intensity,e.color.b*e.intensity,r?t[n]:-9),r&&t[n]===0&&(l=1)}),N.uYardLamps.value=l,e.torched?(N.uTorchAt.value.copy(i.position),N.uTorchTo.value.copy(i.target.position).sub(i.position).normalize(),N.uTorchC.value.copy(i.color).multiplyScalar(i.intensity)):N.uTorchC.value.setRGB(0,0,0)}var I=`
attribute vec4 aux, color, bake, bakec, bakeh, bakes; attribute vec2 lm;
uniform vec4 uTint[ HW_ROOMS ]; uniform float uVeil[ HW_ROOMS ], uKin[ HW_ROOMS ]; uniform vec2 uSlot[ HW_ROOMS ]; uniform vec2 uBakeSize; uniform int uIn; uniform vec4 uGlow, uGlowOut, uLampAt[ 5 ], uLampC[ 5 ]; uniform vec3 uSkin, uSkinC, uSkinH, uSkinS; uniform float uSkinRoom;
${D} ${O}
varying highp vec3 vAt; varying vec3 vN, vLit; varying vec4 vCol; varying highp vec2 vUv2; varying vec4 vAux; varying vec2 vLm; varying float vOn; flat varying float vPart; flat varying vec2 vSlot;
#include <common>
#include <batching_pars_vertex>
#include <skinning_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <skinbase_vertex>
	vec3 objectNormal = normal;
	#include <skinnormal_vertex>
	vec3 transformed = position;
	#include <skinning_vertex>
	vec4 at = vec4( transformed, 1. ); vec3 n = objectNormal; vCol = color;
	#ifdef USE_BATCHING
	at = batchingMatrix * at; n = mat3( batchingMatrix ) * n;
	#ifdef USE_BATCHING_COLOR
	vCol *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
	#endif
	#endif
	#ifdef USE_INSTANCING
	at = instanceMatrix * at; n = mat3( instanceMatrix ) * n;
	#endif
	#ifdef USE_INSTANCING_COLOR
	vCol.rgb *= instanceColor.rgb;
	#endif
	at = modelMatrix * at; vAt = at.xyz; vN = normalize( mat3( modelMatrix ) * n ); vUv2 = uv; vAux = aux; vLm = lm / uBakeSize; if ( uIn == 3 ) vAux.z = uSkinRoom; if ( uIn == 0 ) {   if ( aux.z > 254.5 ) { vCol.rgb = vec3( .02, .034, .042 ); vAux.xy = vec2( 36., 0. ); } vAux.z = 0.; }
	int room = int( vAux.z + .5 ); vPart = uIn == 0 || uIn > 1 && room == 0 ? 0. : 1.; vSlot = uSlot[ room ]; vec4 tint = uTint[ room ]; vLit = vec3( 0. );
	if ( uIn == 2 ) vLit = hwMix( .7, hwWide( bake ) * uVeil[ room ], hwWide( bakec ), hwWide( bakeh ), hwWide( bakes ) * uVeil[ room ], tint.w ); else if ( uIn == 3 ) vLit = hwMix( .7, uSkin * uVeil[ room ], uSkinC, uSkinH, uSkinS * uVeil[ room ], tint.w ); vLit *= .9 + .1 * vN.z;
	if ( uIn > 1 && room > 0 ) for ( int i = 0; i < 5; i ++ ) if ( abs( uLampC[ i ].w - uKin[ room ] ) < .5 ) { vec3 q = uLampAt[ i ].xyz - vAt; float d2 = dot( q, q ), d = sqrt( d2 ), f = d / uLampAt[ i ].w; f *= f; f = max( 0., 1. - f * f ); vLit += .4 * uLampC[ i ].rgb * max( 0., dot( vN, q / d ) ) * f * f / max( pow( d, 1.7 ), .01 ) * min( 1., d2 * 2. ); }
	{ vec4 g = uIn == 0 ? uGlowOut : uGlow; float m = GLOWS; vOn = ( m > .9 ? max( g.x, 1.5 * g.z ) : m > .55 ? 0. : m > .2 ? g.y : g.x ) * ( uIn == 0 || uIn == 3 ? 1. : tint.w ); }
	gl_Position = projectionMatrix * viewMatrix * at;
}`.replace(`GLOWS`,`( uWhat == 1 ? aux.w : aux.y ) / 255.`).replace(`uniform int uIn;`,`uniform int uIn, uWhat;`),L=`
varying highp vec3 vAt; varying vec3 vN, vLit; varying vec4 vCol; varying highp vec2 vUv2; varying vec4 vAux; varying vec2 vLm; varying float vOn; flat varying float vPart; flat varying vec2 vSlot;
uniform int uIn, uWhat; uniform sampler2D map, uLight, uSkyMap; uniform highp sampler2D uCast, uShade; uniform highp mat4 uCastM; uniform vec4 uCastP; uniform vec3 uSunTo, uSunC, uMist, uTorchAt, uTorchTo, uTorchC, uEmit, uSky; uniform vec2 uMistAt; uniform float uLightK, uSifts, uWet, uSnow, uYardLamps; uniform vec4 uLampAt[ 5 ], uLampC[ 5 ];
#include <common>
${k} ${E} ${A}
float hash( highp vec2 p ) { highp vec3 q = fract( vec3( p.xyx ) * .1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float sunAt( highp vec3 p, vec3 n ) {
	if ( uCastP.w < .5 ) return 1.; highp vec4 c = uCastM * vec4( p + n * uCastP.z, 1. ); highp vec3 q = c.xyz / c.w; if ( q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || q.z > 1. ) return 1.; highp float z = q.z + uCastP.y;
	if ( uSifts > .5 ) { vec2 k = textureLod( uShade, q.xy, 0. ).rg; if ( z <= k.r ) return 1.; if ( z - .0013 > k.g ) return 0.; }
	highp vec2 a = q.xy / uCastP.x - .5, i = floor( a ), f = a - i; i = ( i + .5 ) * uCastP.x; vec4 s = vec4( textureLod( uCast, i, 0. ).r, textureLod( uCast, i + vec2( uCastP.x, 0. ), 0. ).r, textureLod( uCast, i + vec2( 0., uCastP.x ), 0. ).r, textureLod( uCast, i + uCastP.xx, 0. ).r ); s = step( vec4( z ), s ); return mix( mix( s.x, s.y, f.x ), mix( s.z, s.w, f.x ), f.y );
}
vec3 lightOn( vec3 n, float open ) {
	vec3 o; if ( vPart < .5 ) o = hwDome( n ) * hwOpen( vAt, n ) * open; else if ( uIn == 1 ) o = texture2D( uLight, vLm ).rgb * uLightK; else o = vLit;
	float d = dot( n, uSunTo ); if ( d > 0. && uSunC.r > .001 ) o += uSunC * d * sunAt( vAt, n );
	if ( vPart < .5 && uYardLamps > .5 ) for ( int i = 0; i < 5; i ++ ) if ( abs( uLampC[ i ].w ) < .5 ) { vec3 q = uLampAt[ i ].xyz - vAt; float d2 = dot( q, q ), l = sqrt( d2 ), f = l / uLampAt[ i ].w; f *= f; f = max( 0., 1. - f * f ); o += uLampC[ i ].rgb * max( 0., dot( n, q / l ) ) * f * f / max( pow( l, 1.7 ), .01 ) * min( 1., d2 * 2. ); }
	if ( uTorchC.r > 0. ) { vec3 q = uTorchAt - vAt; float l = length( q ); q /= l; float f = l / 16.; f *= f; f = max( 0., 1. - f * f ); o += uTorchC * smoothstep( .896, .964, - dot( q, uTorchTo ) ) * max( 0., dot( n, q ) ) * f * f / max( pow( l, 1.6 ), .01 ); }
	return o;
}
vec3 weathered( vec3 c, vec3 n ) { if ( vPart > .5 ) return c; c *= 1. - .35 * uWet * smoothstep( -.2, .6, n.z ); return mix( c, vec3( .82, .86, .92 ), min( 1., uSnow * 1.3 ) * smoothstep( .3, .75, n.z ) ); }
vec3 throughAir( vec3 c ) { vec3 v = vAt - cameraPosition; float l = length( v ); if ( uIn == 0 ) { float g = hwAir( l ); if ( g < 1. ) c = mix( hwFar( uSkyMap, v.xy ), c, g ); } if ( uMistAt.y > 0. ) c = mix( c, uMist, smoothstep( uMistAt.x, uMistAt.y, l ) ); return c; }
`,R=`
	gl_FragColor = vec4( min( max( c, 0. ), 60. ), a );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z=`
uniform vec2 uTile; uniform float uGain; uniform vec4 uLay, uLaw, uAtlas, uDeal, uJoint; uniform vec3 uTones[ 4 ];
float box( float d, float w, float px ) { px = max( px, 1e-6 ); return clamp( ( min( d + px * .5, w ) - max( d - px * .5, - w ) ) / px, 0., 1. ); }
vec3 laid( highp vec2 m, vec3 own ) {
	if ( uLaw.y > 0. ) own *= 1. + 1.1 * ( 1. - smoothstep( .012, .11, dot( own, vec3( .3, .59, .11 ) ) ) );
	highp vec2 gx = dFdx( m ), gy = dFdy( m ); if ( uAtlas.z > .5 ) { m = vec2( m.x + m.y, m.y - m.x ) * .7071; gx = vec2( gx.x + gx.y, gx.y - gx.x ) * .7071; gy = vec2( gy.x + gy.y, gy.y - gy.x ) * .7071; }
	if ( uLay.x <= 0. ) { vec3 t = texture2D( map, m / uTile ).rgb * uGain; return own * ( uLaw.z + uLaw.w * t ); }
	highp vec2 q = m / uLay.xy; float r = floor( q.y ); q.x += uLaw.x < 0. ? hash( vec2( r, 1.7 ) ) * 9.3 : mod( r, 2. ) * uLaw.x; highp vec2 id = floor( q ); vec2 f = q - id; vec3 h = vec3( hash( id ), hash( id + 7.7 ), hash( id + 3.1 ) ); vec2 uv, k = 1. / uTile;
	if ( uAtlas.y > 0. ) { if ( uAtlas.x > 0. ) { uv = ( floor( h.xy * uAtlas.xy ) + f ) / uAtlas.xy; k = 1. / ( uLay.xy * uAtlas.xy ); } else { uv = vec2( m.x * k.x + h.y * 7.3, ( floor( h.x * uAtlas.y ) + .5 + ( f.y - .5 ) * .94 ) / uAtlas.y ); k.y = .94 / ( uLay.y * uAtlas.y ); } } else uv = m * k + h.yz * 5.;
	vec3 c = own * ( uLaw.z + uLaw.w * textureGrad( map, uv, gx * k, gy * k ).rgb * uGain ); vec2 px = abs( gx ) + abs( gy ); float far = smoothstep( .45, 1.6, px.y / uLay.y );
	if ( uDeal.x >= 0. ) { float t = min( h.z, .999 ); vec3 o = t < uDeal.x ? uTones[ 0 ] : t < uDeal.y ? uTones[ 1 ] : t < uDeal.z ? uTones[ 2 ] : uTones[ 3 ], all = uTones[ 0 ] * uDeal.x + uTones[ 1 ] * ( uDeal.y - uDeal.x ) + uTones[ 2 ] * ( uDeal.z - uDeal.y ) + uTones[ 3 ] * ( 1. - uDeal.z ); c *= mix( o, all, far ); }
	c *= 1. + uLay.w * ( h.z - .5 ) * ( 1. - far ); if ( uLaw.y < 0. ) c = mix( c, dot( c, vec3( .3, .55, .15 ) ) * vec3( 1.13, 1.12, 1.08 ) + .02, min( .95, - uLaw.y * ( .5 + .5 * h.x ) ) ); vec2 e = min( f, 1. - f ) * uLay.xy; float w = uLay.z * .5, j = max( uAtlas.w > .5 ? 0. : box( e.x, w, px.x ), box( e.y, w, px.y ) ); return mix( c, uJoint.x >= 0. ? uJoint.rgb : own * uJoint.a, j );
}
`,B=`${L} ${z}
uniform highp sampler2DArray uPages, uPrints; uniform float uPrintM[ 64 ]; uniform vec4 uGlow;
#ifdef HW_GRAIN
${T}
#endif
void main() {
	#ifdef HW_GRAIN
	if ( hwHeld( vCol.a, gl_FragCoord.xy ) ) discard;
	#endif
	vec3 n = normalize( vN ), v = normalize( cameraPosition - vAt ), own = vCol.rgb, c; float a = 1.;
	#ifdef DOUBLE_SIDED
	if ( ! gl_FrontFacing ) n = - n;
	#endif
	if ( uWhat == 1 ) { float s = abs( dot( n, v ) ); if ( vAux.y > .5 && vOn < .04 ) discard; c = mix( own / max( .3, max( own.r, max( own.g, own.b ) ) ) * uGlow.w * ( .8 + .2 * n.z ), own * ( .5 + .6 * s * s ) * ( 1.5 + .7 * s ) * vOn, clamp( vOn * 4., 0., 1. ) ); }
	else {
		if ( uWhat == 2 ) { vec2 page = floor( vUv2 * .5 ); own *= page.x < float( textureSize( uPages, 0 ).z ) ? texture( uPages, vec3( vUv2 - 2. * page, page.x ) ).rgb : vec3( .36, .33, .28 ); }
		else if ( uWhat == 3 ) { int l = int( vAux.w + .5 ); own = laid( vUv2, own ) * texture( uPrints, vec3( vUv2 / uPrintM[ l ], float( l ) ) ).rgb; }
		else if ( uWhat != 5 ) own = laid( vUv2, own );
		own = weathered( own, n ); float m = uWhat > 2 && uWhat < 6 ? 0. : vAux.y / 255., shade = uWhat == 3 || uWhat == 4 ? 1. : 1. - vAux.w / 255.; vec3 l = lightOn( n, shade ); c = own * l * mix( .3183, .2, m );
		float g = 1. - max( 0., dot( n, v ) ); g *= g; g *= g; c += l * ( 1. - vAux.x / 255. ) * ( .012 + .1 * g );
		if ( uWhat == 4 ) c = c * ( 1. - .84 * min( 1., vOn * .9 ) ) + own * vAux.w / 255. * vOn * 1.25 * ( .6 + .4 * abs( dot( n, v ) ) );
		if ( uWhat == 5 ) { vec3 q = reflect( - v, n ); c = own * l * .25 + textureLod( uSkyMap, hwSkyAt( vec3( q.xy, max( q.z, .03 ) ) ), 2. ).rgb * ( .05 + .5 * g ); }
	} c += uEmit * own; c = throughAir( c );${R}`,V=`${L}
${T}
void main() {
	vec3 n = normalize( vN ), own = vCol.rgb; float a = 1.; vec3 c;
	if ( uWhat == 7 ) { float t = vAux.w / 255. * 90., w = fwidth( vUv2.y ), cover = clamp( .34 + t / 95., 0., 1. ), y = fract( vUv2.y ); if ( w < .5 && y > cover ) discard; if ( w >= .5 && hwGrain( gl_FragCoord.xy ) > cover ) discard; own *= mix( .74 + .34 * y / max( cover, .01 ), .8, smoothstep( .15, .5, w ) ); if ( ! gl_FrontFacing ) n = - n; }
	else { vec2 k = floor( vUv2 ); vec4 t = textureGrad( map, ( k + clamp( vUv2 - k, .004, .996 ) ) * .25, dFdx( vUv2 ) * .15, dFdy( vUv2 ) * .15 ); if ( t.a < ${e.toFixed(2)} ) discard; float w = smoothstep( .12, .3, ( t.b - t.r ) / max( t.b, .001 ) ); own *= mix( t.rgb, t.bbb * vec3( 1.25, .9, .75 ), w ); }
	c = weathered( own, n ) * ( lightOn( n, 1. - ( uWhat == 7 ? 0. : vAux.w / 255. ) ) + ( uWhat == 7 && vPart > .5 && vAux.y > 127.5 && gl_FrontFacing ? uSky * .14 : vec3( 0. ) ) ) * .3183; c = throughAir( c );${R}`,H=`${L}
${w}
uniform float uPane;
void main() {
	vec3 n = normalize( vN ), v = normalize( cameraPosition - vAt ), own = vCol.rgb, c; float a; if ( dot( n, v ) < 0. ) n = - n; vec3 l = lightOn( n, 1. ); float s = clamp( dot( n, v ), 0., 1. ), g = 1. - s; g *= g; g *= g;
	if ( uWhat == 8 ) {
		a = .07 + .5 * g; c = l * .3183 * own * .25 + l * .03 + l * .12 * g; float smoke = ( 1. - smoothstep( .008, .02, own.g ) ) * .87; c *= 1. - .5 * smoke; a = max( a, smoke );
		if ( HW_PANED > .5 && uPane > 0. ) { vec3 r = reflect( - v, n ), e = texture2D( uSkyMap, hwSkyAt( vec3( r.xy, .03 ) ) ).rgb; float top = .075 + .04 * sin( r.x * 9. + 1.7 ) + .04 * sin( r.y * 14. ); vec3 k = mix( e * vec3( .23, .26, .18 ), texture2D( uSkyMap, hwSkyAt( vec3( r.xy, max( r.z, .03 ) ) ) ).rgb, smoothstep( top - .07, top + .07, r.z ) ); a = mix( a, mix( .75, .3, vAux.w / 255. ), uPane ); c = mix( c, k * ( .125 + .63 * g * ( 1. - s ) ) / .75, uPane ); }
		if ( HW_PANED > .5 && vSlot.y > .001 ) { float b = a + ( 1. - a ) * vSlot.y; c = ( c * a + vLit * .12 * ( 1. - a ) * vSlot.y ) / max( b, .001 ); a = b; }
		if ( uIn == 3 && vAux.w > 0. ) { vec3 r = reflect( - v, n ); float m = vAux.w / 255. * ( .16 + .84 * g ), b = 1. - ( 1. - a ) * ( 1. - m ); c = ( c * a * ( 1. - m ) + ( vPart < .5 ? textureLod( uSkyMap, hwSkyAt( vec3( r.xy, max( r.z, .02 ) ) ), 1. ).rgb : l * .19 ) * m ) / b; a = b; }
	} else { a = uWhat == 9 ? .45 : uWhat == 10 ? .54 : 1. - pow( 1. - vAux.w / 255. * .96, 1. / max( s, .18 ) ); c = own * l * .3183; if ( uWhat == 11 && vPart > .5 ) c += own * uSky * .085 * vAux.y / 255.; }
	if ( uWhat == 8 ) { vec2 m = vec2( floor( vAux.y / 16. + .01 ), mod( floor( vAux.y + .5 ), 16. ) ); float far = smoothstep( ${6.2.toFixed(1)}, ${7 .toFixed(1)}, distance( vAt, cameraPosition ) ); if ( m.x * m.y > 1.5 && far > 0. ) { vec3 t = normalize( cross( vec3( 0., 0., 1. ), n ) + vec3( 1e-6, 0., 0. ) ); float b = far * hwBars( vUv2, m, vAt, vec3( 0., 0., 1. ), t ), o = b + ( 1. - b ) * a; c = ( own * l * .3183 * b + ( 1. - b ) * a * c ) / max( o, .001 ); a = o; } }
	c = throughAir( c );${R}`.replaceAll(`HW_PANED`,`uPaned`).replace(`uniform float uPane;`,`uniform float uPane, uPaned;`),U=`${L} ${z}
${C}uniform sampler2D uYardNoise, uYardLeaves; uniform vec4 uYardBox; uniform vec3 uYardFall, uYardTint;
float shown( float share, float n ) { return smoothstep( - .13, .13, share * 1.26 - .13 - n ); }
void main() {
	vec3 n = normalize( vN ), own; float a = 1., d = distance( cameraPosition, vAt ), up = smoothstep( .55, .85, n.z ); highp vec2 p = vAt.xy, q = ( p - uYardBox.xy ) * uYardBox.zw; vec4 wide = texture2D( uYardNoise, p / ${27 .toFixed(1)} ), fine = texture2D( uYardNoise, p / ${t.toFixed(1)} ); own = laid( vUv2, vCol.rgb );
	if ( uWhat == 12 ) {
		vec3 g = hwYardGround( q + ( fine.rg - .5 ) * .9 * uYardBox.zw ).rgb, s = hwYardState( q ).rgb, k = clamp( ( wide.gba * .62 + fine.gba * .38 - .5 ) * 1.3 + .5, 0., 1. ); g *= g; vec2 mown = hwYardRoof( q ).ba; g *= 1. + .24 * mown.x - .2 * mown.y; float y = dot( g, vec3( .3, .6, .1 ) ); g = mix( g, g * HW_FRESH, shown( s.r, k.r ) ); g = mix( g, y * HW_STRAW, shown( s.g, k.g ) * .85 );
		own = mix( own, mix( g * own / max( vCol.rgb, vec3( .002 ) ) * uYardTint, HW_SOIL * ( .7 + .5 * fine.g ), shown( s.b, k.b ) ), up );
		if ( vAux.w > .5 ) { vec2 e = abs( q - .5 ); float w = vAux.w / 255. * ( max( e.x, e.y ) < .5 ? uYardFall.z : 1. ); own = mix( own, mix( vec3( .098, .062, .036 ), vec3( .215, .135, .07 ), fine.b * .6 + wide.r * .4 ) * ( .8 + .4 * fine.g ), .94 * smoothstep( -.16, .16, w * 1.32 - .16 - ( wide.g * .5 + fine.r * .5 ) ) ); }
		if ( vAux.y > .5 ) own = mix( own, mix( vec3( .1, .068, .043 ), vec3( .235, .175, .118 ), fine.b ) * ( .8 + .4 * wide.g ), smoothstep( -.2, .2, vAux.y / 255. * 1.4 - .2 - ( wide.g * .4 + fine.r * .6 ) ) ); own *= vAux.x / 255.;
	} else own *= .88 + .24 * wide.r;
	{ float heap = uWhat == 13 ? min( .96, 1.45 * hwYardRoof( q ).r ) * smoothstep( .3, .5, n.z ) : hwYardGround( q ).a * up;
	if ( heap > .004 ) { float even = uWhat == 13 ? .7 : hwYardRoof( q ).g, f = mix( min( 1., smoothstep( 0., 1., ( wide.r - 1. + heap * 1.25 ) / .62 ) * .95 + heap * .06 ), heap, even ); vec2 w = fwidth( p ); float far = smoothstep( .03, .15, max( w.x, w.y ) ), row = floor( hwYardState( q ).a * 255. + .5 ); vec4 t = texture2D( uYardLeaves, p / HW_TILE );
		float s = mix( 1. - smoothstep( f - .035, f + .035, t.a ), 1. - exp( - uYardFall.x * f ), far ); own = mix( own, mix( hwYardTone( t.g * .92, row ) * t.r * 1.992, hwYardTone( .99, row ) * ( .75 + .2 * fine.b ), far ), s ); } }
	vec3 c = weathered( own, n ) * lightOn( n, uWhat == 12 ? 1. : 1. - vAux.w / 255. ) * .3183; c = throughAir( c );${R}`,W=[1,1,1],G=(e,t)=>Array.isArray(e)&&typeof e[0]==`number`?e:t;function K(e,t,n=.215){let r=x[e]?.uniforms?.(t)??{},i=G(r.uB,[0,0,0,0]),a=G(r.uG,[.6,.6,0,0]),o={lay:[0,0,0,0],law:[0,0,0,1],atlas:[0,0,0,0],deal:[-1,0,0,0],tones:[W,W,W,W],joint:[-1,0,0,.4]},s=r.uTone,c=Math.min(1,a[1]*1.55),l=r.uGrout?.[0],u=e=>{o.joint=l&&l[0]>=0?[...l,1]:[-1,0,0,e]};if(e===`plank`||e===`parquet`&&a[3]<.5)o.lay=[i[1],i[0],i[2],i[3]*.62],o.law=[e===`plank`||G(r.uL,[-1,0,0,0])[0]<0?-1:G(r.uL,[0,0,0,0])[0],1,.775*(1-c),c],o.atlas=[0,4,+(e===`parquet`&&a[2]>.5&&a[2]<3.5),0],o.joint=[-1,0,0,.28];else if(e===`tile`||e===`tileset`||e===`parquet`){let[t,n]=[i[1],i[0]];o.lay=[t,n,i[2],i[3]*.2],o.law[0]=e!==`parquet`&&t>n*1.3?.5:0,u(e===`tileset`?.68:.46)}else if(e===`brick`){o.lay=[i[0]||n,i[1],.01,.14],o.law[0]=.5,o.atlas=[4,8,0,0];let e=r.uMortar[0],t=G(r.uW,[9,9,9,9]);i[3]>.5?(o.lay[3]=.02,o.joint=[-1,0,0,.74]):(t[0]<5&&s?(o.deal=t,o.tones=s):o.lay[3]=.4,o.joint=e[0]>=0?[...e,1]:[.37,.34,.3,1])}else if(e===`mosaic`)o.lay=[i[0],i[1],i[2],.1],o.deal=G(r.uW,[1,1,1,1]),o.tones=s??o.tones,o.joint=[...r.uVein[0],1];else if(e===`shingle`)o.lay=[.3,.14,.02,.34],o.law[0]=-1,o.atlas=[4,8,0,1],o.joint=[-1,0,0,.42];else if(e===`board`)i[0]>0&&(o.lay=[i[0],2.4,.012,.04],o.joint=[-1,0,0,.62]);else if(e===`timber`){let e=G(r.uP,[.3,0,0,0]);o.lay=[6,.15,e[2]>0?.006:0,.3+.2*e[0]],o.law[0]=-1,o.law[1]=-e[0],o.joint=[-1,0,0,.2]}else if(e===`concrete`){let e=G(r.uP,[.3,0,0,0]);e[1]>0&&(o.lay=[e[1],e[2]||e[1],.01,.05],o.joint=[-1,0,0,.45])}else if(/^(brushed|stamped|peel|knock)$/.test(e)){let e=Math.min(1,G(r.uP,[.6,0,0,0])[0]*1.35);o.law=[0,0,.797*(1-e),e]}return o}function q(e,t,n){let r=x[e].uniforms(t),i=r.uTone,a=G(r.uW,[1,1,1,1]),o=r.uVein[0],s=G(r.uS,[1,0,0,.7]),[c,l]=n.size,u=Math.max(1,Math.round(c/256)),d=Math.floor(c/u),f=Math.floor(l/u),p=new Uint8Array(d*f*4),m=e===`rock`,h=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},g=m?.24:.035;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let r=(e*u*c+t*u)*4,l=[0,1,2,3].map(e=>n.map[r+e]/255),f=m?Math.max(0,Math.min(1,(l[0]*.84+l[1]*.16-.5)*1.3+.5)):l[0],_=m?s[2]*.85*h(.75,1,l[2]):0,v=(e*d+t)*4;for(let e=0;e<3;e++){let t=i[0][e];for(let n=0;n<3;n++)t+=(i[n+1][e]-t)*h(a[n]-g,a[n]+g,f);t+=(o[e]-t)*Math.min(1,_),m||(t*=.86+.16*l[1]),p[v+e]=Math.round(255*Math.min(1,t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}p[v+3]=255}let _=m?s[0]:1;return{size:[d,f],metres:m?[n.metres[0]*_,n.metres[1]*_]:[b(t,`d`,6)*.04,b(t,`d`,6)*.04],mean:1,map:p,normal:new Uint8Array}}var oe=/^(grass|slab|pave|brickpave|paver|mulch|road|shingle|concrete)$/;function J(e,t){return e===`glass`?[`clear`,8]:e===`gauze`?[`clear`,9]:e===`veil`?[`clear`,10]:e===`sheer`?[`clear`,11]:e===`leaf`||e===`twig`?[`cut`,6]:e===`slats`?[`cut`,7]:t&&oe.test(e)?[`ground`,e===`grass`?12:e===`shingle`?13:14]:[`solid`,e===`glow`?1:e===`picture`?2:e===`print`?3:e===`lampshade`||e===`milk`||e===`frost`?4:e===`water`||e===`pane`?5:0]}var Y=class e extends r{lean=!0;clone(){let t=new e({defines:{...this.defines},vertexShader:this.vertexShader,fragmentShader:this.fragmentShader});return t.copy(this),t.uniforms={...this.uniforms},t}copy(e){let t=e.uniforms;return e.uniforms={},super.copy(e),e.uniforms=t,this.uniforms={...t},this}},se={solid:B,cut:V,clear:H,ground:U};function X(e,t,n,r=!1){let i=new Y({vertexShader:I,fragmentShader:e===`ground`?U.replaceAll(`HW_FRESH`,n.fresh).replaceAll(`HW_STRAW`,n.straw).replaceAll(`HW_SOIL`,n.soil).replaceAll(`HW_TILE`,n.tile.toFixed(1)):se[e],defines:{HW_ROOMS:64,...r?{HW_GRAIN:1}:{}}});return i.uniforms=t,e===`clear`&&(i.transparent=!0,i.depthWrite=!1,i.forceSinglePass=!0),(e===`cut`||e===`clear`)&&(i.side=2),i}function ce(e,t){let[r,i]=e.size,u=!!t?.extensions.has(`WEBGL_compressed_texture_etc`),d=u?new c(e.etc.map((e,t)=>({data:e,width:Math.max(1,r>>t),height:Math.max(1,i>>t)})),r,i,o):new a(M(e.etc[0],r,i),r,i,s);return d.wrapS=d.wrapT=y,d.magFilter=l,d.minFilter=m,d.generateMipmaps=!u,d.colorSpace=n,d.needsUpdate=!0,d}var le=/^(fabric|print|sheer|leather)$/,ue=/^(fabric|print|sheer|lampshade|milk)$/,Z={uSifts:{value:0}},Q={uSkin:{value:new f},uSkinC:{value:new f},uSkinH:{value:new f},uSkinS:{value:new f},uSkinRoom:{value:0}},$=null,de=()=>($||($=new a(new Uint8Array([255,255,255,255]),1,1),$.needsUpdate=!0),$),et=e=>(Z.uSifts.value=+!!e.sifts(),{...N,...Z,...Q});function tt(e,t,r,i,o,c){let u=ee(t),d=x[u],h=i===`out`&&!c,[_,b]=J(u,h),C=te(t),w=K(u,C),T=e=>({value:new g(...e)}),E={value:de()},D={value:new v(1,1)},O={value:1};if(_===`cut`)E.value=e.yard.sprays;else if(_!==`clear`&&b!==1&&b!==2&&(S[r]||d)){let i=e.textures(ue.test(u)?r:t.replace(`+`,``)),o=()=>{if(!d?.masks){E.value=i.map,D.value.set(...i.metres),O.value=1/i.mean;return}if(!i.raw)return;let t=q(u,C,i.raw),r=new a(t.map,...t.size,s);r.wrapS=r.wrapT=y,r.magFilter=l,r.minFilter=m,r.generateMipmaps=!0,r.anisotropy=e.anisotropy,r.colorSpace=n,r.needsUpdate=!0,e.dyes.add(r),E.value=r,D.value.set(...t.metres)};o(),i.wait?.push(o)}let k=X(_,{...e.u,...N,...Z,uSlot:e.slot,uPrints:e.prints.uPrints,uPrintM:e.prints.uPrintM,...e.yard.shared,...c??Q,uIn:{value:c?3:i===`out`?0:i===`lm`?1:2},uWhat:{value:b},uPaned:{value:+!!o},uEmit:{value:new p(0,0,0)},map:E,uTile:D,uGain:O,uLay:T(w.lay),uLaw:T(w.law),uAtlas:T(w.atlas),uDeal:T(w.deal),uJoint:T(w.joint),uTones:{value:w.tones.map(e=>new f(...e))}},e.words);return k.defines.HW_ROOMS=e.u.uTint.value.length,u===`core`&&(k.colorWrite=k.depthWrite=!1),_===`solid`&&(le.test(u)||/^(leafsolid|core|lampshade|pane)$/.test(u))&&(k.side=2),h&&_!==`clear`&&(_!==`ground`||u===`shingle`)&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0),k.shadowSide=b===6||u===`leafsolid`?null:2,k}function nt(e){let t=new _,n=new d;for(let[e,t]of[[`position`,3],[`normal`,3],[`uv`,2],[`color`,4],[`aux`,4]])n.setAttribute(e,new u(new Float32Array(t*3),t));for(let[r,a]of[[`ext`,`solid`],[`room`,`fabric`],[`ext`,`grass`],[`room`,`glass`],[`room`,`leaf`],[`ext:site`,`leaf`]]){let o=new i(n,e.get(r,a));o.frustumCulled=!1,t.add(o)}return t}export{Y as Lean,j as Panes,ae as ROOMS,ce as chipped,et as common,ne as facing,nt as first,F as follow,N as lights,X as material,K as numbers,q as painted,J as sortOf,tt as surface,re as windowsOf};