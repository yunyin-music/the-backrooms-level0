(()=>{var we=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Ff=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function Qa(i,t,e){return(1-e)*i+e*t}function Zh(i){return(i&i-1)===0&&i!==0}function Nl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=Lo("canvas");return i.style.display="block",i}function ur(i){i in Jh||(Jh[i]=!0,console.warn(i))}function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function el(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function sl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function $p(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ys),i.getVertexPosition(l,vs),i.getVertexPosition(c,_s);let h=$p(i,t,e,n,ys,vs,_s,lo);if(h){s&&(ro.fromBufferAttribute(s,a),oo.fromBufferAttribute(s,l),ao.fromBufferAttribute(s,c),h.uv=Zi.getInterpolation(lo,ys,vs,_s,ro,oo,ao,new ft)),r&&(ro.fromBufferAttribute(r,a),oo.fromBufferAttribute(r,l),ao.fromBufferAttribute(r,c),h.uv1=Zi.getInterpolation(lo,ys,vs,_s,ro,oo,ao,new ft),h.uv2=h.uv1),o&&(cu.fromBufferAttribute(o,a),hu.fromBufferAttribute(o,l),uu.fromBufferAttribute(o,c),h.normal=Zi.getInterpolation(lo,ys,vs,_s,cu,hu,uu,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Zi.getNormal(ys,vs,_s,u.normal),h.face=u}return h}function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){return i.getRenderTarget()===null?i.outputColorSpace:ue.workingColorSpace}function ad(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function t0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let y=0,x=g.length;y<x;y++){let p=g[y];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}function Ug(i,t,e,n,s,r,o){let a=new gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x,p){let M=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ia)?(h===void 0&&(h=new J(new Mt(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:zs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ue.getTransfer(_.colorSpace)!==ge,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new J(new Ee(2,2),new Ge({name:"BackgroundMaterial",uniforms:zs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function y(x,p){x.getRGB(fo,od(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(x,p=1){a.set(x),l=p,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,y(a,l)},render:g}}function Ng(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=x(null),c=l,h=!1;function u(U,F,V,tt,nt){let et=!1;if(o){let it=y(tt,V,F);c!==it&&(c=it,f(c.object)),et=p(U,tt,V,nt),et&&M(U,tt,V,nt)}else{let it=F.wireframe===!0;(c.geometry!==tt.id||c.program!==V.id||c.wireframe!==it)&&(c.geometry=tt.id,c.program=V.id,c.wireframe=it,et=!0)}nt!==null&&e.update(nt,i.ELEMENT_ARRAY_BUFFER),(et||h)&&(h=!1,O(U,F,V,tt),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(nt).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,F,V){let tt=V.wireframe===!0,nt=a[U.id];nt===void 0&&(nt={},a[U.id]=nt);let et=nt[F.id];et===void 0&&(et={},nt[F.id]=et);let it=et[tt];return it===void 0&&(it=x(d()),et[tt]=it),it}function x(U){let F=[],V=[],tt=[];for(let nt=0;nt<s;nt++)F[nt]=0,V[nt]=0,tt[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:tt,object:U,attributes:{},index:null}}function p(U,F,V,tt){let nt=c.attributes,et=F.attributes,it=0,ot=V.getAttributes();for(let xt in ot)if(ot[xt].location>=0){let rt=nt[xt],bt=et[xt];if(bt===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),rt===void 0||rt.attribute!==bt||bt&&rt.data!==bt.data)return!0;it++}return c.attributesNum!==it||c.index!==tt}function M(U,F,V,tt){let nt={},et=F.attributes,it=0,ot=V.getAttributes();for(let xt in ot)if(ot[xt].location>=0){let rt=et[xt];rt===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor));let bt={};bt.attribute=rt,rt&&rt.data&&(bt.data=rt.data),nt[xt]=bt,it++}c.attributes=nt,c.attributesNum=it,c.index=tt}function _(){let U=c.newAttributes;for(let F=0,V=U.length;F<V;F++)U[F]=0}function S(U){R(U,0)}function R(U,F){let V=c.newAttributes,tt=c.enabledAttributes,nt=c.attributeDivisors;V[U]=1,tt[U]===0&&(i.enableVertexAttribArray(U),tt[U]=1),nt[U]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),nt[U]=F)}function E(){let U=c.newAttributes,F=c.enabledAttributes;for(let V=0,tt=F.length;V<tt;V++)F[V]!==U[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function L(U,F,V,tt,nt,et,it){it===!0?i.vertexAttribIPointer(U,F,V,nt,et):i.vertexAttribPointer(U,F,V,tt,nt,et)}function O(U,F,V,tt){if(n.isWebGL2===!1&&(U.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let nt=tt.attributes,et=V.getAttributes(),it=F.defaultAttributeValues;for(let ot in et){let xt=et[ot];if(xt.location>=0){let Q=nt[ot];if(Q===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let rt=Q.normalized,bt=Q.itemSize,Ct=e.get(Q);if(Ct===void 0)continue;let Dt=Ct.buffer,$t=Ct.type,Jt=Ct.bytesPerElement,Gt=n.isWebGL2===!0&&($t===i.INT||$t===i.UNSIGNED_INT||Q.gpuType===$u);if(Q.isInterleavedBufferAttribute){let ae=Q.data,q=ae.stride,an=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let kt=0;kt<xt.locationSize;kt++)R(xt.location+kt,ae.meshPerAttribute);U.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let kt=0;kt<xt.locationSize;kt++)S(xt.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let kt=0;kt<xt.locationSize;kt++)L(xt.location+kt,bt/xt.locationSize,$t,rt,q*Jt,(an+bt/xt.locationSize*kt)*Jt,Gt)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<xt.locationSize;ae++)R(xt.location+ae,Q.meshPerAttribute);U.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<xt.locationSize;ae++)S(xt.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let ae=0;ae<xt.locationSize;ae++)L(xt.location+ae,bt/xt.locationSize,$t,rt,bt*Jt,bt/xt.locationSize*ae*Jt,Gt)}}else if(it!==void 0){let rt=it[ot];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(xt.location,rt);break;case 3:i.vertexAttrib3fv(xt.location,rt);break;case 4:i.vertexAttrib4fv(xt.location,rt);break;default:i.vertexAttrib1fv(xt.location,rt)}}}}E()}function b(){k();for(let U in a){let F=a[U];for(let V in F){let tt=F[V];for(let nt in tt)g(tt[nt].object),delete tt[nt];delete F[V]}delete a[U]}}function w(U){if(a[U.id]===void 0)return;let F=a[U.id];for(let V in F){let tt=F[V];for(let nt in tt)g(tt[nt].object),delete tt[nt];delete F[V]}delete a[U.id]}function D(U){for(let F in a){let V=a[F];if(V[U.id]===void 0)continue;let tt=V[U.id];for(let nt in tt)g(tt[nt].object),delete tt[nt];delete V[U.id]}}function k(){H(),h=!0,c!==l&&(c=l,f(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:H,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:S,disableUnusedAttributes:E}}function kg(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function zg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,S=o||t.has("OES_texture_float"),R=_&&S,E=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:x,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:R,maxSamples:E}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,_=M*4,S=p.clippingState||null;l.value=S,S=h(g,d,_,f);for(let R=0;R!==_;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let p=f+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,S=f;_!==y;++_,S+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}function Fg(i){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=Us:a===Ll&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Ll)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fl(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function Bg(i){let t=[],e=[],n=[],s=i,r=i-Cs+1+du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Cs?l=du[o-i+Cs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,x=2,p=1,M=new Float32Array(y*g*f),_=new Float32Array(x*g*f),S=new Float32Array(p*g*f);for(let E=0;E<f;E++){let L=E%3*2/3-1,O=E>2?0:-1,b=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];M.set(b,y*g*E),_.set(d,x*g*E);let w=[E,E,E,E,E,E];S.set(w,p*g*E)}let R=new Fe;R.setAttribute("position",new Ze(M,y)),R.setAttribute("uv",new Ze(_,x)),R.setAttribute("faceIndex",new Ze(S,p)),t.push(R),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hg(i,t,e){let n=new Float32Array($i),s=new N(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function gu(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function xu(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function Gg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pl||l===Ll,h=l===Us||l===Ns;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ho(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ho(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let x=0,p=y.length;x<p;x++)t.remove(y[x])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let x=0,p=y.length;x<p;x++)t.update(y[x],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let M=f.array;y=f.version;for(let _=0,S=M.length;_<S;_+=3){let R=M[_+0],E=M[_+1],L=M[_+2];d.push(R,E,E,L,L,R)}}else if(g!==void 0){let M=g.array;y=g.version;for(let _=0,S=M.length/3-1;_<S;_+=3){let R=_+0,E=_+1,L=_+2;d.push(R,E,E,L,L,R)}}else return;let x=new(sd(d)?Fo:Oo)(d,1);x.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xg(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,y){if(y===0)return;let x,p;if(s)x=i,p="drawElementsInstanced";else if(x=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[p](r,g,a,f*l,y),e.update(g,r,y)}function d(f,g,y){if(y===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<y;p++)this.render(f[p]/l,g[p]);else{x.multiDrawElementsWEBGL(r,g,0,a,f,0,y);let p=0;for(let M=0;M<y;M++)p+=g[M];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t){return i[0]-t[0]}function $g(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Zg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Me,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let U=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let M=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],O=0;M===!0&&(O=1),_===!0&&(O=2),S===!0&&(O=3);let b=h.attributes.position.count*O,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let D=new Float32Array(b*w*4*g),k=new Uo(D,b,w,g);k.type=wi,k.needsUpdate=!0;let H=O*4;for(let F=0;F<g;F++){let V=R[F],tt=E[F],nt=L[F],et=b*w*4*F;for(let it=0;it<V.count;it++){let ot=it*H;M===!0&&(o.fromBufferAttribute(V,it),D[et+ot+0]=o.x,D[et+ot+1]=o.y,D[et+ot+2]=o.z,D[et+ot+3]=0),_===!0&&(o.fromBufferAttribute(tt,it),D[et+ot+4]=o.x,D[et+ot+5]=o.y,D[et+ot+6]=o.z,D[et+ot+7]=0),S===!0&&(o.fromBufferAttribute(nt,it),D[et+ot+8]=o.x,D[et+ot+9]=o.y,D[et+ot+10]=o.z,D[et+ot+11]=nt.itemSize===4?o.w:1)}}y={count:g,texture:k,size:new ft(b,w)},r.set(h,y),h.addEventListener("dispose",U)}let x=0;for(let M=0;M<d.length;M++)x+=d[M];let p=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<f;_++){let S=g[_];S[0]=_,S[1]=d[_]}g.sort($g);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Yg);let y=h.morphAttributes.position,x=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let S=a[_],R=S[0],E=S[1];R!==Number.MAX_SAFE_INTEGER&&E?(y&&h.getAttribute("morphTarget"+_)!==y[R]&&h.setAttribute("morphTarget"+_,y[R]),x&&h.getAttribute("morphNormal"+_)!==x[R]&&h.setAttribute("morphNormal"+_,x[R]),s[_]=E,p+=E):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),x&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let M=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Jg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),We(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),We(e,n)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;_u.set(n),i.uniformMatrix4fv(this.addr,!1,_u),We(e,n)}}function sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?cd:ld;e.setTexture2D(t||r,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dd,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function gx(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return Qg;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function xx(i,t){i.uniform1fv(this.addr,t)}function yx(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function vx(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function _x(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function bx(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mx(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wx(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function Ex(i,t){i.uniform2iv(this.addr,t)}function Tx(i,t){i.uniform3iv(this.addr,t)}function Ax(i,t){i.uniform4iv(this.addr,t)}function Rx(i,t){i.uniform1uiv(this.addr,t)}function Cx(i,t){i.uniform2uiv(this.addr,t)}function Px(i,t){i.uniform3uiv(this.addr,t)}function Lx(i,t){i.uniform4uiv(this.addr,t)}function Ix(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ld,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ud,r[o])}function Ux(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dd,r[o])}function Nx(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hd,r[o])}function kx(i){switch(i){case 5126:return xx;case 35664:return yx;case 35665:return vx;case 35666:return _x;case 35674:return bx;case 35675:return Mx;case 35676:return wx;case 5124:case 35670:return Sx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}function wu(i,t){i.seq.push(t),i.map[t.id]=t}function zx(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),o=bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new Bl(a,i,t):new Hl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Gl(a),wu(e,u)),e=u}}}function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Hx(i){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(i),n;switch(t===e?n="":t===Ro&&e===Ao?n="LinearDisplayP3ToLinearSRGB":t===Ao&&e===Ro&&(n="LinearSRGBToLinearDisplayP3"),i){case li:case sa:return[n,"LinearTransferOETF"];case le:case Sc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bx(i.getShaderSource(t),o)}else return s}function Gx(i,t){let e=Hx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Vx(i,t){let e;switch(t){case vc:e="Linear";break;case _c:e="Reinhard";break;case bc:e="OptimizedCineon";break;case Er:e="ACESFilmic";break;case Mc:e="AgX";break;case fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Wx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ps).join(`
`)}function Xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ps).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ps(i){return i!==""}function Tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Vl(i){return i.replace($x,Jx)}function Jx(i,t){let e=jt[t];if(e===void 0){let n=Zx.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}function Ru(i){return i.replace(Kx,jx)}function jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ey(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function iy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qx(e),c=ty(e),h=ey(e),u=ny(e),d=iy(e),f=e.isWebGL2?"":Wx(e),g=Xx(e),y=qx(r),x=s.createProgram(),p,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ps).join(`
`),p.length>0&&(p+=`
`),M=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ps).join(`
`),M.length>0&&(M+=`
`)):(p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),M=[f,Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?jt.tonemapping_pars_fragment:"",e.toneMapping!==Si?Vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Vl(o),o=Tu(o,e),o=Au(o,e),a=Vl(a),a=Tu(a,e),a=Au(a,e),o=Ru(o),a=Ru(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let S=_+p+o,R=_+M+a,E=Su(s,s.VERTEX_SHADER,S),L=Su(s,s.FRAGMENT_SHADER,R);s.attachShader(x,E),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function O(k){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(L).trim(),V=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,L);else{let nt=Eu(s,E,"vertex"),et=Eu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+nt+`
`+et)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||F==="")&&(tt=!1);tt&&(k.diagnostics={runnable:V,programLog:H,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:M}})}s.deleteShader(E),s.deleteShader(L),b=new Ds(s,x),w=Yx(s,x)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,Ox)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=L,this}function oy(i,t,e,n,s,r,o){let a=new zo,l=new Wl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function x(b,w,D,k,H){let U=k.fog,F=H.geometry,V=b.isMeshStandardMaterial?k.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),nt=tt&&tt.mapping===ia?tt.image.height:null,et=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let it=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=it!==void 0?it.length:0,xt=0;F.morphAttributes.position!==void 0&&(xt=1),F.morphAttributes.normal!==void 0&&(xt=2),F.morphAttributes.color!==void 0&&(xt=3);let Q,rt,bt,Ct;if(et){let ln=$n[et];Q=ln.vertexShader,rt=ln.fragmentShader}else Q=b.vertexShader,rt=b.fragmentShader,l.update(b),bt=l.getVertexShaderID(b),Ct=l.getFragmentShaderID(b);let Dt=i.getRenderTarget(),$t=H.isInstancedMesh===!0,Jt=H.isBatchedMesh===!0,Gt=!!b.map,ae=!!b.matcap,q=!!tt,an=!!b.aoMap,kt=!!b.lightMap,qt=!!b.bumpMap,Pt=!!b.normalMap,Le=!!b.displacementMap,te=!!b.emissiveMap,P=!!b.metalnessMap,T=!!b.roughnessMap,$=b.anisotropy>0,ct=b.clearcoat>0,lt=b.iridescence>0,ht=b.sheen>0,Lt=b.transmission>0,_t=$&&!!b.anisotropyMap,At=ct&&!!b.clearcoatMap,Bt=ct&&!!b.clearcoatNormalMap,ee=ct&&!!b.clearcoatRoughnessMap,at=lt&&!!b.iridescenceMap,pe=lt&&!!b.iridescenceThicknessMap,oe=ht&&!!b.sheenColorMap,Xt=ht&&!!b.sheenRoughnessMap,Nt=!!b.specularMap,Rt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,fe=Lt&&!!b.transmissionMap,Ue=Lt&&!!b.thicknessMap,ie=!!b.gradientMap,pt=!!b.alphaMap,z=b.alphaTest>0,yt=!!b.alphaHash,vt=!!b.extensions,Vt=!!F.attributes.uv1,zt=!!F.attributes.uv2,ve=!!F.attributes.uv3,_e=Si;return b.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(_e=i.toneMapping),{isWebGL2:h,shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:rt,defines:b.defines,customVertexShaderID:bt,customFragmentShaderID:Ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Jt,instancing:$t,instancingColor:$t&&H.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:li,map:Gt,matcap:ae,envMap:q,envMapMode:q&&tt.mapping,envMapCubeUVHeight:nt,aoMap:an,lightMap:kt,bumpMap:qt,normalMap:Pt,displacementMap:d&&Le,emissiveMap:te,normalMapObjectSpace:Pt&&b.normalMapType===Ep,normalMapTangentSpace:Pt&&b.normalMapType===nd,metalnessMap:P,roughnessMap:T,anisotropy:$,anisotropyMap:_t,clearcoat:ct,clearcoatMap:At,clearcoatNormalMap:Bt,clearcoatRoughnessMap:ee,iridescence:lt,iridescenceMap:at,iridescenceThicknessMap:pe,sheen:ht,sheenColorMap:oe,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:Rt,specularIntensityMap:Kt,transmission:Lt,transmissionMap:fe,thicknessMap:Ue,gradientMap:ie,opaque:b.transparent===!1&&b.blending===Ls,alphaMap:pt,alphaTest:z,alphaHash:yt,combine:b.combine,mapUv:Gt&&y(b.map.channel),aoMapUv:an&&y(b.aoMap.channel),lightMapUv:kt&&y(b.lightMap.channel),bumpMapUv:qt&&y(b.bumpMap.channel),normalMapUv:Pt&&y(b.normalMap.channel),displacementMapUv:Le&&y(b.displacementMap.channel),emissiveMapUv:te&&y(b.emissiveMap.channel),metalnessMapUv:P&&y(b.metalnessMap.channel),roughnessMapUv:T&&y(b.roughnessMap.channel),anisotropyMapUv:_t&&y(b.anisotropyMap.channel),clearcoatMapUv:At&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&y(b.sheenRoughnessMap.channel),specularMapUv:Nt&&y(b.specularMap.channel),specularColorMapUv:Rt&&y(b.specularColorMap.channel),specularIntensityMapUv:Kt&&y(b.specularIntensityMap.channel),transmissionMapUv:fe&&y(b.transmissionMap.channel),thicknessMapUv:Ue&&y(b.thicknessMap.channel),alphaMapUv:pt&&y(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pt||$),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:zt,vertexUv3s:ve,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&(Gt||pt),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:vt&&b.extensions.derivatives===!0,extensionFragDepth:vt&&b.extensions.fragDepth===!0,extensionDrawBuffers:vt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)w.push(D),w.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function S(b){let w=g[b.type],D;if(w){let k=$n[w];D=Ii.clone(k.uniforms)}else D=b.uniforms;return D}function R(b,w){let D;for(let k=0,H=c.length;k<H;k++){let U=c[k];if(U.cacheKey===w){D=U,++D.usedTimes;break}}return D===void 0&&(D=new sy(i,w,b,r),c.push(D)),D}function E(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function O(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:S,acquireProgram:R,releaseProgram:E,releaseShaderCache:L,programs:c,dispose:O}}function ay(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,y,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=x),t++,p}function a(u,d,f,g,y,x){let p=o(u,d,f,g,y,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,y,x){let p=o(u,d,f,g,y,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||ly),n.length>1&&n.sort(d||Pu),s.length>1&&s.sort(d||Pu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lu,i.set(n,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new gt};break;case"SpotLight":e={position:new N,direction:new N,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i,t){let e=new hy,n=uy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,o=new Se,a=new Se;function l(h,u){let d=0,f=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let y=0,x=0,p=0,M=0,_=0,S=0,R=0,E=0,L=0,O=0,b=0;h.sort(fy);let w=u===!0?Math.PI:1;for(let k=0,H=h.length;k<H;k++){let U=h[k],F=U.color,V=U.intensity,tt=U.distance,nt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*V*w,f+=F.g*V*w,g+=F.b*V*w;else if(U.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(U.sh.coefficients[et],V);b++}else if(U.isDirectionalLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let it=U.shadow,ot=n.get(U);ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,s.directionalShadow[y]=ot,s.directionalShadowMap[y]=nt,s.directionalShadowMatrix[y]=U.shadow.matrix,S++}s.directional[y]=et,y++}else if(U.isSpotLight){let et=e.get(U);et.position.setFromMatrixPosition(U.matrixWorld),et.color.copy(F).multiplyScalar(V*w),et.distance=tt,et.coneCos=Math.cos(U.angle),et.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),et.decay=U.decay,s.spot[p]=et;let it=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,it.updateMatrices(U),U.castShadow&&O++),s.spotLightMatrix[p]=it.matrix,U.castShadow){let ot=n.get(U);ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,s.spotShadow[p]=ot,s.spotShadowMap[p]=nt,E++}p++}else if(U.isRectAreaLight){let et=e.get(U);et.color.copy(F).multiplyScalar(V),et.halfWidth.set(U.width*.5,0,0),et.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=et,M++}else if(U.isPointLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*w),et.distance=U.distance,et.decay=U.decay,U.castShadow){let it=U.shadow,ot=n.get(U);ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,s.pointShadow[x]=ot,s.pointShadowMap[x]=nt,s.pointShadowMatrix[x]=U.shadow.matrix,R++}s.point[x]=et,x++}else if(U.isHemisphereLight){let et=e.get(U);et.skyColor.copy(U.color).multiplyScalar(V*w),et.groundColor.copy(U.groundColor).multiplyScalar(V*w),s.hemi[_]=et,_++}}M>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==y||D.pointLength!==x||D.spotLength!==p||D.rectAreaLength!==M||D.hemiLength!==_||D.numDirectionalShadows!==S||D.numPointShadows!==R||D.numSpotShadows!==E||D.numSpotMaps!==L||D.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=M,s.point.length=x,s.hemi.length=_,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=E+L-O,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=b,D.directionalLength=y,D.pointLength=x,D.spotLength=p,D.rectAreaLength=M,D.hemiLength=_,D.numDirectionalShadows=S,D.numPointShadows=R,D.numSpotShadows=E,D.numSpotMaps=L,D.numLightProbes=b,s.version=dy++)}function c(h,u){let d=0,f=0,g=0,y=0,x=0,p=u.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){let S=h[M];if(S.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(S.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=s.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let R=s.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=s.hemi[x];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),x++}}}return{setup:l,setupView:c,state:s}}function Iu(i,t){let e=new py(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function my(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Iu(i,t),e.set(r,[l])):o>=a.length?(l=new Iu(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}function yy(i,t,e){let n=new gr,s=new ft,r=new ft,o=new Me,a=new ql({depthPacking:Sp}),l=new Yl,c={},h=e.maxTextureSize,u={[Ai]:_n,[_n]:Ai,[xn]:xn},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(E,L,O){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=p!==si&&this.type===si,U=p===si&&this.type!==si;for(let F=0,V=E.length;F<V;F++){let tt=E[F],nt=tt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let et=nt.getFrameExtents();if(s.multiply(et),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,nt.mapSize.y=r.y)),nt.map===null||H===!0||U===!0){let ot=this.type!==si?{minFilter:dn,magFilter:dn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new pn(s.x,s.y,ot),nt.map.texture.name=tt.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();let it=nt.getViewportCount();for(let ot=0;ot<it;ot++){let xt=nt.getViewport(ot);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),k.viewport(o),nt.updateMatrices(tt,ot),n=nt.getFrustum(),S(L,O,nt.camera,tt,this.type)}nt.isPointLightShadow!==!0&&this.type===si&&M(nt,O),nt.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(b,w,D)};function M(E,L){let O=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,O,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,O,f,y,null)}function _(E,L,O,b){let w=null,D=O.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)w=D;else if(w=O.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let k=w.uuid,H=L.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let F=U[H];F===void 0&&(F=w.clone(),U[H]=F,L.addEventListener("dispose",R)),w=F}if(w.visible=L.visible,w.wireframe=L.wireframe,b===si?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=O}return w}function S(E,L,O,b,w){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld);let H=t.update(E),U=E.material;if(Array.isArray(U)){let F=H.groups;for(let V=0,tt=F.length;V<tt;V++){let nt=F[V],et=U[nt.materialIndex];if(et&&et.visible){let it=_(E,et,b,w);E.onBeforeShadow(i,E,L,O,H,it,nt),i.renderBufferDirect(O,null,H,it,E,nt),E.onAfterShadow(i,E,L,O,H,it,nt)}}}else if(U.visible){let F=_(E,U,b,w);E.onBeforeShadow(i,E,L,O,H,F,null),i.renderBufferDirect(O,null,H,F,E,null),E.onAfterShadow(i,E,L,O,H,F,null)}}let k=E.children;for(let H=0,U=k.length;H<U;H++)S(k[H],L,O,b,w)}function R(E){E.target.removeEventListener("dispose",R);for(let O in c){let b=c[O],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function vy(i,t,e){let n=e.isWebGL2;function s(){let z=!1,yt=new Me,vt=null,Vt=new Me(0,0,0,0);return{setMask:function(zt){vt!==zt&&!z&&(i.colorMask(zt,zt,zt,zt),vt=zt)},setLocked:function(zt){z=zt},setClear:function(zt,ve,_e,qe,ln){ln===!0&&(zt*=qe,ve*=qe,_e*=qe),yt.set(zt,ve,_e,qe),Vt.equals(yt)===!1&&(i.clearColor(zt,ve,_e,qe),Vt.copy(yt))},reset:function(){z=!1,vt=null,Vt.set(-1,0,0,0)}}}function r(){let z=!1,yt=null,vt=null,Vt=null;return{setTest:function(zt){zt?Jt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(zt){yt!==zt&&!z&&(i.depthMask(zt),yt=zt)},setFunc:function(zt){if(vt!==zt){switch(zt){case sp:i.depthFunc(i.NEVER);break;case rp:i.depthFunc(i.ALWAYS);break;case op:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case ap:i.depthFunc(i.EQUAL);break;case lp:i.depthFunc(i.GEQUAL);break;case cp:i.depthFunc(i.GREATER);break;case hp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=zt}},setLocked:function(zt){z=zt},setClear:function(zt){Vt!==zt&&(i.clearDepth(zt),Vt=zt)},reset:function(){z=!1,yt=null,vt=null,Vt=null}}}function o(){let z=!1,yt=null,vt=null,Vt=null,zt=null,ve=null,_e=null,qe=null,ln=null;return{setTest:function(be){z||(be?Jt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(be){yt!==be&&!z&&(i.stencilMask(be),yt=be)},setFunc:function(be,cn,Yn){(vt!==be||Vt!==cn||zt!==Yn)&&(i.stencilFunc(be,cn,Yn),vt=be,Vt=cn,zt=Yn)},setOp:function(be,cn,Yn){(ve!==be||_e!==cn||qe!==Yn)&&(i.stencilOp(be,cn,Yn),ve=be,_e=cn,qe=Yn)},setLocked:function(be){z=be},setClear:function(be){ln!==be&&(i.clearStencil(be),ln=be)},reset:function(){z=!1,yt=null,vt=null,Vt=null,zt=null,ve=null,_e=null,qe=null,ln=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,y=[],x=null,p=!1,M=null,_=null,S=null,R=null,E=null,L=null,O=null,b=new gt(0,0,0),w=0,D=!1,k=null,H=null,U=null,F=null,V=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,et=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(it)[1]),nt=et>=1):it.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),nt=et>=2);let ot=null,xt={},Q=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),bt=new Me().fromArray(Q),Ct=new Me().fromArray(rt);function Dt(z,yt,vt,Vt){let zt=new Uint8Array(4),ve=i.createTexture();i.bindTexture(z,ve),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<vt;_e++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(yt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(yt+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return ve}let $t={};$t[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),$t[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&($t[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$t[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Jt(i.DEPTH_TEST),l.setFunc(wo),te(!1),P(fh),Jt(i.CULL_FACE),Pt(Zn);function Jt(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function Gt(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function ae(z,yt){return f[z]!==yt?(i.bindFramebuffer(z,yt),f[z]=yt,n&&(z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=yt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=yt)),!0):!1}function q(z,yt){let vt=y,Vt=!1;if(z)if(vt=g.get(yt),vt===void 0&&(vt=[],g.set(yt,vt)),z.isWebGLMultipleRenderTargets){let zt=z.texture;if(vt.length!==zt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,_e=zt.length;ve<_e;ve++)vt[ve]=i.COLOR_ATTACHMENT0+ve;vt.length=zt.length,Vt=!0}}else vt[0]!==i.COLOR_ATTACHMENT0&&(vt[0]=i.COLOR_ATTACHMENT0,Vt=!0);else vt[0]!==i.BACK&&(vt[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(vt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(vt))}function an(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let kt={[Yi]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};if(n)kt[gh]=i.MIN,kt[xh]=i.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(kt[gh]=z.MIN_EXT,kt[xh]=z.MAX_EXT)}let qt={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Cl]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(z,yt,vt,Vt,zt,ve,_e,qe,ln,be){if(z===Zn){p===!0&&(Gt(i.BLEND),p=!1);return}if(p===!1&&(Jt(i.BLEND),p=!0),z!==Gf){if(z!==M||be!==D){if((_!==Yi||E!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,E=Yi),be)switch(z){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fn:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,R=null,L=null,O=null,b.set(0,0,0),w=0,M=z,D=be}return}zt=zt||yt,ve=ve||vt,_e=_e||Vt,(yt!==_||zt!==E)&&(i.blendEquationSeparate(kt[yt],kt[zt]),_=yt,E=zt),(vt!==S||Vt!==R||ve!==L||_e!==O)&&(i.blendFuncSeparate(qt[vt],qt[Vt],qt[ve],qt[_e]),S=vt,R=Vt,L=ve,O=_e),(qe.equals(b)===!1||ln!==w)&&(i.blendColor(qe.r,qe.g,qe.b,ln),b.copy(qe),w=ln),M=z,D=!1}function Le(z,yt){z.side===xn?Gt(i.CULL_FACE):Jt(i.CULL_FACE);let vt=z.side===_n;yt&&(vt=!vt),te(vt),z.blending===Ls&&z.transparent===!1?Pt(Zn):Pt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Vt=z.stencilWrite;c.setTest(Vt),Vt&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),$(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Jt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(z){k!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),k=z)}function P(z){z!==Bf?(Jt(i.CULL_FACE),z!==H&&(z===fh?i.cullFace(i.BACK):z===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),H=z}function T(z){z!==U&&(nt&&i.lineWidth(z),U=z)}function $(z,yt,vt){z?(Jt(i.POLYGON_OFFSET_FILL),(F!==yt||V!==vt)&&(i.polygonOffset(yt,vt),F=yt,V=vt)):Gt(i.POLYGON_OFFSET_FILL)}function ct(z){z?Jt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function lt(z){z===void 0&&(z=i.TEXTURE0+tt-1),ot!==z&&(i.activeTexture(z),ot=z)}function ht(z,yt,vt){vt===void 0&&(ot===null?vt=i.TEXTURE0+tt-1:vt=ot);let Vt=xt[vt];Vt===void 0&&(Vt={type:void 0,texture:void 0},xt[vt]=Vt),(Vt.type!==z||Vt.texture!==yt)&&(ot!==vt&&(i.activeTexture(vt),ot=vt),i.bindTexture(z,yt||$t[z]),Vt.type=z,Vt.texture=yt)}function Lt(){let z=xt[ot];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _t(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(z){bt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),bt.copy(z))}function fe(z){Ct.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ct.copy(z))}function Ue(z,yt){let vt=u.get(yt);vt===void 0&&(vt=new WeakMap,u.set(yt,vt));let Vt=vt.get(z);Vt===void 0&&(Vt=i.getUniformBlockIndex(yt,z.name),vt.set(z,Vt))}function ie(z,yt){let Vt=u.get(yt).get(z);h.get(yt)!==Vt&&(i.uniformBlockBinding(yt,Vt,z.__bindingPointIndex),h.set(yt,Vt))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ot=null,xt={},f={},g=new WeakMap,y=[],x=null,p=!1,M=null,_=null,S=null,R=null,E=null,L=null,O=null,b=new gt(0,0,0),w=0,D=!1,k=null,H=null,U=null,F=null,V=null,bt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Jt,disable:Gt,bindFramebuffer:ae,drawBuffers:q,useProgram:an,setBlending:Pt,setMaterial:Le,setFlipSided:te,setCullFace:P,setLineWidth:T,setPolygonOffset:$,setScissorTest:ct,activeTexture:lt,bindTexture:ht,unbindTexture:Lt,compressedTexImage2D:_t,compressedTexImage3D:At,texImage2D:Nt,texImage3D:Rt,updateUBOMapping:Ue,uniformBlockBinding:ie,texStorage2D:oe,texStorage3D:Xt,texSubImage2D:Bt,texSubImage3D:ee,compressedTexSubImage2D:at,compressedTexSubImage3D:pe,scissor:Kt,viewport:fe,reset:pt}}function _y(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):Lo("canvas")}function y(P,T,$,ct){let lt=1;if((P.width>ct||P.height>ct)&&(lt=ct/Math.max(P.width,P.height)),lt<1||T===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ht=T?Nl:Math.floor,Lt=ht(lt*P.width),_t=ht(lt*P.height);u===void 0&&(u=g(Lt,_t));let At=$?g(Lt,_t):u;return At.width=Lt,At.height=_t,At.getContext("2d").drawImage(P,0,0,Lt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Lt+"x"+_t+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function x(P){return Zh(P.width)&&Zh(P.height)}function p(P){return a?!1:P.wrapS!==yn||P.wrapT!==yn||P.minFilter!==dn&&P.minFilter!==Dn}function M(P,T){return P.generateMipmaps&&T&&P.minFilter!==dn&&P.minFilter!==Dn}function _(P){i.generateMipmap(P)}function S(P,T,$,ct,lt=!1){if(a===!1)return T;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht=T;if(T===i.RED&&($===i.FLOAT&&(ht=i.R32F),$===i.HALF_FLOAT&&(ht=i.R16F),$===i.UNSIGNED_BYTE&&(ht=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.R8UI),$===i.UNSIGNED_SHORT&&(ht=i.R16UI),$===i.UNSIGNED_INT&&(ht=i.R32UI),$===i.BYTE&&(ht=i.R8I),$===i.SHORT&&(ht=i.R16I),$===i.INT&&(ht=i.R32I)),T===i.RG&&($===i.FLOAT&&(ht=i.RG32F),$===i.HALF_FLOAT&&(ht=i.RG16F),$===i.UNSIGNED_BYTE&&(ht=i.RG8)),T===i.RGBA){let Lt=lt?To:ue.getTransfer(ct);$===i.FLOAT&&(ht=i.RGBA32F),$===i.HALF_FLOAT&&(ht=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ht=Lt===ge?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function R(P,T,$){return M(P,$)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){return P===dn||P===yh||P===Xa?i.NEAREST:i.LINEAR}function L(P){let T=P.target;T.removeEventListener("dispose",L),b(T),T.isVideoTexture&&h.delete(T)}function O(P){let T=P.target;T.removeEventListener("dispose",O),D(T)}function b(P){let T=n.get(P);if(T.__webglInit===void 0)return;let $=P.source,ct=d.get($);if(ct){let lt=ct[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(P),Object.keys(ct).length===0&&d.delete($)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let $=P.source,ct=d.get($);delete ct[T.__cacheKey],o.memory.textures--}function D(P){let T=P.texture,$=n.get(P),ct=n.get(T);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray($.__webglFramebuffer[lt]))for(let ht=0;ht<$.__webglFramebuffer[lt].length;ht++)i.deleteFramebuffer($.__webglFramebuffer[lt][ht]);else i.deleteFramebuffer($.__webglFramebuffer[lt]);$.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer[lt])}else{if(Array.isArray($.__webglFramebuffer))for(let lt=0;lt<$.__webglFramebuffer.length;lt++)i.deleteFramebuffer($.__webglFramebuffer[lt]);else i.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&i.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let lt=0;lt<$.__webglColorRenderbuffer.length;lt++)$.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer($.__webglColorRenderbuffer[lt]);$.__webglDepthRenderbuffer&&i.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let lt=0,ht=T.length;lt<ht;lt++){let Lt=n.get(T[lt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(T[lt])}n.remove(T),n.remove(P)}let k=0;function H(){k=0}function U(){let P=k;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function F(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function V(P,T){let $=n.get(P);if(P.isVideoTexture&&Le(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){let ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt($,P,T);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function tt(P,T){let $=n.get(P);if(P.version>0&&$.__version!==P.version){bt($,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function nt(P,T){let $=n.get(P);if(P.version>0&&$.__version!==P.version){bt($,P,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function et(P,T){let $=n.get(P);if(P.version>0&&$.__version!==P.version){Ct($,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let it={[Ri]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},ot={[dn]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[pp]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},xt={[Tp]:i.NEVER,[Ip]:i.ALWAYS,[Ap]:i.LESS,[id]:i.LEQUAL,[Rp]:i.EQUAL,[Lp]:i.GEQUAL,[Cp]:i.GREATER,[Pp]:i.NOTEQUAL};function Q(P,T,$){if($?(i.texParameteri(P,i.TEXTURE_WRAP_S,it[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,it[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,it[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ot[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ot[T.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==yn||T.wrapT!==yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,E(T.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,E(T.minFilter)),T.minFilter!==dn&&T.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===dn||T.minFilter!==Xa&&T.minFilter!==mr||T.type===wi&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===Wn&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(P,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function rt(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L));let ct=T.source,lt=d.get(ct);lt===void 0&&(lt={},d.set(ct,lt));let ht=F(T);if(ht!==P.__cacheKey){lt[ht]===void 0&&(lt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[ht].usedTimes++;let Lt=lt[P.__cacheKey];Lt!==void 0&&(lt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(T)),P.__cacheKey=ht,P.__webglTexture=lt[ht].texture}return $}function bt(P,T,$){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let lt=rt(P,T),ht=T.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+$);let Lt=n.get(ht);if(ht.version!==Lt.__version||lt===!0){e.activeTexture(i.TEXTURE0+$);let _t=ue.getPrimaries(ue.workingColorSpace),At=T.colorSpace===vn?null:ue.getPrimaries(T.colorSpace),Bt=T.colorSpace===vn||_t===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ee=p(T)&&x(T.image)===!1,at=y(T.image,ee,!1,s.maxTextureSize);at=te(T,at);let pe=x(at)||a,oe=r.convert(T.format,T.colorSpace),Xt=r.convert(T.type),Nt=S(T.internalFormat,oe,Xt,T.colorSpace,T.isVideoTexture);Q(ct,T,pe);let Rt,Kt=T.mipmaps,fe=a&&T.isVideoTexture!==!0&&Nt!==td,Ue=Lt.__version===void 0||lt===!0,ie=R(T,at,pe);if(T.isDepthTexture)Nt=i.DEPTH_COMPONENT,a?T.type===wi?Nt=i.DEPTH_COMPONENT32F:T.type===Mi?Nt=i.DEPTH_COMPONENT24:T.type===Ji?Nt=i.DEPTH24_STENCIL8:Nt=i.DEPTH_COMPONENT16:T.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Ki&&Nt===i.DEPTH_COMPONENT&&T.type!==wc&&T.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Mi,Xt=r.convert(T.type)),T.format===ks&&Nt===i.DEPTH_COMPONENT&&(Nt=i.DEPTH_STENCIL,T.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ji,Xt=r.convert(T.type))),Ue&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,oe,Xt,null));else if(T.isDataTexture)if(Kt.length>0&&pe){fe&&Ue&&e.texStorage2D(i.TEXTURE_2D,ie,Nt,Kt[0].width,Kt[0].height);for(let pt=0,z=Kt.length;pt<z;pt++)Rt=Kt[pt],fe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,oe,Xt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Nt,Rt.width,Rt.height,0,oe,Xt,Rt.data);T.generateMipmaps=!1}else fe?(Ue&&e.texStorage2D(i.TEXTURE_2D,ie,Nt,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,oe,Xt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,oe,Xt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Nt,Kt[0].width,Kt[0].height,at.depth);for(let pt=0,z=Kt.length;pt<z;pt++)Rt=Kt[pt],T.format!==Vn?oe!==null?fe?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,at.depth,oe,Rt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Rt.width,Rt.height,at.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,at.depth,oe,Xt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Rt.width,Rt.height,at.depth,0,oe,Xt,Rt.data)}else{fe&&Ue&&e.texStorage2D(i.TEXTURE_2D,ie,Nt,Kt[0].width,Kt[0].height);for(let pt=0,z=Kt.length;pt<z;pt++)Rt=Kt[pt],T.format!==Vn?oe!==null?fe?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,oe,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Nt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,oe,Xt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Nt,Rt.width,Rt.height,0,oe,Xt,Rt.data)}else if(T.isDataArrayTexture)fe?(Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Nt,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,oe,Xt,at.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,oe,Xt,at.data);else if(T.isData3DTexture)fe?(Ue&&e.texStorage3D(i.TEXTURE_3D,ie,Nt,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,oe,Xt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,oe,Xt,at.data);else if(T.isFramebufferTexture){if(Ue)if(fe)e.texStorage2D(i.TEXTURE_2D,ie,Nt,at.width,at.height);else{let pt=at.width,z=at.height;for(let yt=0;yt<ie;yt++)e.texImage2D(i.TEXTURE_2D,yt,Nt,pt,z,0,oe,Xt,null),pt>>=1,z>>=1}}else if(Kt.length>0&&pe){fe&&Ue&&e.texStorage2D(i.TEXTURE_2D,ie,Nt,Kt[0].width,Kt[0].height);for(let pt=0,z=Kt.length;pt<z;pt++)Rt=Kt[pt],fe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,oe,Xt,Rt):e.texImage2D(i.TEXTURE_2D,pt,Nt,oe,Xt,Rt);T.generateMipmaps=!1}else fe?(Ue&&e.texStorage2D(i.TEXTURE_2D,ie,Nt,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Xt,at)):e.texImage2D(i.TEXTURE_2D,0,Nt,oe,Xt,at);M(T,pe)&&_(ct),Lt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ct(P,T,$){if(T.image.length!==6)return;let ct=rt(P,T),lt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let ht=n.get(lt);if(lt.version!==ht.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let Lt=ue.getPrimaries(ue.workingColorSpace),_t=T.colorSpace===vn?null:ue.getPrimaries(T.colorSpace),At=T.colorSpace===vn||Lt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Bt=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,at=[];for(let pt=0;pt<6;pt++)!Bt&&!ee?at[pt]=y(T.image[pt],!1,!0,s.maxCubemapSize):at[pt]=ee?T.image[pt].image:T.image[pt],at[pt]=te(T,at[pt]);let pe=at[0],oe=x(pe)||a,Xt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Rt=S(T.internalFormat,Xt,Nt,T.colorSpace),Kt=a&&T.isVideoTexture!==!0,fe=ht.__version===void 0||ct===!0,Ue=R(T,pe,oe);Q(i.TEXTURE_CUBE_MAP,T,oe);let ie;if(Bt){Kt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Rt,pe.width,pe.height);for(let pt=0;pt<6;pt++){ie=at[pt].mipmaps;for(let z=0;z<ie.length;z++){let yt=ie[z];T.format!==Vn?Xt!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z,0,0,yt.width,yt.height,Xt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z,Rt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z,0,0,yt.width,yt.height,Xt,Nt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z,Rt,yt.width,yt.height,0,Xt,Nt,yt.data)}}}else{ie=T.mipmaps,Kt&&fe&&(ie.length>0&&Ue++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Rt,at[0].width,at[0].height));for(let pt=0;pt<6;pt++)if(ee){Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,at[pt].width,at[pt].height,Xt,Nt,at[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Rt,at[pt].width,at[pt].height,0,Xt,Nt,at[pt].data);for(let z=0;z<ie.length;z++){let vt=ie[z].image[pt].image;Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z+1,0,0,vt.width,vt.height,Xt,Nt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z+1,Rt,vt.width,vt.height,0,Xt,Nt,vt.data)}}else{Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Xt,Nt,at[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Rt,Xt,Nt,at[pt]);for(let z=0;z<ie.length;z++){let yt=ie[z];Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z+1,0,0,Xt,Nt,yt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,z+1,Rt,Xt,Nt,yt.image[pt])}}}M(T,oe)&&_(i.TEXTURE_CUBE_MAP),ht.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Dt(P,T,$,ct,lt,ht){let Lt=r.convert($.format,$.colorSpace),_t=r.convert($.type),At=S($.internalFormat,Lt,_t,$.colorSpace);if(!n.get(T).__hasExternalTextures){let ee=Math.max(1,T.width>>ht),at=Math.max(1,T.height>>ht);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,ht,At,ee,at,T.depth,0,Lt,_t,null):e.texImage2D(lt,ht,At,ee,at,0,Lt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Pt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,lt,n.get($).__webglTexture,0,qt(T)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,lt,n.get($).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(P,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer&&!T.stencilBuffer){let ct=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||Pt(T)){let lt=T.depthTexture;lt&&lt.isDepthTexture&&(lt.type===wi?ct=i.DEPTH_COMPONENT32F:lt.type===Mi&&(ct=i.DEPTH_COMPONENT24));let ht=qt(T);Pt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,ct,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,ct,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(T.depthBuffer&&T.stencilBuffer){let ct=qt(T);$&&Pt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,T.width,T.height):Pt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let ct=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let lt=0;lt<ct.length;lt++){let ht=ct[lt],Lt=r.convert(ht.format,ht.colorSpace),_t=r.convert(ht.type),At=S(ht.internalFormat,Lt,_t,ht.colorSpace),Bt=qt(T);$&&Pt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,At,T.width,T.height):Pt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,At,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,At,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let ct=n.get(T.depthTexture).__webglTexture,lt=qt(T);if(T.depthTexture.format===Ki)Pt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(T.depthTexture.format===ks)Pt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Gt(P){let T=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Jt(T.__webglFramebuffer,P)}else if($){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]=i.createRenderbuffer(),$t(T.__webglDepthbuffer[ct],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),$t(T.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,T,$){let ct=n.get(P);T!==void 0&&Dt(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Gt(P)}function q(P){let T=P.texture,$=n.get(P),ct=n.get(T);P.addEventListener("dispose",O),P.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++);let lt=P.isWebGLCubeRenderTarget===!0,ht=P.isWebGLMultipleRenderTargets===!0,Lt=x(P)||a;if(lt){$.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(a&&T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[_t]=[];for(let At=0;At<T.mipmaps.length;At++)$.__webglFramebuffer[_t][At]=i.createFramebuffer()}else $.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)$.__webglFramebuffer[_t]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ht)if(s.drawBuffers){let _t=P.texture;for(let At=0,Bt=_t.length;At<Bt;At++){let ee=n.get(_t[At]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&Pt(P)===!1){let _t=ht?T:[T];$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let At=0;At<_t.length;At++){let Bt=_t[At];$.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[At]);let ee=r.convert(Bt.format,Bt.colorSpace),at=r.convert(Bt.type),pe=S(Bt.internalFormat,ee,at,Bt.colorSpace,P.isXRRenderTarget===!0),oe=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,$.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),$t($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T,Lt);for(let _t=0;_t<6;_t++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)Dt($.__webglFramebuffer[_t][At],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,At);else Dt($.__webglFramebuffer[_t],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);M(T,Lt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let _t=P.texture;for(let At=0,Bt=_t.length;At<Bt;At++){let ee=_t[At],at=n.get(ee);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Q(i.TEXTURE_2D,ee,Lt),Dt($.__webglFramebuffer,P,ee,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),M(ee,Lt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,ct.__webglTexture),Q(_t,T,Lt),a&&T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)Dt($.__webglFramebuffer[At],P,T,i.COLOR_ATTACHMENT0,_t,At);else Dt($.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,_t,0);M(T,Lt)&&_(_t),e.unbindTexture()}P.depthBuffer&&Gt(P)}function an(P){let T=x(P)||a,$=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ct=0,lt=$.length;ct<lt;ct++){let ht=$[ct];if(M(ht,T)){let Lt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_t=n.get(ht).__webglTexture;e.bindTexture(Lt,_t),_(Lt),e.unbindTexture()}}}function kt(P){if(a&&P.samples>0&&Pt(P)===!1){let T=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],$=P.width,ct=P.height,lt=i.COLOR_BUFFER_BIT,ht=[],Lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),At=P.isWebGLMultipleRenderTargets===!0;if(At)for(let Bt=0;Bt<T.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Bt=0;Bt<T.length;Bt++){ht.push(i.COLOR_ATTACHMENT0+Bt),P.depthBuffer&&ht.push(Lt);let ee=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(ee===!1&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),At&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Bt]),ee===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Lt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Lt])),At){let at=n.get(T[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Bt=0;Bt<T.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Bt]);let ee=n.get(T[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){let T=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function te(P,T){let $=P.colorSpace,ct=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Ul||$!==li&&$!==vn&&(ue.getTransfer($)===ge?a===!1?t.has("EXT_sRGB")===!0&&ct===Vn?(P.format=Ul,P.minFilter=Dn,P.generateMipmaps=!1):T=Io.sRGBToLinear(T):(ct!==Vn||lt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}this.allocateTextureUnit=U,this.resetTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=tt,this.setTexture3D=nt,this.setTextureCube=et,this.rebindTextures=ae,this.setupRenderTarget=q,this.updateRenderTargetMipmap=an,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Pt}function by(i,t,e){let n=e.isWebGL2;function s(r,o=vn){let a,l=ue.getTransfer(o);if(r===Ei)return i.UNSIGNED_BYTE;if(r===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ju)return i.UNSIGNED_SHORT_5_5_5_1;if(r===mp)return i.BYTE;if(r===gp)return i.SHORT;if(r===wc)return i.UNSIGNED_SHORT;if(r===$u)return i.INT;if(r===Mi)return i.UNSIGNED_INT;if(r===wi)return i.FLOAT;if(r===Wn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===xp)return i.ALPHA;if(r===Vn)return i.RGBA;if(r===yp)return i.LUMINANCE;if(r===vp)return i.LUMINANCE_ALPHA;if(r===Ki)return i.DEPTH_COMPONENT;if(r===ks)return i.DEPTH_STENCIL;if(r===Ul)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===_p)return i.RED;if(r===Ku)return i.RED_INTEGER;if(r===bp)return i.RG;if(r===ju)return i.RG_INTEGER;if(r===Qu)return i.RGBA_INTEGER;if(r===qa||r===Ya||r===$a||r===Za)if(l===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===qa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===qa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ya)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$a)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vh||r===_h||r===bh||r===Mh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===vh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_h)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===td)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===wh||r===Sh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===wh)return l===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Sh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Eh||r===Th||r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===kh||r===zh||r===Oh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Eh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Th)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ah)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Rh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ch)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ph)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ih)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Oh)return l===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ja||r===Fh||r===Bh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ja)return l===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mp||r===Hh||r===Gh||r===Vh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function wy(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,od(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,S)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,M,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===_n&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===_n&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p).envMap;if(M&&(x.envMap.value=M,x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap){x.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,x.lightMapTransform)}p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=_*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),t.get(p).envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&x.clearcoatNormalScale.value.negate())),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let S=_.program;n.uniformBlockBinding(M,S)}function c(M,_){let S=s[M.id];S===void 0&&(g(M),S=h(M),s[M.id]=S,M.addEventListener("dispose",x));let R=_.program;n.updateUBOMapping(M,R);let E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let S=i.createBuffer(),R=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],S=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,L=S.length;E<L;E++){let O=Array.isArray(S[E])?S[E]:[S[E]];for(let b=0,w=O.length;b<w;b++){let D=O[b];if(f(D,E,b,R)===!0){let k=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],U=0;for(let F=0;F<H.length;F++){let V=H[F],tt=y(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+U,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,U),U+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,S,R){let E=M.value,L=_+"_"+S;if(R[L]===void 0)return typeof E=="number"||typeof E=="boolean"?R[L]=E:R[L]=E.clone(),!0;{let O=R[L];if(typeof E=="number"||typeof E=="boolean"){if(O!==E)return R[L]=E,!0}else if(O.equals(E)===!1)return O.copy(E),!0}return!1}function g(M){let _=M.uniforms,S=0,R=16;for(let L=0,O=_.length;L<O;L++){let b=Array.isArray(_[L])?_[L]:[_[L]];for(let w=0,D=b.length;w<D;w++){let k=b[w],H=Array.isArray(k.value)?k.value:[k.value];for(let U=0,F=H.length;U<F;U++){let V=H[U],tt=y(V),nt=S%R;nt!==0&&R-nt<tt.boundary&&(S+=R-nt),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=tt.storage}}}let E=S%R;return E>0&&(S+=R-E),M.__size=S,M.__cache={},this}function y(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function x(M){let _=M.target;_.removeEventListener("dispose",x);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function xo(i,t,e,n,s,r){As.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*As.x-s*As.y,or.y=s*As.x+r*As.y):or.copy(As),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(fd)}function Ou(i,t,e,n,s,r,o){let a=Kl.distanceSqToPoint(i);if(a<e){let l=new N;Kl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}function Tc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Fu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ty(i,t){let e=1-i;return e*e*t}function Ay(i,t){return 2*(1-i)*i*t}function Ry(i,t){return i*i*t}function fr(i,t,e,n){return Ty(i,t)+Ay(i,e)+Ry(i,n)}function Cy(i,t){let e=1-i;return e*e*e*t}function Py(i,t){let e=1-i;return 3*e*e*i*t}function Ly(i,t){return 3*(1-i)*i*i*t}function Iy(i,t){return i*i*i*t}function pr(i,t,e,n,s){return Cy(i,t)+Py(i,e)+Ly(i,n)+Iy(i,s)}function Mo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wu(){return(typeof performance>"u"?Date:performance).now()}var Bf,fh,Hf,Xu,yc,si,Ai,_n,xn,Zn,Ls,fn,ph,mh,Gf,Yi,Vf,Wf,gh,xh,Xf,qf,Yf,$f,Rl,Cl,Zf,Jf,Kf,jf,Qf,tp,ep,np,ip,sp,rp,op,wo,ap,lp,cp,hp,qu,up,dp,Si,vc,_c,bc,Er,fp,Mc,Yu,Us,Ns,Pl,Ll,ia,Ri,yn,Il,dn,yh,Xa,Dn,pp,mr,Ei,mp,gp,wc,$u,Mi,wi,Wn,Zu,Ju,Ji,xp,Vn,yp,vp,Ki,ks,_p,Ku,bp,ju,Qu,qa,Ya,$a,Za,vh,_h,bh,Mh,td,wh,Sh,Eh,Th,Ah,Rh,Ch,Ph,Lh,Ih,Dh,Uh,Nh,kh,zh,Oh,Ja,Fh,Bh,Mp,Hh,Gh,Vh,So,Eo,Ka,Wh,Xh,qh,ed,ji,wp,Sp,nd,Ep,vn,le,li,Sc,sa,To,ge,Ao,Ro,ls,Yh,Tp,Ap,Rp,id,Cp,Pp,Lp,Ip,Dl,$h,Ul,ai,Co,Ci,en,ja,Po,ft,re,tl,Jh,Kh,jh,qr,Np,ue,cs,Io,kp,Do,zp,Un,Me,kl,pn,Uo,zl,Pi,N,il,Qh,ci,Qn,Bn,Yr,hs,us,ds,xi,yi,Gi,er,$r,Zr,Vi,Op,nr,rl,Li,ti,ol,Jr,vi,al,Kr,ll,No,Se,fs,Hn,Fp,Bp,_i,jr,Tn,tu,eu,ko,zo,Hp,nu,ps,ei,Qr,ir,Gp,Vp,iu,su,ru,Wp,Xp,Re,Gn,ni,cl,ii,ms,gs,ou,hl,ul,dl,to,Zi,rd,bi,eo,gt,nn,qp,hi,Oe,He,no,Ze,Oo,Fo,ce,Yp,In,pl,xs,An,sr,$e,Fe,au,Wi,io,lu,ys,vs,_s,ml,so,ro,oo,ao,cu,hu,uu,lo,co,J,Mt,Ii,Jp,Kp,Ge,Bo,je,bs,Ms,Ol,Os,Fl,gl,jp,Qp,ri,Xi,uo,gr,Ee,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,y0,v0,_0,b0,M0,w0,S0,E0,T0,A0,R0,C0,P0,L0,I0,D0,U0,N0,k0,z0,O0,F0,B0,H0,G0,V0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,tm,em,nm,im,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,ym,vm,_m,bm,Mm,wm,Sm,Em,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,km,zm,Om,Fm,Bm,Hm,Gm,Vm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,vg,_g,bg,Mg,wg,Sg,Eg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,jt,mt,$n,fo,xr,Cs,du,$i,xl,fu,yl,vl,_l,qi,ws,pu,Ho,Go,ld,cd,hd,ud,dd,yu,vu,_u,bu,Mu,Bl,Hl,Gl,bl,Ds,Ox,Fx,$x,Zx,Kx,ry,Wl,Xl,dy,ql,Yl,gy,xy,$l,Qt,My,dr,Zl,yr,Jl,Vo,Wo,Xo,hn,vr,mn,Ss,rr,Es,Ts,As,or,fd,mo,ar,go,Du,Ml,Uu,bn,_r,Rs,Nu,yo,ku,Ey,lr,cr,ui,br,zu,Kl,vo,_o,qo,sn,Nn,Mr,jl,bo,wl,Sl,El,Ql,Yo,tc,$o,ec,Zo,nc,Jo,Bu,ic,sc,rc,Jn,Ko,he,kn,Fs,jo,Tt,Bs,oc,ac,lc,Xn,Qi,cc,hc,uc,wr,ts,dc,fc,Uy,pc,Sr,Qo,Tl,Hu,Gu,ta,mc,ea,Vu,hr,Al,gc,es,na,Ac,Ny,Rc,ky,zy,Oy,Fy,By,Hy,Gy,xc,Ae,U_,gn=we(()=>{Bf=0,fh=1,Hf=2,Xu=1,yc=2,si=3,Ai=0,_n=1,xn=2,Zn=0,Ls=1,fn=2,ph=3,mh=4,Gf=5,Yi=100,Vf=101,Wf=102,gh=103,xh=104,Xf=200,qf=201,Yf=202,$f=203,Rl=204,Cl=205,Zf=206,Jf=207,Kf=208,jf=209,Qf=210,tp=211,ep=212,np=213,ip=214,sp=0,rp=1,op=2,wo=3,ap=4,lp=5,cp=6,hp=7,qu=0,up=1,dp=2,Si=0,vc=1,_c=2,bc=3,Er=4,fp=5,Mc=6,Yu=300,Us=301,Ns=302,Pl=303,Ll=304,ia=306,Ri=1e3,yn=1001,Il=1002,dn=1003,yh=1004,Xa=1005,Dn=1006,pp=1007,mr=1008,Ei=1009,mp=1010,gp=1011,wc=1012,$u=1013,Mi=1014,wi=1015,Wn=1016,Zu=1017,Ju=1018,Ji=1020,xp=1021,Vn=1023,yp=1024,vp=1025,Ki=1026,ks=1027,_p=1028,Ku=1029,bp=1030,ju=1031,Qu=1033,qa=33776,Ya=33777,$a=33778,Za=33779,vh=35840,_h=35841,bh=35842,Mh=35843,td=36196,wh=37492,Sh=37496,Eh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ph=37813,Lh=37814,Ih=37815,Dh=37816,Uh=37817,Nh=37818,kh=37819,zh=37820,Oh=37821,Ja=36492,Fh=36494,Bh=36495,Mp=36283,Hh=36284,Gh=36285,Vh=36286,So=2300,Eo=2301,Ka=2302,Wh=2400,Xh=2401,qh=2402,ed=3e3,ji=3001,wp=3200,Sp=3201,nd=0,Ep=1,vn="",le="srgb",li="srgb-linear",Sc="display-p3",sa="display-p3-linear",To="linear",ge="srgb",Ao="rec709",Ro="p3",ls=7680,Yh=519,Tp=512,Ap=513,Rp=514,id=515,Cp=516,Pp=517,Lp=518,Ip=519,Dl=35044,$h="300 es",Ul=1035,ai=2e3,Co=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ja=Math.PI/180,Po=180/Math.PI;ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],x=s[3],p=s[6],M=s[1],_=s[4],S=s[7],R=s[2],E=s[5],L=s[8];return r[0]=o*y+a*M+l*R,r[3]=o*x+a*_+l*E,r[6]=o*p+a*S+l*L,r[1]=c*y+h*M+u*R,r[4]=c*x+h*_+u*E,r[7]=c*p+h*S+u*L,r[2]=d*y+f*M+g*R,r[5]=d*x+f*_+g*E,r[8]=d*p+f*S+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new re;Jh={};Kh=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jh=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[li]:{transfer:To,primaries:Ao,toReference:i=>i,fromReference:i=>i},[le]:{transfer:ge,primaries:Ao,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[sa]:{transfer:To,primaries:Ro,toReference:i=>i.applyMatrix3(jh),fromReference:i=>i.applyMatrix3(Kh)},[Sc]:{transfer:ge,primaries:Ro,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jh),fromReference:i=>i.applyMatrix3(Kh).convertLinearToSRGB()}},Np=new Set([li,sa]),ue={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Np.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=qr[t].toReference,s=qr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===vn?To:qr[i].transfer}};Io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=Lo("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Is(e[n]/255)*255):e[n]=Is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,Do=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ti(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};zp=0,Un=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yn,s=yn,r=Dn,o=mr,a=Vn,l=Ei,c=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ti(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ji?le:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===le?ji:ed}set encoding(t){ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ji?le:vn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Yu;Un.DEFAULT_ANISOTROPY=1;Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(f+1)/2,R=(p+1)/2,E=(h+d)/4,L=(u+y)/4,O=(g+x)/4;return _>S&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=L/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=O/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=O/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-g)*(x-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(ur("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ji?le:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Do(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zl=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let x=1-a,p=l*d+c*f+h*g+u*y,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),E=Math.atan2(R,p*M);x=Math.sin(x*E)/R,a=Math.sin(a*E)/R}let S=a*M;if(l=l*x+d*S,c=c*x+f*S,h=h*x+g*S,u=u*x+y*S,x===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new N,Qh=new Pi,ci=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),$r.subVectors(this.max,er),hs.subVectors(t.a,er),us.subVectors(t.b,er),ds.subVectors(t.c,er),xi.subVectors(us,hs),yi.subVectors(ds,us),Gi.subVectors(hs,ds);let e=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Gi.y,Gi.x,0];return!sl(e,hs,us,ds,$r)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,hs,us,ds,$r))?!1:(Zr.crossVectors(xi,yi),e=[Zr.x,Zr.y,Zr.z],sl(e,hs,us,ds,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,Yr=new ci,hs=new N,us=new N,ds=new N,xi=new N,yi=new N,Gi=new N,er=new N,$r=new N,Zr=new N,Vi=new N;Op=new ci,nr=new N,rl=new N,Li=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(rl)),this.expandByPoint(nr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new N,ol=new N,Jr=new N,vi=new N,al=new N,Kr=new N,ll=new N,No=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ol.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=vi.dot(this.direction),l=-vi.dot(Jr),c=vi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Jr,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){al.subVectors(e,t),Kr.subVectors(n,t),ll.crossVectors(al,Kr);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(Kr.crossVectors(vi,Kr));if(l<0)return null;let c=a*this.direction.dot(al.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,x)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Bp)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),_i.crossVectors(n,Tn),_i.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),_i.crossVectors(n,Tn)),_i.normalize(),jr.crossVectors(Tn,_i),s[0]=_i.x,s[4]=jr.x,s[8]=Tn.x,s[1]=_i.y,s[5]=jr.y,s[9]=Tn.y,s[2]=_i.z,s[6]=jr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],x=n[10],p=n[14],M=n[3],_=n[7],S=n[11],R=n[15],E=s[0],L=s[4],O=s[8],b=s[12],w=s[1],D=s[5],k=s[9],H=s[13],U=s[2],F=s[6],V=s[10],tt=s[14],nt=s[3],et=s[7],it=s[11],ot=s[15];return r[0]=o*E+a*w+l*U+c*nt,r[4]=o*L+a*D+l*F+c*et,r[8]=o*O+a*k+l*V+c*it,r[12]=o*b+a*H+l*tt+c*ot,r[1]=h*E+u*w+d*U+f*nt,r[5]=h*L+u*D+d*F+f*et,r[9]=h*O+u*k+d*V+f*it,r[13]=h*b+u*H+d*tt+f*ot,r[2]=g*E+y*w+x*U+p*nt,r[6]=g*L+y*D+x*F+p*et,r[10]=g*O+y*k+x*V+p*it,r[14]=g*b+y*H+x*tt+p*ot,r[3]=M*E+_*w+S*U+R*nt,r[7]=M*L+_*D+S*F+R*et,r[11]=M*O+_*k+S*V+R*it,r[15]=M*b+_*H+S*tt+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],x=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+x*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],x=t[14],p=t[15],M=u*x*c-y*d*c+y*l*f-a*x*f-u*l*p+a*d*p,_=g*d*c-h*x*c-g*l*f+o*x*f+h*l*p-o*d*p,S=h*y*c-g*u*c+g*a*f-o*y*f-h*a*p+o*u*p,R=g*u*l-h*y*l-g*a*d+o*y*d+h*a*x-o*u*x,E=e*M+n*_+s*S+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=M*L,t[1]=(y*d*r-u*x*r-y*s*f+n*x*f+u*s*p-n*d*p)*L,t[2]=(a*x*r-y*l*r+y*s*c-n*x*c-a*s*p+n*l*p)*L,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*L,t[4]=_*L,t[5]=(h*x*r-g*d*r+g*s*f-e*x*f-h*s*p+e*d*p)*L,t[6]=(g*l*r-o*x*r-g*s*c+e*x*c+o*s*p-e*l*p)*L,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*L,t[8]=S*L,t[9]=(g*u*r-h*y*r-g*n*f+e*y*f+h*n*p-e*u*p)*L,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*L,t[12]=R*L,t[13]=(h*y*s-g*u*s+g*n*d-e*y*d-h*n*x+e*u*x)*L,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*x-e*a*x)*L,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,x=o*u,p=a*u,M=l*c,_=l*h,S=l*u,R=n.x,E=n.y,L=n.z;return s[0]=(1-(y+p))*R,s[1]=(f+S)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+p))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(g+_)*L,s[9]=(x-M)*L,s[10]=(1-(d+y))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ai){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Co)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,y;if(a===ai)g=(o+r)*u,y=-2*u;else if(a===Co)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new N,Hn=new Se,Fp=new N(0,0,0),Bp=new N(1,1,1),_i=new N,jr=new N,Tn=new N,tu=new Se,eu=new Pi,ko=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ko.DEFAULT_ORDER="XYZ";zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,nu=new N,ps=new Pi,ei=new Se,Qr=new N,ir=new N,Gp=new N,Vp=new Pi,iu=new N(1,0,0),su=new N(0,1,0),ru=new N(0,0,1),Wp={type:"added"},Xp={type:"removed"},Re=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new ko,n=new Pi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new re}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ir,Qr,this.up):ei.lookAt(Qr,ir,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ei),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new N(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new N,ni=new N,cl=new N,ii=new N,ms=new N,gs=new N,ou=new N,hl=new N,ul=new N,dl=new N,to=!1,Zi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),ni.subVectors(n,e),cl.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(ni),l=Gn.dot(cl),c=ni.dot(ni),h=ni.dot(cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(t,e,n,s,r,o,a,l){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),ni.subVectors(t,e),Gn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Gn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),hl.subVectors(t,n);let l=ms.dot(hl),c=gs.dot(hl);if(l<=0&&c<=0)return e.copy(n);ul.subVectors(t,s);let h=ms.dot(ul),u=gs.dot(ul);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);dl.subVectors(t,r);let f=ms.dot(dl),g=gs.dot(dl);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gs,a);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,a);let p=1/(x+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},eo={h:0,s:0,l:0};gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Dp(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=le){let n=rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}copyLinearToSRGB(t){return this.r=el(t.r),this.g=el(t.g),this.b=el(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=le){return ue.fromWorkingColorSpace(nn.copy(this),t),Math.round(Ke(nn.r*255,0,255))*65536+Math.round(Ke(nn.g*255,0,255))*256+Math.round(Ke(nn.b*255,0,255))}getHexString(t=le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=le){ue.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(eo);let n=Qa(bi.h,eo.h,e),s=Qa(bi.s,eo.s,e),r=Qa(bi.l,eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new gt;gt.NAMES=rd;qp=0,hi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Ls,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rl&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oe=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},He=new N,no=new ft,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}},Oo=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Fo=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ce=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=0,In=new Se,pl=new Re,xs=new N,An=new ci,sr=new ci,$e=new N,Fe=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sd(t)?Fo:Oo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(An.min,sr.min),An.expandByPoint($e),$e.addVectors(An.max,sr.max),An.expandByPoint($e)):(An.expandByPoint(sr.min),An.expandByPoint(sr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(t,c),$e.add(xs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new N,h[w]=new N;let u=new N,d=new N,f=new N,g=new ft,y=new ft,x=new ft,p=new N,M=new N;function _(w,D,k){u.fromArray(s,w*3),d.fromArray(s,D*3),f.fromArray(s,k*3),g.fromArray(o,w*2),y.fromArray(o,D*2),x.fromArray(o,k*2),d.sub(u),f.sub(u),y.sub(g),x.sub(g);let H=1/(y.x*x.y-x.x*y.y);isFinite(H)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-y.y).multiplyScalar(H),M.copy(f).multiplyScalar(y.x).addScaledVector(d,-x.x).multiplyScalar(H),c[w].add(p),c[D].add(p),c[k].add(p),h[w].add(M),h[D].add(M),h[k].add(M))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let w=0,D=S.length;w<D;++w){let k=S[w],H=k.start,U=k.count;for(let F=H,V=H+U;F<V;F+=3)_(n[F+0],n[F+1],n[F+2])}let R=new N,E=new N,L=new N,O=new N;function b(w){L.fromArray(r,w*3),O.copy(L);let D=c[w];R.copy(D),R.sub(L.multiplyScalar(L.dot(D))).normalize(),E.crossVectors(O,D);let H=E.dot(h[w])<0?-1:1;l[w*4]=R.x,l[w*4+1]=R.y,l[w*4+2]=R.z,l[w*4+3]=H}for(let w=0,D=S.length;w<D;++w){let k=S[w],H=k.start,U=k.count;for(let F=H,V=H+U;F<V;F+=3)b(n[F+0]),b(n[F+1]),b(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new Se,Wi=new No,io=new Li,lu=new N,ys=new N,vs=new N,_s=new N,ml=new N,so=new N,ro=new ft,oo=new ft,ao=new ft,cu=new N,hu=new N,uu=new N,lo=new N,co=new N,J=class extends Re{constructor(t=new Fe,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ml.fromBufferAttribute(u,t),o?so.addScaledVector(ml,h):so.addScaledVector(ml.sub(e),h))}e.add(so)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(io.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(io,lu)===null||Wi.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],p=o[x.materialIndex],M=Math.max(x.start,f.start),_=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let S=M,R=_;S<R;S+=3){let E=a.getX(S),L=a.getX(S+1),O=a.getX(S+2);s=ho(this,p,t,n,c,h,u,E,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let x=g,p=y;x<p;x+=3){let M=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);s=ho(this,o,t,n,c,h,u,M,_,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],p=o[x.materialIndex],M=Math.max(x.start,f.start),_=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let S=M,R=_;S<R;S+=3){let E=S,L=S+1,O=S+2;s=ho(this,p,t,n,c,h,u,E,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let x=g,p=y;x<p;x+=3){let M=x,_=x+1,S=x+2;s=ho(this,o,t,n,c,h,u,M,_,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};Mt=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(y,x,p,M,_,S,R,E,L,O,b){let w=S/L,D=R/O,k=S/2,H=R/2,U=E/2,F=L+1,V=O+1,tt=0,nt=0,et=new N;for(let it=0;it<V;it++){let ot=it*D-H;for(let xt=0;xt<F;xt++){let Q=xt*w-k;et[y]=Q*M,et[x]=ot*_,et[p]=U,c.push(et.x,et.y,et.z),et[y]=0,et[x]=0,et[p]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(xt/L),u.push(1-it/O),tt+=1}}for(let it=0;it<O;it++)for(let ot=0;ot<L;ot++){let xt=d+ot+F*it,Q=d+ot+F*(it+1),rt=d+(ot+1)+F*(it+1),bt=d+(ot+1)+F*it;l.push(xt,Q,bt),l.push(Q,rt,bt),nt+=6}a.addGroup(f,nt,b),f+=nt,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Ii={clone:zs,merge:un},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bo=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},je=class extends Bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Ms=1,Ol=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(bs,Ms,t,e);s.layers=this.layers,this.add(s);let r=new je(bs,Ms,t,e);r.layers=this.layers,this.add(r);let o=new je(bs,Ms,t,e);o.layers=this.layers,this.add(o);let a=new je(bs,Ms,t,e);a.layers=this.layers,this.add(a);let l=new je(bs,Ms,t,e);l.layers=this.layers,this.add(l);let c=new je(bs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends Un{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fl=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ur("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ji?le:vn),this.texture=new Os(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Zn});r.uniforms.tEquirect.value=e;let o=new J(s,r),a=e.minFilter;return e.minFilter===mr&&(e.minFilter=Dn),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gl=new N,jp=new N,Qp=new re,ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Li,uo=new N,gr=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],x=s[11],p=s[12],M=s[13],_=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,x-f,S-p).normalize(),n[1].setComponents(l+r,d+c,x+f,S+p).normalize(),n[2].setComponents(l+o,d+h,x+g,S+M).normalize(),n[3].setComponents(l-o,d-h,x-g,S-M).normalize(),n[4].setComponents(l-a,d-u,x-y,S-_).normalize(),e===ai)n[5].setComponents(l+a,d+u,x+y,S+_).normalize();else if(e===Co)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ee=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],y=[],x=[];for(let p=0;p<h;p++){let M=p*d-o;for(let _=0;_<c;_++){let S=_*u-r;g.push(S,-M,0),y.push(0,0,1),x.push(_/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let _=M+c*p,S=M+c*(p+1),R=M+1+c*(p+1),E=M+1+c*p;f.push(_,S,E),f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,S0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,D0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,$0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,em=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,gm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_g=`#define NORMAL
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
}`,bg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mg=`#define PHONG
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
}`,wg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Lg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Dg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jt={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:v0,color_fragment:_0,color_pars_fragment:b0,color_pars_vertex:M0,color_vertex:w0,common:S0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:I0,envmap_fragment:D0,envmap_common_pars_fragment:U0,envmap_pars_fragment:N0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:$0,envmap_vertex:z0,fog_vertex:O0,fog_pars_vertex:F0,fog_fragment:B0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_fragment:V0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Im,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:zm,shadowmap_vertex:Om,shadowmask_pars_fragment:Fm,skinbase_vertex:Bm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:$m,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:Qm,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:og,depth_frag:ag,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:yg,meshmatcap_frag:vg,meshnormal_vert:_g,meshnormal_frag:bg,meshphong_vert:Mg,meshphong_frag:wg,meshphysical_vert:Sg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Cg,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Ig,sprite_frag:Dg},mt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},$n={basic:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:un([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:un([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:un([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:un([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:un([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:un([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:un([mt.common,mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:un([mt.lights,mt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};fo={r:0,b:0,g:0};xr=class extends Bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cs=4,du=[.125,.215,.35,.446,.526,.582],$i=20,xl=new xr,fu=new gt,yl=null,vl=0,_l=0,qi=(1+Math.sqrt(5))/2,ws=1/qi,pu=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,qi,ws),new N(0,qi,-ws),new N(ws,0,qi),new N(-ws,0,qi),new N(qi,ws,0),new N(-qi,ws,0)],Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,vl,_l),t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Wn,format:Vn,colorSpace:li,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=Hg(r,t,e)}return s}_compileMaterial(t){let e=new J(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,n,s){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fu),h.toneMapping=Si,h.autoClear=!1;let f=new Oe({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new J(new Mt,f),y=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,y=!0):(f.color.copy(fu),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;po(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pu[(s-1)%pu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new J(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),y=r/g,x=isFinite(r)?1+Math.floor(h*y):$i;x>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$i}`);let p=[],M=0;for(let L=0;L<$i;++L){let O=L/y,b=Math.exp(-O*O/2);p.push(b),L===0?M+=b:L<x&&(M+=2*b)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let S=this._sizeLods[s],R=3*S*(s>_-Cs?s-_+Cs:0),E=4*(this._cubeSize-S);po(e,R,E,3*S,2*S),l.setRenderTarget(e),l.render(u,xl)}};Go=class extends Un{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Mi),n===void 0&&h===ks&&(n=Ji),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ld=new Un,cd=new Go(1,1);cd.compareFunction=id;hd=new Uo,ud=new zl,dd=new Os,yu=[],vu=[],_u=new Float32Array(16),bu=new Float32Array(9),Mu=new Float32Array(4);Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Ox=37297,Fx=0;$x=/^[ \t]*#include +<([\w\d./]+)>/gm;Zx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ry=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xl(t),e.set(t,n)),n}},Xl=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};dy=0;ql=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;$l=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},My={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),p=this._getHandJoint(c,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(My)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zl=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=e.getContextAttributes(),x=null,p=null,M=[],_=[],S=new ft,R=null,E=new je;E.layers.enable(1),E.viewport=new Me;let L=new je;L.layers.enable(2),L.viewport=new Me;let O=[E,L],b=new $l;b.layers.enable(1),b.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=M[Q];return rt===void 0&&(rt=new dr,M[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=M[Q];return rt===void 0&&(rt=new dr,M[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=M[Q];return rt===void 0&&(rt=new dr,M[Q]=rt),rt.getHandSpace()};function k(Q){let rt=_.indexOf(Q.inputSource);if(rt===-1)return;let bt=M[rt];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,c||o),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",U);for(let Q=0;Q<M.length;Q++){let rt=_[Q];rt!==null&&(_[Q]=null,M[Q].disconnect(rt))}w=null,D=null,t.setRenderTarget(x),f=null,d=null,u=null,s=null,p=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new pn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let rt=null,bt=null,Ct=null;y.depth&&(Ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=y.stencil?ks:Ki,bt=y.stencil?Ji:Mi);let Dt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new pn(d.textureWidth,d.textureHeight,{format:Vn,type:Ei,depthTexture:new Go(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let $t=t.properties.get(p);$t.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Q){for(let rt=0;rt<Q.removed.length;rt++){let bt=Q.removed[rt],Ct=_.indexOf(bt);Ct>=0&&(_[Ct]=null,M[Ct].disconnect(bt))}for(let rt=0;rt<Q.added.length;rt++){let bt=Q.added[rt],Ct=_.indexOf(bt);if(Ct===-1){for(let $t=0;$t<M.length;$t++)if($t>=_.length){_.push(bt),Ct=$t;break}else if(_[$t]===null){_[$t]=bt,Ct=$t;break}if(Ct===-1)break}let Dt=M[Ct];Dt&&Dt.connect(bt)}}let F=new N,V=new N;function tt(Q,rt,bt){F.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(bt.matrixWorld);let Ct=F.distanceTo(V),Dt=rt.projectionMatrix.elements,$t=bt.projectionMatrix.elements,Jt=Dt[14]/(Dt[10]-1),Gt=Dt[14]/(Dt[10]+1),ae=(Dt[9]+1)/Dt[5],q=(Dt[9]-1)/Dt[5],an=(Dt[8]-1)/Dt[0],kt=($t[8]+1)/$t[0],qt=Jt*an,Pt=Jt*kt,Le=Ct/(-an+kt),te=Le*-an;rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(te),Q.translateZ(Le),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();let P=Jt+Le,T=Gt+Le,$=qt-te,ct=Pt+(Ct-te),lt=ae*Gt/T*P,ht=q*Gt/T*P;Q.projectionMatrix.makePerspective($,ct,lt,ht,P,T),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function nt(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;b.near=L.near=E.near=Q.near,b.far=L.far=E.far=Q.far,(w!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,D=b.far);let rt=Q.parent,bt=b.cameras;nt(b,rt);for(let Ct=0;Ct<bt.length;Ct++)nt(bt[Ct],rt);bt.length===2?tt(b,E,L):b.projectionMatrix.copy(E.projectionMatrix),et(Q,b,rt)};function et(Q,rt,bt){bt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Po*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)};let it=null;function ot(Q,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Ct=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,Ct=!0);for(let Dt=0;Dt<bt.length;Dt++){let $t=bt[Dt],Jt=null;if(f!==null)Jt=f.getViewport($t);else{let ae=u.getViewSubImage(d,$t);Jt=ae.viewport,Dt===0&&(t.setRenderTargetTextures(p,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(p))}let Gt=O[Dt];Gt===void 0&&(Gt=new je,Gt.layers.enable(Dt),Gt.viewport=new Me,O[Dt]=Gt),Gt.matrix.fromArray($t.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray($t.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Dt===0&&(b.matrix.copy(Gt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ct===!0&&b.cameras.push(Gt)}}for(let bt=0;bt<M.length;bt++){let Ct=_[bt],Dt=M[bt];Ct!==null&&Dt!==void 0&&Dt.update(Ct,rt,c||o)}it&&it(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let xt=new ad;xt.setAnimationLoop(ot),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}};yr=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),y=null,x=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=le,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let _=this,S=!1,R=0,E=0,L=null,O=-1,b=null,w=new Me,D=new Me,k=null,H=new gt(0),U=0,F=e.width,V=e.height,tt=1,nt=null,et=null,it=new Me(0,0,F,V),ot=new Me(0,0,F,V),xt=!1,Q=new gr,rt=!1,bt=!1,Ct=null,Dt=new Se,$t=new ft,Jt=new N,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ae(){return L===null?tt:1}let q=n;function an(C,B){for(let Z=0;Z<C.length;Z++){let K=C[Z],Y=e.getContext(K,B);if(Y!==null)return Y}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",yt,!1),q===null){let B=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&B.shift(),q=an(B,C),q===null)throw an(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,qt,Pt,Le,te,P,T,$,ct,lt,ht,Lt,_t,At,Bt,ee,at,pe,oe,Xt,Nt,Rt,Kt,fe;function Ue(){kt=new Vg(q),qt=new zg(q,kt,t),kt.init(qt),Rt=new by(q,kt,qt),Pt=new vy(q,kt,qt),Le=new qg(q),te=new ay,P=new _y(q,kt,Pt,te,qt,Rt,Le),T=new Fg(_),$=new Gg(_),ct=new t0(q,qt),Kt=new Ng(q,kt,ct,qt),lt=new Wg(q,ct,Le,Kt),ht=new Jg(q,lt,ct,Le),oe=new Zg(q,qt,P),ee=new Og(te),Lt=new oy(_,T,$,kt,qt,Kt,ee),_t=new wy(_,te),At=new cy,Bt=new my(kt,qt),pe=new Ug(_,T,$,Pt,ht,d,l),at=new yy(_,ht,qt),fe=new Sy(q,Le,qt,Pt),Xt=new kg(q,kt,Le,qt),Nt=new Xg(q,kt,Le,qt),Le.programs=Lt.programs,_.capabilities=qt,_.extensions=kt,_.properties=te,_.renderLists=At,_.shadowMap=at,_.state=Pt,_.info=Le}Ue();let ie=new Zl(_,q);this.xr=ie,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(C){C!==void 0&&(tt=C,this.setSize(F,V,!1))},this.getSize=function(C){return C.set(F,V)},this.setSize=function(C,B,Z=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,V=B,e.width=Math.floor(C*tt),e.height=Math.floor(B*tt),Z===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(F*tt,V*tt).floor()},this.setDrawingBufferSize=function(C,B,Z){F=C,V=B,tt=Z,e.width=Math.floor(C*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,B,Z,K){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,B,Z,K),Pt.viewport(w.copy(it).multiplyScalar(tt).floor())},this.getScissor=function(C){return C.copy(ot)},this.setScissor=function(C,B,Z,K){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,B,Z,K),Pt.scissor(D.copy(ot).multiplyScalar(tt).floor())},this.getScissorTest=function(){return xt},this.setScissorTest=function(C){Pt.setScissorTest(xt=C)},this.setOpaqueSort=function(C){nt=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(C=!0,B=!0,Z=!0){let K=0;if(C){let Y=!1;if(L!==null){let St=L.texture.format;Y=St===Qu||St===ju||St===Ku}if(Y){let St=L.texture.type,It=St===Ei||St===Mi||St===wc||St===Ji||St===Zu||St===Ju,Ft=pe.getClearColor(),Wt=pe.getClearAlpha(),ne=Ft.r,Yt=Ft.g,Zt=Ft.b;It?(f[0]=ne,f[1]=Yt,f[2]=Zt,f[3]=Wt,q.clearBufferuiv(q.COLOR,0,f)):(g[0]=ne,g[1]=Yt,g[2]=Zt,g[3]=Wt,q.clearBufferiv(q.COLOR,0,g))}else K|=q.COLOR_BUFFER_BIT}B&&(K|=q.DEPTH_BUFFER_BIT),Z&&(K|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),Bt.dispose(),te.dispose(),T.dispose(),$.dispose(),ht.dispose(),Kt.dispose(),fe.dispose(),Lt.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ln),ie.removeEventListener("sessionend",be),Ct&&(Ct.dispose(),Ct=null),cn.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Le.autoReset,B=at.enabled,Z=at.autoUpdate,K=at.needsUpdate,Y=at.type;Ue(),Le.autoReset=C,at.enabled=B,at.autoUpdate=Z,at.needsUpdate=K,at.type=Y}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function vt(C){let B=C.target;B.removeEventListener("dispose",vt),Vt(B)}function Vt(C){zt(C),te.remove(C)}function zt(C){let B=te.get(C).programs;B!==void 0&&(B.forEach(function(Z){Lt.releaseProgram(Z)}),C.isShaderMaterial&&Lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,Z,K,Y,St){B===null&&(B=Gt);let It=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=Nf(C,B,Z,K,Y);Pt.setMaterial(K,It);let Wt=Z.index,ne=1;if(K.wireframe===!0){if(Wt=lt.getWireframeAttribute(Z),Wt===void 0)return;ne=2}let Yt=Z.drawRange,Zt=Z.attributes.position,ze=Yt.start*ne,En=(Yt.start+Yt.count)*ne;St!==null&&(ze=Math.max(ze,St.start*ne),En=Math.min(En,(St.start+St.count)*ne)),Wt!==null?(ze=Math.max(ze,0),En=Math.min(En,Wt.count)):Zt!=null&&(ze=Math.max(ze,0),En=Math.min(En,Zt.count));let Ye=En-ze;if(Ye<0||Ye===1/0)return;Kt.setup(Y,K,Ft,Z,Wt);let jn,Ie=Xt;if(Wt!==null&&(jn=ct.get(Wt),Ie=Nt,Ie.setIndex(jn)),Y.isMesh)K.wireframe===!0?(Pt.setLineWidth(K.wireframeLinewidth*ae()),Ie.setMode(q.LINES)):Ie.setMode(q.TRIANGLES);else if(Y.isLine){let se=K.linewidth;se===void 0&&(se=1),Pt.setLineWidth(se*ae()),Y.isLineSegments?Ie.setMode(q.LINES):Y.isLineLoop?Ie.setMode(q.LINE_LOOP):Ie.setMode(q.LINE_STRIP)}else Y.isPoints?Ie.setMode(q.POINTS):Y.isSprite&&Ie.setMode(q.TRIANGLES);if(Y.isBatchedMesh)Ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Ie.renderInstances(ze,Ye,Y.count);else if(Z.isInstancedBufferGeometry){let se=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ha=Math.min(Z.instanceCount,se);Ie.renderInstances(ze,Ye,Ha)}else Ie.render(ze,Ye)};function ve(C,B,Z){C.transparent===!0&&C.side===xn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,Xr(C,B,Z),C.side=Ai,C.needsUpdate=!0,Xr(C,B,Z),C.side=xn):Xr(C,B,Z)}this.compile=function(C,B,Z=null){Z===null&&(Z=C),x=Bt.get(Z),x.init(),M.push(x),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights(_._useLegacyLights);let K=new Set;return C.traverse(function(Y){let St=Y.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let Ft=St[It];ve(Ft,Z,Y),K.add(Ft)}else ve(St,Z,Y),K.add(St)}),M.pop(),x=null,K},this.compileAsync=function(C,B,Z=null){let K=this.compile(C,B,Z);return new Promise(Y=>{function St(){if(K.forEach(function(It){te.get(It).currentProgram.isReady()&&K.delete(It)}),K.size===0){Y(C);return}setTimeout(St,10)}kt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let _e=null;function qe(C){_e&&_e(C)}function ln(){cn.stop()}function be(){cn.start()}let cn=new ad;cn.setAnimationLoop(qe),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(C){_e=C,ie.setAnimationLoop(C),C===null?cn.stop():cn.start()},ie.addEventListener("sessionstart",ln),ie.addEventListener("sessionend",be),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,B,L),x=Bt.get(C,M.length),x.init(),M.push(x),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Q.setFromProjectionMatrix(Dt),bt=this.localClippingEnabled,rt=ee.init(this.clippingPlanes,bt),y=At.get(C,p.length),y.init(),p.push(y),Yn(C,B,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(nt,et),this.info.render.frame++,rt===!0&&ee.beginShadows();let Z=x.state.shadowsArray;if(at.render(Z,C,B),rt===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(y,C),x.setupLights(_._useLegacyLights),B.isArrayCamera){let K=B.cameras;for(let Y=0,St=K.length;Y<St;Y++){let It=K[Y];ah(y,C,It,It.viewport)}}else ah(y,C,B);L!==null&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(_,C,B),Kt.resetDefaultState(),O=-1,b=null,M.pop(),M.length>0?x=M[M.length-1]:x=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Yn(C,B,Z,K){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){K&&Jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);let It=ht.update(C),Ft=C.material;Ft.visible&&y.push(C,It,Ft,Z,Jt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let It=ht.update(C),Ft=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Jt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Jt.copy(It.boundingSphere.center)),Jt.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ft)){let Wt=It.groups;for(let ne=0,Yt=Wt.length;ne<Yt;ne++){let Zt=Wt[ne],ze=Ft[Zt.materialIndex];ze&&ze.visible&&y.push(C,It,ze,Z,Jt.z,Zt)}}else Ft.visible&&y.push(C,It,Ft,Z,Jt.z,null)}}let St=C.children;for(let It=0,Ft=St.length;It<Ft;It++)Yn(St[It],B,Z,K)}function ah(C,B,Z,K){let Y=C.opaque,St=C.transmissive,It=C.transparent;x.setupLightsView(Z),rt===!0&&ee.setGlobalState(_.clippingPlanes,Z),St.length>0&&Uf(Y,St,B,Z),K&&Pt.viewport(w.copy(K)),Y.length>0&&Wr(Y,B,Z),St.length>0&&Wr(St,B,Z),It.length>0&&Wr(It,B,Z),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Uf(C,B,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let St=qt.isWebGL2;Ct===null&&(Ct=new pn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")?Wn:Ei,minFilter:mr,samples:St?4:0})),_.getDrawingBufferSize($t),St?Ct.setSize($t.x,$t.y):Ct.setSize(Nl($t.x),Nl($t.y));let It=_.getRenderTarget();_.setRenderTarget(Ct),_.getClearColor(H),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let Ft=_.toneMapping;_.toneMapping=Si,Wr(C,Z,K),P.updateMultisampleRenderTarget(Ct),P.updateRenderTargetMipmap(Ct);let Wt=!1;for(let ne=0,Yt=B.length;ne<Yt;ne++){let Zt=B[ne],ze=Zt.object,En=Zt.geometry,Ye=Zt.material,jn=Zt.group;if(Ye.side===xn&&ze.layers.test(K.layers)){let Ie=Ye.side;Ye.side=_n,Ye.needsUpdate=!0,lh(ze,Z,K,En,Ye,jn),Ye.side=Ie,Ye.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(Ct),P.updateRenderTargetMipmap(Ct)),_.setRenderTarget(It),_.setClearColor(H,U),_.toneMapping=Ft}function Wr(C,B,Z){let K=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,St=C.length;Y<St;Y++){let It=C[Y],Ft=It.object,Wt=It.geometry,ne=K===null?It.material:K,Yt=It.group;Ft.layers.test(Z.layers)&&lh(Ft,B,Z,Wt,ne,Yt)}}function lh(C,B,Z,K,Y,St){C.onBeforeRender(_,B,Z,K,Y,St),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(_,B,Z,K,C,St),Y.transparent===!0&&Y.side===xn&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,_.renderBufferDirect(Z,B,K,Y,C,St),Y.side=Ai,Y.needsUpdate=!0,_.renderBufferDirect(Z,B,K,Y,C,St),Y.side=xn):_.renderBufferDirect(Z,B,K,Y,C,St),C.onAfterRender(_,B,Z,K,Y,St)}function Xr(C,B,Z){B.isScene!==!0&&(B=Gt);let K=te.get(C),Y=x.state.lights,St=x.state.shadowsArray,It=Y.state.version,Ft=Lt.getParameters(C,Y.state,St,B,Z),Wt=Lt.getProgramCacheKey(Ft),ne=K.programs;K.environment=C.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(C.isMeshStandardMaterial?$:T).get(C.envMap||K.environment),ne===void 0&&(C.addEventListener("dispose",vt),ne=new Map,K.programs=ne);let Yt=ne.get(Wt);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===It)return hh(C,Ft),Yt}else Ft.uniforms=Lt.getUniforms(C),C.onBuild(Z,Ft,_),C.onBeforeCompile(Ft,_),Yt=Lt.acquireProgram(Ft,Wt),ne.set(Wt,Yt),K.uniforms=Ft.uniforms;let Zt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=ee.uniform),hh(C,Ft),K.needsLights=zf(C),K.lightsStateVersion=It,K.needsLights&&(Zt.ambientLightColor.value=Y.state.ambient,Zt.lightProbe.value=Y.state.probe,Zt.directionalLights.value=Y.state.directional,Zt.directionalLightShadows.value=Y.state.directionalShadow,Zt.spotLights.value=Y.state.spot,Zt.spotLightShadows.value=Y.state.spotShadow,Zt.rectAreaLights.value=Y.state.rectArea,Zt.ltc_1.value=Y.state.rectAreaLTC1,Zt.ltc_2.value=Y.state.rectAreaLTC2,Zt.pointLights.value=Y.state.point,Zt.pointLightShadows.value=Y.state.pointShadow,Zt.hemisphereLights.value=Y.state.hemi,Zt.directionalShadowMap.value=Y.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Zt.spotShadowMap.value=Y.state.spotShadowMap,Zt.spotLightMatrix.value=Y.state.spotLightMatrix,Zt.spotLightMap.value=Y.state.spotLightMap,Zt.pointShadowMap.value=Y.state.pointShadowMap,Zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function ch(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Ds.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function hh(C,B){let Z=te.get(C);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Nf(C,B,Z,K,Y){B.isScene!==!0&&(B=Gt),P.resetTextureUnits();let St=B.fog,It=K.isMeshStandardMaterial?B.environment:null,Ft=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:li,Wt=(K.isMeshStandardMaterial?$:T).get(K.envMap||It),ne=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!Z.morphAttributes.position,ze=!!Z.morphAttributes.normal,En=!!Z.morphAttributes.color,Ye=Si;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ye=_.toneMapping);let jn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=jn!==void 0?jn.length:0,se=te.get(K),Ha=x.state.lights;if(rt===!0&&(bt===!0||C!==b)){let Ln=C===b&&K.id===O;ee.setState(K,C,Ln)}let Ne=!1;K.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Ha.state.version||se.outputColorSpace!==Ft||Y.isBatchedMesh&&se.batching===!1||!Y.isBatchedMesh&&se.batching===!0||Y.isInstancedMesh&&se.instancing===!1||!Y.isInstancedMesh&&se.instancing===!0||Y.isSkinnedMesh&&se.skinning===!1||!Y.isSkinnedMesh&&se.skinning===!0||Y.isInstancedMesh&&se.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&se.instancingColor===!1&&Y.instanceColor!==null||se.envMap!==Wt||K.fog===!0&&se.fog!==St||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ee.numPlanes||se.numIntersection!==ee.numIntersection)||se.vertexAlphas!==ne||se.vertexTangents!==Yt||se.morphTargets!==Zt||se.morphNormals!==ze||se.morphColors!==En||se.toneMapping!==Ye||qt.isWebGL2===!0&&se.morphTargetsCount!==Ie)&&(Ne=!0):(Ne=!0,se.__version=K.version);let Bi=se.currentProgram;Ne===!0&&(Bi=Xr(K,B,Y));let uh=!1,tr=!1,Ga=!1,tn=Bi.getUniforms(),Hi=se.uniforms;if(Pt.useProgram(Bi.program)&&(uh=!0,tr=!0,Ga=!0),K.id!==O&&(O=K.id,tr=!0),uh||b!==C){tn.setValue(q,"projectionMatrix",C.projectionMatrix),tn.setValue(q,"viewMatrix",C.matrixWorldInverse);let Ln=tn.map.cameraPosition;Ln!==void 0&&Ln.setValue(q,Jt.setFromMatrixPosition(C.matrixWorld)),qt.logarithmicDepthBuffer&&tn.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&tn.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,tr=!0,Ga=!0)}if(Y.isSkinnedMesh){tn.setOptional(q,Y,"bindMatrix"),tn.setOptional(q,Y,"bindMatrixInverse");let Ln=Y.skeleton;Ln&&(qt.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),tn.setValue(q,"boneTexture",Ln.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(tn.setOptional(q,Y,"batchingTexture"),tn.setValue(q,"batchingTexture",Y._matricesTexture,P));let Va=Z.morphAttributes;if((Va.position!==void 0||Va.normal!==void 0||Va.color!==void 0&&qt.isWebGL2===!0)&&oe.update(Y,Z,Bi),(tr||se.receiveShadow!==Y.receiveShadow)&&(se.receiveShadow=Y.receiveShadow,tn.setValue(q,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Hi.envMap.value=Wt,Hi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),tr&&(tn.setValue(q,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&kf(Hi,Ga),St&&K.fog===!0&&_t.refreshFogUniforms(Hi,St),_t.refreshMaterialUniforms(Hi,K,tt,V,Ct),Ds.upload(q,ch(se),Hi,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ds.upload(q,ch(se),Hi,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&tn.setValue(q,"center",Y.center),tn.setValue(q,"modelViewMatrix",Y.modelViewMatrix),tn.setValue(q,"normalMatrix",Y.normalMatrix),tn.setValue(q,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Ln=K.uniformsGroups;for(let Wa=0,Of=Ln.length;Wa<Of;Wa++)if(qt.isWebGL2){let dh=Ln[Wa];fe.update(dh,Bi),fe.bind(dh,Bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bi}function kf(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function zf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,B,Z){te.get(C.texture).__webglTexture=B,te.get(C.depthTexture).__webglTexture=Z;let K=te.get(C);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,B){let Z=te.get(C);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,Z=0){L=C,R=B,E=Z;let K=!0,Y=null,St=!1,It=!1;if(C){let Wt=te.get(C);Wt.__useDefaultFramebuffer!==void 0?(Pt.bindFramebuffer(q.FRAMEBUFFER,null),K=!1):Wt.__webglFramebuffer===void 0?P.setupRenderTarget(C):Wt.__hasExternalTextures&&P.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);let ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(It=!0);let Yt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?Y=Yt[B][Z]:Y=Yt[B],St=!0):qt.isWebGL2&&C.samples>0&&P.useMultisampledRTT(C)===!1?Y=te.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[Z]:Y=Yt,w.copy(C.viewport),D.copy(C.scissor),k=C.scissorTest}else w.copy(it).multiplyScalar(tt).floor(),D.copy(ot).multiplyScalar(tt).floor(),k=xt;if(Pt.bindFramebuffer(q.FRAMEBUFFER,Y)&&qt.drawBuffers&&K&&Pt.drawBuffers(C,Y),Pt.viewport(w),Pt.scissor(D),Pt.setScissorTest(k),St){let Wt=te.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+B,Wt.__webglTexture,Z)}else if(It){let Wt=te.get(C.texture),ne=B||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Wt.__webglTexture,Z||0,ne)}O=-1},this.readRenderTargetPixels=function(C,B,Z,K,Y,St,It){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){Pt.bindFramebuffer(q.FRAMEBUFFER,Ft);try{let Wt=C.texture,ne=Wt.format,Yt=Wt.type;if(ne!==Vn&&Rt.convert(ne)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=Yt===Wn&&(kt.has("EXT_color_buffer_half_float")||qt.isWebGL2&&kt.has("EXT_color_buffer_float"));if(Yt!==Ei&&Rt.convert(Yt)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===wi&&(qt.isWebGL2||kt.has("OES_texture_float")||kt.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-K&&Z>=0&&Z<=C.height-Y&&q.readPixels(B,Z,K,Y,Rt.convert(ne),Rt.convert(Yt),St)}finally{let Wt=L!==null?te.get(L).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(C,B,Z=0){let K=Math.pow(2,-Z),Y=Math.floor(B.image.width*K),St=Math.floor(B.image.height*K);P.setTexture2D(B,0),q.copyTexSubImage2D(q.TEXTURE_2D,Z,0,0,C.x,C.y,Y,St),Pt.unbindTexture()},this.copyTextureToTexture=function(C,B,Z,K=0){let Y=B.image.width,St=B.image.height,It=Rt.convert(Z.format),Ft=Rt.convert(Z.type);P.setTexture2D(Z,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment),B.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,K,C.x,C.y,Y,St,It,Ft,B.image.data):B.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,K,C.x,C.y,B.mipmaps[0].width,B.mipmaps[0].height,It,B.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,K,C.x,C.y,It,Ft,B.image),K===0&&Z.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(C,B,Z,K,Y=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=C.max.x-C.min.x+1,It=C.max.y-C.min.y+1,Ft=C.max.z-C.min.z+1,Wt=Rt.convert(K.format),ne=Rt.convert(K.type),Yt;if(K.isData3DTexture)P.setTexture3D(K,0),Yt=q.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)P.setTexture2DArray(K,0),Yt=q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let Zt=q.getParameter(q.UNPACK_ROW_LENGTH),ze=q.getParameter(q.UNPACK_IMAGE_HEIGHT),En=q.getParameter(q.UNPACK_SKIP_PIXELS),Ye=q.getParameter(q.UNPACK_SKIP_ROWS),jn=q.getParameter(q.UNPACK_SKIP_IMAGES),Ie=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,Ie.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ie.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,C.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,C.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,C.min.z),Z.isDataTexture||Z.isData3DTexture?q.texSubImage3D(Yt,Y,B.x,B.y,B.z,St,It,Ft,Wt,ne,Ie.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Yt,Y,B.x,B.y,B.z,St,It,Ft,Wt,Ie.data)):q.texSubImage3D(Yt,Y,B.x,B.y,B.z,St,It,Ft,Wt,ne,Ie),q.pixelStorei(q.UNPACK_ROW_LENGTH,Zt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze),q.pixelStorei(q.UNPACK_SKIP_PIXELS,En),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ye),q.pixelStorei(q.UNPACK_SKIP_IMAGES,jn),Y===0&&K.generateMipmaps&&q.generateMipmap(Yt),Pt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Pt.unbindTexture()},this.resetState=function(){R=0,E=0,L=null,Pt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sc?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===sa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===le?ji:ed}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ji?le:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Jl=class extends yr{};Jl.prototype.isWebGL1Renderer=!0;Vo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Wo=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new N,vr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mn=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr=new N,Es=new N,Ts=new N,As=new ft,or=new ft,fd=new Se,mo=new N,ar=new N,go=new N,Du=new ft,Ml=new ft,Uu=new ft,bn=class extends Re{constructor(t=new mn){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new vr(n,3,0,!1)),Ss.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Ts.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;xo(mo.set(-.5,-.5,0),Ts,o,Es,s,r),xo(ar.set(.5,-.5,0),Ts,o,Es,s,r),xo(go.set(.5,.5,0),Ts,o,Es,s,r),Du.set(0,0),Ml.set(1,0),Uu.set(1,1);let a=t.ray.intersectTriangle(mo,ar,go,!1,rr);if(a===null&&(xo(ar.set(-.5,.5,0),Ts,o,Es,s,r),Ml.set(0,1),a=t.ray.intersectTriangle(mo,go,ar,!1,rr),a===null))return;let l=t.ray.origin.distanceTo(rr);l<t.near||l>t.far||e.push({distance:l,point:rr.clone(),uv:Zi.getInterpolation(rr,mo,ar,go,Du,Ml,Uu,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};_r=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Se,Nu=new Se,yo=[],ku=new ci,Ey=new Se,lr=new J,cr=new Li,ui=class extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ey)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ku.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),cr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Nu.multiplyMatrices(n,Rs),lr.matrixWorld=Nu,lr.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},br=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zu=new Se,Kl=new No,vo=new Li,_o=new N,qo=class extends Re{constructor(t=new Fe,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;zu.copy(s).invert(),Kl.copy(t.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let x=c.getX(g);_o.fromBufferAttribute(u,x),Ou(_o,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)_o.fromBufferAttribute(u,g),Ou(_o,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};sn=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,l=new Se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};bo=new N,wl=new Tc,Sl=new Tc,El=new Tc,Ql=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),c=bo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),wl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,x),Sl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,x),El.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,x)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),El.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wl.calc(l),Sl.calc(l),El.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Yo=class extends Nn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Nn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Nn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Nn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Nn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Nn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,l.x,c.x,h.x,u.x),Fu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Ql,CubicBezierCurve:Yo,CubicBezierCurve3:tc,EllipseCurve:Mr,LineCurve:$o,LineCurve3:ec,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:nc,SplineCurve:Jo}),ic=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bu[s.type]().fromJSON(s))}return this}},sc=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yo(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rc=class i extends Fe{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,d=new ft,f=new N,g=new N,y=new N,x=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let M=0;M<=e;M++){let _=n+M*h*s,S=Math.sin(_),R=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let L=l[3*E+0]*S,O=l[3*E+1],b=l[3*E+0]*R;c.push(L,O,b)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let S=_+M*t.length,R=S,E=S+t.length,L=S+t.length+1,O=S+1;r.push(R,E,O),r.push(L,O,E)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Jn=class i extends rc{constructor(t=1,e=1,n=4,s=8){let r=new sc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ko=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},he=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],x=n/2,p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function M(){let S=new N,R=new N,E=0,L=(e-t)/n;for(let O=0;O<=r;O++){let b=[],w=O/r,D=w*(e-t)+t;for(let k=0;k<=s;k++){let H=k/s,U=H*l+a,F=Math.sin(U),V=Math.cos(U);R.x=D*F,R.y=-w*n+x,R.z=D*V,u.push(R.x,R.y,R.z),S.set(F,L,V).normalize(),d.push(S.x,S.y,S.z),f.push(H,1-w),b.push(g++)}y.push(b)}for(let O=0;O<s;O++)for(let b=0;b<r;b++){let w=y[b][O],D=y[b+1][O],k=y[b+1][O+1],H=y[b][O+1];h.push(w,D,H),h.push(D,k,H),E+=6}c.addGroup(p,E,0),p+=E}function _(S){let R=g,E=new ft,L=new N,O=0,b=S===!0?t:e,w=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*w,0),d.push(0,w,0),f.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let U=k/s*l+a,F=Math.cos(U),V=Math.sin(U);L.x=b*V,L.y=x*w,L.z=b*F,u.push(L.x,L.y,L.z),d.push(0,w,0),E.x=F*.5+.5,E.y=V*.5*w+.5,f.push(E.x,E.y),g++}for(let k=0;k<s;k++){let H=R+k,U=D+k;S===!0?h.push(U,U+1,H):h.push(U+1,U,H),O+=3}c.addGroup(p,O,S===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kn=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,f=[],g=[],y=[],x=[];for(let p=0;p<=n;p++){let M=[],_=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(E+S,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let _=h[p][M+1],S=h[p][M],R=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(_,S,E),(p!==n-1||l<Math.PI)&&f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fs=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(y),u.y=(t+e*Math.cos(x))*Math.sin(y),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(y,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},jo=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,l=2*n-e;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,x=y*g,p=-d*x+2*d*y-d*g,M=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-f)*x+(1.5+f)*y+.5*g,S=f*x-f*y;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+M*o[c+R]+_*o[l+R]+S*o[u+R];return r}},ac=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},lc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Eo;Qi=class extends Xn{};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=So;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;cc=class extends Xn{};cc.prototype.ValueTypeName="color";hc=class extends Xn{};hc.prototype.ValueTypeName="number";uc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends Xn{InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.DefaultInterpolation=Eo;wr.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends Xn{};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=So;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;dc=class extends Xn{};dc.prototype.ValueTypeName="vector";fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Uy=new fc,pc=class{constructor(t){this.manager=t!==void 0?t:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";Sr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Qo=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tl=new Se,Hu=new N,Gu=new N,ta=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=class extends ta{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Po*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ea=class extends Sr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vu=new Se,hr=new N,Al=new N,gc=class extends ta{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),Al.copy(n.position),Al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Al),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu)}},es=class extends Sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},na=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Wu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Ac="\\[\\]\\.:\\/",Ny=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",ky="[^"+Ac.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Oy=/(WCOD+)?/.source.replace("WCOD",ky),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Hy=new RegExp("^"+zy+Oy+Fy+By+"$"),Gy=["material","materials","bones","map"],xc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let e=Hy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=xc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];U_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function ns(i){return Number.isInteger(i)&&rn[i]||rn[0]}var rn,Cc=we(()=>{rn=[{id:0,name:"\u65E0\u5C3D\u9EC4\u5BA4",code:"LEVEL 0",lines:["\u4F60\u4E0D\u5C0F\u5FC3\u300C\u5207\u51FA\u300D\u4E86\u73B0\u5B9E\u3002","\u8FD9\u91CC\u53EA\u6709\u6F6E\u6E7F\u7684\u5730\u6BEF\u3001\u53D1\u9EC4\u7684\u5899\u7EB8\uFF0C\u4EE5\u53CA\u65E5\u5149\u706F\u6C38\u4E0D\u505C\u6B47\u7684\u55E1\u9E23\u3002","\u8FD8\u6709\u67D0\u79CD\u4E1C\u897F\uFF0C\u5728\u8D70\u5ECA\u5C3D\u5934\u542C\u7740\u4F60\u7684\u811A\u6B65\u3002"],twist:"\u95E8\u5916\u7684\u6C34\u6CE5\u5730\u4E0A\uFF0C\u6709\u4E24\u884C\u65B0\u9C9C\u7684\u8F6E\u80CE\u5370\u3002"},{id:1,name:"\u5E9F\u5F03\u505C\u8F66\u573A",code:"LEVEL 1",scheme:"generator",lines:["\u5730\u4E0B\u4E09\u5C42\u3002\u6240\u6709\u7684\u8F66\u90FD\u6CA1\u4E0A\u9501\u3002","\u4E09\u53F0\u5907\u7528\u53D1\u7535\u673A\u5206\u6563\u5728 A\u3001B\u3001C \u533A\u3002","\u8B66\u706F\u53D8\u7EA2\u65F6\uFF0C\u522B\u5728\u8F66\u9053\u4E0A\u9017\u7559\u3002"],twist:"\u95E8\u5916\u6CA1\u6709\u5761\u9053\u3002\u6C34\u4ECE\u53F0\u9636\u4E0A\u4E00\u7EA7\u4E00\u7EA7\u6D41\u4E0B\u6765\u3002",zones:["\u897F\u4FA7\u8F66\u4F4D","\u5730\u4E0B\u8F66\u9053","\u4E1C\u4FA7\u8F66\u4F4D"],prefix:"P",rule:{id:"enrage",name:"\u7EA2\u706F\u5DE1\u573A",desc:"\u7EA2\u706F\u4EAE\u8D77\u65F6\u5B83\u8DD1\u5F97\u66F4\u5FEB\u3001\u770B\u5F97\u66F4\u8FDC\u3002\u79BB\u5F00\u957F\u76F4\u8F66\u9053\uFF0C\u62D0\u8FDB\u652F\u8DEF\u3002",interval:[34,44],active:10,warn:5,messages:["\u8B66\u62A5\u5373\u5C06\u54CD\u8D77\uFF0C\u8D76\u5FEB\u79BB\u5F00\u76F4\u9053\u3002","\u7EA2\u706F\u5DE1\u573A \xB7 \u5B83\u80FD\u770B\u5F97\u66F4\u8FDC\u4E86\uFF0C\u5C3D\u5FEB\u8F6C\u5F2F\u3002","\u8B66\u706F\u7184\u706D\uFF0C\u8F66\u9053\u6682\u65F6\u5B89\u5168\u3002"]},lamp:14873855,tint:[.82,.95,1.07],sky:13689343,fog:1055008,density:.033,props:["boxes","papers","wetfloor","bucket"]},{id:2,name:"\u65E0\u5C3D\u6CF3\u6C60",code:"LEVEL 2",scheme:"valves",lines:["\u6C34\u9762\u521A\u597D\u6CA1\u8FC7\u811A\u8E1D\u3002","\u5173\u6389\u4E09\u5904\u9600\u95E8\uFF0C\u6392\u7A7A\u95F8\u95E8\u540E\u7684\u79EF\u6C34\u3002","\u6DA8\u6F6E\u65F6\u6162\u6162\u8D70\u3002\u6C34\u58F0\u4F1A\u4F20\u5F97\u5F88\u8FDC\u3002"],twist:"\u6C34\u9000\u4E86\u3002\u74F7\u7816\u4E0B\u9762\u4F20\u6765\u4E00\u9635\u91D1\u5C5E\u6572\u51FB\u58F0\u3002",zones:["\u6D45\u6C34\u533A","\u6DF1\u6C34\u533A","\u56DE\u6D41\u6C60"],prefix:"POOL",rule:{id:"echo",name:"\u6DA8\u6F6E",desc:"\u6DA8\u6F6E\u65F6\u6C34\u58F0\u4F20\u5F97\u66F4\u8FDC\uFF0C\u51B2\u523A\u6D88\u8017\u53CC\u500D\u4F53\u529B\u3002\u6309 C \u8E72\u4F0F\u6D89\u6C34\u3002",interval:[26,36],active:11,warn:5,messages:["\u6392\u6C34\u53E3\u5F00\u59CB\u5192\u6CE1\uFF0C\u6C34\u4F4D\u5373\u5C06\u4E0A\u6DA8\u3002","\u6DA8\u6F6E \xB7 \u51B2\u523A\u6D88\u8017\u53CC\u500D\u4F53\u529B\uFF0C\u6309 C \u653E\u8F7B\u811A\u6B65\u3002","\u6C34\u4F4D\u56DE\u843D\uFF0C\u53EF\u4EE5\u6062\u590D\u5954\u8DD1\u4E86\u3002"]},lamp:12843775,tint:[.77,1,1.23],sky:11991807,fog:2119264,density:.051,props:["wetfloor","bucket","wetfloor"]},{id:3,name:"\u9ED1\u6697\u7BA1\u9053\u533A",code:"LEVEL 3",scheme:"fuses",lines:["\u7BA1\u9053\u5728\u4F60\u5934\u9876\u4E00\u6839\u63A5\u4E00\u6839\u5730\u9707\u52A8\u3002","\u627E\u56DE\u4E09\u679A\u4FDD\u9669\u4E1D\uFF0C\u6062\u590D\u51FA\u53E3\u4F9B\u7535\u3002","\u6CC4\u538B\u65F6\u7167\u660E\u4F1A\u4E2D\u65AD\u3002\u7559\u4E00\u70B9\u7535\u7ED9\u56DE\u7A0B\u3002"],twist:"\u5F55\u5F71\u7ED3\u675F\u3002\u78C1\u5E26\u7684\u53E6\u4E00\u9762\uFF0C\u5F55\u7740\u4F60\u7B2C\u4E00\u6B21\u63A8\u5F00\u95E8\u7684\u58F0\u97F3\u3002",zones:["\u8FDB\u6C14\u5BA4","\u8C03\u538B\u5BA4","\u68C0\u4FEE\u5BA4"],prefix:"SECT",rule:{id:"blackout",name:"\u6CC4\u538B\u65AD\u7535",desc:"\u6CC4\u538B\u65F6\u8D70\u5ECA\u7184\u706F\uFF0C\u624B\u7535\u8017\u7535\u589E\u81F3\u4E09\u500D\u3002\u6309 F \u8282\u7701\u7535\u91CF\u3002",interval:[23,34],active:10,warn:5,messages:["\u538B\u529B\u5373\u5C06\u5230\u8FBE\u4E0A\u9650\uFF0C\u8BB0\u4F4F\u6700\u8FD1\u7684\u5C94\u53E3\u3002","\u6CC4\u538B\u65AD\u7535 \xB7 \u624B\u7535\u8017\u7535\u589E\u81F3\u4E09\u500D\uFF0C\u6309 F \u5F00\u5173\u3002","\u538B\u529B\u6062\u590D\uFF0C\u624B\u7535\u8017\u7535\u56DE\u5F52\u6B63\u5E38\u3002"]},lamp:16758152,tint:[1,.83,.69],sky:12172218,fog:1708048,density:.062,props:["shelf","boxes","bucket","papers"]}]});var zn,is=we(()=>{zn={fog:1512204,ambientSky:13219715,ambientGround:2761238,lightWarm:16771e3,exitRed:16726815}});function on(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qe(i,t,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function st(i,t,e){return i<t?t:i>e?e:i}function Mn(i,t,e){return i+(t-i)*e}function On(i,t,e){let n=st((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Et(i,t,e,n){return Mn(i,t,1-Math.exp(-e*n))}function oa(i,t){return(i%t+t)%t}function Di(i,t,e,n,s=0){let r=i*e,o=t*n,a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=c*c*(3-2*c),d=h*h*(3-2*h),f=oa(a,e),g=oa(a+1,e),y=oa(l,n),x=oa(l+1,n),p=Qe(f,y,s),M=Qe(g,y,s),_=Qe(f,x,s),S=Qe(g,x,s);return p+(M-p)*u+(_-p)*d+(p-M-_+S)*u*d}function Xe(i,t,e,n,s=4,r=0,o=.5){let a=.5,l=0,c=0,h=e,u=n;for(let d=0;d<s;d++)l+=Di(i,t,h,u,r+d*131)*a,c+=a,a*=o,h*=2,u*=2;return l/c}var di=we(()=>{});function De(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ce(i,{srgb:t=!0,wrapX:e=!0,wrapY:n=!0,aniso:s=8}={}){let r=new sn(i);return r.colorSpace=t?le:vn,r.wrapS=e?Ri:yn,r.wrapT=n?Ri:yn,r.anisotropy=s,r.needsUpdate=!0,r}function aa(i,t,e,n){for(let s of[-t,0,t])i.save(),i.translate(e+s,0),n(i),i.restore()}function Vy(i,t,e,n){let s=64*n;for(let r=0;r<t;r+=s){i.fillStyle="rgba(255,236,178,0.05)",i.fillRect(r,0,s*.5,e),i.fillStyle="rgba(55,38,10,0.055)",i.fillRect(r+s*.5,0,s*.5,e),i.fillStyle="rgba(66,46,14,0.2)",i.fillRect(r,0,2.4*n,e),i.fillStyle="rgba(255,242,196,0.16)",i.fillRect(r+2.6*n,0,1.2*n,e),i.fillStyle="rgba(66,46,14,0.11)",i.fillRect(r+s*.47,0,1.2*n,e),i.fillRect(r+s*.53,0,1.2*n,e);let o=Math.round(r/s);for(let a=64*n;a<e;a+=128*n){let l=r+s*.5,c=a+o%2*64*n;i.save(),i.translate(l,c),i.strokeStyle="rgba(90,64,22,0.2)",i.lineWidth=1.8*n,i.beginPath(),i.moveTo(0,-14*n),i.lineTo(8*n,0),i.lineTo(0,14*n),i.lineTo(-8*n,0),i.closePath(),i.stroke(),i.fillStyle="rgba(90,64,22,0.11)",i.beginPath(),i.arc(0,0,3*n,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(0,-25*n),i.lineTo(3*n,-19*n),i.lineTo(-3*n,-19*n),i.closePath(),i.fill(),i.beginPath(),i.moveTo(0,25*n),i.lineTo(3*n,19*n),i.lineTo(-3*n,19*n),i.closePath(),i.fill(),i.restore()}}}function Tr(i,t,e,n,s,r,o){for(let l=0;l<10;l++){let c=o()*Math.PI*2,h=o()*n*.72,u=n*(.16+o()*.3),d=t+Math.cos(c)*h,f=e+Math.sin(c)*h,g=i.createRadialGradient(d,f,0,d,f,u);g.addColorStop(0,`rgba(${s},${r*.62})`),g.addColorStop(.55,`rgba(${s},${r*.34})`),g.addColorStop(1,`rgba(${s},0)`),i.fillStyle=g,i.fillRect(d-u,f-u,u*2,u*2)}for(let l=0;l<16;l++){let c=o()*Math.PI*2,h=n*(.4+o()*.75);i.fillStyle=`rgba(${s},${r*(.22+o()*.35)})`,i.beginPath(),i.arc(t+Math.cos(c)*h,e+Math.sin(c)*h,.7+o()*2.2,0,Math.PI*2),i.fill()}}function Wy(i,t,e,n,s,r){let o=i.createLinearGradient(0,e,0,n);o.addColorStop(0,"rgba(52,36,12,0.0)"),o.addColorStop(.1,"rgba(52,36,12,0.24)"),o.addColorStop(.72,"rgba(60,42,15,0.16)"),o.addColorStop(1,"rgba(40,28,10,0.03)"),i.fillStyle=o,i.beginPath();let a=12;i.moveTo(t-s*.24,e);for(let l=1;l<=a;l++){let c=l/a,h=Mn(e,n,c),u=(r()-.5)*s*.35;i.lineTo(t-s*(.24+.11*Math.sin(c*7))+u*.3,h)}for(let l=a;l>=0;l--){let c=l/a,h=Mn(e,n,c),u=(r()-.5)*s*.35;i.lineTo(t+s*(.24+.11*Math.cos(c*5))+u*.3,h)}i.closePath(),i.fill(),i.strokeStyle="rgba(48,34,12,0.16)";for(let l=0;l<3;l++){let c=t+(r()-.5)*s*.5,h=s*(1.1+r()*2.4);i.lineWidth=1+r()*1.6,i.beginPath(),i.moveTo(c,e+(n-e)*.5),i.lineTo(c+(r()-.5)*6,n+h),i.stroke()}Tr(i,t,n-s*.25,s*.65,"48,34,12",.13,r)}function Xy(i,t){let s=i===0?[180,158,86]:i===1?[172,149,78]:[164,143,78],r=De(768,1152),o=r.getContext("2d");o.fillStyle=`rgb(${s[0]},${s[1]},${s[2]})`,o.fillRect(0,0,768,1152),Vy(o,768,1152,768/512);let a=o.getImageData(0,0,768,1152),l=a.data;for(let u=0;u<1152;u++){let d=u/1152;for(let f=0;f<768;f++){let g=f/768,y=(u*768+f)*4,x=Xe(g,d,6,9,4,t)-.5,p=Xe(g,d,30,46,2,t+9)-.5,M=Qe(f,u,t)-.5,_=On(0,.14,1-d)*.16,S=On(.8,1,d)*.1,R=1-_-S,E=(1+x*.17+p*.075+M*.055)*R;l[y]=st(l[y]*E,0,255),l[y+1]=st(l[y+1]*E,0,255),l[y+2]=st(l[y+2]*E,0,255)}}o.putImageData(a,0,0);let c=on(t+i*977+31);if(i>=1){let u=i===1?5:7;for(let f=0;f<u;f++){let g=40+c()*688,y=1152*(.3+c()*.42),x=26+c()*54;aa(o,768,g,p=>{Wy(p,0,-10,y,x,c)})}for(let f=0;f<4;f++)aa(o,768,c()*768,g=>{let y=1152*(.24+c()*.45),x=34+c()*46,p=18+c()*26;g.strokeStyle=`rgba(82,58,24,${.18+c()*.12})`,g.lineWidth=2+c()*2.5,g.beginPath(),g.ellipse(0,y,x,p,c()*.5,.2+c()*.5,Math.PI*1.4+c()*.4),g.stroke()});let d=o.createLinearGradient(0,1152*.72,0,1152);d.addColorStop(0,"rgba(45,34,14,0)"),d.addColorStop(1,"rgba(38,28,11,0.26)"),o.fillStyle=d,o.fillRect(0,1152*.72,768,1152*.28);for(let f=0;f<7;f++)aa(o,768,c()*768,g=>Tr(g,0,1152-c()*170,28+c()*34,"36,28,12",.14,c))}if(i===2){for(let d=0;d<6;d++){let f=c()<.5?30+c()*120:738-c()*120,g=1152*(.58+c()*.38);aa(o,768,f,y=>{for(let x=0;x<9;x++){let p=(c()-.5)*78,M=(c()-.5)*140;Tr(y,p,g+M,10+c()*18,x%2?"36,38,22":"60,58,32",.15,c)}for(let x=0;x<90;x++){let p=(c()-.5)*170,M=(c()-.5)*270;y.fillStyle=`rgba(28,29,17,${.1+c()*.22})`,y.beginPath(),y.arc(p,g+M,.6+c()*2.3,0,Math.PI*2),y.fill()}})}let u=o.createLinearGradient(0,1152*.68,0,1152);u.addColorStop(0,"rgba(30,30,14,0)"),u.addColorStop(1,"rgba(30,29,15,0.3)"),o.fillStyle=u,o.fillRect(0,1152*.68,768,1152*.32)}o.fillStyle="rgba(40,30,12,0.1)",o.fillRect(768*.502,0,1.5,1152),o.fillRect(768*.251,0,1,1152),o.fillRect(768*.753,0,1,1152);let h=o.createLinearGradient(0,0,0,1152*.12);return h.addColorStop(0,"rgba(26,20,10,0.22)"),h.addColorStop(1,"rgba(26,20,10,0)"),o.fillStyle=h,o.fillRect(0,0,768,1152*.12),r}function pd(i){let n=De(256,384),s=n.getContext("2d");s.fillStyle="#808080",s.fillRect(0,0,256,384);let r=32;for(let l=0;l<256;l+=r){s.fillStyle="rgba(40,40,40,0.55)",s.fillRect(l,0,1.6,384),s.fillStyle="rgba(215,215,215,0.4)",s.fillRect(l+1.6,0,1,384);let c=Math.round(l/r);for(let h=32;h<384;h+=64)s.strokeStyle="rgba(48,48,48,0.55)",s.lineWidth=1.4,s.beginPath(),s.moveTo(l+16,h+c%2*32-8),s.lineTo(l+21,h+c%2*32),s.lineTo(l+16,h+c%2*32+8),s.lineTo(l+11,h+c%2*32),s.closePath(),s.stroke()}let o=s.getImageData(0,0,256,384),a=o.data;for(let l=0;l<384;l++)for(let c=0;c<256;c++){let h=(l*256+c)*4,u=(Xe(c/256,l/384,12,16,2,i)-.5)*34,d=(Qe(c,l,i)-.5)*16,f=st(a[h]+u+d,0,255);a[h]=a[h+1]=a[h+2]=f}return s.putImageData(o,0,0),n}function qy(i,t){let s=De(256,384),r=s.getContext("2d"),o=r.createImageData(256,384),a=o.data,l=on(t+555);for(let c=0;c<384;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,f=.84+(Xe(h/256,c/384,5,7,3,t+77)-.5)*.16;i>=1&&(f-=On(.7,1,c/384)*.3);let g=st(f,.35,.98)*255;a[u]=a[u+1]=a[u+2]=g,a[u+3]=255}if(r.putImageData(o,0,0),i>=1)for(let c=0;c<8;c++){let h=l()*256,u=384*(.72+l()*.28),d=24+l()*42,f=r.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(70,70,70,0.7)"),f.addColorStop(1,"rgba(70,70,70,0)"),r.fillStyle=f,r.fillRect(h-d,u-d,d*2,d*2)}return s}function Yy(i){let n=De(512,512),s=n.getContext("2d"),r=s.createImageData(512,512),o=r.data;for(let a=0;a<512;a++){let l=a/512;for(let c=0;c<512;c++){let h=c/512,u=(a*512+c)*4,d=Xe(h,l,4,4,4,i+11)-.5,f=Xe(h,l,14,14,3,i+29)-.5,g=Di(h,l,190,64,i+41)-.5,y=Di(h,l,64,190,i+53)-.5,x=Qe(c,a,i+3)-.5,p=On(.5,.72,Xe(h,l,3,3,3,i+71)),M=1+d*.24+f*.12+g*.17+y*.14+x*.16,_=122*M,S=103*M,R=58*M,E=p*.62;_=Mn(_,46+d*26,E),S=Mn(S,38+d*18,E),R=Mn(R,23,E),Qe(c>>1,a>>1,i+8)>.982&&(_*=.82,S*=.82,R*=.82),o[u]=st(_,0,255),o[u+1]=st(S,0,255),o[u+2]=st(R,0,255),o[u+3]=255}}return s.putImageData(r,0,0),n}function $y(i){let n=De(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data;for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l/256,h=a/256,u=(a*256+l)*4,d=Di(c,h,150,40,i+4)-.5,f=Di(c,h,40,150,i+14)-.5,g=Xe(c,h,10,10,3,i+24)-.5,y=Qe(l,a,i)-.5,x=st(.5+g*.35+d*.5+f*.4+y*.5,0,1)*255;o[u]=o[u+1]=o[u+2]=x,o[u+3]=255}return s.putImageData(r,0,0),n}function Zy(i){let n=De(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data;for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l/256,h=a/256,u=(a*256+l)*4,d=On(.5,.72,Xe(c,h,3,3,3,i+71)),f=(Xe(c,h,12,12,2,i+5)-.5)*.08,g=st(.94-d*.5+f,.35,.99)*255;o[u]=o[u+1]=o[u+2]=g,o[u+3]=255}return s.putImageData(r,0,0),n}function Jy(i){let n=De(1024,1024),s=n.getContext("2d"),r=s.createImageData(1024,1024),o=r.data;for(let c=0;c<1024;c++){let h=c/1024;for(let u=0;u<1024;u++){let d=u/1024,f=(c*1024+u)*4,g=Xe(d,h,3,3,4,i+5)-.5,y=Xe(d,h,42,42,2,i+15)-.5,x=Qe(u,c,i)-.5,p=Qe(u,c,i+99)>.9965?-.38:0,M=On(.5,.75,Xe(d,h,5,5,3,i+31)),_=1+g*.18+y*.1+x*.06+p-M*.12;o[f]=st(181*_-M*12,0,255),o[f+1]=st(170*_-M*16,0,255),o[f+2]=st(131*_-M*14,0,255),o[f+3]=255}}s.putImageData(r,0,0);let a=on(i+7),l=1024/2;s.fillStyle="rgba(58,50,35,0.86)";for(let c of[0,l])s.fillRect(c-4.5,0,9,1024),s.fillRect(0,c-4.5,1024,9);s.fillStyle="rgba(228,214,171,0.2)";for(let c of[0,l])s.fillRect(c-8,0,2,1024),s.fillRect(c+5,0,2,1024),s.fillRect(0,c-8,1024,2),s.fillRect(0,c+5,1024,2);for(let c=10;c<1024;c+=14)for(let h=10;h<1024;h+=14)a()<.55||(s.fillStyle=`rgba(86,72,44,${.06+a()*.08})`,s.beginPath(),s.arc(h+(a()-.5)*3,c+(a()-.5)*3,.8+a()*1.2,0,Math.PI*2),s.fill());for(let c=0;c<5;c++){let h=70+a()*884,u=70+a()*884,d=42+a()*72;s.save(),s.beginPath(),s.rect(0,0,1024,1024),s.clip(),Tr(s,h,u,d,"104,82,42",.15,a),Tr(s,h,u,d*.55,"134,108,58",.11,a);let f=d*(.75+a()*.25),g=d*(.55+a()*.25),y=a()*Math.PI;s.strokeStyle=`rgba(86,64,30,${.12+a()*.1})`,s.lineWidth=2+a()*2.5,s.beginPath(),s.ellipse(h,u,f,g,y,0,Math.PI*2),s.stroke(),s.restore()}return n}function Ky(i){let n=De(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data;for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=(a*256+l)*4,h=l/256,u=a/256,d=.58+(Xe(h,u,24,24,2,i)-.5)*.3+(Qe(l,a,i)-.5)*.2;Qe(l,a,i+4)>.993&&(d-=.35),(Math.abs(l-0)<=2.5||Math.abs(l-128)<=2.5||Math.abs(l-256)<=2.5)&&(d=.12),(Math.abs(a-0)<=2.5||Math.abs(a-128)<=2.5||Math.abs(a-256)<=2.5)&&(d=.12);let f=st(d,0,1)*255;o[c]=o[c+1]=o[c+2]=f,o[c+3]=255}return s.putImageData(r,0,0),n}function jy(){let e=De(256,128),n=e.getContext("2d");n.fillStyle="#e4d6ad",n.fillRect(0,0,256,128);for(let s of[34,94]){let r=n.createLinearGradient(0,s-26,0,s+26);r.addColorStop(0,"rgba(255,248,225,0)"),r.addColorStop(.28,"rgba(255,250,232,0.85)"),r.addColorStop(.5,"rgba(255,255,248,1)"),r.addColorStop(.72,"rgba(255,250,232,0.85)"),r.addColorStop(1,"rgba(255,248,225,0)"),n.fillStyle=r,n.fillRect(8,s-26,240,52)}n.strokeStyle="rgba(130,112,70,0.16)",n.lineWidth=1;for(let s=12;s<248;s+=12)n.beginPath(),n.moveTo(s,6),n.lineTo(s,122),n.stroke();return n.strokeStyle="rgba(96,84,56,0.3)",n.lineWidth=2,n.beginPath(),n.moveTo(8,128/2),n.lineTo(248,128/2),n.stroke(),n.strokeStyle="rgba(52,46,34,0.95)",n.lineWidth=8,n.strokeRect(3,3,250,122),n.fillStyle="rgba(60,50,30,0.25)",n.fillRect(8,8,22,22),n.fillRect(226,98,22,22),Ce(e,{srgb:!0,wrapX:!1,wrapY:!1})}function Qy(i){let n=De(256,512),s=n.getContext("2d"),r=s.createImageData(256,512),o=r.data;for(let c=0;c<512;c++){let h=c/512;for(let u=0;u<256;u++){let d=u/256,f=(c*256+u)*4,g=Di(d,h,64,4,i+3)-.5,y=Xe(d,h,4,6,3,i+9)-.5,x=Qe(u,c,i)-.5,p=1+g*.14+y*.2+x*.05;o[f]=st(74*p,0,255),o[f+1]=st(82*p,0,255),o[f+2]=st(68*p,0,255),o[f+3]=255}}s.putImageData(r,0,0);let a=on(i+17);s.strokeStyle="rgba(20,22,18,0.55)",s.lineWidth=5,s.strokeRect(22,26,212,180),s.strokeRect(22,240,212,236),s.strokeStyle="rgba(150,160,140,0.2)",s.lineWidth=2,s.strokeRect(28,32,200,168),s.strokeRect(28,246,200,224);let l=s.createLinearGradient(0,512*.72,0,512);l.addColorStop(0,"rgba(72,38,16,0)"),l.addColorStop(.6,"rgba(82,42,16,0.55)"),l.addColorStop(1,"rgba(44,22,10,0.9)"),s.fillStyle=l,s.fillRect(0,512*.72,256,512*.28);for(let c=0;c<26;c++){let h=a()*256,u=512*(.62+a()*.38),d=6+a()*22,f=s.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,`rgba(${90+a()*30},${42+a()*20},14,${.35+a()*.3})`),f.addColorStop(1,"rgba(70,35,12,0)"),s.fillStyle=f,s.fillRect(h-d,u-d,d*2,d*2)}for(let c=0;c<6;c++){let h=a()*256,u=50+a()*140,d=s.createLinearGradient(0,0,0,u);d.addColorStop(0,"rgba(25,25,18,0.42)"),d.addColorStop(1,"rgba(25,25,18,0)"),s.fillStyle=d,s.fillRect(h,0,2+a()*5,u)}s.fillStyle="rgba(25,26,22,0.8)";for(let c of[14,242])for(let h=30;h<512;h+=56)s.beginPath(),s.arc(c,h,3.4,0,Math.PI*2),s.fill();return s.save(),s.globalAlpha=.55,s.fillStyle="#d9cfae",s.font="bold 26px Consolas, monospace",s.fillText("B-07",34,82),s.restore(),n}function tv(i,t){let s=De(256,256),r=s.getContext("2d"),o=r.createImageData(256,256),a=o.data;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=h/256,d=c/256,f=(c*256+h)*4,g=Math.sin(h*1.1)*.03,y=Xe(u,d,4,4,3,i+2)-.5,x=Qe(h,c,i)-.5,p=1+y*.24+x*.13+g;a[f]=st(142*p,0,255),a[f+1]=st(108*p,0,255),a[f+2]=st(64*p,0,255),a[f+3]=255}r.putImageData(o,0,0);let l=on(i+5);t===0&&(r.fillStyle="rgba(188,158,104,0.72)",r.fillRect(0,30,256,34),r.fillStyle="rgba(255,240,200,0.18)",r.fillRect(0,34,256,5),r.fillStyle="rgba(60,42,20,0.28)",r.fillRect(0,62,256,2)),r.save(),r.translate(24,118),r.rotate((l()-.5)*.08),r.fillStyle="rgba(232,222,196,0.86)",r.fillRect(0,0,108,68),r.fillStyle="rgba(35,30,22,0.78)",r.fillRect(9,10,80,6),r.fillRect(9,24,62,4),r.fillRect(9,34,72,4);for(let c=9;c<84;c+=3+(l()<.4?2:0))r.fillRect(c,46,1+(l()<.5?1:0),16);r.restore(),r.strokeStyle="rgba(40,30,20,0.6)",r.lineWidth=4;for(let c of[170,198])r.beginPath(),r.moveTo(c,200),r.lineTo(c,168),r.moveTo(c-8,177),r.lineTo(c,167),r.lineTo(c+8,177),r.stroke();for(let c=0;c<3;c++){let h=l()*256,u=l()*256,d=20+l()*40,f=r.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(50,34,16,0.25)"),f.addColorStop(1,"rgba(50,34,16,0)"),r.fillStyle=f,r.fillRect(h-d,u-d,d*2,d*2)}return s}function ev(i){let n=De(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data;for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l/256,h=a/256,u=(a*256+l)*4,d=Math.sin((h*26+Xe(c,h,3,8,3,i)*3.4)*Math.PI)*.5+.5,f=Di(c,h,48,4,i+3)-.5,g=Qe(l,a,i)-.5,y=.72+d*.32+f*.2+g*.08;o[u]=st(96*y,0,255),o[u+1]=st(66*y,0,255),o[u+2]=st(38*y,0,255),o[u+3]=255}return s.putImageData(r,0,0),n}function nv(){let e=De(512,160),n=e.getContext("2d");n.fillStyle="#080706",n.fillRect(0,0,512,160),n.strokeStyle="rgba(120,36,22,0.85)",n.lineWidth=7,n.strokeRect(6,6,500,148),n.textAlign="center",n.textBaseline="middle",n.font='900 108px "Arial Black", Impact, sans-serif',n.shadowColor="rgba(255,42,20,1)",n.shadowBlur=26,n.fillStyle="#ff3520",n.fillText("EXIT",512/2,160/2+6),n.shadowBlur=8,n.fillStyle="#ffb09e",n.fillText("EXIT",512/2,160/2+6),n.shadowBlur=0;let s=on(991);for(let r=0;r<16;r++){let o=s()*512,a=s()*160,l=8+s()*30,c=n.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(0,0,0,0.35)"),c.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=c,n.fillRect(o-l,a-l,l*2,l*2)}return Ce(e,{srgb:!0,wrapX:!1,wrapY:!1})}function iv(){let t=De(256,256),e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let n=e.createRadialGradient(128,128,8,128,128,128);n.addColorStop(0,"rgba(255,250,235,1)"),n.addColorStop(.28,"rgba(248,240,216,0.92)"),n.addColorStop(.55,"rgba(214,198,158,0.66)"),n.addColorStop(.78,"rgba(140,122,84,0.3)"),n.addColorStop(.92,"rgba(70,58,34,0.08)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,256,256);let s=on(8231);for(let r=0;r<16;r++){let o=s()*Math.PI*2,a=18+s()*78,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a,h=7+s()*20,u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(28,22,12,${.05+s()*.08})`),u.addColorStop(1,"rgba(28,22,12,0)"),e.fillStyle=u,e.fillRect(l-h,c-h,h*2,h*2)}e.strokeStyle="rgba(30,24,12,0.12)";for(let r=0;r<5;r++){e.lineWidth=.6+s()*1.1,e.beginPath();let o=s()*Math.PI*2,a=24+s()*64;e.moveTo(128+Math.cos(o)*a*.4,128+Math.sin(o)*a*.4),e.lineTo(128+Math.cos(o+.4+s()*.5)*a,128+Math.sin(o+.4+s()*.5)*a),e.stroke()}return Ce(t,{srgb:!0,wrapX:!1,wrapY:!1})}function md(i=128){let t=De(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.55)"),n.addColorStop(.6,"rgba(255,255,255,0.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),Ce(t,{srgb:!0,wrapX:!1,wrapY:!1})}function sv(i){let n=De(256,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,256,256);let r=on(i);s.globalCompositeOperation="lighter";for(let l=0;l<16;l++){let c=r()*Math.PI*2,h=r()*52,u=128+Math.cos(c)*h,d=128+Math.sin(c)*h*.8,f=34+r()*46,g=24+r()*32,y=s.createRadialGradient(u,d,0,u,d,Math.max(f,g));y.addColorStop(0,"rgba(255,255,255,0.55)"),y.addColorStop(.7,"rgba(255,255,255,0.3)"),y.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=y,s.save(),s.translate(u,d),s.scale(1,g/f),s.beginPath(),s.arc(0,0,f,0,Math.PI*2),s.fill(),s.restore()}let o=s.getImageData(0,0,256,256),a=o.data;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=(l*256+c)*4,u=Math.hypot((c-128)/128,(l-128)/128),d=st((.96-u)/.3,0,1),f=st(a[h]*d,0,255);a[h]=a[h+1]=a[h+2]=f,a[h+3]=255}return s.putImageData(o,0,0),Ce(n,{srgb:!1,wrapX:!1,wrapY:!1})}function rv(i){let n=De(128,96),s=n.getContext("2d"),r=s.createImageData(128,96),o=r.data;for(let a=0;a<96;a++)for(let l=0;l<128;l++){let c=(a*128+l)*4,h=.72+Math.sin(a*1.9)*.2,u=(Xe(l/128,a/96,3,3,2,i)-.5)*.25,d=(l-128/2)/(128/2),f=(a-96/2)/(96/2),g=st(1-(d*d+f*f)*.45,0,1),y=st((.26+u)*h*g,0,1);o[c]=st(y*70,0,255),o[c+1]=st(y*140,0,255),o[c+2]=st(y*110,0,255),o[c+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(150,255,190,0.75)",s.font="bold 14px Consolas, monospace",s.textAlign="center",s.fillText("NO SIGNAL",128/2,96/2+5),s.fillStyle="rgba(150,255,190,0.25)";for(let a=0;a<96;a+=3)s.fillRect(0,a,128,1);return Ce(n,{srgb:!0,wrapX:!1,wrapY:!1})}function ov(){let e=De(128,128),n=e.getContext("2d");return n.fillStyle="#141a14",n.fillRect(0,0,128,128),n.fillStyle="#b98a2c",n.fillRect(0,0,128,22),n.fillRect(0,106,128,22),n.fillStyle="#26361f",n.fillRect(14,30,100,68),n.fillStyle="#e8dfc6",n.font='900 34px "Arial Black", sans-serif',n.textAlign="center",n.fillText("D",128/2,62),n.font="bold 13px Consolas, monospace",n.fillText("1.5V \xB7 HEAVY DUTY",128/2,84),Ce(e,{srgb:!0,wrapX:!0,wrapY:!1})}function av(){let e=De(16,64),n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,64);return s.addColorStop(0,"#ffffff"),s.addColorStop(.35,"#9a9a9a"),s.addColorStop(.75,"#303030"),s.addColorStop(1,"#000000"),n.fillStyle=s,n.fillRect(0,0,16,64),Ce(e,{srgb:!1,wrapX:!1,wrapY:!1})}function fi(i,t={}){let{w:e=512,h:n=256,font:s='900 104px Impact, "Arial Black", sans-serif',color:r="rgba(20,15,10,0.86)",lines:o=null,hand:a=!1,seed:l=1}=t,c=De(e,n),h=c.getContext("2d");h.clearRect(0,0,e,n),h.textAlign="center",h.textBaseline="middle";let u=on(l*131+7),d=(f,g,y,x)=>{h.save(),h.translate(g,y),h.rotate((u()-.5)*.07),h.font=x.replace("{S}",""),h.fillStyle=r;for(let p=0;p<3;p++)h.save(),h.translate((u()-.5)*3.5,(u()-.5)*3.5),h.globalAlpha=p===0?.9:.35,h.fillText(f,0,0),h.restore();if(a){h.strokeStyle=r,h.lineWidth=2;for(let p=0;p<4;p++){let M=(u()-.5)*x*f.length*.5,_=x*.28+u()*8,S=10+u()*30;h.globalAlpha=.5,h.beginPath(),h.moveTo(M,_),h.lineTo(M+(u()-.5)*4,_+S),h.stroke()}}h.restore()};if(o){let f=n/(o.length+.3);o.forEach((g,y)=>d(g,e/2,f*(y+.62),s))}else d(i,e/2,n/2+6,s);return Ce(c,{srgb:!0,wrapX:!1,wrapY:!1})}function lv(){let e=De(512,256),n=e.getContext("2d");n.strokeStyle="rgba(20,15,10,0.82)",n.fillStyle="rgba(20,15,10,0.82)",n.lineWidth=22,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(430,130),n.bezierCurveTo(310,60,210,180,96,124),n.stroke(),n.beginPath(),n.moveTo(150,52),n.lineTo(62,118),n.lineTo(162,196),n.closePath(),n.fill();let s=on(4242);n.globalCompositeOperation="destination-out";for(let r=0;r<70;r++)n.fillStyle=`rgba(0,0,0,${.15+s()*.35})`,n.beginPath(),n.arc(s()*512,s()*256,1+s()*3.5,0,Math.PI*2),n.fill();return Ce(e,{srgb:!0,wrapX:!1,wrapY:!1})}function cv(){let e=De(256,256),n=e.getContext("2d");n.strokeStyle="rgba(22,16,10,0.85)",n.lineWidth=11,n.lineCap="round",n.beginPath(),n.arc(128,128,82,0,Math.PI*2),n.stroke(),n.beginPath(),n.ellipse(98,104,8,17,.25,0,Math.PI*2),n.fillStyle="rgba(22,16,10,0.85)",n.fill(),n.beginPath(),n.ellipse(158,102,8,17,-.25,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(128,128,54,.15*Math.PI,.85*Math.PI),n.stroke();for(let s=0;s<6;s++){let r=(.24+s*.105)*Math.PI,o=128+Math.cos(r)*54,a=128+Math.sin(r)*54;n.beginPath(),n.moveTo(o,a),n.lineTo(128+Math.cos(r)*68,128+Math.sin(r)*68),n.lineWidth=6,n.stroke()}return Ce(e,{srgb:!0,wrapX:!1,wrapY:!1})}function hv(){let e=De(512,256),n=e.getContext("2d");n.strokeStyle="rgba(30,20,12,0.82)",n.lineWidth=9,n.lineCap="round";let s=on(88);for(let r=0;r<4;r++){let o=46+r*112;for(let a=0;a<4;a++)n.beginPath(),n.moveTo(o+a*17+(s()-.5)*5,60+(s()-.5)*8),n.lineTo(o+a*17+(s()-.5)*6,190+(s()-.5)*8),n.stroke();r<3&&(n.beginPath(),n.moveTo(o-10,176),n.lineTo(o+76,72),n.stroke())}return n.fillStyle="rgba(30,20,12,0.8)",n.font="bold 34px Consolas, monospace",n.fillText("?",462,214),Ce(e,{srgb:!0,wrapX:!1,wrapY:!1})}function gd(){let i=[0,1,2].map(o=>{let a=700+o*137;return{map:Ce(Xy(o,a),{wrapX:!0,wrapY:!1}),bumpMap:Ce(pd(a+3),{srgb:!1,wrapX:!0,wrapY:!1}),roughnessMap:Ce(qy(o,a),{srgb:!1,wrapX:!0,wrapY:!1})}}),t=911,e={map:Ce(Yy(t)),bumpMap:Ce($y(t+2),{srgb:!1}),roughnessMap:Ce(Zy(t+9),{srgb:!1})},n=1223,s={map:Ce(Jy(n)),bumpMap:Ce(Ky(n+3),{srgb:!1}),roughnessMap:null},r=[{tex:fi("NO EXIT",{seed:1}),aspect:2},{tex:fi("IT HEARS YOU",{seed:2,font:'900 86px Impact, "Arial Black", sans-serif'}),aspect:2},{tex:fi("\u4E0D\u8981\u56DE\u5934",{seed:3,font:'900 106px "Microsoft YaHei", "SimHei", sans-serif',hand:!0}),aspect:2},{tex:fi("RUN",{seed:4,font:"900 150px Impact, sans-serif",hand:!0}),aspect:2},{tex:fi("LEVEL 0",{seed:5,font:"900 108px Impact, sans-serif"}),aspect:2},{tex:fi(null,{seed:6,lines:["THE HUM","NEVER STOPS"],font:"900 88px Impact, sans-serif",hand:!0}),aspect:2},{tex:fi("\u4F60\u51FA\u4E0D\u53BB\u7684",{seed:7,font:'900 96px "Microsoft YaHei", "SimHei", sans-serif',hand:!0}),aspect:2},{tex:fi("SHHH\u2026",{seed:8,font:"900 120px Georgia, serif",hand:!0}),aspect:2},{tex:fi(null,{seed:9,lines:["\u522B\u76F8\u4FE1","\u65E5 \u5149 \u706F"],font:'900 92px "Microsoft YaHei", "SimHei", sans-serif',hand:!0}),aspect:2},{tex:lv(),aspect:2},{tex:cv(),aspect:1},{tex:hv(),aspect:2}];return{walls:i,carpet:e,ceiling:s,lightPanel:jy(),door:{map:Ce(Qy(4411),{wrapX:!1,wrapY:!1}),bumpMap:Ce(pd(4416),{srgb:!1,wrapX:!1,wrapY:!1})},cardboard:[0,1].map(o=>Ce(tv(3e3+o*77,o),{wrapX:!1,wrapY:!1})),wood:Ce(ev(808)),exitSign:nv(),flashlightCookie:iv(),glow:md(128),dust:md(48),puddleAlpha:sv(5150),crt:rv(777),battery:ov(),contact:av(),decals:r}}var xd=we(()=>{gn();di()});function vd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Fe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=yd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function yd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new Ze(o,e,n);return s!==void 0&&(l.gpuType=s),l}var _d=we(()=>{gn()});function la(i,t,e=0){let n=t==="wall",s=t==="floor",r=on(917*i+e+(s?18:n?9:0)),o=document.createElement("canvas");o.width=o.height=512;let a=o.getContext("2d");function l(u,d,f,g,y){a.fillStyle=y,a.fillRect(u,d,f,g)}if(i===2){l(0,0,512,512,"#607d81");let u=s?16:32;for(let d=0;d<512;d+=u)for(let f=0;f<512;f+=u){let g=n&&(d===320||d===384||d===32),y=(g?33:s?52:81)+r()*9;l(f+1,d+1,u-1,u-1,"hsl("+(185+r()*14)+","+(g||s?48:17)+"%,"+y+"%)"),l(f+1,d+1,u-1,1,"#ffffff59"),l(f+1,d+u-1,u-1,1,"#18313c40")}if(s){l(239,0,34,512,"#17425dc0");for(let d=0;d<512;d+=16)l(239,d,34,1,"#80a4b04f")}}else{let u=i===1;l(0,0,512,512,u?n?"#aaa9a2":"#686c6b":n?"#5f534b":"#434244");for(let f=0;f<450;f++){let g=r()*512,y=r()*512,x=5+r()*92,p=a.createRadialGradient(g,y,0,g,y,x);p.addColorStop(0,r()<.5?"#140f0d16":"#b9baab13"),p.addColorStop(1,"#20180900"),l(0,0,512,512,p)}let d=u?256:128;for(let f=0;f<512;f+=d){l(f,0,3,512,"#13131480"),l(f+3,0,1,512,"#dad7d549"),l(0,f,512,3,"#13131474"),l(0,f+3,512,1,"#dad7d549");for(let g=0;g<512;g+=d)for(let y of[12,d-12])for(let x of[12,d-12])a.fillStyle="#221e1b9c",a.beginPath(),a.arc(f+y,g+x,3,0,Math.PI*2),a.fill(),l(f+y-2,g+x+3,4,1,"#ffffff55")}if(n){u?(l(0,306,512,206,"#272f33c4"),l(0,235,512,67,"#d99225f2"),l(0,218,512,7,"#e9ac42"),e===1&&(l(144,90,224,219,"#24343d"),a.font="bold 110px Arial",a.fillStyle="#eee7ca",a.fillText("B3",185,211),l(185,243,145,6,"#e8b645"),l(185,262,73,6,"#e8b645"))):(l(0,290,512,13,"#af4216"),l(0,311,512,4,"#edc395"),e===1&&(l(124,178,264,80,"#261c16"),a.font="bold 46px monospace",a.fillStyle="#ecae56",a.fillText("HP / 03",156,234)));for(let f=0;f<290;f++)l(r()*512,0,1+r()*7,10+Math.pow(r(),3)*428,"#2a1b0c11")}else if(s)if(u){for(let f of[31,469])l(f,0,12,512,"#f0d19bbf");l(31,22,450,10,"#f0d19bbf");for(let f=0;f<54;f++)l(74+r()*35,0,1,512,"#201a1511")}else for(let f=0;f<512;f+=16)for(let g=0;g<512;g+=16)a.save(),a.translate(f+8,g+8),a.rotate(((f+g)%32?1:-1)*.65),l(-1,-6,4,13,"#131516ac"),l(3,-6,1,12,"#b7b5aa55"),a.restore()}let c=a.getImageData(0,0,512,512);for(let u=0;u<c.data.length;u+=4){let d=(r()-.5)*(i===2?10:46);for(let f=0;f<3;f++)c.data[u+f]+=d}a.putImageData(c,0,0);let h=new sn(o);return h.wrapS=h.wrapT=Ri,n||h.repeat.set(25,25),h.colorSpace=le,h.anisotropy=4,new Tt({map:h,bumpMap:h,bumpScale:i===2?.15:.32,roughness:i===2?.3:.82,metalness:i===3?.32:.04})}function bd(i){let t=la(i,"wall");return{walls:[t,i===2?t:la(i,"wall",1),t],floor:la(i,"floor"),ceiling:la(i,"ceiling"),baseboard:new Tt({color:i===2?1397365:2369063})}}function dv(i){let t=i.poolLights.map(()=>new Me),e=new Ge({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},lamps:{value:t}},vertexShader:`
      varying vec3 wp;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      varying vec3 wp;
      uniform float t;
      uniform vec4 lamps[${t.length}];
      void main(){
        vec2 p=wp.xz;
        vec3 v=normalize(cameraPosition-wp);
        float a=sin(p.y*9.+p.x*3.+t*1.9+sin(p.x*6.-t));
        float b=sin(p.x*8.-p.y*5.-t*1.2+cos(p.y*3.+t));
        vec2 ripple=vec2(a+b,cos(p.x*5.+t+p.y*7.)+sin(p.y*18.-t*.8+a));
        vec3 n=normalize(vec3(ripple.x*.044,1.,ripple.y*.039));
        vec3 ray=reflect(-v,n);
        float light=0.;
        for(int i=0;i<${t.length};i++){
          vec3 l=lamps[i].xyz-wp;
          light+=lamps[i].w*pow(max(0.,dot(ray,normalize(l))),84.)/(1.+dot(l,l)*.035);
        }
        float glint=pow(1.-abs(sin(a+b)),6.);
        float edge=pow(1.-max(0.,v.y),3.);
        vec3 color=mix(vec3(.015,.23,.32),vec3(.06,.31,.37),edge)+glint*.08+vec3(.58,.94,1.)*light*1.7;
        float fog=exp(-.0026*dot(cameraPosition-wp,cameraPosition-wp));
        gl_FragColor=vec4(color,(.31+edge*.34+min(.4,light*.4))*fog);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new J(new Ee(25*3.2,25*3.2),e);return n.rotation.x=-Math.PI/2,n.position.set(25*3.2/2,.074,25*3.2/2),i.root.add(n),i.extraMaterials.push(e),(s,r)=>{e.uniforms.t.value=s,n.position.y=.074+r*.205+Math.sin(s*1.7)*.008,i.poolLights.forEach((o,a)=>t[a].set(o.position.x,o.position.y,o.position.z,o.intensity/27))}}function Md(i){let{maze:t,root:e,level:n}=i,s=[],r=[],o=new Re;function a(y,x,p,M,_,S,R,E,L=0,O=0,b=0){o.position.set(x,p,M),o.rotation.set(L,O,b),o.scale.set(_,S,R),o.updateMatrix(),y.push([o.matrix.clone(),E])}let l=(...y)=>a(s,...y),c=(y,x,p,M,_,S,R=0,E=0)=>a(r,y,x,p,M,_,M,S,R,0,E),h=Math.PI/2,u=9081747,d=2370093,f=15837733;if(n.id===1){for(let x of t.pillars){l(x.x,1.12,x.z,.49,.52,.49,f);for(let p=0;p<3;p++)l(x.x,.55+p*.165,x.z,.5,.065,.5,d)}for(let x of[5,13,21])for(let p=1;p<24;p+=2){let M=t.cellCenter(p,x);l(M.x,.006,M.z+1.6,2.7,.01,.12,15590587),l(M.x,2.83,M.z+1.6,.35,.34,6.4,6842720)}let y=new Set(t.decorCells.map(([x,p])=>x+","+p));for(let x of t.rooms)for(let p of[-1,1]){let M=x.ci+p;if(!y.has(M+","+x.cj))continue;let{x:_,z:S}=t.cellCenter(M,x.cj),R=p>0?5661796:7552564;l(_,.61,S,1.76,.55,3.89,R),l(_,1.07,S-.12,1.49,.54,2.15,1384745),l(_,1.37,S-.12,1.54,.1,2.22,R);for(let E of[-1,1]){for(let L of[-1,1])c(_+.815*E,.339,S+L*1.26,.33,.23,1644826,0,h),c(_+.938*E,.339,S+L*1.26,.19,.02,u,0,h),l(_+.74*E,1.1,S+L*1.05-.12,.065,.52,.085,R),l(_+.59*E,.7,S+L*1.953,.39,.135,.04,L<0?13058090:13814191);l(_+.75*E,1.09,S,.05,.52,.095,R),l(_,.42,S+E*1.97,1.76,.12,.1,d),l(_,.63,S+E*1.965,.48,.13,.035,13485995)}i.boxColliders.push({minX:_-.95,maxX:_+.95,minZ:S-2.02,maxZ:S+2.02})}}else if(n.id===2)for(let y of t.rooms){let{x,z:p}=t.cellCenter(y.ci,y.cj);for(let M of[-1,1]){let _=p+M*3.2;for(let S=0;S<20;S++){let R=(S+.5)*Math.PI/20,E=3.15*Math.cos(R),L=1.48*Math.sin(R),O=Math.atan2(1.48*Math.cos(R),-3.15*Math.sin(R));l(x+E,1.37+L,_,Math.hypot(3.15*Math.sin(R),1.48*Math.cos(R))*.17,.19,.46,S%2?12442069:15199972,0,0,O)}for(let S=0;S<38;S++)c(x-3.05+S*.165,.149,_,.069,.16,S%8<4?13124136:15658208,0,h);for(let S of[-1,1])l(x+S*3.2,1.38,_,.54,.22,.54,2389392)}}else{for(let y=1;y<24;y++)for(let x=1;x<24;x++){if(!t.isOpen(x,y))continue;let{x:p,z:M}=t.cellCenter(x,y),_=t.isOpen(x-1,y)||t.isOpen(x+1,y),S=t.isOpen(x,y-1)||t.isOpen(x,y+1);for(let R of[-1,1])S&&(c(p+R*.96,2.76,M,.145,3.2,R>0?9256226:u,h),c(p+R*.96,2.76,M+1.12,.187,.1,d,h)),_&&(c(p,2.44,M+R*1.04,.123,3.2,R>0?9528376:4416889,0,h),c(p-.95,2.44,M+R*1.04,.163,.14,u,0,h));S&&y%2===1&&l(p,2.56,M+1.12,2.44,.055,.08,d)}for(let y of t.pillars){c(y.x,1.46,y.z,.36,2.92,6307372);for(let x of[.18,1.9,2.1,2.72])c(y.x,x,y.z,.42,.095,u)}}function g(y,x){let p=new Tt({roughness:.59,metalness:.21});i.extraMaterials.push(p);let M=new ui(x,p,y.length),_=new gt;y.forEach(([S,R],E)=>{M.setMatrixAt(E,S),M.setColorAt(E,_.setHex(R))}),M.receiveShadow=!0,e.add(M)}return g(s,new Mt),g(r,new he(1,1,1,12)),n.id===2?dv(i):null}var wd=we(()=>{gn();is();di()});function Ed(i){Sd=fv.includes(i)?i:null}var wn,fv,pv,Sd,ca,Pc=we(()=>{is();Cc();di();wn=[[1,0],[-1,0],[0,1],[0,-1]],fv=["fuses","generator","valves"],pv=[{id:"office",cn:"\u529E\u516C\u533A",en:"OFFICE // B-07"},{id:"pool",cn:"\u6CF3\u6C60\u623F",en:"POOL // DRAINED"},{id:"storage",cn:"\u4ED3\u50A8\u533A",en:"STORAGE // C-12"}],Sd=null;ca=class{constructor(t,e=0){this.level=ns(e),this.seed=t>>>0||1337,this.rng=on(this.seed),this.n=25,this.grid=new Uint8Array(625).fill(1),this.rooms=[],this.pillars=[],this.pillarCells=new Set,this.start={i:1,j:23},this.dist=null,this.generate()}idx(t,e){return e*25+t}inBounds(t,e){return t>=0&&e>=0&&t<25&&e<25}isWall(t,e){return this.inBounds(t,e)?this.grid[e*25+t]===1:!0}isOpen(t,e){return!this.isWall(t,e)}carve(t,e){this.inBounds(t,e)&&(this.grid[e*25+t]=0)}cellCenter(t,e){return{x:t*3.2+3.2*.5,z:e*3.2+3.2*.5}}worldToCell(t,e){return{i:st(Math.floor(t/3.2),0,24),j:st(Math.floor(e/3.2),0,24)}}neighbors(t,e){let n=[];for(let[s,r]of wn)this.isOpen(t+s,e+r)&&n.push([t+s,e+r]);return n}generate(){let t=this.rng,e=25,n=this.start.i,s=this.start.j,r=new Set,o=[[n,s]];for(r.add(this.idx(n,s)),this.carve(n,s);o.length;){let[b,w]=o[o.length-1],D=[];for(let[H,U]of wn){let F=b+H*2,V=w+U*2;F<1||V<1||F>e-2||V>e-2||r.has(this.idx(F,V))||D.push([F,V,b+H,w+U])}if(!D.length){o.pop();continue}let k=D[Math.floor(t()*D.length)];this.carve(k[2],k[3]),this.carve(k[0],k[1]),r.add(this.idx(k[0],k[1])),o.push([k[0],k[1]])}for(let b=1;b<e-1;b++)for(let w=1;w<e-1;w++){if(!this.isWall(w,b))continue;let D=w%2===0&&b%2===1,k=w%2===1&&b%2===0;D&&this.isOpen(w-1,b)&&this.isOpen(w+1,b)&&t()<.11&&this.carve(w,b),k&&this.isOpen(w,b-1)&&this.isOpen(w,b+1)&&t()<.11&&this.carve(w,b)}if(this.level.id===1)for(let b=1;b<e-1;b++){for(let w of[5,13,21])this.carve(b,w),this.carve(b,w+1);this.carve(1,b),this.carve(17,b)}else if(this.level.id===2){for(let b of[3,11,19])for(let w of[5,15,21])for(let D=b-2;D<=b+2;D++)for(let k=w-1;k<=w+1;k++)this.carve(D,k);for(let b=1;b<e-1;b++)this.carve(b,21)}else if(this.level.id===3)for(let b=1;b<e-1;b++)this.carve(b,b<12?17:7);let a=[],l=0;for(;a.length<3&&l++<200;){let b=3+Math.floor(t()*((e-7)/2+1))*2,w=3+Math.floor(t()*((e-7)/2+1))*2;Math.abs(b-n)+Math.abs(w-s)<12||a.some(([k,H])=>Math.abs(k-b)+Math.abs(H-w)<8)||a.push([b,w])}for(let[b,w]of a){let D={ci:b,cj:w,cells:[]};for(let k=-2;k<=2;k++)for(let H=-2;H<=2;H++)this.carve(b+H,w+k),D.cells.push([b+H,w+k]);for(let[k,H]of[[b-1,w-1],[b+1,w-1],[b-1,w+1],[b+1,w+1]]){let U=this.cellCenter(k,H);this.pillars.push({x:U.x,z:U.z,cellKey:`${k},${H}`}),this.pillarCells.add(`${k},${H}`)}this.rooms.push(D)}let c=this.level.zones?this.level.zones.map((b,w)=>({cn:b,id:this.level.prefix+w,en:this.level.prefix+"\u2013"+"ABC"[w]+" // 0"+(w+1)})):pv.map(b=>({...b}));for(let b=c.length-1;b>0;b--){let w=Math.floor(t()*(b+1));[c[b],c[w]]=[c[w],c[b]]}this.roomByCell=new Map,this.rooms.forEach((b,w)=>{b.theme=c[w%c.length].id,b.themeInfo=c[w%c.length];for(let[D,k]of b.cells)this.roomByCell.set(`${D},${k}`,b.theme)}),this.dist=this.bfs(this.start.i,this.start.j);let h=0,u=[];for(let b=1;b<e-1;b++)for(let w=1;w<e-1;w++){if(!this.isOpen(w,b))continue;let D=this.dist[this.idx(w,b)];D!==255&&(u.push([w,b,D]),D>h&&(h=D))}let d=u[0];for(let b of u)b[2]>d[2]&&(d=b);this.exit={i:d[0],j:d[1]},this.maxDist=h;let f=new Set([`${this.start.i},${this.start.j}`,`${this.exit.i},${this.exit.j}`]),g=(b,w,D)=>b[2]>=w&&b[2]<=D&&!this.pillarCells.has(`${b[0]},${b[1]}`)&&!f.has(`${b[0]},${b[1]}`),y=(b,w)=>{let D=Array.isArray(b)?b[0]:b.i,k=Array.isArray(b)?b[1]:b.j,H=Array.isArray(w)?w[0]:w.i,U=Array.isArray(w)?w[1]:w.j;return Math.hypot((D-H)*3.2,(k-U)*3.2)};this.fuses=[];for(let b of this.rooms){let w=null,D=b.cells.filter(([k,H])=>!this.isOpen(k,H)||this.pillarCells.has(`${k},${H}`)||f.has(`${k},${H}`)?!1:this.wallDirs(k,H).length>0).map(([k,H])=>({i:k,j:H,d:Math.abs(k-b.ci)+Math.abs(H-b.cj)})).sort((k,H)=>k.d-H.d||t()-.5);if(D.length&&(w=[D[0].i,D[0].j]),!w)for(let k=b.ci-2;k<=b.ci+2&&!w;k++)for(let H=b.cj-2;H<=b.cj+2&&!w;H++)!this.isOpen(k,H)||this.pillarCells.has(`${k},${H}`)||f.has(`${k},${H}`)||(w=[k,H]);if(!w){let k=u.find(H=>g(H,4,999))||u[Math.floor(t()*u.length)];w=[k[0],k[1]]}this.fuses.push({i:w[0],j:w[1]}),f.add(`${w[0]},${w[1]}`)}let x=[[.22,.48],[.4,.68],[.58,.9]],p=0;for(;this.fuses.length<3&&p<x.length;){let[b,w]=x[p++],D=null,k=-1/0;for(let H=0;H<260;H++){let U=u[Math.floor(t()*u.length)];if(!g(U,Math.floor(h*b),Math.ceil(h*w)))continue;let F=1/0;for(let tt of[...this.fuses,d])F=Math.min(F,y(U,tt));let V=F+t()*6;V>k&&(k=V,D=U)}D||(D=u.find(H=>g(H,4,999))||u[Math.floor(t()*u.length)]),this.fuses.push({i:D[0],j:D[1]}),f.add(`${D[0]},${D[1]}`)}this.batteries=[];for(let b=0;b<3;b++){let w=null,D=-1/0;for(let k=0;k<150;k++){let H=u[Math.floor(t()*u.length)];if(!g(H,5,Math.ceil(h*.8)))continue;let U=1/0;for(let V of[...this.fuses,...this.batteries])U=Math.min(U,y(H,V));let F=U+t()*8;F>D&&(D=F,w=H)}w&&(this.batteries.push({i:w[0],j:w[1]}),f.add(`${w[0]},${w[1]}`))}this.notes=[];for(let b=0;b<5;b++){let w=null,D=-1/0;for(let k=0;k<170;k++){let H=u[Math.floor(t()*u.length)];if(!g(H,3,Math.ceil(h*.92)))continue;let U=1/0;for(let V of[...this.fuses,...this.batteries,...this.notes])U=Math.min(U,y(H,V));let F=Math.min(U,24)+t()*10-(U<5?22:0);F>D&&(D=F,w=H)}w&&(this.notes.push({i:w[0],j:w[1]}),f.add(`${w[0]},${w[1]}`))}let M=(b,w,D,k,H,U=0)=>{for(let F=0;F<b;F++){let V=null,tt=-1/0;for(let nt=0;nt<190;nt++){let et=u[Math.floor(t()*u.length)];if(!g(et,w,D))continue;let it=1/0;for(let xt of[...this.fuses,...this.batteries,...this.notes,...this.bottles,...this.almonds,...this.tapes])it=Math.min(it,y(et,xt));if(it<U)continue;let ot=Math.min(it,26)*k+t()*8-(it<5?20:0);ot>tt&&(tt=ot,V=et)}V&&(H.push({i:V[0],j:V[1]}),f.add(`${V[0]},${V[1]}`))}};this.bottles=[],this.almonds=[],this.tapes=[],M(5,3,Math.ceil(h*.85),1,this.bottles,2.5),M(3,4,Math.ceil(h*.9),1,this.almonds,3.5),M(3,Math.max(6,Math.floor(h*.35)),Math.ceil(h*.96),1.15,this.tapes,4),this.lockers=[];for(let b=0;b<8;b++){let w=null,D=-1/0;for(let k=0;k<240;k++){let H=u[Math.floor(t()*u.length)];if(!g(H,3,Math.ceil(h*.92))||!this.wallDirs(H[0],H[1]).length)continue;let U=1/0;for(let tt of[...this.fuses,...this.batteries,...this.notes,...this.bottles,...this.almonds,...this.tapes,...this.lockers])U=Math.min(U,y(H,tt));let F=y(H,this.start),V=Math.min(U,22)+t()*8-(U<6?26:0)-(F<6?20:0);V>D&&(D=V,w=H)}w&&(this.lockers.push({i:w[0],j:w[1]}),f.add(`${w[0]},${w[1]}`))}let _=b=>{let w=`${b[0]},${b[1]}`;if(f.has(w))return!1;for(let D of[...this.fuses,...this.batteries])if(y(b,D)<12)return!1;for(let D of this.notes)if(y(b,D)<6)return!1;for(let D of[...this.bottles,...this.almonds,...this.tapes])if(y(b,D)<5)return!1;for(let D of this.lockers)if(y(b,D)<7)return!1;return!0},S=null,R=-1;for(let b of u){let w=b[2]/h;if(w<.32||w>.64)continue;let D=`${b[0]},${b[1]}`;if(this.pillarCells.has(D)||D===`${this.exit.i},${this.exit.j}`||!_(b))continue;let k=y(b,this.exit);if(k<18)continue;let H=k*.6+t()*10;H>R&&(R=H,S=b)}if(!S){let b=-1;for(let w of u){if(!_(w))continue;let D=y(w,this.exit);D>b&&(b=D,S=w)}}if(!S){let b=-1;for(let w of u){let D=y(w,this.exit);D>b&&(b=D,S=w)}}S||(S=u[u.length-1]),this.entitySpawn={i:S[0],j:S[1]};let E=new Set(f);E.add(`${this.entitySpawn.i},${this.entitySpawn.j}`),this.decorCells=u.filter(b=>!E.has(`${b[0]},${b[1]}`)&&!this.pillarCells.has(`${b[0]},${b[1]}`));let L=t();this.scheme=Sd||this.level.scheme||(L<.4?"fuses":L<.7?"generator":"valves");let O=t();this.entityVariant=O<.4?"smiler":O<.72?"mimic":"crawler"}bfs(t,e){let n=new Uint8Array(625).fill(255);if(this.isWall(t,e))return n;let s=new Int16Array(625*2),r=0,o=0;for(s[o++]=t,s[o++]=e,n[this.idx(t,e)]=0;r<o;){let a=s[r++],l=s[r++],c=n[this.idx(a,l)];for(let[h,u]of wn){let d=a+h,f=l+u;if(!this.isOpen(d,f))continue;let g=this.idx(d,f);n[g]===255&&(n[g]=c+1,s[o++]=d,s[o++]=f)}}return n}findPathPoints(t,e,n,s){if(this.isWall(t,e)||this.isWall(n,s))return[];if(t===n&&e===s)return[this.cellCenter(t,e)];let r=new Int32Array(625).fill(-1),o=[];o.push(t,e);let a=0,l=this.idx(t,e),c=this.idx(n,s);r[l]=l;let h=!1;for(;a<o.length;){let x=o[a++],p=o[a++];if(this.idx(x,p)===c){h=!0;break}for(let[M,_]of wn){let S=x+M,R=p+_;if(!this.isOpen(S,R))continue;let E=this.idx(S,R);r[E]===-1&&(r[E]=this.idx(x,p),o.push(S,R))}}if(!h)return[];let u=[],d=c,f=0;for(;d!==l&&f++<625;){let x=d%25,p=Math.floor(d/25);u.push(this.cellCenter(x,p)),d=r[d]}u.push(this.cellCenter(t,e)),u.reverse();let g=[],y=0;for(g.push(u[0]);y<u.length-1;){let x=y+1;for(let p=u.length-1;p>y+1;p--)if(this.lineOfSight(u[y].x,u[y].z,u[p].x,u[p].z)){x=p;break}g.push(u[x]),y=x}return g}findPathWorld(t,e){let n=this.worldToCell(t.x,t.z),s=this.worldToCell(e.x,e.z);return this.findPathPoints(n.i,n.j,s.i,s.j)}lineOfSight(t,e,n,s){let r=n-t,o=s-e,a=Math.hypot(r,o);if(a<.001)return!0;let l=Math.max(2,Math.ceil(a/.14)),c=1/l;for(let h=1;h<l;h++){let u=h*c,d=t+r*u,f=e+o*u,g=Math.floor(d/3.2),y=Math.floor(f/3.2);if(this.isWall(g,y))return!1}return!0}wallDirs(t,e){let n=[];for(let[s,r]of wn)this.isWall(t+s,e+r)&&n.push([s,r]);return n}}});function mv(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function gv(i){let t=i.id;if(Lc[t])return Lc[t];let e=document.createElement("canvas");e.width=512,e.height=160;let n=e.getContext("2d");n.fillStyle="#12130f",n.fillRect(0,0,512,160),n.strokeStyle="#c9a84c",n.lineWidth=8,n.strokeRect(10,10,492,140),n.fillStyle="rgba(255,255,255,0.04)";for(let r=0;r<26;r++)n.fillRect(Math.random()*512,Math.random()*160,30+Math.random()*60,2);n.fillStyle="#e8c25a",n.font='700 64px "Arial Black", "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i.en.split(" // ")[0],256,64),n.font='600 26px "Microsoft YaHei", monospace',n.fillStyle="rgba(232, 224, 196, 0.9)",n.fillText(`${i.cn} \xB7 ${i.en.split(" // ")[1]||""}`,256,120);let s=new sn(e);return s.colorSpace=le,s.anisotropy=4,Lc[t]=s,s}function xv(){let i=document.createElement("canvas");i.width=256,i.height=512;let t=i.getContext("2d");t.fillStyle="#e0b12a",t.fillRect(0,0,256,512),t.strokeStyle="#17130c",t.lineWidth=10,t.strokeRect(12,12,232,488),t.fillStyle="#17130c",t.beginPath(),t.moveTo(128,54),t.lineTo(196,168),t.lineTo(60,168),t.closePath(),t.fill(),t.fillStyle="#e0b12a",t.beginPath(),t.moveTo(128,88),t.lineTo(170,154),t.lineTo(86,154),t.closePath(),t.fill(),t.fillStyle="#17130c",t.fillRect(122,106,12,28),t.beginPath(),t.arc(128,146,7,0,Math.PI*2),t.fill(),t.textAlign="center",t.fillStyle="#17130c",t.font='900 58px Impact, "Arial Black", sans-serif',t.fillText("CAUTION",128,250),t.font='900 50px Impact, "Arial Black", sans-serif',t.fillText("WET",128,312),t.fillText("FLOOR",128,366),t.font='900 46px "Microsoft YaHei", sans-serif',t.fillText("\u5C0F\u5FC3\u5730\u6ED1",128,442),t.fillStyle="rgba(30,22,10,0.25)",t.fillRect(24,470,208,6);let e=new sn(i);return e.colorSpace=le,e.anisotropy=8,e}function yv(){let i=[],t=()=>{let o=document.createElement("canvas");o.width=16,o.height=16;let a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,16);return l.addColorStop(0,"#b7a05f"),l.addColorStop(.35,"#6d5c34"),l.addColorStop(1,"#16120b"),a.fillStyle=l,a.fillRect(0,0,16,16),o},e=o=>{let a=document.createElement("canvas");a.width=16,a.height=16;let l=a.getContext("2d");return l.fillStyle=o,l.fillRect(0,0,16,16),a},n=e("#e2c983"),s=e("#0b0906");i.push(t(),t(),n,s,t(),t());let r=new Os(i);return r.colorSpace=le,r.needsUpdate=!0,r}function vv(){let e=document.createElement("canvas");e.width=256,e.height=340;let n=e.getContext("2d");n.fillStyle="#d9cba6",n.fillRect(0,0,256,340);let s=(()=>{let o=9182;return()=>(o=o*1664525+1013904223>>>0,o/4294967296)})();for(let o=0;o<9;o++){let a=s()*256,l=s()*340,c=16+s()*46,h=n.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(120,96,52,0.16)"),h.addColorStop(1,"rgba(120,96,52,0)"),n.fillStyle=h,n.fillRect(a-c,l-c,c*2,c*2)}n.strokeStyle="rgba(70,52,26,0.12)",n.lineWidth=2,n.beginPath(),n.moveTo(0,340*.5),n.lineTo(256,340*.5+3),n.stroke(),n.strokeStyle="rgba(110, 92, 62, 0.32)",n.lineWidth=1;for(let o=54;o<314;o+=26)n.beginPath(),n.moveTo(22,o),n.lineTo(234,o),n.stroke();n.strokeStyle="rgba(38, 30, 20, 0.72)",n.lineWidth=2.2,n.lineCap="round";for(let o=46;o<306;o+=26){let a=28+s()*6,l=226-s()*34;for(;a<l;){let c=8+s()*26;n.beginPath(),n.moveTo(a,o-3+s()*5),n.quadraticCurveTo(a+c*.5,o-8+s()*10,a+c,o-2+s()*5),n.stroke(),a+=c+5+s()*7}}let r=new sn(e);return r.colorSpace=le,r.anisotropy=4,r.needsUpdate=!0,r}var Ui,n1,Lc,ha,Td=we(()=>{gn();_d();wd();is();Pc();di();Ui=25*3.2,n1=new N(0,1,0);Lc={};ha=class{constructor(t,e,n){this.scene=t,this.assets=e,this.renderer=n,this.root=null,this.maze=null,this.maxPoolLights=9,this.activeLights=9,this.fixtures=[],this.poolLights=[],this.items=[],this.notes=[],this.lockers=[],this.themedRooms=[],this.themedReserved=new Set,this.boxColliders=[],this.circleColliders=[],this.monitorMats=[],this.extraMaterials=[],this.tasks=[],this.scheme="fuses",this.surgeTimer=0,this.lightTimer=0,this.exit=null,this.dust=null,this.titleView=null,this.fusesInstalled=0,this.clock=0,this.pressure=0,this.reducedFx=!1,this.noteTex=vv(),this._lightBase=new gt(zn.lightWarm),this._lightTmp=new gt,this._initMaterials(),this.originalMats=this.mats,this.surfaces=new Map,this._initPoolLights()}_initMaterials(){let t=this.assets;t.carpet.map.repeat.set(25,25),t.carpet.bumpMap.repeat.set(25,25),t.carpet.roughnessMap.repeat.set(25,25),t.ceiling.map.repeat.set(25,25),t.ceiling.bumpMap.repeat.set(25,25);let e={};e.walls=t.walls.map(n=>new Tt({map:n.map,bumpMap:n.bumpMap,bumpScale:.95,roughnessMap:n.roughnessMap,roughness:1,metalness:0})),e.floor=new Tt({map:t.carpet.map,bumpMap:t.carpet.bumpMap,bumpScale:1.15,roughnessMap:t.carpet.roughnessMap,roughness:1,metalness:0}),e.ceiling=new Tt({map:t.ceiling.map,bumpMap:t.ceiling.bumpMap,bumpScale:.9,roughness:.93,metalness:0}),e.baseboard=new Tt({color:4732961,roughness:.58,metalness:.04}),e.fixtureFrame=new Tt({color:6446156,roughness:.5,metalness:.4}),e.fixturePanel=new Oe({map:t.lightPanel,color:16777215}),e.contact=new Oe({color:0,alphaMap:t.contact,transparent:!0,opacity:.68,depthWrite:!1,side:xn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),e.metalDark=new Tt({color:2895145,roughness:.46,metalness:.72}),e.metalRusty=new Tt({color:5523770,roughness:.62,metalness:.5}),e.wood=new Tt({map:t.wood,roughness:.74,metalness:0}),e.woodDark=new Tt({color:3811866,roughness:.8,metalness:0}),e.cardboard=t.cardboard.map(n=>new Tt({map:n,roughness:.92,metalness:0})),e.chairFabric=new Tt({color:4012593,roughness:.95,metalness:0}),e.chairPlastic=new Tt({color:2763045,roughness:.55,metalness:.1}),e.signYellow=new Tt({map:xv(),roughness:.5,metalness:.05}),e.signYellowPlain=new Tt({color:14199848,roughness:.52,metalness:.05}),e.paper=new Tt({color:13945517,roughness:.92,side:xn}),e.puddle=new Tt({color:855048,roughness:.055,metalness:.72,transparent:!0,opacity:.78,alphaMap:t.puddleAlpha,envMap:yv(),envMapIntensity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e.puddleAlpha=t.puddleAlpha,e.door=new Tt({map:t.door.map,roughness:.56,metalness:.35}),e.doorFrame=new Tt({color:3158316,roughness:.48,metalness:.65}),e.pushBar=new Tt({color:9211270,roughness:.35,metalness:.85}),e.exitSign=new Oe({map:t.exitSign,color:new gt(3.4,3.2,3.2)}),e.exitHousing=new Tt({color:1841944,roughness:.5,metalness:.5}),e.socketBase=new Tt({color:1381394,roughness:.5,metalness:.4}),e.fuseBox=new Tt({color:6185039,roughness:.55,metalness:.45}),e.fuseCeramic=new Tt({color:3614491,roughness:.34,metalness:.08}),e.fuseBrass=new Tt({color:13081160,roughness:.28,metalness:.9}),e.fuseBand=new Tt({color:14263610,roughness:.5,metalness:.1,emissive:6965778,emissiveIntensity:.8}),e.battery=new Tt({map:t.battery,roughness:.42,metalness:.35}),e.copper=new Tt({color:13214314,roughness:.3,metalness:.88}),e.canBody=new Tt({color:10115628,roughness:.34,metalness:.72}),e.canBand=new Tt({color:14207140,roughness:.5,metalness:.15}),e.almondCarton=new Tt({color:14275522,roughness:.78,metalness:.02}),e.almondBand=new Tt({color:4026250,roughness:.6,metalness:.08,emissive:1454141,emissiveIntensity:.45}),e.tapeBody=new Tt({color:1776152,roughness:.55,metalness:.18}),e.tapeLabel=new Tt({color:13616034,roughness:.82,metalness:0,emissive:3812888,emissiveIntensity:.45}),e.lockerBody=new Tt({color:4016708,roughness:.56,metalness:.52}),e.lockerDark=new Tt({color:1844e3,roughness:.6,metalness:.45}),e.lockerDoor=new Tt({color:4938322,roughness:.5,metalness:.55}),e.poolTile=new Tt({color:5085862,roughness:.16,metalness:.32,transparent:!0,opacity:.92}),e.poolEdge=new Tt({color:13222830,roughness:.62,metalness:.04}),e.hazardStrip=new Tt({color:11964710,roughness:.62,metalness:.12}),e.crtBase=new Oe({map:t.crt,color:new gt(1.15,1.35,1.2)}),e.generator=new Tt({color:4865316,roughness:.72,metalness:.32}),e.generatorDark=new Tt({color:1512719,roughness:.58,metalness:.45}),e.hazard=new Tt({color:12752171,roughness:.62,metalness:.1}),e.valveRed=new Tt({color:9316888,roughness:.52,metalness:.45}),e.valveSteel=new Tt({color:7038037,roughness:.44,metalness:.7}),this.mats=e}_initPoolLights(){for(let t=0;t<this.maxPoolLights;t++){let e=new es(zn.lightWarm,0,12.5,2);e.position.set(0,-10,0),this.poolLights.push(e)}}build(t,e=0){this.dispose(),this.maze=new ca(t,e),this.level=this.maze.level;let n=this.level;n.id&&!this.surfaces.has(n.id)&&this.surfaces.set(n.id,bd(n.id)),this.mats={...this.originalMats,...this.surfaces.get(n.id)},this.scene.fog.color.setHex(n.fog??zn.fog),this.scene.background.copy(this.scene.fog.color),this.scene.fog.density=n.density??.04,this._lightBase.setHex(n.lamp??zn.lightWarm),this.eventActive=!1,this.eventWeight=0,this.animateScenery=null,this.root=new Qt,this.root.name="level"+n.id,this.scene.add(this.root),this.fixtures=[],this.items=[],this.notes=[],this.lockers=[],this.themedRooms=[],this.themedReserved=new Set,this.tasks=[],this.scheme=this.maze.scheme||"fuses",this.boxColliders=[],this.circleColliders=[],this.monitorMats=[],this.extraMaterials=[],this.occupiedCells=new Set,this.surgeTimer=0,this.blackout=!1,this.blackoutFactor=0,this.fusesInstalled=0,this.exit=null,this.lightTimer=0,this.pressure=0,this._buildShell(),this._buildContactAndBaseboards(),this._buildPillars(),this._buildThemedRooms(),this._buildFixtures();for(let d of this.poolLights)d.intensity=0,d.position.set(0,-10,0),this.root.add(d);n.id&&(this.animateScenery=Md(this)),this._buildProps(),this._buildLockers(),this._buildPickups(),this._buildNotes(),this._buildExit(),n.id||this._buildDecals(),n.id!==2&&this._buildPuddles(),this._buildDust();let s=this.maze,r=this.occupiedCells||new Set,o=new Set;for(let d of this.items)o.add(d.cellKey);o.add(`${s.start.i},${s.start.j}`),o.add(`${s.exit.i},${s.exit.j}`);let a=null,l=-1/0;for(let d=1;d<24;d++)for(let f=1;f<24;f++){if(!s.isOpen(f,d))continue;let g=`${f},${d}`;if(!(r.has(g)||s.pillarCells.has(g)||o.has(g)))for(let[y,x]of wn){if(!s.isOpen(f+y,d+x))continue;let p=1,M=0,_=this._fixtureMap.get(g),S=!!(_&&_.alive&&!_.flicker);for(let O=1;O<=6;O++){let b=f+y*O,w=d+x*O;if(!s.isOpen(b,w))break;O>=2&&(p++,r.has(`${b},${w}`)&&(p-=.6));let D=this._fixtureMap.get(`${b},${w}`);D&&D.alive&&M++}let R=s.cellCenter(f,d),E=Math.hypot(R.x-s.cellCenter(s.start.i,s.start.j).x,R.z-s.cellCenter(s.start.i,s.start.j).z)*.015,L=p-E+(S?2.6:-.5)+Math.min(M,4)*.45;L>l&&(l=L,a={i:f,j:d,dx:y,dz:x})}}if(n.id&&s.rooms.length){let d=s.rooms[0],f=s.cellCenter(d.ci,d.cj);this.titleView={x:f.x+1.24,z:f.z+6.12,yaw:-.09}}else if(a){let d=s.cellCenter(a.i,a.j);this.titleView={x:d.x-a.dx*.95,z:d.z-a.dz*.95,yaw:Math.atan2(-a.dx,-a.dz)}}else{let d=s.cellCenter(s.start.i,s.start.j);this.titleView={x:d.x,z:d.z,yaw:Math.atan2(0,1)}}let c=s.cellCenter(s.start.i,s.start.j),h=[0,-1],u=-1;for(let[d,f]of wn){let g=0;for(let y=1;y<=6&&s.isOpen(s.start.i+d*y,s.start.j+f*y);y++)g++;g>u&&(u=g,h=[d,f])}return this.spawnView={x:c.x,z:c.z,yaw:Math.atan2(-h[0],-h[1])},this.maze}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&t.dispose(),(t.isMesh||t.isPoints||t.isLine)&&t.geometry&&!t.isSprite&&t.geometry.dispose()}));for(let t of this.extraMaterials)t.dispose();this.extraMaterials=[],this.root=null,this.dust=null,this.haloMesh=null,this.exit=null,this.items=[],this.notes=[],this.lockers=[],this.themedRooms=[],this.tasks=[],this.fixtures=[]}_buildShell(){let t=this.maze,e=t.rng,n=[[],[],[]];for(let l=0;l<25;l++)for(let c=0;c<25;c++){if(!t.isWall(c,l))continue;let h;if(c%2===0&&l%2===0)h=e()<.35?1:2;else{let f=e();h=f<.56?0:f<.9?1:2}let u=t.cellCenter(c,l),d=new Mt(3.2,3,3.2);d.translate(u.x,3*.5,u.z),n[h].push(d)}n.forEach((l,c)=>{if(!l.length)return;let h=vd(l,!1);l.forEach(d=>d.dispose());let u=new J(h,this.mats.walls[c]);u.castShadow=!0,u.receiveShadow=!0,this.root.add(u)});let s=new Ee(Ui,Ui,1,1);s.rotateX(-Math.PI/2);let r=new J(s,this.mats.floor);r.position.set(Ui/2,0,Ui/2),r.receiveShadow=!0,this.root.add(r);let o=new Ee(Ui,Ui,1,1);o.rotateX(Math.PI/2);let a=new J(o,this.mats.ceiling);a.position.set(Ui/2,3,Ui/2),a.receiveShadow=!0,this.root.add(a)}_buildContactAndBaseboards(){let t=this.maze,e=[],n=[],s=[],r=[],o=0,a=.012;for(let f=0;f<25;f++)for(let g=0;g<25;g++){if(!t.isOpen(g,f))continue;let y=t.cellCenter(g,f);for(let[x,p]of wn){if(!t.isWall(g+x,f+p))continue;let M=-p,_=x,S=3.2*.5,R=y.x+x*S,E=y.z+p*S,L=.82,O=R-M*S,b=E-_*S,w=R+M*S,D=E+_*S,k=w+x*L,H=D+p*L,U=O+x*L,F=b+p*L;e.push(O,a,b,w,a,D,k,a,H,U,a,F),n.push(0,1,1,1,1,0,0,0),s.push(o,o+1,o+2,o,o+2,o+3),o+=4,r.push({x:R+x*.019,z:E+p*.019,rotY:Math.abs(x)>0?Math.PI/2:0})}}let l=new Fe;l.setAttribute("position",new ce(e,3)),l.setAttribute("uv",new ce(n,2)),l.setIndex(s),l.computeVertexNormals();let c=new J(l,this.mats.contact);c.renderOrder=1,c.frustumCulled=!1,this.root.add(c);let h=new Mt(3.2,.15,.038),u=new ui(h,this.mats.baseboard,r.length),d=new Re;r.forEach((f,g)=>{d.position.set(f.x,.075,f.z),d.rotation.set(0,f.rotY,0),d.updateMatrix(),u.setMatrixAt(g,d.matrix)}),u.instanceMatrix.needsUpdate=!0,u.receiveShadow=!0,u.frustumCulled=!1,this.root.add(u)}_buildPillars(){let t=this.maze;for(let e of t.pillars){let n=new Mt(.46,3,.46),s=n.attributes.uv;for(let l=0;l<s.count;l++)s.setXY(l,.25+s.getX(l)*.16,s.getY(l));s.needsUpdate=!0;let r=new J(n,this.mats.walls[1]);r.position.set(e.x,3/2,e.z),r.castShadow=!0,r.receiveShadow=!0,this.root.add(r);let o=new J(new Mt(.54,.18,.54),this.mats.baseboard);o.position.set(e.x,.09,e.z),o.receiveShadow=!0,this.root.add(o);let a=new J(new Mt(.56,.12,.56),this.mats.baseboard);a.position.set(e.x,3-.06,e.z),this.root.add(a),this.circleColliders.push({x:e.x,z:e.z,r:.4})}}_placePropGroup(t,e,n,s){if(t.group.position.set(e,0,n),t.group.rotation.y=s,this.root.add(t.group),t.solid!==!1){let r=Math.abs(Math.cos(s)),o=Math.abs(Math.sin(s)),a=(r*t.w+o*t.d)*.5,l=(o*t.w+r*t.d)*.5;this.boxColliders.push({minX:e-a,maxX:e+a,minZ:n-l,maxZ:n+l})}}_buildThemedRooms(){let t=this.maze,e=t.rng;if(!t.rooms||!t.rooms.length)return;let n={office:{color:1451055,roughness:.86,metalness:.04,opacity:.62},pool:{color:1790817,roughness:.2,metalness:.35,opacity:.78},storage:{color:3025441,roughness:.94,metalness:0,opacity:.55}};for(let s of t.rooms){let r=s.theme||"office",o=s.themeInfo||{id:r,cn:r,en:r.toUpperCase()},a=t.cellCenter(s.ci,s.cj),l=3.2*5-.14;for(let[c,h]of s.cells)this.themedReserved.add(`${c},${h}`);this.level.id||this._buildYellowRoom(r,a,l,n,e),this._placeRoomSign(s,o,r,a)}}_buildYellowRoom(t,e,n,s,r){let o=s[t]||s.office,a=new Tt({color:o.color,roughness:o.roughness,metalness:o.metalness,transparent:!0,opacity:o.opacity,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.extraMaterials.push(a);let l=new J(new Ee(n,n),a);if(l.rotation.x=-Math.PI/2,l.position.set(e.x,.0135,e.z),l.receiveShadow=!0,this.root.add(l),t==="office"){this._placePropGroup(this._makeDesk(r),e.x-5.55,e.z-1.9,Math.PI/2),this._placePropGroup(this._makeDesk(r),e.x+5.55,e.z+1.7,-Math.PI/2),this._placePropGroup(this._makeChair(r),e.x-4.45,e.z-1.9,Math.PI/2+.2),this._placePropGroup(this._makeChair(r),e.x+4.45,e.z+1.7,-Math.PI/2-.15);for(let[c,h,u]of[[-2.1,-5.75,0],[2.1,-5.75,0]]){let d=new Qt,f=new J(new Mt(1.05,1.42,.46),this.mats.metalRusty);f.position.y=.71,f.castShadow=!0,d.add(f);for(let g=0;g<3;g++){let y=new J(new Mt(.92,.38,.03),this.mats.metalDark);y.position.set(0,.28+g*.44,.24),d.add(y);let x=new J(new Mt(.2,.03,.03),this.mats.pushBar);x.position.set(0,.28+g*.44,.27),d.add(x)}this.root.add(d),d.position.set(e.x+c,0,e.z+h),d.rotation.y=u,this.boxColliders.push({minX:e.x+c-.56,maxX:e.x+c+.56,minZ:e.z+h-.27,maxZ:e.z+h+.27})}}else if(t==="pool"){let c=3.2*3-.5,h=new J(new Ee(c,c),this.mats.poolTile);h.rotation.x=-Math.PI/2,h.position.set(e.x,.016,e.z),h.receiveShadow=!0,this.root.add(h);for(let[d,f,g,y]of[[c+.42,.36,0,-c/2-.12],[c+.42,.36,0,c/2+.12],[.36,c+.1,-c/2-.12,0],[.36,c+.1,c/2+.12,0]]){let x=new J(new Mt(d,.028,f),this.mats.poolEdge);x.position.set(e.x+g,.016,e.z+y),x.receiveShadow=!0,this.root.add(x)}let u=new Qt;for(let d of[-.24,.24]){let f=new J(new he(.028,.028,1.05,10),this.mats.pushBar);f.position.set(d,.52,0),f.castShadow=!0,u.add(f);let g=new J(new Fs(.16,.028,8,12,Math.PI/2),this.mats.pushBar);g.position.set(d,1.04,.16),g.rotation.y=Math.PI/2,u.add(g)}u.position.set(e.x+c/2-.2,0,e.z+1.9),this.root.add(u);for(let d of[-1,1]){let f=new J(new Mt(2.5,.42,.55),this.mats.wood);f.position.set(e.x-5.7,.21,e.z+d*2.1),f.castShadow=!0,this.root.add(f),this.boxColliders.push({minX:e.x-6.95,maxX:e.x-4.45,minZ:e.z+d*2.1-.3,maxZ:e.z+d*2.1+.3})}}else{this._placePropGroup(this._makeShelf(r),e.x-5.85,e.z-2.6,Math.PI/2),this._placePropGroup(this._makeShelf(r),e.x-5.85,e.z+2.6,Math.PI/2),this._placePropGroup(this._makeShelf(r),e.x+5.85,e.z-.2,-Math.PI/2),this._placePropGroup(this._makeBoxStack(r),e.x+4.7,e.z+4.9,Math.PI*.5),this._placePropGroup(this._makeBoxStack(r),e.x-4.4,e.z-5,Math.PI*.1);for(let c=0;c<4;c++){let h=new J(new Ee(3.4,.16),this.mats.hazardStrip);h.rotation.x=-Math.PI/2,h.position.set(e.x,.018,e.z-4.4+c*2.9),h.rotation.z=.16,this.root.add(h)}}}_placeRoomSign(t,e,n,s){let r=this.maze,o=r.rng,a=[];for(let[l,c]of t.cells)for(let[h,u]of r.wallDirs(l,c)){let d=Math.abs(l-t.ci)+Math.abs(c-t.cj);a.push({ci:l,cj:c,dx:h,dz:u,dRoom:d})}a.sort((l,c)=>c.dRoom-l.dRoom||o()-.5);for(let l of a){let c=r.cellCenter(l.ci,l.cj),h=c.x+l.dx*(3.2*.5-.035),u=c.z+l.dz*(3.2*.5-.035);if(Math.hypot(h-s.x,u-s.z)<1.3)continue;let f=new Oe({map:gv(e),color:new gt(1.25,1.16,.95),toneMapped:!1});this.extraMaterials.push(f);let g=new J(new Ee(1.9,.6),f);g.position.set(h,2.52,u),g.rotation.y=Math.atan2(-l.dx,-l.dz),this.root.add(g);let y=new es(16768160,.8,4.2,2);y.position.set(h-l.dx*.45,2.45,u-l.dz*.45),this.root.add(y);break}this.themedRooms.push({theme:n,info:e,x:s.x,z:s.z,ci:t.ci,cj:t.cj})}_buildFixtures(){let t=this.maze,e=t.rng,n=new Set;for(let p of t.rooms)for(let[M,_]of p.cells)n.add(`${M},${_}`);let s=new Set;s.add(`${t.start.i},${t.start.j}`),s.add(`${t.exit.i},${t.exit.j}`);for(let p of t.fuses)s.add(`${p.i},${p.j}`);for(let p of t.batteries)s.add(`${p.i},${p.j}`);let r=[];for(let p=1;p<24;p++)for(let M=1;M<24;M++){if(!t.isOpen(M,p))continue;let _=`${M},${p}`;if(t.pillarCells.has(_))continue;let S=n.has(_),R=s.has(_),E=S||(M+p)%2===0;if(!R&&!E||!R&&!S&&e()<.06)continue;let L=t.cellCenter(M,p),O=e()>.13,b=O&&e()<.3;R&&(O=!0,b=e()<.14),_===`${t.start.i},${t.start.j}`&&(O=!0,b=!1);let w=t.roomByCell?t.roomByCell.get(_):null,D;if(this.level.tint)D=this.level.tint;else if(w==="office")D=[.8,.93,1.08];else if(w==="pool")D=[.62,.96,1.16];else if(w==="storage")D=[1.03,.82,.58];else{let k=e();D=k<.16?[.86,.95,1.05]:k<.42?[.97,.9,.76]:[1,1,1]}r.push({i:M,j:p,x:L.x,z:L.z,alive:O,flicker:b,isSpecial:R,isRoom:S,tint:D,factor:O?1:.025,burstUntil:0,nextBurst:1+e()*8,seed:e()*100})}this.fixtures=r,this._fixtureMap=new Map;for(let p of r)this._fixtureMap.set(`${p.i},${p.j}`,p);let o=new Mt(1.36,.075,.72),a=new ui(o,this.mats.fixtureFrame,r.length),l=new Re;r.forEach((p,M)=>{l.position.set(p.x,3-.04,p.z),l.rotation.set(0,0,0),l.updateMatrix(),a.setMatrixAt(M,l.matrix)}),a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,this.root.add(a);let c=new Ee(1.18,.54);c.rotateX(Math.PI/2);let h=new ui(c,this.mats.fixturePanel,r.length);r.forEach((p,M)=>{l.position.set(p.x,3-.082,p.z),l.rotation.set(0,0,0),l.updateMatrix(),h.setMatrixAt(M,l.matrix)}),h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,this.panelMesh=h;let u=new gt(1,1,1),d=new gt;r.forEach((p,M)=>{let _=p.alive?1:.03;d.setRGB(4*_*p.tint[0],3.62*_*p.tint[1],2.72*_*p.tint[2]),h.setColorAt(M,d)}),h.instanceColor.needsUpdate=!0,this.root.add(h),this._panelTmpColor=u;let f=new Ee(2.85,1.95);f.rotateX(Math.PI/2);let g=new Oe({map:this.assets.glow,color:16777215,transparent:!0,opacity:.55,blending:fn,depthWrite:!1,side:xn});this.extraMaterials.push(g);let y=new ui(f,g,r.length);r.forEach((p,M)=>{l.position.set(p.x,3-.073,p.z),l.rotation.set(0,0,0),l.updateMatrix(),y.setMatrixAt(M,l.matrix)}),y.instanceMatrix.needsUpdate=!0,y.frustumCulled=!1;let x=new gt;r.forEach((p,M)=>{let _=p.alive?1:0;x.setRGB(.72*_*p.tint[0],.58*_*p.tint[1],.34*_*p.tint[2]),y.setColorAt(M,x)}),y.instanceColor.needsUpdate=!0,this.haloMesh=y,this.root.add(y)}_updateFixtureLights(t,e,n,s,r){let o=this.surgeTimer>0;o&&(this.surgeTimer=Math.max(0,this.surgeTimer-t));let a=1;o&&(a=this.reducedFx?.76+.24*(.5+.5*Math.sin(e*21)):.45+.55*(.5+.5*Math.sin(e*53+Math.sin(e*17)*2)));let l=this.reducedFx?.5:1;this.blackoutFactor=Et(this.blackoutFactor||0,this.blackout?1:0,5,t);let c=this.blackoutFactor,h=this.level.id===1?this.eventWeight:0,u=this.level.id===3?.56:this.level.id===2?.72:1,d=this._panelTmpColor;this._haloTmp||(this._haloTmp=new gt);let f=this._haloTmp;for(let y=0;y<this.fixtures.length;y++){let x=this.fixtures[y],p=1;if(!x.alive)p=0;else{if(x.flicker&&(e>x.nextBurst&&(x.burstUntil=e+.08+Math.random()*.45,x.nextBurst=e+1.4+Math.random()*1.2),e<x.burstUntil&&(p=Math.sin(e*71+x.seed*13)*Math.sin(e*43+x.seed*7)>.05?1.15:this.reducedFx?.58:Math.sin(e*137+x.seed)>0?.08:.4)),s){let _=x.x-s.x,S=x.z-s.z,R=_*_+S*S,E=r&&R<64,L=!r&&R<34;if(E||L){let O=Math.sin(e*31+x.seed*11)*Math.sin(e*57+x.seed),b=E?1:.55;O>.25?p*=1-(1-(.22+.24*l))*b:p*=1-.08*b,x.burstUntil=Math.max(x.burstUntil,e+.08)}}o&&(p*=a),x.isSpecial||(p*=1-.16*this.pressure,p*=1-.95*c),p*=.965+.035*Math.sin(e*1.7+x.seed)}x.factor=Et(x.factor,p,28,t);let M=x.alive?x.factor:.03;d.setRGB(3.65*M*x.tint[0],3.28*M*x.tint[1],2.42*M*x.tint[2]),h>0&&d.setRGB(d.r*(1+h),d.g*(1-h*.93),d.b*(1-h*.96)),this.panelMesh.setColorAt(y,d),this.haloMesh&&(f.setRGB(.72*M*x.tint[0],.58*M*x.tint[1],.34*M*x.tint[2]),this.haloMesh.setColorAt(y,f))}if(this.panelMesh.instanceColor.needsUpdate=!0,this.haloMesh&&this.haloMesh.instanceColor&&(this.haloMesh.instanceColor.needsUpdate=!0),this.lightTimer-=t,this.lightTimer<=0){this.lightTimer=.16;let y=17.5*17.5,x=[];for(let p of this.fixtures){if(!p.alive)continue;let M=p.x-n.x,_=p.z-n.z,S=M*M+_*_;S<y&&x.push({f:p,d2:S})}x.sort((p,M)=>p.d2-M.d2),this._lightAssign=x.slice(0,this.maxPoolLights).map(p=>p.f)}let g=this._lightAssign||[];for(let y=0;y<this.poolLights.length;y++){let x=this.poolLights[y],p=y<this.activeLights?g[y]:null;p?(x.position.set(p.x,3-.42,p.z),x.color.copy(this._lightBase).multiply(this._lightTmp.setRGB(p.tint[0],p.tint[1],p.tint[2])),h>0&&x.color.setRGB(x.color.r*(1+h*.55),x.color.g*(1-h*.89),x.color.b*(1-h*.96)),x.intensity=Et(x.intensity,27*u*p.factor*(o?a:1),14,t)):x.intensity=Et(x.intensity,0,14,t)}}flickerSurge(t=1.2){this.surgeTimer=Math.max(this.surgeTimer,t)}setBlackout(t){this.blackout=!!t}_buildProps(){let t=this.maze,e=t.rng,n=t.decorCells.slice();for(let l=n.length-1;l>0;l--){let c=Math.floor(e()*(l+1));[n[l],n[c]]=[n[c],n[l]]}let s=new Set,r=0,o=this.level.props||["boxes","boxes","desk","desk","shelf","chair","chair","wetfloor","papers","boxes","bucket","papers","chair"],a=0;for(let l of n){if(r>=(this.level.id===2?9:36))break;let c=`${l[0]},${l[1]}`;if(s.has(c)||this.themedReserved&&this.themedReserved.has(c))continue;let h=t.wallDirs(l[0],l[1]);if(!h.length)continue;let[u,d]=h[Math.floor(e()*h.length)],f=o[(a+Math.floor(e()*3))%o.length];a++;let g;if(f==="boxes"?g=this._makeBoxStack(e):f==="desk"?g=this._makeDesk(e):f==="shelf"?g=this._makeShelf(e):f==="chair"?g=this._makeChair(e):f==="papers"?g=this._makePaperScatter(e):f==="bucket"?g=this._makeBucket(e):g=this._makeWetFloor(),r===0&&l[0]===t.start.i&&l[1]===t.start.j)continue;let y=t.cellCenter(l[0],l[1]),x=g.d,p=3.2*.5-x*.5-.07+(g.offJitter?(e()-.5)*g.offJitter:0),M=y.x+u*p+(g.noWall?(e()-.5)*1.1:0),_=y.z+d*p+(g.noWall?(e()-.5)*1.1:0),S=f==="papers"||f==="wetfloor"?0:f==="boxes"?(e()-.5)*.24:(e()-.5)*.1,R=Math.atan2(-u,-d)+S;if(g.group.position.set(M,0,_),g.group.rotation.y=R,this.root.add(g.group),g.solid!==!1){let E=Math.abs(Math.cos(R)),L=Math.abs(Math.sin(R)),O=(E*g.w+L*g.d)*.5,b=(L*g.w+E*g.d)*.5;this.boxColliders.push({minX:M-O,maxX:M+O,minZ:_-b,maxZ:_+b})}s.add(c),r++}this.occupiedCells=s}_buildLockers(){let t=this.maze,e=t.rng;if(!t.lockers||!t.lockers.length)return;let n=1.04,s=2.02,r=.64;t.lockers.forEach((o,a)=>{let l=t.cellCenter(o.i,o.j),c=t.wallDirs(o.i,o.j);if(!c.length)return;let[h,u]=c[Math.floor(e()*c.length)],d=Math.atan2(-h,-u),f=3.2*.5-r*.5-.02,g=l.x+h*f,y=l.z+u*f,x=new Qt;x.position.set(g,0,y),x.rotation.y=d,this.root.add(x);let p=new J(new Mt(n,s,.045),this.mats.lockerDark);p.position.set(0,s/2,-r/2+.022),p.castShadow=!0,x.add(p);for(let V of[-1,1]){let tt=new J(new Mt(.045,s,r),this.mats.lockerBody);tt.position.set(V*(n/2-.022),s/2,0),tt.castShadow=!0,x.add(tt)}let M=new J(new Mt(n,.05,r),this.mats.lockerBody);M.position.set(0,s-.025,0),M.castShadow=!0,x.add(M);let _=new J(new Mt(n,.08,r),this.mats.lockerDark);_.position.set(0,.04,0),x.add(_);for(let V of[.62,1.38]){let tt=new J(new Mt(n-.09,.025,r-.08),this.mats.lockerDark);tt.position.set(0,V,-.02),x.add(tt)}let S=new Qt;S.position.set(-n/2+.03,s/2,r/2+.012);let R=new J(new Mt(n-.075,s-.08,.035),this.mats.lockerDoor);R.position.x=(n-.075)/2,R.castShadow=!0,S.add(R);for(let V=0;V<4;V++){let tt=new J(new Mt(.5,.035,.016),this.mats.lockerDark);tt.position.set((n-.075)/2,.6+V*.075,.022),S.add(tt)}let E=new J(new Mt(.035,.24,.05),this.mats.pushBar);E.position.set(n-.16,0,.04),S.add(E),x.add(S);let L=new mn({map:this.assets.glow,color:new gt(.42,.62,.48),transparent:!0,opacity:.3,blending:fn,depthWrite:!1});this.extraMaterials.push(L);let O=new bn(L);O.scale.setScalar(.55),O.position.set(0,s+.1,.06),x.add(O),x.updateMatrixWorld(!0);let b=-h,w=-u,D=new N(0,1.25,r/2+.38).applyMatrix4(x.matrixWorld),k=Math.abs(Math.cos(d)),H=Math.abs(Math.sin(d)),U=(k*n+H*r)*.5,F=(H*n+k*r)*.5;this.boxColliders.push({minX:g-U,maxX:g+U,minZ:y-F,maxZ:y+F}),this.lockers.push({id:a,x:g,z:y,yaw:d,dx:h,dz:u,frontX:b,frontZ:w,hideYaw:Math.atan2(h,u),interactPos:D,mesh:x,door:S,glowMat:L,occupied:!1,doorAngle:0,cellKey:`${o.i},${o.j}`})})}_makeBox(t,e,n,s,r){let o=this.mats.cardboard[r%this.mats.cardboard.length],a=new J(new Mt(e,n,s),o);return a.castShadow=!0,a.receiveShadow=!0,a}_makeBoxStack(t){let e=new Qt,n=.66+t()*.14,s=.5+t()*.1,r=.42+t()*.12,o=this._makeBox(t,n,r,s,Math.floor(t()*2));if(o.position.y=r/2,o.rotation.y=(t()-.5)*.2,e.add(o),t()<.85){let a=n*(.66+t()*.12),l=s*(.72+t()*.12),c=.3+t()*.1,h=this._makeBox(t,a,c,l,Math.floor(t()*2));h.position.set((t()-.5)*.14,r+c/2,(t()-.5)*.08),h.rotation.y=(t()-.5)*.35,e.add(h)}if(t()<.32){let a=.3+t()*.14,l=.22+t()*.08,c=.28+t()*.1,h=this._makeBox(t,a,l,c,Math.floor(t()*2));h.position.set((t()<.5?-1:1)*(.34+t()*.1),l/2+.015,(t()-.5)*.16),h.rotation.set((t()-.5)*.25,t()*Math.PI,(t()-.5)*.3),e.add(h)}return{group:e,w:.94,d:s+.12}}_makePaperScatter(t){let e=new Qt,n=4+Math.floor(t()*4),s=new Ee(.21,.29);for(let r=0;r<n;r++){let o=new J(s,this.mats.paper);o.rotation.x=-Math.PI/2,o.rotation.z=t()*Math.PI*2,o.position.set((t()-.5)*.9,.006+r*.0012,(t()-.5)*.8),o.receiveShadow=!0,e.add(o)}return{group:e,w:1,d:.9,solid:!1,noWall:!0,offJitter:0}}_makeBucket(t){let e=new Qt,n=new J(new he(.15,.12,.26,14,1,!0),this.mats.metalRusty);n.position.y=.13,n.castShadow=!0,e.add(n);let s=new J(new he(.12,.12,.02,14),this.mats.metalRusty);s.position.y=.01,e.add(s);let r=new J(new Ko(.13,14),this.mats.chairPlastic);r.rotation.x=-Math.PI/2,r.position.y=.18,e.add(r);let o=new J(new he(.016,.02,1.25,8),this.mats.woodDark);return o.position.set(.04+t()*.04,.62,.02),o.rotation.z=(t()-.5)*.28,o.rotation.x=(t()-.5)*.22,o.castShadow=!0,e.add(o),{group:e,w:.44,d:.44}}_makeDesk(t){let e=new Qt,n=new J(new Mt(1.42,.05,.68),this.mats.wood);n.position.y=.735,n.castShadow=!0,n.receiveShadow=!0,e.add(n);let s=new J(new Mt(.36,.62,.58),this.mats.woodDark);s.position.set(.46,.4,0),s.castShadow=!0,e.add(s);for(let u of[.46,.46])for(let d of[.3,.49]){let f=new J(new Mt(.12,.018,.02),this.mats.pushBar);f.position.set(u,d+.12,.3),e.add(f)}for(let[u,d]of[[-.64,-.28],[-.64,.28],[.64,-.28],[-.1,-.28],[-.1,.28]]){let f=new J(new Mt(.045,.71,.045),this.mats.metalDark);f.position.set(u,.355,d),f.castShadow=!0,e.add(f)}let r=new Qt,o=new J(new Mt(.38,.31,.34),this.mats.metalRusty);o.castShadow=!0,r.add(o);let a=new J(new Mt(.34,.27,.03),this.mats.metalDark);a.position.z=.16,r.add(a);let l=this.mats.crtBase.clone();this.extraMaterials.push(l),this.monitorMats.push({mat:l,base:new gt(1.05,1.3,1.15),phase:t()*30});let c=new J(new Ee(.28,.2),l);c.position.z=.178,r.add(c),r.position.set(-.28+t()*.12,.76+.155,-.08),r.rotation.y=(t()-.5)*.25,e.add(r);let h=new J(new Mt(.38,.025,.14),this.mats.chairPlastic);h.position.set(-.18,.772,.17),h.rotation.y=(t()-.5)*.2,h.castShadow=!0,e.add(h);for(let u=0;u<2;u++){let d=new J(new Ee(.21,.29),this.mats.paper);d.rotation.x=-Math.PI/2,d.rotation.z=t()*1.2,d.position.set(.25+t()*.2,.764+u*.002,-.05+t()*.22),e.add(d)}return{group:e,w:1.46,d:.76}}_makeShelf(t){let e=new Qt,n=1.16,s=1.85,r=.42;for(let a of[-1,1])for(let l of[-1,1]){let c=new J(new Mt(.035,s,.035),this.mats.metalDark);c.position.set(a*(n/2-.03),s/2,l*(r/2-.03)),c.castShadow=!0,e.add(c)}return[.16,.68,1.2,1.72].forEach((a,l)=>{let c=new J(new Mt(n,.03,r),this.mats.metalRusty);if(c.position.y=a,c.castShadow=!0,c.receiveShadow=!0,e.add(c),l<3){let h=1+Math.floor(t()*3);for(let u=0;u<h;u++){let d=.22+t()*.24,f=.18+t()*.18,g=.28+t()*.08,y=this._makeBox(t,d,f,g,u%2);y.position.set(-n/2+.2+u*.34+t()*.06,a+.015+f/2,(t()-.5)*.05),y.rotation.y=(t()-.5)*.25,e.add(y)}}}),{group:e,w:1.2,d:r+.06}}_makeChair(t){let e=new Qt,n=new Qt;e.add(n);let s=new J(new Mt(.44,.07,.44),this.mats.chairFabric);s.position.y=.46,s.castShadow=!0,n.add(s);let r=new J(new Mt(.42,.48,.055),this.mats.chairFabric);r.position.set(0,.77,-.21),r.rotation.x=-.12,r.castShadow=!0,n.add(r);for(let[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let l=new J(new he(.018,.022,.45,8),this.mats.metalDark);l.position.set(o*.18,.225,a*.18),l.castShadow=!0,n.add(l)}return n.rotation.z=(t()-.5)*.14,n.rotation.x=(t()-.5)*.1,n.rotation.y=(t()-.5)*.7,{group:e,w:.56,d:.56}}_makeWetFloor(){let t=new Qt,e=.27,n=new Qt,s=new J(new Mt(.3,.64,.018),this.mats.signYellowPlain);s.position.set(0,.31,.085),s.rotation.x=-e,s.castShadow=!0,n.add(s);let r=new J(new Ee(.272,.57),this.mats.signYellow);r.position.set(0,.313,.098),r.rotation.x=-e,n.add(r),t.add(n);let o=n.clone();return o.position.z=-.17,o.scale.z=-1,t.add(o),t.rotation.y=Math.PI/2,{group:t,w:.42,d:.42}}_buildPickups(){let t=this.maze,e=t.rng,n=t.scheme||"fuses";n==="fuses"?t.fuses.forEach((s,r)=>{let o=this._makeFusePickup(r,s,e);this.tasks.push({id:r,scheme:"fuses",x:o.x,z:o.z,target:o.target,done:!1,item:o,cellKey:o.cellKey})}):n==="generator"?t.fuses.forEach((s,r)=>this._buildGenerator(r,s,e)):t.fuses.forEach((s,r)=>this._buildValve(r,s,e)),t.batteries.forEach((s,r)=>this._addPickup("battery",r,s,e)),(t.bottles||[]).forEach((s,r)=>this._addPickup("bottle",r,s,e)),(t.almonds||[]).forEach((s,r)=>this._addPickup("almond",r,s,e)),(t.tapes||[]).forEach((s,r)=>this._addPickup("tape",r,s,e))}_makeFusePickup(t,e,n){return this._addPickup("fuse",t,e,n),this.items[this.items.length-1]}_buildGenerator(t,e,n){let s=this.maze,r=s.cellCenter(e.i,e.j),o=s.wallDirs(e.i,e.j),[a,l]=o.length?o[Math.floor(n()*o.length)]:wn[Math.floor(n()*4)],c=r.x+a*1.02,h=r.z+l*1.02,u=Math.atan2(-a,-l),d=new Qt;d.position.set(c,0,h),d.rotation.y=u,this.root.add(d);let f=new J(new Mt(.92,.08,.56),this.mats.metalDark);f.position.y=.05,f.castShadow=!0,d.add(f);let g=new J(new Mt(.82,.56,.48),this.mats.generator);g.position.y=.38,g.castShadow=!0,d.add(g);let y=new J(new he(.14,.14,.62,12),this.mats.generatorDark);y.rotation.z=Math.PI/2,y.position.set(0,.72,-.04),y.castShadow=!0,d.add(y);let x=new J(new Mt(.56,.3,.045),this.mats.generatorDark);x.position.set(0,.38,.255),d.add(x);for(let E=0;E<3;E++){let L=new J(new Mt(.12,.075,.02),this.mats.hazard);L.position.set(-.27+E*.27,.18,.245),d.add(L)}for(let E=0;E<4;E++){let L=new J(new Mt(.05,.25,.02),this.mats.metalDark);L.position.set(-.3+E*.2,.42,-.245),d.add(L)}let p=[];for(let E=0;E<3;E++){let L=new Oe({color:new gt(.34,.07,.03)});this.extraMaterials.push(L);let O=new J(new kn(.032,10,8),L);O.position.set(-.16+E*.16,.45,.28),d.add(O),p.push(L)}let M=new J(new he(.035,.035,.34,8),this.mats.metalRusty);M.position.set(.3,.72,-.16),M.castShadow=!0,d.add(M);let _=new mn({map:this.assets.glow,color:new gt(.78,.5,.18),transparent:!0,opacity:.26,blending:fn,depthWrite:!1});this.extraMaterials.push(_);let S=new bn(_);S.scale.setScalar(.85),S.position.set(0,.56,.1),d.add(S),d.updateMatrixWorld(!0);let R=new N(0,.46,.34).applyMatrix4(d.matrixWorld);this.boxColliders.push({minX:c-.5,maxX:c+.5,minZ:h-.5,maxZ:h+.5}),this.tasks.push({id:t,scheme:"generator",x:c,z:h,target:R,done:!1,mesh:d,lamps:p,glow:S,glowMat:_,progress:0,work:0,phase:n()*6.28,cellKey:`${e.i},${e.j}`})}_buildValve(t,e,n){let s=this.maze,r=s.cellCenter(e.i,e.j),o=s.wallDirs(e.i,e.j),[a,l]=o.length?o[Math.floor(n()*o.length)]:wn[Math.floor(n()*4)],c=3.2*.5,h=r.x+a*(c-.02),u=r.z+l*(c-.02),d=Math.atan2(-a,-l),f=new Qt;f.position.set(h,0,u),f.rotation.y=d,this.root.add(f);let g=new J(new he(.055,.055,1.35,12),this.mats.valveSteel);g.position.set(0,.68,.06),g.castShadow=!0,f.add(g);let y=new J(new he(.06,.06,.26,12),this.mats.valveSteel);y.rotation.x=Math.PI/2,y.position.set(0,.96,.16),f.add(y);let x=new J(new he(.09,.09,.05,12),this.mats.metalRusty);x.rotation.x=Math.PI/2,x.position.set(0,.96,.06),f.add(x);let p=new J(new Mt(.2,.2,.16),this.mats.metalRusty);p.position.set(0,.96,.24),f.add(p);let M=new Qt;M.position.set(0,.96,.35);let _=new J(new Fs(.2,.026,8,22),this.mats.valveRed);_.castShadow=!0,M.add(_);for(let D=0;D<3;D++){let k=new J(new Mt(.38,.03,.025),this.mats.valveRed);k.rotation.z=D*Math.PI/3,M.add(k)}let S=new J(new he(.045,.045,.05,12),this.mats.metalDark);S.rotation.x=Math.PI/2,M.add(S),f.add(M);let R=new J(new Mt(.16,.11,.012),this.mats.hazard);R.position.set(0,1.36,.09),f.add(R);let E=new mn({map:this.assets.glow,color:new gt(.55,.62,.66),transparent:!0,opacity:.2,blending:fn,depthWrite:!1});this.extraMaterials.push(E);let L=new bn(E);L.position.set(.06,1.16,.44),L.scale.set(.42,.7,1),f.add(L);let O=new mn({map:this.assets.glow,color:new gt(.3,.5,.62),transparent:!0,opacity:.18,blending:fn,depthWrite:!1});this.extraMaterials.push(O);let b=new bn(O);b.position.set(0,.96,.42),b.scale.setScalar(.7),f.add(b),f.updateMatrixWorld(!0);let w=new N(0,.96,.4).applyMatrix4(f.matrixWorld);this.tasks.push({id:t,scheme:"valves",x:h,z:u,target:w,done:!1,mesh:f,wheel:M,leak:L,leakMat:E,glow:b,glowMat:O,spin:0,work:0,progress:0,phase:n()*6.28,cellKey:`${e.i},${e.j}`})}_addPickup(t,e,n,s){let r=this.maze,o=r.cellCenter(n.i,n.j),a=r.wallDirs(n.i,n.j),[l,c]=a.length?a[Math.floor(s()*a.length)]:wn[Math.floor(s()*4)],h=1.06,u=o.x+l*h,d=o.z+c*h;if(t==="fuse"){let _=this._makeBox(s,.5,.42,.42,0);_.position.set(u,.21,d),_.rotation.y=s()*.5,this.root.add(_),this.boxColliders.push({minX:u-.3,maxX:u+.3,minZ:d-.3,maxZ:d+.3})}else{let _=this._makeBox(s,.36,.26,.32,1);_.position.set(u,.13,d),_.rotation.y=s()*.6,this.root.add(_),this.boxColliders.push({minX:u-.22,maxX:u+.22,minZ:d-.22,maxZ:d+.22})}let f=t==="fuse"?.42+.2:.26+.155,g=new Qt;if(t==="fuse"){let _=new J(new he(.05,.05,.15,18),this.mats.fuseCeramic);_.castShadow=!0,g.add(_);for(let R of[-.083,.083]){let E=new J(new he(.056,.056,.032,18),this.mats.fuseBrass);E.position.y=R,g.add(E)}let S=new J(new he(.0525,.0525,.036,18),this.mats.fuseBand);g.add(S),g.scale.setScalar(1.25)}else if(t==="bottle"){let _=new J(new he(.048,.048,.15,14),this.mats.canBody);_.castShadow=!0,g.add(_);let S=new J(new he(.0505,.0505,.055,14),this.mats.canBand);g.add(S);let R=new J(new he(.044,.048,.014,14),this.mats.pushBar);R.position.y=.08,g.add(R),g.scale.setScalar(1.1)}else if(t==="almond"){let _=new J(new Mt(.11,.17,.075),this.mats.almondCarton);_.castShadow=!0,g.add(_);let S=new J(new Mt(.112,.062,.077),this.mats.almondBand);S.position.y=.012,g.add(S);let R=new J(new he(.018,.018,.02,10),this.mats.pushBar);R.position.set(.028,.095,0),g.add(R)}else if(t==="tape"){let _=new J(new Mt(.21,.038,.12),this.mats.tapeBody);_.castShadow=!0,g.add(_);let S=new J(new Mt(.14,.004,.075),this.mats.tapeLabel);S.position.y=.021,g.add(S);for(let R of[-.065,.065]){let E=new J(new he(.022,.022,.006,12),this.mats.lockerDark);E.position.set(R,.021,.012),g.add(E)}g.rotation.x=.18}else{let _=new J(new he(.036,.036,.12,18),[this.mats.battery,this.mats.copper,this.mats.copper]);_.castShadow=!0,g.add(_);let S=new J(new he(.013,.013,.018,12),this.mats.copper);S.position.y=.069,g.add(S)}g.position.set(u,f,d),this.root.add(g);let y=t==="fuse"?{color:new gt(.72,.46,.18),opacity:.34,scale:.62}:t==="bottle"?{color:new gt(.72,.42,.24),opacity:.26,scale:.44}:t==="almond"?{color:new gt(.55,.72,.8),opacity:.3,scale:.5}:t==="tape"?{color:new gt(.62,.48,.78),opacity:.32,scale:.48}:{color:new gt(.34,.5,.8),opacity:.24,scale:.42},x=new mn({map:this.assets.glow,color:y.color,transparent:!0,opacity:y.opacity,blending:fn,depthWrite:!1,depthTest:!0});this.extraMaterials.push(x);let p=new bn(x);p.scale.setScalar(y.scale),p.position.set(u,f+.02,d),this.root.add(p);let M={type:t,id:e,mesh:g,glow:p,glowMat:x,baseY:f,x:u,z:d,target:new N(u,f,d),collected:!1,phase:s()*6.28,cellKey:`${n.i},${n.j}`};return g.userData.item=M,this.items.push(M),M}_buildNotes(){let t=this.maze,e=t.rng;if(!t.notes||!t.notes.length)return;let n=new Tt({map:this.noteTex,roughness:.9,metalness:0,side:xn,emissive:2761494,emissiveIntensity:.55});this.extraMaterials.push(n);let s=new Ee(.26,.345);t.notes.forEach((r,o)=>{let a=t.cellCenter(r.i,r.j),l=t.wallDirs(r.i,r.j),[c,h]=l.length?l[Math.floor(e()*l.length)]:wn[Math.floor(e()*4)],u=1.02,d=a.x+c*u+(e()-.5)*.22,f=a.z+h*u+(e()-.5)*.22,g=new Qt;g.position.set(d,.013+o*4e-4,f),g.rotation.y=e()*Math.PI*2;let y=new J(s,n);y.rotation.x=-Math.PI/2,y.receiveShadow=!0,g.add(y);let x=new J(s,n);x.rotation.x=-Math.PI/2,x.rotation.z=.24,x.position.set(.09,6e-4,.07),g.add(x),this.root.add(g);let p=new mn({map:this.assets.glow,color:new gt(.52,.47,.32),transparent:!0,opacity:.22,blending:fn,depthWrite:!1});this.extraMaterials.push(p);let M=new bn(p);M.scale.setScalar(.46),M.position.set(d,.24,f),this.root.add(M),this.notes.push({id:o,mesh:g,glow:M,glowMat:p,x:d,z:f,target:new N(d,.1,f),collected:!1,phase:e()*6.28})})}collectNote(t){!t||t.collected||(t.collected=!0,t.mesh.parent&&t.mesh.parent.remove(t.mesh),t.glow.parent&&t.glow.parent.remove(t.glow))}_buildDecals(){let t=this.maze,e=t.rng,n=this.assets.decals;if(!n||!n.length)return;let s=n.map(h=>{let u=new Tt({map:h.tex,transparent:!0,opacity:.84,depthWrite:!1,roughness:.95,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return this.extraMaterials.push(u),u}),r=t.decorCells.filter(h=>!this.occupiedCells.has(`${h[0]},${h[1]}`));for(let h=r.length-1;h>0;h--){let u=Math.floor(e()*(h+1));[r[h],r[u]]=[r[u],r[h]]}let o=Math.min(20,Math.max(8,Math.floor(r.length*.42))),a=0,l=0,c=-1;for(let h of r){if(a>=o||l++>140)break;let u=t.wallDirs(h[0],h[1]);if(!u.length)continue;let[d,f]=u[Math.floor(e()*u.length)],g=Math.floor(e()*n.length);g===c&&(g=(g+1)%n.length),c=g;let y=n[g],x=.88+e()*.5,p=x/(y.aspect||2),M=t.cellCenter(h[0],h[1]),_=3.2*.5,S=-f,R=d,E=(e()-.5)*Math.max(0,3.2-x-.35),L=M.x+d*_,O=M.z+f*_,b=L+S*E-d*.016,w=O+R*E-f*.016,D=1.12+e()*.62,k=new J(new Ee(x,p),s[g]);k.position.set(b,D,w),k.rotation.y=Math.atan2(-d,-f),k.renderOrder=2,this.root.add(k),a++}this.decalCount=a}_buildExit(){let t=this.maze,e=t.exit,n=t.cellCenter(e.i,e.j),s=t.wallDirs(e.i,e.j),[r,o]=s.length?s[0]:wn[Math.floor(t.rng()*4)],a=n.x+r*(3.2*.5),l=n.z+o*(3.2*.5),c=Math.atan2(-r,-o),h=new Qt;h.position.set(a,0,l),h.rotation.y=c,this.root.add(h);let u=new Mt(.14,2.34,.16),d=new J(u,this.mats.doorFrame);d.position.set(-.77,1.17,.05),d.castShadow=!0,h.add(d);let f=new J(u,this.mats.doorFrame);f.position.set(.77,1.17,.05),f.castShadow=!0,h.add(f);let g=new J(new Mt(1.68,.16,.18),this.mats.doorFrame);g.position.set(0,2.4,.05),g.castShadow=!0,h.add(g);let y=new J(new Mt(1.4,.035,.2),this.mats.pushBar);y.position.set(0,.018,.06),h.add(y);let x=new Oe({color:new gt(0,0,0)});this.extraMaterials.push(x);let p=new J(new Ee(1.38,2.18),x);p.position.set(0,1.09,.018),h.add(p);let M=.68,_=2.24,S=it=>{let ot=new Qt;ot.position.set(it*.7,0,.055);let xt=new J(new Mt(M,_,.055),this.mats.door);xt.position.set(-it*M*.5,_*.5+.03,0),xt.castShadow=!0,xt.receiveShadow=!0,ot.add(xt);let Q=new J(new Mt(M*.82,.055,.045),this.mats.pushBar);Q.position.set(-it*M*.5,1.08,.09),ot.add(Q);for(let bt of[-.22,.22]){let Ct=new J(new Mt(.035,.08,.05),this.mats.metalDark);Ct.position.set(-it*(M*.5+bt),1.08,.075),ot.add(Ct)}let rt=new J(new Mt(M*.9,.22,.014),this.mats.pushBar);return rt.position.set(-it*M*.5,.16,.086),ot.add(rt),ot},R=S(-1),E=S(1);h.add(R,E);let L=new J(new Mt(.86,.3,.11),this.mats.exitHousing);L.position.set(0,2.69,.06),h.add(L);let O=new J(new Ee(.8,.25),this.mats.exitSign);O.position.set(0,2.69,.118),h.add(O);let b=new J(new Mt(.4,.52,.12),this.mats.fuseBox);b.position.set(1.08,1.38,.06),b.castShadow=!0,h.add(b);let w=new J(new Mt(.31,.42,.02),this.mats.socketBase);w.position.set(1.08,1.38,.125),h.add(w);let D=new J(new Mt(.045,1.1,.045),this.mats.doorFrame);D.position.set(1.08,2.15,.045),h.add(D);let k=new J(new Mt(.045,.045,.45),this.mats.doorFrame);k.position.set(1.08,2.69,-.09),h.add(k);let H=[],U=new he(.042,.042,.035,14);U.rotateX(Math.PI/2);let F=new Fs(.05,.011,8,18);for(let it=0;it<3;it++){let ot=1.08+(it-1)*.1,xt=new J(U,this.mats.socketBase);xt.position.set(ot,1.42,.14),h.add(xt);let Q=new Oe({color:new gt(.35,.1,.03)});this.extraMaterials.push(Q);let rt=new J(F,Q);rt.position.set(ot,1.42,.158),h.add(rt),H.push(Q)}let V=new J(new Mt(.2,.045,.006),this.mats.paper);V.position.set(1.08,1.6,.14),h.add(V);let tt=new es(zn.exitRed,3.2,6.5,2);tt.position.set(.25,2.45,.95),h.add(tt);let nt=new es(16773842,0,16,2);nt.position.set(0,1.5,.9),h.add(nt),h.updateMatrixWorld(!0);let et=new N(0,1.25,.62).applyMatrix4(h.matrixWorld);this.exit={group:h,cell:{i:e.i,j:e.j},x:a,z:l,interactPos:et,leftPivot:R,rightPivot:E,sockets:H,glowMat:x,signMat:this.mats.exitSign,redLight:tt,whiteLight:nt,opening:!1,openProgress:0,baseRed:3.2}}_buildPuddles(){let t=this.maze,e=t.rng,n=t.decorCells.slice();for(let o=n.length-1;o>0;o--){let a=Math.floor(e()*(o+1));[n[o],n[a]]=[n[a],n[o]]}let s=new Ee(1.7,1.25);s.rotateX(-Math.PI/2);let r=0;for(let o of n){if(r>=9)break;let a=t.cellCenter(o[0],o[1]),l=new J(s,this.mats.puddle);l.position.set(a.x+(e()-.5)*.5,.011+r*4e-4,a.z+(e()-.5)*.5),l.rotation.y=e()*Math.PI*2;let c=.7+e()*.55;l.scale.set(c,1,c*(.8+e()*.3)),l.renderOrder=2,this.root.add(l),r++}}_buildDust(){let e=new Float32Array(1260),n=new Float32Array(420);for(let a=0;a<420;a++)e[a*3]=(Math.random()-.5)*14,e[a*3+1]=Math.random()*2.8,e[a*3+2]=(Math.random()-.5)*14,n[a]=Math.random()*100;let s=new Fe;s.setAttribute("position",new Ze(e,3));let r=new br({map:this.assets.dust,color:16770740,size:.032,transparent:!0,opacity:.36,depthWrite:!1,blending:fn,sizeAttenuation:!0});this.extraMaterials.push(r);let o=new qo(s,r);o.frustumCulled=!1,o.renderOrder=3,this.root.add(o),this.dust={points:o,positions:e,seeds:n,count:420,size:14}}update(t,e,n,s={}){this.clock=e;let r=s.entityPos||null,o=!!s.entityHunting,a=!!s.title;this.eventWeight=Et(this.eventWeight,this.eventActive?1:0,3,t),this._updateFixtureLights(t,e,n,r,o),this.animateScenery&&this.animateScenery(e,this.eventWeight);for(let l of this.items){if(l.collected)continue;l.mesh.rotation.y+=t*1.15,l.mesh.position.y=l.baseY+Math.sin(e*1.9+l.phase)*.035;let c=l.type==="fuse"?.52:l.type==="tape"?.4:.32;l.glowMat.opacity=c+Math.sin(e*2.7+l.phase)*.14,l.glow.position.y=l.mesh.position.y+.02}for(let l of this.lockers){let c=l.occupied?-1.15:0;l.doorAngle=Et(l.doorAngle,c,12,t),l.door&&(l.door.rotation.y=l.doorAngle),l.glowMat.opacity=(l.occupied?.14:.24)+Math.sin(e*2.2+l.id*1.7)*.07,l.glowMat.color.setRGB(l.occupied?.4:.42,l.occupied?.7:.62,l.occupied?.45:.48)}for(let l of this.notes)l.collected||(l.glowMat.opacity=.18+Math.sin(e*2.1+l.phase)*.07);for(let l of this.tasks)if(!l.done){if(l.scheme==="generator"){let c=.5+.5*Math.sin(e*3+l.phase);l.glowMat.opacity=.18+c*.12+l.work*.18;for(let h=0;h<l.lamps.length;h++)l.progress>(h+.5)/3?l.lamps[h].color.setRGB(2.3,1.3,.24):l.lamps[h].color.setRGB(.34+l.work*.3,.07,.03);l.mesh.position.y=l.work>.01?Math.sin(e*44+l.phase)*.011:Et(l.mesh.position.y,0,12,t),l.work<=.01&&(l.progress=Math.max(0,l.progress-t*2.5)),l.work=Math.max(0,l.work-t*4)}else if(l.scheme==="valves"){let c=.5+.5*Math.sin(e*2.3+l.phase);l.glowMat.opacity=.13+c*.09+l.work*.14,l.leakMat.opacity=.15+c*.11+Math.sin(e*17+l.phase)*.03,l.leak.scale.set(.38+c*.1,.62+c*.18,1),l.spin>.01&&(l.wheel.rotation.z-=t*2.8*l.spin,l.spin=Math.max(0,l.spin-t*1.6)),l.work=Math.max(0,l.work-t*4)}}for(let l of this.monitorMats){let c=.86+.14*Math.sin(e*11+l.phase)+(Math.random()<.015?-.35:0);l.mat.color.copy(l.base).multiplyScalar(Math.max(.2,c))}if(this.exit){let l=this.exit;if(l.interactPos.set(0,1.25,.62).applyMatrix4(l.group.matrixWorld),a||(l.redLight.intensity=l.baseRed*(.88+.12*Math.sin(e*9.3))*(Math.sin(e*37)>.94?.4:1)),l.opening){l.openProgress=Math.min(1,l.openProgress+t*.6);let c=mv(l.openProgress);l.leftPivot.rotation.y=-c*1.72,l.rightPivot.rotation.y=c*1.72;let h=c*(1+.12*Math.sin(e*5));l.glowMat.color.setRGB(1.95*h,1.76*h,1.42*h),l.whiteLight.intensity=c*9,l.redLight.intensity=l.baseRed*(1-c)+3*c}}if(this.dust&&n){let l=this.dust,c=l.size*.5,h=l.positions;for(let u=0;u<l.count;u++){let d=u*3,f=l.seeds[u];h[d]+=Math.sin(e*.35+f)*t*.05,h[d+1]+=Math.cos(e*.27+f*1.7)*t*.035+t*.008*Math.sin(f),h[d+2]+=Math.cos(e*.31+f*.7)*t*.05;let g=h[d]-n.x,y=h[d+1]-(n.y-.2),x=h[d+2]-n.z;g>c?h[d]-=l.size:g<-c&&(h[d]+=l.size),x>c?h[d+2]-=l.size:x<-c&&(h[d+2]+=l.size),y<.15?h[d+1]+=2.7:y>2.85&&(h[d+1]-=2.7)}l.points.geometry.attributes.position.needsUpdate=!0,l.points.visible=!s.hideDust}}collides(t,e,n){if(!this.maze)return!0;let s=this.maze,r=Math.floor((t-n)/3.2),o=Math.floor((t+n)/3.2),a=Math.floor((e-n)/3.2),l=Math.floor((e+n)/3.2);for(let c=a;c<=l;c++)for(let h=r;h<=o;h++){if(!s.isWall(h,c))continue;let u=h*3.2,d=c*3.2,f=st(t,u,u+3.2),g=st(e,d,d+3.2),y=t-f,x=e-g;if(y*y+x*x<n*n)return!0}for(let c of this.circleColliders){let h=t-c.x,u=e-c.z,d=n+c.r;if(h*h+u*u<d*d)return!0}for(let c of this.boxColliders){let h=st(t,c.minX,c.maxX),u=st(e,c.minZ,c.maxZ),d=t-h,f=e-u;if(d*d+f*f<n*n)return!0}return!1}collectItem(t){!t||t.collected||(t.collected=!0,t.mesh.parent&&t.mesh.parent.remove(t.mesh),t.glow.parent&&t.glow.parent.remove(t.glow))}completeTask(t){if(!(!t||t.done))if(t.done=!0,t.scheme==="fuses")t.item&&this.collectItem(t.item);else if(t.scheme==="generator"){if(t.lamps)for(let e of t.lamps)e.color.setRGB(.25,2.5,.85);t.glowMat&&(t.glowMat.color.setRGB(.28,.85,.45),t.glowMat.opacity=.28),t.work=0,t.progress=1}else t.scheme==="valves"&&(t.leak&&(t.leak.visible=!1),t.glowMat&&(t.glowMat.color.setRGB(.28,.85,.45),t.glowMat.opacity=.2),t.spin=0,t.work=0)}installFuse(){if(this.fusesInstalled=Math.min(3,this.fusesInstalled+1),!this.exit)return;let t=this.fusesInstalled-1;this.exit.sockets[t]&&this.exit.sockets[t].color.setRGB(.25,3,.85)}openExit(){this.exit&&(this.exit.opening=!0)}}});var ua,Ad=we(()=>{is();di();ua=class{constructor(t){this.camera=t,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.vx=0,this.vz=0,this.radius=.32,this.stamina=100,this.battery=100,this.flashlightOn=!1,this.flashFactor=0,this.exhausted=!1,this.restTimer=0,this.eyeCur=1.62,this.crouching=!1,this.sprinting=!1,this.moving=!1,this.speed=0,this.stepAccum=0,this.bobPhase=0,this.bobAmp=0,this.flashFlickerSeed=Math.random()*100,this.roll=0,this.shake=0,this.crouchToggle=!1,this.crouchLatched=!1,this.sprintDrainMul=1,this.batteryDrainMul=1,this.lastMode="idle",this.hidden=!1,this.calmTimer=0}spawn(t,e,n){this.x=t,this.z=e,this.yaw=n,this.pitch=0,this.vx=0,this.vz=0,this.stamina=100,this.battery=100,this.flashlightOn=!1,this.flashFactor=0,this.exhausted=!1,this.restTimer=0,this.eyeCur=1.62,this.crouching=!1,this.crouchLatched=!1,this.sprintDrainMul=1,this.batteryDrainMul=1,this.sprinting=!1,this.moving=!1,this.speed=0,this.stepAccum=0,this.bobPhase=0,this.bobAmp=0,this.roll=0,this.shake=0,this.lastMode="idle",this.hidden=!1,this.calmTimer=0,this.applyCamera(0,0)}drinkAlmond(){this.stamina=100,this.exhausted=!1,this.restTimer=0,this.calmTimer=25}addLook(t,e,n=1){let s=.0021*n;this.yaw-=t*s,this.pitch=st(this.pitch-e*s,-1.45,1.45)}toggleFlashlight(){return this.battery<=0?(this.flashlightOn=!1,{toggled:!1,empty:!0}):(this.flashlightOn=!this.flashlightOn,{toggled:!0,on:this.flashlightOn,empty:!1})}addBattery(t=45){this.battery=st(this.battery+t,0,100)}addShake(t){this.shake=Math.max(this.shake,t)}update(t,e,n,s){let r={stepped:null,batteryEmpty:!1,lowTick:!1};this.calmTimer>0&&(this.calmTimer=Math.max(0,this.calmTimer-t));let o=e,a=(o.has("KeyW")||o.has("ArrowUp")?1:0)-(o.has("KeyS")||o.has("ArrowDown")?1:0),l=(o.has("KeyD")||o.has("ArrowRight")?1:0)-(o.has("KeyA")||o.has("ArrowLeft")?1:0);if(this.crouchToggle){let w=(o.has("ShiftLeft")||o.has("ShiftRight"))&&(o.has("KeyW")||o.has("ArrowUp"));this.crouchLatched&&w&&!o.has("KeyS")&&!o.has("ArrowDown")&&(this.crouchLatched=!1),this.crouching=this.crouchLatched||o.has("ControlLeft")||o.has("ControlRight")}else this.crouching=o.has("KeyC")||o.has("ControlLeft")||o.has("ControlRight");let c=Math.hypot(a,l);c>1&&(c=1);let h=c>.01,u=(o.has("ShiftLeft")||o.has("ShiftRight"))&&h&&a>=0&&!this.crouching;this.sprinting=u&&!this.exhausted&&this.stamina>.5,this.sprinting?(this.stamina=Math.max(0,this.stamina-17*this.sprintDrainMul*t),this.restTimer=.9,this.stamina<=0&&(this.exhausted=!0,this.sprinting=!1)):(this.restTimer=Math.max(0,this.restTimer-t),this.restTimer<=0&&(this.stamina=Math.min(100,this.stamina+12.5*t)),this.exhausted&&this.stamina>24&&(this.exhausted=!1));let d=0;h&&(d=this.crouching?1.55:this.sprinting?4.85:2.9,a<0&&(d*=.82));let f=c>.001?a/c:0,g=c>.001?l/c:0,y=Math.sin(this.yaw),x=Math.cos(this.yaw),p=-y*f+x*g,M=-x*f-y*g;if(this.vx=Et(this.vx,p*d,11,t),this.vz=Et(this.vz,M*d,11,t),n){let w=this.x+this.vx*t;n.collides(w,this.z,this.radius)?this.vx*=.2:this.x=w;let D=this.z+this.vz*t;n.collides(this.x,D,this.radius)?this.vz*=.2:this.z=D}else this.x+=this.vx*t,this.z+=this.vz*t;this.speed=Math.hypot(this.vx,this.vz),this.moving=this.speed>.25;let _=this.moving?this.sprinting?"sprint":this.crouching?"crouch":"walk":"idle";this.lastMode=_,r.mode=_;let S=_==="sprint"?1.08:_==="crouch"?.62:.8;this.moving?(this.stepAccum+=this.speed*t,this.bobPhase+=this.speed*t*Math.PI/S,this.stepAccum>=S&&(this.stepAccum-=S,r.stepped=_==="idle"?"walk":_==="sprint"?"sprint":_==="crouch"?"crouch":"walk")):this.stepAccum=Math.min(this.stepAccum,S*.5);let R=this.crouching?1.02:1.62;this.eyeCur=Et(this.eyeCur,R,10,t);let E=this.moving?_==="sprint"?.055:_==="crouch"?.018:.03:0;this.bobAmp=Et(this.bobAmp,E,8,t);let L=Math.sin(this.bobPhase*2)*this.bobAmp,O=Math.sin(this.bobPhase)*this.bobAmp*.55,b=(l*-.012+Math.sin(this.bobPhase)*(_==="sprint"?.012:.004))*(this.moving?1:.3);if(this.roll=Et(this.roll,b,6,t),this.flashlightOn){this.battery=Math.max(0,this.battery-.95*this.batteryDrainMul*t),this.battery<=0&&(this.flashlightOn=!1,r.batteryEmpty=!0);let w=1;this.battery<20&&(w=Math.sin(s*37+this.flashFlickerSeed)*Math.sin(s*61+this.flashFlickerSeed*2)>.15?1:.22+Math.random()*.3,Math.random()<t*1.1&&(r.lowTick=!0)),this.flashFactor=Et(this.flashFactor,this.flashlightOn?w:0,22,t)}else this.flashFactor=Et(this.flashFactor,0,22,t);return this.shake=Math.max(0,this.shake-t*2.2),this.applyCamera(O,L),r}applyCamera(t=0,e=0){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),o=-n,a=(Math.random()-.5)*this.shake*.03,l=(Math.random()-.5)*this.shake*.03;this.camera.position.set(this.x+r*t+a,this.eyeCur+e+.035+l,this.z+o*t+a*.5),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,this.roll)}noiseRadius(){let t;return this.moving?this.crouching?t=1.8:this.sprinting?t=12:t=4.9:t=.7,this.calmTimer>0&&(t*=.62),t}noiseLevel(){return this.moving?this.crouching?.22:this.sprinting?1:.52:0}}});function bv(){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=Math.PI*2;e.save(),e.fillStyle="rgba(4, 3, 3, 0.62)",e.beginPath(),e.ellipse(176,186,86,48,-.24,0,n),e.fill(),e.beginPath(),e.ellipse(336,186,86,48,.24,0,n),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(255,255,255,0.8)",e.shadowBlur=16,e.fillStyle="#ffffff",e.beginPath(),e.moveTo(98,206),e.bezierCurveTo(140,146,206,130,246,166),e.bezierCurveTo(206,210,150,222,98,206),e.closePath(),e.fill(),e.beginPath(),e.moveTo(414,206),e.bezierCurveTo(372,146,306,130,266,166),e.bezierCurveTo(306,210,362,222,414,206),e.closePath(),e.fill(),e.restore(),e.fillStyle="rgba(2, 2, 2, 0.97)";for(let[u,d,f]of[[180,180,-.18],[332,180,.18]])e.beginPath(),e.ellipse(u,d,9,15,f,0,n),e.fill();let s=new Path2D;s.moveTo(50,254),s.quadraticCurveTo(256,298,462,254),s.quadraticCurveTo(396,498,256,492),s.quadraticCurveTo(116,498,50,254),s.closePath();let r=u=>50+412*u,o=u=>(1-u)*(1-u)*254+2*(1-u)*u*298+u*u*254,a=u=>{let d=1-Math.abs(2*u-1);return(1-d)*(1-d)*254+2*(1-d)*d*496+d*d*492};e.save(),e.fillStyle="#060504",e.fill(s),e.clip(s),e.strokeStyle="rgba(255,255,255,0.92)",e.lineWidth=11,e.stroke(s),e.fillStyle="#ffffff",e.shadowColor="rgba(255,255,255,0.45)",e.shadowBlur=6;let l=9;for(let u=0;u<l;u++){let d=u/l+.008,f=(u+1)/l-.008,g=(d+f)/2,y=(a(g)-o(g))*(.42+.15*Math.sin(u*2.2+.6));e.beginPath(),e.moveTo(r(d)-5,o(d)-3),e.lineTo(r(f)+5,o(f)-3),e.lineTo(r(g)+7*Math.sin(u*1.7),o(g)+y),e.closePath(),e.fill()}let c=8;for(let u=0;u<c;u++){let d=u/c+.008,f=(u+1)/c-.008,g=(d+f)/2,y=(a(g)-o(g))*(.3+.1*Math.cos(u*1.9));e.beginPath(),e.moveTo(r(d)-5,a(d)+3),e.lineTo(r(f)+5,a(f)+3),e.lineTo(r(g)+6*Math.cos(u*1.3),a(g)-y),e.closePath(),e.fill()}e.restore(),e.save(),e.strokeStyle="rgba(3, 3, 2, 0.94)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.moveTo(52,255),e.lineTo(17,234),e.lineTo(3,212),e.moveTo(460,255),e.lineTo(495,232),e.lineTo(509,208),e.stroke(),e.restore();let h=new sn(t);return h.colorSpace=le,h.anisotropy=4,h.needsUpdate=!0,h}function Mv(){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d"),n=Math.PI*2;e.clearRect(0,0,512,512);let s=e.createRadialGradient(256,236,20,256,256,240);s.addColorStop(0,"rgba(212,208,194,0.96)"),s.addColorStop(.6,"rgba(154,152,142,0.88)"),s.addColorStop(.9,"rgba(62,60,56,0.46)"),s.addColorStop(1,"rgba(20,20,18,0)"),e.fillStyle=s,e.beginPath(),e.ellipse(256,256,196,244,0,0,n),e.fill(),e.fillStyle="rgba(40,38,34,0.22)",e.beginPath(),e.ellipse(256,300,34,88,0,0,n),e.fill();for(let[o,a,l]of[[176,190,-.18],[336,190,.18]]){let c=e.createRadialGradient(o,a,4,o,a,62);c.addColorStop(0,"rgba(2,2,2,0.98)"),c.addColorStop(.62,"rgba(6,5,5,0.9)"),c.addColorStop(1,"rgba(10,9,8,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(o,a,62,48,l,0,n),e.fill(),e.fillStyle="rgba(236,238,230,0.95)",e.beginPath(),e.arc(o+(o<256?4:-4),a+2,4.5,0,n),e.fill()}e.fillStyle="rgba(8,7,7,0.9)",e.beginPath(),e.moveTo(256,236),e.lineTo(240,292),e.lineTo(272,292),e.closePath(),e.fill(),e.strokeStyle="rgba(10,8,7,0.95)",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(120,352),e.quadraticCurveTo(256,372,392,352),e.stroke(),e.strokeStyle="rgba(12,10,9,0.9)",e.lineWidth=5;for(let o=0;o<11;o++){let a=134+o*24.4;e.beginPath(),e.moveTo(a,338-o%2*5),e.lineTo(a+(o%2?5:-5),372),e.stroke()}e.fillStyle="rgba(228,224,208,0.95)";for(let[o,a,l]of[[168,16,22],[236,14,18],[296,18,24],[348,13,16]])e.beginPath(),e.moveTo(o-a/2,360),e.lineTo(o+a/2,360),e.lineTo(o+2,360+l),e.closePath(),e.fill();e.strokeStyle="rgba(18,16,14,0.8)",e.lineWidth=4,e.beginPath(),e.moveTo(92,150),e.lineTo(58,118),e.lineTo(44,88),e.moveTo(430,300),e.lineTo(470,330),e.lineTo(486,372),e.moveTo(126,420),e.lineTo(98,456),e.stroke();let r=new sn(t);return r.colorSpace=le,r.anisotropy=4,r.needsUpdate=!0,r}function wv(){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d"),n=Math.PI*2;e.clearRect(0,0,512,512),e.fillStyle="rgba(240,236,214,0.95)";for(let[a,l,c]of[[156,150,13],[356,150,13],[196,108,8],[316,108,8]])e.beginPath(),e.arc(a,l,c,0,n),e.fill();e.fillStyle="rgba(4,4,4,0.98)";for(let[a,l,c]of[[156,150,5],[356,150,5],[196,108,3],[316,108,3]])e.beginPath(),e.arc(a,l,c,0,n),e.fill();let s=new Path2D;s.ellipse(256,336,190,172,0,0,n),e.save(),e.fillStyle="#070504",e.fill(s),e.clip(s);let r=e.createRadialGradient(256,340,6,256,340,96);r.addColorStop(0,"rgba(96,22,14,0.75)"),r.addColorStop(1,"rgba(6,4,3,0)"),e.fillStyle=r,e.fillRect(120,200,272,272),e.fillStyle="rgba(246,240,224,0.96)";for(let a=0;a<2;a++){let l=186-a*52,c=168-a*46,h=18-a*5;for(let u=0;u<h;u++){let d=u/h*n+(a?.17:0),f=256+Math.cos(d)*l,g=336+Math.sin(d)*c,y=44-a*12,x=256+Math.cos(d)*(l-y),p=336+Math.sin(d)*(c-y),M=-Math.sin(d)*11*(a?.75:1),_=Math.cos(d)*11*(a?.75:1);e.beginPath(),e.moveTo(f+M,g+_),e.lineTo(f-M,g-_),e.lineTo(x+M*.2,p+_*.2),e.closePath(),e.fill()}}e.restore(),e.strokeStyle="rgba(190,182,160,0.35)",e.lineWidth=6,e.stroke(s),e.strokeStyle="rgba(28,24,20,0.8)",e.lineWidth=5,e.beginPath(),e.moveTo(94,250),e.lineTo(46,292),e.lineTo(22,330),e.moveTo(424,236),e.lineTo(476,262),e.lineTo(498,302),e.stroke();let o=new sn(t);return o.colorSpace=le,o.anisotropy=4,o.needsUpdate=!0,o}function Rd(i){if(!Dc[i]){let t;i==="mimic"?t=Mv():i==="crawler"?t=wv():t=bv(),Dc[i]=t}return Dc[i]}function da(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}var Dc,Uc,fa,Cd=we(()=>{gn();is();di();Dc={};Uc={smiler:{name:"\u7B11\u9B47",face:"smiler",scale:1,huntSpeed:3.32,patrolSpeed:1.38,sight:11.5,huntSight:17,noiseMul:1,feintRate:.32,idleExtra:0,jerkMin:2.8,jerkSpread:4.2,jerkPause:.24,jerkPauseSpread:.3,burstMul:1.34,faceGlow:[1.12,1.12,1.04],eyeGlow:[1.45,1.45,1.34],attackGlow:[1.3,1.26,1.17],skin:460551,skinMatte:328965,mannequin:!1,crawl:!1},mimic:{name:"\u6A21\u4EFF\u8005",face:"mimic",scale:1.02,huntSpeed:3.52,patrolSpeed:1.26,sight:10.2,huntSight:15.5,noiseMul:1.32,feintRate:.22,idleExtra:3.8,jerkMin:4.5,jerkSpread:5.5,jerkPause:.16,jerkPauseSpread:.26,burstMul:1.28,faceGlow:[.86,.9,.92],eyeGlow:[.52,.6,.64],attackGlow:[1.05,1.08,1.08],skin:723982,skinMatte:526602,mannequin:!0,crawl:!1},crawler:{name:"\u722C\u884C\u8005",face:"crawler",scale:.94,huntSpeed:3.88,patrolSpeed:1.62,sight:9.6,huntSight:14,noiseMul:1.42,feintRate:.4,idleExtra:0,jerkMin:2.4,jerkSpread:3.6,jerkPause:.15,jerkPauseSpread:.22,burstMul:1.23,faceGlow:[1,.94,.82],eyeGlow:[1.2,1.05,.8],attackGlow:[1.25,1.15,1],skin:394758,skinMatte:263172,mannequin:!1,crawl:!0}};fa=class{constructor(t,e){this.scene=t,this.assets=e,this.variant="smiler",this.cfg=Uc.smiler,this.maxHuntSpeed=3.32,this.aggression=0,this.feintCooldown=0,this.jerkPauseT=0,this.jerkNext=3.2,this.jerkYaw=0,this.jerkPose=!1,this.burstT=0,this.twitchT=0,this.twitchNext=3,this.twitchDir=1,this.active=!1,this.state="dormant",this._buildModel()}setVariant(t){let e=Uc[t]?t:"smiler",n=Uc[e];this.variant=e,this.cfg=n,this.maxHuntSpeed=n.huntSpeed,this.faceMat.map=Rd(n.face),this.faceMat.color.setRGB(n.faceGlow[0],n.faceGlow[1],n.faceGlow[2]),this.faceMat.needsUpdate=!0,this.eyeGlowMat.color.setRGB(n.eyeGlow[0],n.eyeGlow[1],n.eyeGlow[2]),this.skin.color.setHex(n.skin),this.skinMatte.color.setHex(n.skinMatte),this.eyeMeshes.forEach((s,r)=>{n.crawl?(s.scale.setScalar(.62),s.position.set((r===0?-1:1)*.105,.062,.156)):(s.scale.setScalar(1),s.position.set((r===0?-1:1)*.068,.07,.16))}),this.aura&&(this.aura.scale.set((n.crawl,2.5),n.crawl?2.2:3.3,1),this.aura.position.set(0,n.crawl?.85:1.45,-.12))}_buildModel(){let t=new Tt({color:460551,roughness:.36,metalness:.18}),e=new Tt({color:328965,roughness:.85,metalness:.02});this.skin=t,this.skinMatte=e,this.faceMat=new Oe({map:Rd("smiler"),transparent:!0,depthWrite:!1,color:new gt(1.12,1.12,1.04)});let n=new Qt;n.name="entity",n.visible=!1,this.root=n,this.legs=[];for(let g of[-1,1]){let y=new Qt;y.position.set(g*.13,1.04,0);let x=new J(new Jn(.055,.82,4,8),e);x.position.y=-.5,x.castShadow=!0,y.add(x);let p=new J(new Mt(.11,.06,.28),e);p.position.set(0,-.965,.08),y.add(p),n.add(y),this.legs.push(y)}let s=new Qt;this.body=s,n.add(s);let r=new J(new Jn(.2,.7,6,12),t);r.scale.set(1.05,1,.68),r.position.y=1.5,r.castShadow=!0,s.add(r),this.torso=r;let o=new J(new kn(.18,12,8),e);o.scale.set(1.05,.7,.72),o.position.y=1.03,s.add(o);let a=new J(new he(.055,.07,.22,8),e);a.position.set(0,2.08,.02),s.add(a);let l=new Qt;l.position.set(0,2.24,.05),this.head=l,s.add(l);let c=new J(new kn(.185,22,18),t);c.scale.set(.86,1.14,.92),c.castShadow=!0,l.add(c);let h=new J(new Ee(.46,.48),this.faceMat);h.position.set(0,-.005,.172),h.renderOrder=4,l.add(h);let u=new Oe({color:new gt(1.45,1.45,1.34)});this.eyeGlowMat=u,this.eyeMeshes=[];for(let g of[-1,1]){let y=new J(new kn(.016,8,8),u);y.position.set(g*.068,.07,.16),l.add(y),this.eyeMeshes.push(y)}this.arms=[];for(let g of[-1,1]){let y=new Qt;y.position.set(g*.27,1.88,0);let x=new J(new Jn(.043,1.18,4,8),t);x.position.y=-.6,x.castShadow=!0,y.add(x);let p=new J(new kn(.06,8,6),e);p.scale.set(.85,1.35,.7),p.position.y=-1.23,y.add(p),s.add(y),this.arms.push(y)}let d=new mn({map:this.assets.glow,color:0,transparent:!0,opacity:.78,depthWrite:!1}),f=new bn(d);f.scale.set(2.5,3.3,1),f.position.set(0,1.45,-.12),n.add(f),this.aura=f,n.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!1)}),h.castShadow=!1,this.scene.add(n)}reset(t,e,n){this.maze=t,this.openCells=[];for(let r=1;r<24;r++)for(let o=1;o<24;o++)t.isOpen(o,r)&&!t.pillarCells.has(`${o},${r}`)&&this.openCells.push({i:o,j:r,x:o*3.2+3.2*.5,z:r*3.2+3.2*.5});let s=t.cellCenter(e.i,e.j);this.x=s.x,this.z=s.z,this.yaw=0,this.targetYaw=0,this.speed=0,this.animPhase=0,this.stepAccum=0,this.path=[],this.pathIndex=0,this.goal=null,this.state="dormant",this.active=!1,this.stateTimer=0,this.lastKnown=null,this.lastSeenTime=-999,this.lastHeardTime=-999,this.replanTimer=0,this.attackT=0,this.attacking=!1,this.lostPlayer=!1,this.spottedEvent=!1,this.feintCooldown=0,this.jerkPauseT=0,this.jerkNext=this.cfg.jerkMin+Math.random()*this.cfg.jerkSpread,this.jerkYaw=0,this.jerkPose=!1,this.burstT=0,this.aggression=0,this.twitchT=0,this.twitchNext=2.5+Math.random()*4,this.lingerT=0,this.pacifyUntil=0,this.lastSeenTime=-999,this.lastHeardTime=-999,this.overdrive=1,this.sightMul=1,this.root.parent&&this.root.parent.remove(this.root),this.scene.add(this.root),this.root.visible=!1,this.root.scale.setScalar(this.cfg.scale),this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,0,0),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.head.rotation.set(0,0,.18);for(let r of this.legs)r.rotation.set(0,0,0);for(let r of this.arms)r.rotation.set(0,0,0)}activate(){this.maze&&(this.active=!0,this.root.visible=!0,this.state="patrol",this.stateTimer=0,this._pickPatrolGoal())}deactivate(){this.active=!1,this.state="dormant",this.root.visible=!1}_randomCell(){return this.openCells[Math.floor(Math.random()*this.openCells.length)]}_pickPatrolGoal(){let t=this.playerX??this.x,e=this.playerZ??this.z,n=null,s=-1/0;for(let r=0;r<18;r++){let o=this._randomCell(),a=Math.hypot(o.x-this.x,o.z-this.z),l=Math.hypot(o.x-t,o.z-e);if(a<7)continue;let c=Math.min(a,18)+Math.min(l,16)*.8+Math.random()*5;l<9&&(c-=8),c>s&&(s=c,n=o)}n||(n=this._randomCell()),this._setPathTo(n.x,n.z)}_pickSearchGoal(){let t=this.lastKnown||{x:this.x,z:this.z},e=null,n=-1/0;for(let s=0;s<14;s++){let r=this._randomCell(),o=Math.hypot(r.x-t.x,r.z-t.z);if(o<1.5||o>12)continue;let a=-Math.abs(o-5)+Math.random()*4;a>n&&(n=a,e=r)}e||(e=this._randomCell()),this._setPathTo(e.x,e.z)}_setPathTo(t,e){let n=this.maze,s=n.worldToCell(this.x,this.z),r=n.worldToCell(t,e),o=n.findPathPoints(s.i,s.j,r.i,r.j);if(!o.length)this.path=[{x:t,z:e}],this.pathIndex=0;else{let a=o[o.length-1];Math.hypot(a.x-t,a.z-e)>.05&&n.lineOfSight(a.x,a.z,t,e)&&o.push({x:t,z:e}),this.path=o,this.pathIndex=o.length>1?1:0}this.goal={x:t,z:e}}_startHunt(t,e){this.state="hunt",this.jerkPauseT=0,this.jerkPose=!1,this.burstT=.56,this.lastSeenTime=t,this.lostPlayer=!1,this.replanTimer=0,e&&e.stinger(),this.spottedEvent=!0}_startInvestigate(t,e,n){this.state="investigate",this.lastKnown={x:t,z:e},this.lastHeardTime=n,this.stateTimer=14,this._setPathTo(t,e)}_startSearch(t){this.state="search",this.stateTimer=8+Math.random()*5,this._pickSearchGoal()}hearDisturbance(t,e,n){return!this.active||this.state==="attack"?!1:this.state==="hunt"||this.state==="feint"?n-this.lastSeenTime<1.2?!1:(this.state="investigate",this.lastKnown={x:t,z:e},this.lastHeardTime=n,this.stateTimer=12,this.pacifyUntil=0,this.lingerT=0,this._setPathTo(t,e),!0):(this._startInvestigate(t,e,n),!0)}backOff(t,e,n){if(!this.active)return;this.pacifyUntil=t+8.5,this.feintCooldown=t+12,this.lastSeenTime=-999,this.lastHeardTime=-999,this.lastKnown=null,this.lingerT=0,this.lostPlayer=!1;let s=null,r=-1/0;for(let o=0;o<26;o++){let a=this._randomCell(),l=Math.hypot(a.x-e,a.z-n),c=Math.hypot(a.x-this.x,a.z-this.z);if(l<13)continue;let h=Math.min(l,26)+Math.min(c,14)*.4+Math.random()*5;h>r&&(r=h,s=a)}s||(s=this._randomCell()),this.state="investigate",this.stateTimer=11,this.speed=0,this.path=[],this.pathIndex=0,this._setPathTo(s.x,s.z)}_startFeint(t){this.state="feint",this.stateTimer=2.8+Math.random()*1.9,this.feintCooldown=t+19,this.lostPlayer=!0;let e=null,n=-1/0,s=this.playerX??this.x,r=this.playerZ??this.z;for(let o=0;o<22;o++){let a=this._randomCell(),l=Math.hypot(a.x-s,a.z-r);if(l<4.5||l>10.5)continue;let c=Math.hypot(a.x-this.x,a.z-this.z);if(c<3.5)continue;let h=!this.maze.lineOfSight(a.x,a.z,s,r),u=Math.min(c,12)+(h?6:0)-Math.abs(l-7)*.5+Math.random()*3;u>n&&(n=u,e=a)}e||(e=this._randomCell()),this._setPathTo(e.x,e.z)}update(t,e,n,s,r){if(this.playerX=n.x,this.playerZ=n.z,!this.active||this.state==="attack")return{active:this.active,state:this.state,dist:1/0,los:!1,spotted:!1,attack:!1};let o=this.maze,a=this.cfg;this.burstT=Math.max(0,this.burstT-t);let l=n.x,c=n.z,h=l-this.x,u=c-this.z,d=Math.hypot(h,u),f=o.lineOfSight(this.x,this.z,l,c),g=!!(n.hidden||s.hidden),y=e<(this.pacifyUntil||0),x=(s.noiseRadius??3)*a.noiseMul,p=d<x,M=d>.001?Math.sin(this.yaw)*(h/d)+Math.cos(this.yaw)*(u/d):1,_=this.sightMul||1,S=(a.sight+this.aggression*1.2)*_;this.state==="hunt"?S=(a.huntSight+this.aggression*1.5)*_:(this.state==="investigate"||this.state==="search"||this.state==="feint")&&(S=Math.max(12,a.huntSight-4)*_);let R=f&&d<S&&(M>.12||d<5.2);if(!R&&s.flashlightOn&&f&&d<13&&s.flashOnEntity>.45&&(R=!0),(g||y)&&(R=!1,p=!1),g){let b=this.state==="hunt"||this.state==="investigate"||this.state==="search"||this.state==="feint";b&&d<1.95?this.lingerT=(this.lingerT||0)+t:d>2.8&&(this.lingerT=Math.max(0,(this.lingerT||0)-t*2));let w=this.state==="hunt"||this.state==="feint"?2.2:1.9;if(b&&this.lingerT>w)return this.spottedEvent=!0,{active:!0,state:this.state,variant:this.variant,dist:d,los:f,spotted:!0,attack:!0,foundHidden:!0,x:this.x,z:this.z,yaw:this.yaw,speed:0}}else this.lingerT=0;this.spottedEvent=!1;let E=0;(this.state==="patrol"||this.state==="idle")&&(R?(this.lastKnown={x:l,z:c},this._startHunt(e,r)):p&&this._startInvestigate(l,c,e)),(this.state==="investigate"||this.state==="search"||this.state==="feint")&&(R?(this.lastKnown={x:l,z:c},this._startHunt(e,r)):p&&(this.lastKnown={x:l,z:c},this.lastHeardTime=e,this.state==="feint"?this._startHunt(e,r):this.stateTimer=Math.max(this.stateTimer,9)));let L=["patrol","idle","investigate","search","feint"].includes(this.state),O=!1;if(L&&!g&&!R&&!p?this.jerkPauseT>0?(this.jerkPauseT=Math.max(0,this.jerkPauseT-t),O=!0):(this.jerkNext-=t,this.jerkNext<=0&&(this.jerkPauseT=a.jerkPause+Math.random()*a.jerkPauseSpread,this.jerkNext=a.jerkMin+Math.random()*a.jerkSpread,this.jerkYaw=Math.atan2(l-this.x,c-this.z)+(Math.random()-.5)*.24,O=!0)):(this.jerkPauseT=0,this.jerkNext=Math.max(this.jerkNext,1.5)),this.jerkPose=O,this.state==="patrol")this.pathIndex>=this.path.length?(this.state="idle",this.stateTimer=1.2+Math.random()*2.6+a.idleExtra):O?this.speed=Et(this.speed,0,18,t):E=this._moveAlongPath(t,a.patrolSpeed);else if(this.state==="idle")this.stateTimer-=t,a.mannequin||(this.targetYaw=this.yaw+Math.sin(e*.9+1.7)*.008),this.stateTimer<=0&&(this.state="patrol",this._pickPatrolGoal());else if(this.state==="investigate"){this.stateTimer-=t;let b=this.goal;this.pathIndex>=this.path.length||b&&Math.hypot(b.x-this.x,b.z-this.z)<.9?(this.stateTimer-=t*1.4,this.targetYaw=this.yaw+Math.sin(e*1.5+this.x)*.025,this.stateTimer<=0&&this._startSearch(e)):O?this.speed=Et(this.speed,0,18,t):E=this._moveAlongPath(t,2.25*(a.crawl?1.08:1)),this.stateTimer<=0&&this._startSearch(e)}else if(this.state==="search")this.stateTimer-=t,this.pathIndex>=this.path.length?(this.targetYaw=this.yaw+Math.sin(e*1.3+this.z)*.022,Math.random()<t*.9&&this._pickSearchGoal()):O?this.speed=Et(this.speed,0,18,t):E=this._moveAlongPath(t,1.55*(a.crawl?1.12:1)),this.stateTimer<=0&&(this.state="patrol",this._pickPatrolGoal());else if(this.state==="feint")this.stateTimer-=t,O?this.speed=Et(this.speed,0,18,t):this.pathIndex<this.path.length?E=this._moveAlongPath(t,2.05*(a.crawl?1.1:1)):this.targetYaw=this.yaw+Math.sin(e*1.1+this.x)*.03,this.stateTimer<=0&&(this.lastKnown={x:l,z:c},this.lastSeenTime=e-4.4,this.state="investigate",this.stateTimer=16,this._setPathTo(l,c));else if(this.state==="hunt"){(R||p)&&(this.lastKnown={x:l,z:c},this.lastSeenTime=e,p&&(this.lastHeardTime=e)),this.replanTimer-=t,this.replanTimer<=0&&this.lastKnown&&(this.replanTimer=.32,this._setPathTo(this.lastKnown.x,this.lastKnown.z)),E=this._moveAlongPath(t,this.maxHuntSpeed*(1+.09*this.aggression));let b=e-this.lastSeenTime,w=this.pathIndex>=this.path.length;if(e>this.feintCooldown&&b>2.3&&!f&&d>8.5&&Math.random()<t*(a.feintRate+.42*this.aggression)?this._startFeint(e):b>5.5&&w?this._startSearch(e):b>9&&!w&&this._startSearch(e),!g&&this.lastKnown&&d<1.82)return{active:!0,state:this.state,dist:d,los:f,spotted:this.spottedEvent,attack:!0,x:this.x,z:this.z,yaw:this.yaw}}if(O&&(this.targetYaw=this.jerkYaw,this.yaw+=da(this.yaw,this.jerkYaw)*Math.min(1,t*18)),this._updatePose(t,e,E,d,f),E>0){this.stepAccum+=E;let b=this.state==="hunt"?a.crawl?.78:.98:a.crawl?1:1.18;if(this.stepAccum>=b&&(this.stepAccum=0,r)){let w=this.x-l,D=this.z-c,k=d>.01?1/d:0,H=st((w*(s.rightX??1)+D*(s.rightZ??0))*k,-1,1),U=Math.pow(st(1-d/20,0,1),1.4)*(this.state==="hunt"?1:.62);r.entityStep(U,H,this.state==="hunt")}}return{active:!0,state:this.state,variant:this.variant,dist:d,los:f,spotted:this.spottedEvent,attack:!1,x:this.x,z:this.z,yaw:this.yaw,speed:this.speed}}_moveAlongPath(t,e){e*=(this.overdrive||1)*(this.burstT>0?this.cfg.burstMul:1),this.speed=Et(this.speed,e,5.5,t);let n=this.speed*t,s=0,r=0;for(;n>1e-4&&this.pathIndex<this.path.length&&r++<6;){let o=this.path[this.pathIndex],a=o.x-this.x,l=o.z-this.z,c=Math.hypot(a,l);if(c<.08){this.pathIndex++;continue}let h=Math.min(n,c);this.x+=a/c*h,this.z+=l/c*h,s+=h,n-=h,this.targetYaw=Math.atan2(a,l),h>=c-5e-4&&this.pathIndex++}return this.yaw+=da(this.yaw,this.targetYaw)*Math.min(1,t*8.5),s}_updatePose(t,e,n,s,r){let o=this.cfg,a=this.state==="hunt",l=o.crawl,c=o.mannequin&&this.state==="idle",h=this.speed>.15?st(this.speed/1.4,0,1.3):0;this.animPhase+=n*(l?3.3:2.35);let u=Math.sin(this.animPhase),d=(a?.62:.48)*h;this.twitchNext-=t,this.twitchNext<=0&&(this.twitchNext=2.2+Math.random()*(o.mannequin?2.6:4.2),this.twitchT=.18,this.twitchDir=Math.random()<.5?-1:1),this.twitchT=Math.max(0,this.twitchT-t);let f=this.twitchT>0?Math.sin(this.twitchT/.18*Math.PI):0,g=Math.sin(e*1.55+this.x*.7)*.5+.5;if(this.torso&&this.torso.scale.set(1.05+g*.015,1+g*.02,.68+g*.01),c){this.legs[0].rotation.x=Et(this.legs[0].rotation.x,0,18,t),this.legs[1].rotation.x=Et(this.legs[1].rotation.x,0,18,t),this.body.position.y=Et(this.body.position.y,0,18,t),this.body.rotation.x=Et(this.body.rotation.x,.02,10,t),this.arms[0].rotation.x=Et(this.arms[0].rotation.x,.02,14,t),this.arms[1].rotation.x=Et(this.arms[1].rotation.x,-.02,14,t),this.arms[0].rotation.z=Et(this.arms[0].rotation.z,.02,14,t),this.arms[1].rotation.z=Et(this.arms[1].rotation.z,-.02,14,t),this.head.rotation.y=Et(this.head.rotation.y,0,6,t),this.head.rotation.x=Et(this.head.rotation.x,.06,6,t),this.head.rotation.z=Et(this.head.rotation.z,.42,4,t),this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.yaw;return}this.legs[0].rotation.x=Et(this.legs[0].rotation.x,u*d*(l?.85:1),14,t),this.legs[1].rotation.x=Et(this.legs[1].rotation.x,-u*d*(l?.85:1),14,t);let y=Math.abs(Math.cos(this.animPhase))*(a?.08:.05)*Math.min(1,h),x=l?a?-.32:-.24:0;this.body.position.y=Et(this.body.position.y,y+x,10,t);let p;l?p=(a?.86:.56)+Math.sin(e*1.4)*.02:p=a?.34:.15+Math.sin(e*.9)*.025,this.body.rotation.x=Et(this.body.rotation.x,p,5,t);let M,_;if(l)a?(M=-1.25+Math.sin(e*10.5)*.22+u*.25*h,_=-1.25-Math.sin(e*10.5)*.22-u*.25*h):(M=-.95+u*.42*h+Math.sin(e*1.6)*.05,_=-.95-u*.42*h-Math.sin(e*1.6)*.05);else if(a){let L=o.mannequin?1.05:1.28;M=-L+Math.sin(e*8.3)*.09,_=-L+.2+Math.cos(e*7.1)*.09}else M=.08+u*.2*h+Math.sin(e*1.2)*.04,_=.08-u*.2*h+Math.cos(e*1.05)*.04;this.arms[0].rotation.x=Et(this.arms[0].rotation.x,M,7,t),this.arms[1].rotation.x=Et(this.arms[1].rotation.x,_,7,t);let S=l?.24:.08;this.arms[0].rotation.z=S+Math.sin(e*.8)*.02+f*.1,this.arms[1].rotation.z=-S-Math.cos(e*.75)*.02-f*.08,this.arms[0].position.y=1.88+g*.02,this.arms[1].position.y=1.88+g*.02;let R=l?-.4:0;if(a&&s<16){let L=st(da(this.yaw,Math.atan2(this.playerX-this.x,this.playerZ-this.z)),-.9,.9);this.head.rotation.y=Et(this.head.rotation.y,L,8,t),this.head.rotation.x=Et(this.head.rotation.x,.08+R,6,t),this.head.rotation.z=Et(this.head.rotation.z,(o.mannequin?.46:.3)+Math.sin(e*3.3)*.05,6,t)}else{let L=this.state==="idle"||this.state==="search"||this.state==="investigate",O=this.jerkPose?st(da(this.yaw,Math.atan2(this.playerX-this.x,this.playerZ-this.z)),-1.2,1.2):0,b=this.jerkPose?O:L?Math.sin(e*1.7+this.x*.3)*(o.mannequin?.3:.55):Math.sin(e*.6+this.z)*.14;this.head.rotation.y=Et(this.head.rotation.y,b,this.jerkPose?18:2.4,t),this.head.rotation.x=Et(this.head.rotation.x,.03+R,3,t),this.head.rotation.z=Et(this.head.rotation.z,.2+Math.sin(e*.8)*.05,3,t)}f>0&&(this.head.rotation.z+=this.twitchDir*(o.mannequin?.55:.38)*f,this.head.rotation.y+=this.twitchDir*.16*f);let E=Math.sin(e*13+this.x*2)*.006;this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.yaw+E}startAttack(t,e,n){this.state="attack",this.attackT=0;let s=t.x+n.x*2.92,r=t.z+n.z*2.92;this.root.position.set(s,0,r),this.root.rotation.set(0,e,0),this.root.scale.setScalar(1.5*(this.cfg.crawl?.86:1)),this.root.visible=!0,this.head.rotation.set(-.06,0,this.cfg.mannequin?.42:.3),this.arms[0].rotation.set(-1.35,0,.32),this.arms[1].rotation.set(-1.2,0,-.32)}updateAttack(t,e){this.attackT+=t;let n=Math.sin(e*42)*.012;this.body.position.set(Math.sin(e*53)*.012,-.6+n,Math.cos(e*47)*.012),this.body.rotation.x=.55+Math.sin(e*31)*.03,this.head.rotation.z=.28+Math.sin(e*22)*.09,this.head.rotation.y=Math.sin(e*17)*.08,this.head.rotation.x=-.05+Math.sin(e*27)*.04,this.arms[0].rotation.x=-1.45+Math.sin(e*36)*.16,this.arms[1].rotation.x=-1.25+Math.cos(e*33)*.16;let s=this.cfg.attackGlow,r=Math.sin(e*50)*.2;this.faceMat.color.setRGB(s[0]+r,s[1]+r*.25,s[2]+r*.2)}recoverFromAttack(){let t=this.cfg;this.state="patrol",this.stateTimer=0,this.attackT=0,this.speed=0,this.path=[],this.pathIndex=0,this.root.scale.setScalar(t.scale||1),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.head.rotation.set(0,0,t.mannequin?.42:.3),this.arms[0].rotation.set(0,0,.08),this.arms[1].rotation.set(0,0,-.08),this.arms[0].position.y=1.88,this.arms[1].position.y=1.88,this.legs[0].rotation.set(0,0,0),this.legs[1].rotation.set(0,0,0),this.faceMat.color.setRGB(t.faceGlow[0],t.faceGlow[1],t.faceGlow[2]),this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.yaw,0),this.root.visible=!0}}});var pa,Pd=we(()=>{di();pa=class{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.masterVolume=.82,this.heartTimer=0,this.ambientTimer=9,this.chaseTarget=0,this.ambientLevel=1,this.ambientTarget=1,this.onAmbient=null,this.voiceTimer=0,this._lastVoice={vol:-1,pan:0,occ:!1},this._entityPos={x:0,z:0},this._listener={x:0,y:1.6,z:0}}_setPannerPos(t,e,n,s){t&&(t.positionX?(t.positionX.value=e,t.positionY.value=n,t.positionZ.value=s):t.setPosition&&t.setPosition(e,n,s))}_makePanner(t=3,e=.85,n=45){let s=this.ctx;if(!s.createPanner)return null;let r=s.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=t,r.maxDistance=n,r.rolloffFactor=e,this._setPannerPos(r,0,1.5,0),r}setListener(t,e,n,s=0,r=0){if(this._listener.x=t,this._listener.y=e,this._listener.z=n,!this.ctx)return;let o=this.ctx.listener,a=-Math.sin(s)*Math.cos(r),l=Math.sin(r),c=-Math.cos(s)*Math.cos(r);o.positionX?(o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o.forwardX.value=a,o.forwardY.value=l,o.forwardZ.value=c,o.upX.value=0,o.upY.value=1,o.upZ.value=0):o.setPosition&&(o.setPosition(t,e,n),o.setOrientation&&o.setOrientation(a,l,c,0,1,0))}_ambPos(t=6,e=13){let n=this._listener,s=Math.random()*Math.PI*2,r=t+Math.random()*(e-t);return{x:n.x+Math.cos(s)*r,y:.5+Math.random()*2.3,z:n.z+Math.sin(s)*r}}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:this.masterVolume,this._baseVolume=this.masterVolume;let n=e.createDynamicsCompressor();if(n.threshold.value=-15,n.knee.value=18,n.ratio.value=5,n.attack.value=.004,n.release.value=.25,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.footBus=e.createGain(),this.footBus.gain.value=1,this.footLP=e.createBiquadFilter(),this.footLP.type="lowpass",this.footLP.frequency.value=18e3,this.footLP.Q.value=.5,this.footBus.connect(this.footLP),this.footPanner=this._makePanner(2.6,1.05,42),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.6,2.4),this.reverbOut=e.createGain(),this.reverbOut.gain.value=.5,this.reverb.connect(this.reverbOut),this.reverbOut.connect(this.master),this.footPanner){this.footLP.connect(this.footPanner),this.footPanner.connect(this.master);let s=e.createGain();s.gain.value=.42,this.footPanner.connect(s).connect(this.reverb)}else this.footLP.connect(this.master);this.whiteBuf=this._makeNoise(2.5,!1),this.brownBuf=this._makeNoise(3.5,!0),this.pinkBuf=this._makePinkNoise(4),this._buildAmbient(),this._buildChase(),this._buildEntityVoice(),this._buildProximity(),this.ready=!0}_buildProximity(){let t=this.ctx;this.proxGain=t.createGain(),this.proxGain.gain.value=1e-4,this.proxGain.connect(this.master);let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=260,e.connect(this.proxGain);for(let[o,a]of[[43,.3],[47.5,.22],[92,.1]]){let l=t.createOscillator();l.type="sawtooth",l.frequency.value=o;let c=t.createGain();c.gain.value=a,l.connect(c).connect(e),l.start()}let n=t.createOscillator();n.frequency.value=1.7;let s=t.createGain();s.gain.value=.22,n.connect(s).connect(e.frequency),n.start();let r=t.createGain();r.gain.value=.05,r.connect(this.proxGain);for(let o of[2950,3120]){let a=t.createOscillator();a.type="sine",a.frequency.value=o;let l=t.createGain();l.gain.value=.3,a.connect(l).connect(r),a.start()}this.proxTarget=0}setProximity(t){if(this.proxTarget=st(t,0,1),!this.ctx||!this.proxGain)return;let e=this.ctx.currentTime;this.proxGain.gain.cancelScheduledValues(e),this.proxGain.gain.setTargetAtTime(Math.max(1e-4,this.proxTarget*.26),e,.25)}_makeNoise(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++){let c=Math.random()*2-1;e?(a=(a+.02*c)/1.02,o[l]=a*3.6):o[l]=c}return r}_makePinkNoise(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),o=0,a=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){let g=Math.random()*2-1;o=.99886*o+g*.0555179,a=.99332*a+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,r[f]=(o+a+l+c+h+u+d+g*.5362)*.11,d=g*.115926}return s}_makeImpulse(t,e){let n=this.ctx,s=n.sampleRate,r=Math.floor(s*t),o=n.createBuffer(2,r,s),a=[[.011,.5],[.024,.36],[.043,.26],[.061,.18],[.089,.12]];for(let l=0;l<2;l++){let c=o.getChannelData(l),h=0;for(let u=0;u<r;u++){let d=u/r,f=Math.random()*2-1;h=h*.72+f*.28,c[u]=h*Math.pow(1-d,e)*(u<s*.015?u/(s*.015):1)}for(let[u,d]of a){let f=Math.floor(s*u*(l===0?1:1.13));f<r&&(c[f]+=(l===0?1:-1)*d*.85)}}return o}_loopNoise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(),e}_buildAmbient(){let t=this.ctx;this.ambBus=t.createGain(),this.ambBus.gain.value=1,this.ambBus.connect(this.master);let e=this._loopNoise(this.pinkBuf),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260;let s=t.createGain();s.gain.value=.34,e.connect(n).connect(s).connect(this.ambBus),this.humGain=t.createGain(),this.humGain.gain.value=.5,this.humGain.connect(this.ambBus);let r=[[60,"triangle",.045],[120,"sine",.026],[180,"sine",.012],[240,"sine",.007],[300,"sine",.0035]];for(let[p,M,_]of r){let S=t.createOscillator();S.type=M,S.frequency.value=p;let R=t.createGain();R.gain.value=_,S.connect(R).connect(this.humGain),S.start()}let o=this._loopNoise(this.whiteBuf),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=3100,a.Q.value=3.5;let l=t.createGain();l.gain.value=.016,o.connect(a).connect(l).connect(this.humGain);let c=t.createOscillator();c.frequency.value=.13;let h=t.createGain();h.gain.value=.07,c.connect(h).connect(this.humGain.gain),c.start();let u=t.createGain();u.gain.value=.075,u.connect(this.ambBus);for(let[p,M]of[[38.5,.6],[39.2,.45],[57.7,.2]]){let _=t.createOscillator();_.type="sine",_.frequency.value=p;let S=t.createGain();S.gain.value=M;let R=t.createBiquadFilter();R.type="lowpass",R.frequency.value=120,_.connect(S).connect(R).connect(u),_.start()}let d=t.createOscillator();d.frequency.value=.06;let f=t.createGain();f.gain.value=.03,d.connect(f).connect(u.gain),d.start();let g=this._loopNoise(this.brownBuf),y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=420,y.Q.value=.45;let x=t.createGain();x.gain.value=.22,g.connect(y).connect(x).connect(this.ambBus)}_buildChase(){let t=this.ctx;this.chaseGain=t.createGain(),this.chaseGain.gain.value=1e-4,this.chaseGain.connect(this.master);let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=420,e.Q.value=1.2;let n=t.createGain();n.gain.value=.62,e.connect(n).connect(this.chaseGain);for(let[f,g,y]of[[55,"sawtooth",.26],[58.27,"sawtooth",.22],[82.41,"sawtooth",.16],[110,"triangle",.1]]){let x=t.createOscillator();x.type=g,x.frequency.value=f;let p=t.createGain();p.gain.value=y,x.connect(p).connect(e),x.start()}let s=t.createOscillator();s.frequency.value=2.15;let r=t.createGain();r.gain.value=.36,s.connect(r).connect(n.gain),s.start();let o=t.createGain();o.gain.value=.055,o.connect(this.chaseGain);for(let f of[466.16,493.88,233.08]){let g=t.createOscillator();g.type="sine",g.frequency.value=f;let y=t.createGain();y.gain.value=f>400?.22:.5,g.connect(y).connect(o),g.start()}let a=t.createOscillator();a.frequency.value=5.3;let l=t.createGain();l.gain.value=.025,a.connect(l).connect(o.gain),a.start();let c=t.createOscillator();c.type="sine",c.frequency.value=38;let h=t.createGain();h.gain.value=0;let u=t.createOscillator();u.frequency.value=2.15;let d=t.createGain();d.gain.value=.2,u.connect(d).connect(h.gain),c.connect(h).connect(this.chaseGain),c.start(),u.start()}_buildEntityVoice(){let t=this.ctx;this.entityGain=t.createGain(),this.entityGain.gain.value=1e-4,this.entityLP=t.createBiquadFilter(),this.entityLP.type="lowpass",this.entityLP.frequency.value=18e3,this.entityLP.Q.value=.4,this.entityGain.connect(this.entityLP);let e=this.entityLP;this.entityPanner=this._makePanner(3,.8,42),this.entityPanner?(this.entityLP.connect(this.entityPanner),e=this.entityPanner):t.createStereoPanner&&(this.entityPan=t.createStereoPanner(),this.entityPan.pan.value=0,this.entityLP.connect(this.entityPan),e=this.entityPan),e.connect(this.master);let n=t.createGain();n.gain.value=.46,e.connect(n).connect(this.reverb);let s=t.createGain();s.gain.value=1,s.connect(this.entityGain);let r=this._loopNoise(this.brownBuf),o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=240,o.Q.value=1.3;let a=t.createGain();a.gain.value=.85,r.connect(o).connect(a).connect(s);let l=t.createOscillator();l.type="sawtooth",l.frequency.value=44;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=140;let h=t.createGain();h.gain.value=.35,l.connect(c).connect(h).connect(s),l.start();let u=t.createOscillator();u.frequency.value=.31;let d=t.createGain();d.gain.value=3.5,u.connect(d).connect(l.frequency),u.start();let f=this._loopNoise(this.whiteBuf),g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=540,g.Q.value=.9;let y=t.createGain();y.gain.value=.1,f.connect(g).connect(y).connect(s);let x=t.createOscillator();x.frequency.value=.42;let p=t.createGain();p.gain.value=.07,x.connect(p).connect(y.gain),x.start()}setVolume(t){this.masterVolume=st(t,0,1),this.ctx&&this.master&&!this.muted&&this.master.gain.setTargetAtTime(this.masterVolume,this.ctx.currentTime,.05)}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:this.masterVolume,this.ctx.currentTime,.05)}setPaused(t){this.ctx&&(t?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}reset(){if(this.heartTimer=0,this.ambientTimer=7,this.chaseTarget=0,this.ambientTarget=1,this.ambientLevel=1,this.proxTarget=0,this._lastVoice={vol:-1,pan:0,occ:!1},!this.ctx)return;if(this.proxGain){let e=this.ctx.currentTime;this.proxGain.gain.cancelScheduledValues(e),this.proxGain.gain.setTargetAtTime(1e-4,e,.1)}this.entityLP&&this.entityLP.frequency.setTargetAtTime(18e3,this.ctx.currentTime,.1),this.footLP&&this.footLP.frequency.setTargetAtTime(18e3,this.ctx.currentTime,.1);let t=this.ctx.currentTime;this.chaseGain.gain.cancelScheduledValues(t),this.chaseGain.gain.setTargetAtTime(1e-4,t,.12),this.entityGain.gain.cancelScheduledValues(t),this.entityGain.gain.setTargetAtTime(1e-4,t,.1),this.ambBus.gain.cancelScheduledValues(t),this.ambBus.gain.setTargetAtTime(1,t,.1)}setChase(t){if(this.chaseTarget=st(t,0,1),!this.ctx)return;let e=this.ctx.currentTime,n=this.chaseGain.gain;n.cancelScheduledValues(e),n.setTargetAtTime(Math.max(1e-4,this.chaseTarget*.32),e,.35)}setAmbientLevel(t){this.ambientTarget=t,this.ctx&&this.ambBus.gain.setTargetAtTime(t,this.ctx.currentTime,.8)}setEntityVoice(t,e,n={}){if(!this.ctx)return;let s=this.ctx.currentTime,r=!!n.occluded;typeof n.x=="number"&&(this._entityPos.x=n.x,this._entityPos.z=n.z);let o=st(t,1e-4,1)*(r?.62:1);(Math.abs(o-this._lastVoice.vol)>.015||r!==this._lastVoice.occ)&&(this.entityGain.gain.setTargetAtTime(o,s,.18),this._lastVoice.vol=o,this._lastVoice.occ=r),this.entityLP&&this.entityLP.frequency.setTargetAtTime(r?420:18e3,s,.12),this.footLP&&this.footLP.frequency.setTargetAtTime(r?380:18e3,s,.12),this.entityPanner?this._setPannerPos(this.entityPanner,this._entityPos.x,1.55,this._entityPos.z):this.entityPan&&Math.abs(e-this._lastVoice.pan)>.03&&(this.entityPan.pan.setTargetAtTime(st(e,-1,1),s,.12),this._lastVoice.pan=e),this.footPanner&&this._setPannerPos(this.footPanner,this._entityPos.x,1.2,this._entityPos.z)}update(t,{fear:e=0,active:n=!0}={}){if(this.ready&&(this.ambientLevel+=(this.ambientTarget-this.ambientLevel)*Math.min(1,t*2),!!n&&(e>.14?(this.heartTimer-=t,this.heartTimer<=0&&(this._playHeart(e),this.heartTimer=Mn(.92,.38,st(e,0,1))*(.94+Math.random()*.12))):this.heartTimer=Math.min(this.heartTimer,.15),this.ambientLevel>.5&&this.chaseTarget<.05&&(this.ambientTimer-=t,this.ambientTimer<=0)))){let s=["thud","creak","drip","zap","clang","drip","slam"],r=s[Math.floor(Math.random()*s.length)];this._playAmbientEvent(r),this.onAmbient&&this.onAmbient(r),this.ambientTimer=7+Math.random()*10-e*3-this.proxTarget*2}}_tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,vol:r=.2,when:o=0,pan:a=0,reverb:l=0,attack:c=.006,hold:h=0,curve:u="exp",pos:d=null,occluded:f=!1,bus:g=null}){let y=this.ctx;if(!y)return;let x=y.currentTime+o,p=y.createOscillator();p.type=t,p.frequency.setValueAtTime(e,x),n!==null&&n!==e&&(u==="exp"?p.frequency.exponentialRampToValueAtTime(Math.max(1,n),x+s):p.frequency.linearRampToValueAtTime(Math.max(1,n),x+s));let M=y.createGain();M.gain.setValueAtTime(1e-4,x),M.gain.linearRampToValueAtTime(r,x+c),h>0&&M.gain.setValueAtTime(r,x+c+h),M.gain.exponentialRampToValueAtTime(1e-4,x+s);let _=M;if(d&&y.createPanner){let S=this._makeAmbPanner(d,f);M.connect(S),_=S}else if(!g&&y.createStereoPanner&&a!==0){let S=y.createStereoPanner();S.pan.value=st(a,-1,1),M.connect(S),_=S}if(g)_.connect(g);else if(_.connect(this.sfxBus),l>0){let S=y.createGain();S.gain.value=l,_.connect(S).connect(this.reverb)}p.connect(M),p.start(x),p.stop(x+s+.05)}_makeAmbPanner(t,e){let n=this.ctx,s=this._makePanner(4,.72,48);if(this._setPannerPos(s,t.x,t.y,t.z),e){let r=n.createBiquadFilter();return r.type="lowpass",r.frequency.value=650,r.Q.value=.4,s.connect(r),r}return s}_noise({dur:t=.2,type:e="lowpass",f0:n=500,f1:s=null,q:r=.8,vol:o=.3,when:a=0,attack:l=.005,pan:c=0,reverb:h=0,buf:u="white",rate:d=1,pos:f=null,occluded:g=!1,bus:y=null}){let x=this.ctx;if(!x)return;let p=x.currentTime+a,M=x.createBufferSource();M.buffer=u==="brown"?this.brownBuf:u==="pink"?this.pinkBuf:this.whiteBuf,M.loop=!0,M.playbackRate.value=d;let _=x.createBiquadFilter();_.type=e,_.frequency.setValueAtTime(n,p),s!==null&&_.frequency.exponentialRampToValueAtTime(Math.max(20,s),p+t),_.Q.value=r;let S=x.createGain();S.gain.setValueAtTime(1e-4,p),S.gain.linearRampToValueAtTime(o,p+l),S.gain.exponentialRampToValueAtTime(1e-4,p+t);let R=S;if(f&&x.createPanner){let E=this._makeAmbPanner(f,g);S.connect(E),R=E}else if(!y&&x.createStereoPanner&&c!==0){let E=x.createStereoPanner();E.pan.value=st(c,-1,1),S.connect(E),R=E}if(M.connect(_).connect(S),y)R.connect(y);else if(R.connect(this.sfxBus),h>0){let E=x.createGain();E.gain.value=h,R.connect(E).connect(this.reverb)}M.start(p,Math.random()*1.5),M.stop(p+t+.05)}_playHeart(t){let e=.22+t*.42;this._tone({type:"sine",f0:58,f1:34,dur:.16,vol:e,attack:.012}),this._tone({type:"sine",f0:50,f1:30,dur:.2,vol:e*.62,when:.155,attack:.012})}_playAmbientEvent(t){switch(t){case"thud":{let e=this._ambPos(7,14);this._tone({type:"sine",f0:62,f1:30,dur:.55,vol:.34,attack:.01,reverb:.5,pos:e}),this._noise({dur:.5,type:"lowpass",f0:140,vol:.22,attack:.02,buf:"brown",reverb:.6,pos:e});break}case"creak":{let e=this._ambPos(6,12);this._tone({type:"sawtooth",f0:310,f1:248,dur:.7,vol:.028,attack:.2,reverb:.9,pos:e}),this._tone({type:"triangle",f0:420,f1:380,dur:.65,vol:.03,attack:.2,reverb:.8,when:.12,pos:e}),this._noise({dur:.6,type:"bandpass",f0:740,f1:600,q:2,vol:.04,attack:.15,reverb:.5,pos:e});break}case"drip":{let e=this._ambPos(4,9);this._tone({type:"sine",f0:1500,f1:860,dur:.09,vol:.05,attack:.002,reverb:1.3,pos:e}),this._tone({type:"sine",f0:1300,f1:780,dur:.08,vol:.035,when:.27,attack:.002,reverb:1.3,pos:e});break}case"clang":{let e=this._ambPos(6,13);for(let[n,s]of[[286,.05],[451,.035],[733,.03],[1180,.02]])this._tone({type:"sine",f0:n,f1:n*.995,dur:1.1,vol:s,attack:.003,reverb:1.5,pos:e});this._noise({dur:.3,type:"bandpass",f0:900,q:3,vol:.07,attack:.003,reverb:1.2,pos:e});break}case"zap":{let e=this._ambPos(5,10);this._noise({dur:.42,type:"bandpass",f0:3200,q:4,vol:.12,attack:.01,reverb:.3,pos:e}),this._tone({type:"sawtooth",f0:120,dur:.36,vol:.035,attack:.01,pos:e}),this._tone({type:"square",f0:60,dur:.22,vol:.03,when:.15,attack:.005,pos:e});break}case"slam":{let e=this._ambPos(5,12);this._tone({type:"sine",f0:78,f1:32,dur:.34,vol:.4,attack:.004,reverb:.7,pos:e}),this._noise({dur:.22,type:"lowpass",f0:620,f1:120,vol:.32,attack:.004,reverb:.8,pos:e,buf:"brown"});for(let[n,s]of[[310,0],[523,.03],[840,.06]])this._tone({type:"triangle",f0:n,f1:n*.97,dur:.35,vol:.035,when:s,attack:.004,reverb:1.1,pos:e});break}default:break}}footstep(t="walk"){if(!this.ready)return;let e=(Math.random()-.5)*.22;t==="sprint"?(this._noise({dur:.19,type:"lowpass",f0:520,f1:180,q:.7,vol:.62,pan:e,buf:"brown"}),this._tone({type:"sine",f0:78,f1:46,dur:.13,vol:.34,pan:e,attack:.006}),this._noise({dur:.09,type:"bandpass",f0:1250,f1:700,q:1.1,vol:.16,when:.008,pan:e})):t==="crouch"?(this._noise({dur:.12,type:"lowpass",f0:280,f1:130,q:.7,vol:.22,pan:e,buf:"brown"}),this._tone({type:"sine",f0:60,f1:40,dur:.09,vol:.1,pan:e,attack:.008})):(this._noise({dur:.16,type:"lowpass",f0:380,f1:150,q:.7,vol:.4,pan:e,buf:"brown"}),this._tone({type:"sine",f0:68,f1:44,dur:.1,vol:.22,pan:e,attack:.007}),this._noise({dur:.075,type:"bandpass",f0:1100,f1:650,q:1.2,vol:.085,when:.006,pan:e}))}entityStep(t=.3,e=0,n=!1){if(!this.ready)return;let s=st(t,0,1),r=this.footBus||null;this._tone({type:"sine",f0:n?66:54,f1:28,dur:n?.26:.34,vol:.5*s,pan:e,attack:.012,bus:r}),this._noise({dur:.25,type:"lowpass",f0:170,f1:70,q:.8,vol:.42*s,pan:e,buf:"brown",attack:.01,bus:r}),n&&this._noise({dur:.1,type:"bandpass",f0:900,q:1.5,vol:.06*s,pan:e,when:.02,bus:r})}engineChug(){this.ready&&(this._tone({type:"triangle",f0:78,f1:46,dur:.22,vol:.16,attack:.01,reverb:.18,bus:this.footBus||null}),this._noise({dur:.16,type:"lowpass",f0:220,f1:90,vol:.14,buf:"brown",attack:.01,bus:this.footBus||null}))}generatorDone(){this.ready&&(this._tone({type:"sawtooth",f0:56,f1:62,dur:1.25,vol:.12,attack:.05,reverb:.35}),this._tone({type:"triangle",f0:112,f1:124,dur:1,vol:.06,attack:.04,reverb:.3}),this._noise({dur:.9,type:"lowpass",f0:180,f1:90,vol:.11,buf:"brown",attack:.05,reverb:.3}))}valveTurn(){this.ready&&(this._tone({type:"sawtooth",f0:520,f1:430,dur:.16,vol:.032,attack:.015,reverb:.35}),this._noise({dur:.14,type:"bandpass",f0:1700,f1:1300,q:2.4,vol:.06,attack:.01,reverb:.25}))}valveDone(){this.ready&&(this._tone({type:"sine",f0:124,f1:52,dur:.5,vol:.1,attack:.01,reverb:.45}),this._noise({dur:.45,type:"bandpass",f0:340,f1:210,q:1.5,vol:.11,attack:.02,reverb:.35}),this._noise({dur:.8,type:"lowpass",f0:900,f1:400,vol:.04,attack:.05,when:.15,reverb:.5}))}pickup(t="fuse"){if(this.ready)if(t==="note")this._noise({dur:.16,type:"bandpass",f0:2400,f1:1200,q:1.4,vol:.14,attack:.015,reverb:.25}),this._noise({dur:.12,type:"highpass",f0:3200,vol:.05,when:.09,attack:.01}),this._tone({type:"triangle",f0:330,f1:294,dur:.22,vol:.03,when:.03,attack:.02,reverb:.4});else if(t==="battery")this._noise({dur:.08,type:"bandpass",f0:2400,q:2,vol:.16,attack:.002}),this._tone({type:"triangle",f0:392,f1:392,dur:.16,vol:.13,when:.04,reverb:.4}),this._tone({type:"triangle",f0:587.3,f1:587.3,dur:.24,vol:.12,when:.12,reverb:.5});else if(t==="bottle")this._noise({dur:.07,type:"bandpass",f0:1800,q:2.4,vol:.12,attack:.002}),this._tone({type:"triangle",f0:523,f1:470,dur:.14,vol:.08,when:.02,reverb:.35});else if(t==="almond"){this._noise({dur:.12,type:"bandpass",f0:2900,f1:1900,q:2.5,vol:.1,attack:.005});for(let[e,n]of[[.16,190],[.34,165],[.52,180]])this._tone({type:"sine",f0:n,f1:n*.72,dur:.12,vol:.12,when:e,attack:.02})}else t==="tape"?(this._noise({dur:.05,type:"bandpass",f0:2200,q:2,vol:.12,attack:.002}),this._tone({type:"triangle",f0:196,dur:.5,vol:.05,when:.1,attack:.05,reverb:.4}),this._tone({type:"sawtooth",f0:92,f1:104,dur:.45,vol:.025,when:.1,attack:.08})):(this._tone({type:"sine",f0:1568,f1:1568,dur:.32,vol:.11,attack:.002,reverb:.7}),this._tone({type:"sine",f0:2093,f1:2093,dur:.28,vol:.08,when:.055,attack:.002,reverb:.7}),this._tone({type:"sine",f0:2637,f1:2637,dur:.4,vol:.06,when:.115,attack:.002,reverb:.8}),this._tone({type:"sine",f0:160,f1:96,dur:.16,vol:.22,attack:.004}),this._noise({dur:.06,type:"bandpass",f0:1900,q:2,vol:.1,attack:.002}))}doorLocked(t=0){if(this.ready){for(let e=0;e<(t>=3?1:2);e++)this._tone({type:"square",f0:86,f1:70,dur:.1,vol:.06,when:e*.17}),this._noise({dur:.1,type:"bandpass",f0:2600,q:2.4,vol:.07,when:e*.17+.015,reverb:.3});this._tone({type:"sine",f0:120,f1:70,dur:.16,vol:.12})}}pulse(){if(this.ready){for(let t=0;t<2;t++){let e=t*.42;this._tone({type:"sine",f0:1175,f1:1175,dur:.38,vol:.09-t*.03,when:e,attack:.01,reverb:1}),this._tone({type:"sine",f0:1760,f1:1760,dur:.5,vol:.035-t*.012,when:e+.01,attack:.01,reverb:1.2})}this._noise({dur:.22,type:"bandpass",f0:2300,q:2,vol:.035,attack:.02,reverb:.6})}}stinger(){this.ready&&(this._tone({type:"sawtooth",f0:520,f1:68,dur:.95,vol:.2,attack:.01,reverb:.5}),this._tone({type:"sawtooth",f0:784,f1:103,dur:1,vol:.13,attack:.01,reverb:.5}),this._tone({type:"sine",f0:86,f1:28,dur:.8,vol:.5,attack:.012}),this._noise({dur:.8,type:"highpass",f0:900,f1:300,vol:.22,attack:.02,reverb:.6}))}chaseScrape(t=0){this.ready&&(this._noise({dur:.24,type:"bandpass",f0:1500,f1:800,q:4.5,vol:.11,attack:.02,pan:t,reverb:.4}),this._tone({type:"sawtooth",f0:190,f1:85,dur:.2,vol:.035,pan:t}))}jumpscare(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createWaveShaper(),s=new Float32Array(1024);for(let a=0;a<1024;a++){let l=a/1023*2-1;s[a]=Math.tanh(l*4.2)}n.curve=s;let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.34,e+.008),r.gain.setValueAtTime(.3,e+.5),r.gain.exponentialRampToValueAtTime(1e-4,e+1.25),n.connect(r).connect(this.sfxBus);let o=t.createGain();o.gain.value=.35,r.connect(o).connect(this.reverb);for(let[a,l,c]of[[210,760,0],[340,1180,7],[520,1720,-9],[890,2480,12]]){let h=t.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(a,e),h.frequency.exponentialRampToValueAtTime(l,e+.45),h.frequency.exponentialRampToValueAtTime(l*.72,e+1.2),h.detune.value=c;let u=t.createGain();u.gain.value=.3,h.connect(u).connect(n),h.start(e),h.stop(e+1.35)}this._tone({type:"sawtooth",f0:2300,f1:3150,dur:.9,vol:.07,attack:.005,reverb:.3}),this._noise({dur:.95,type:"bandpass",f0:3400,f1:1300,q:.7,vol:.5,attack:.004,reverb:.4}),this._noise({dur:1.3,type:"lowpass",f0:420,f1:90,vol:.6,attack:.004,buf:"brown"}),this._tone({type:"sine",f0:72,f1:26,dur:1.3,vol:.8,attack:.008})}powerUp(){if(!this.ready)return;for(let e=0;e<3;e++){let n=e*.24;this._tone({type:"sine",f0:110,f1:58,dur:.16,vol:.34,when:n,attack:.004}),this._noise({dur:.1,type:"bandpass",f0:2100,q:2.4,vol:.16,when:n,attack:.002,reverb:.3}),this._tone({type:"square",f0:62,dur:.05,vol:.05,when:n+.02})}this._tone({type:"sawtooth",f0:42,f1:130,dur:1.1,vol:.12,when:.72,attack:.3,curve:"exp"}),this._noise({dur:1.2,type:"lowpass",f0:180,f1:3400,q:1.5,vol:.25,when:.72,attack:.5,reverb:.4}),this._tone({type:"sine",f0:80,f1:34,dur:.8,vol:.55,when:1.85,attack:.005}),this._noise({dur:.35,type:"bandpass",f0:4200,q:2.5,vol:.22,when:1.85,attack:.004,reverb:.5}),[196,246.94,293.66,392,587.33].forEach((e,n)=>{this._tone({type:"sine",f0:e,dur:5.5,vol:.055,when:2.5+n*.07,attack:1.4,hold:2.2,reverb:1.1}),this._tone({type:"triangle",f0:e*2,dur:4.2,vol:.018,when:2.6+n*.09,attack:1.2,hold:1.2,reverb:1})})}doorCreak(t=0){this.ready&&(this._tone({type:"sawtooth",f0:104,f1:148,dur:1.3,vol:.05,when:t,attack:.2,reverb:.7}),this._tone({type:"triangle",f0:210,f1:168,dur:1.5,vol:.04,when:t+.1,attack:.3,reverb:.8}),this._noise({dur:1.4,type:"bandpass",f0:620,f1:880,q:1.4,vol:.09,when:t,attack:.2,reverb:.6,buf:"brown"}))}emptyBattery(){this.ready&&this._noise({dur:.06,type:"bandpass",f0:1600,q:2,vol:.08,attack:.002})}lowBatteryTick(){this.ready&&this._tone({type:"sine",f0:2100,dur:.04,vol:.025,attack:.002})}throwWhoosh(){this.ready&&(this._noise({dur:.22,type:"bandpass",f0:700,f1:2400,q:1.6,vol:.16,attack:.03}),this._tone({type:"sine",f0:180,f1:320,dur:.18,vol:.04,attack:.02}))}bottleImpact(t,e){if(!this.ready)return;let n={x:t,y:.25,z:e};this._noise({dur:.12,type:"bandpass",f0:2600,q:3.5,vol:.34,attack:.002,pos:n,reverb:.7});for(let[s,r,o]of[[0,1480,.12],[.09,1190,.09],[.2,1640,.06],[.33,1310,.045]])this._tone({type:"triangle",f0:r,f1:r*.94,dur:.16,vol:o,when:s,attack:.003,reverb:.8,pos:n});this._tone({type:"sine",f0:110,f1:60,dur:.16,vol:.2,attack:.004,reverb:.4,pos:n})}lockerEnter(){this.ready&&(this._tone({type:"sawtooth",f0:160,f1:118,dur:.28,vol:.045,attack:.03,reverb:.3}),this._noise({dur:.22,type:"bandpass",f0:1350,f1:820,q:2.4,vol:.09,attack:.01,reverb:.3}),this._tone({type:"sine",f0:82,f1:54,dur:.16,vol:.12,attack:.004,when:.2}))}lockerExit(){this.ready&&(this._noise({dur:.2,type:"bandpass",f0:1050,f1:1700,q:2,vol:.09,attack:.02,reverb:.35}),this._tone({type:"sawtooth",f0:128,f1:176,dur:.3,vol:.045,attack:.04,reverb:.3}))}revive(){this.ready&&(this._noise({dur:.45,type:"bandpass",f0:520,f1:1300,q:1.2,vol:.16,attack:.12,reverb:.3}),this._tone({type:"sine",f0:174,f1:262,dur:.65,vol:.09,attack:.1,reverb:.5}),this._tone({type:"triangle",f0:349,f1:392,dur:.8,vol:.045,when:.15,attack:.2,reverb:.6}),this._tone({type:"sine",f0:64,f1:42,dur:.2,vol:.3,attack:.01}))}downed(){this.ready&&(this._tone({type:"sine",f0:74,f1:34,dur:.32,vol:.42,attack:.006}),this._noise({dur:.35,type:"lowpass",f0:420,f1:110,vol:.3,attack:.01,reverb:.4,buf:"brown"}),this._tone({type:"sawtooth",f0:96,f1:70,dur:.45,vol:.05,attack:.05,reverb:.5}))}ruleWarn(t){this.ready&&(t==="blackout"?(this._noise({dur:.6,type:"lowpass",f0:900,f1:180,vol:.12,attack:.08}),this._tone({type:"sine",f0:220,f1:165,dur:.55,vol:.07,attack:.05,reverb:.7})):t==="enrage"?(this._tone({type:"sawtooth",f0:58,f1:86,dur:.95,vol:.14,attack:.18,reverb:.9}),this._tone({type:"sine",f0:466,f1:349,dur:.5,vol:.045,when:.12,attack:.08,reverb:.6})):(this._noise({dur:.85,type:"bandpass",f0:600,f1:1400,q:2.2,vol:.09,attack:.25,reverb:1.1}),this._tone({type:"sine",f0:294,f1:294,dur:.9,vol:.035,attack:.3,reverb:1.2})))}blackoutOn(){this.ready&&(this._tone({type:"sine",f0:190,f1:48,dur:.85,vol:.2,attack:.01,reverb:.5}),this._noise({dur:.25,type:"lowpass",f0:1200,f1:180,vol:.16,attack:.003}))}blackoutOff(){this.ready&&(this._tone({type:"sine",f0:52,f1:210,dur:.7,vol:.16,attack:.06,reverb:.4}),this._noise({dur:.4,type:"bandpass",f0:1800,q:2,vol:.06,attack:.05}))}rageOn(){this.ready&&(this._tone({type:"sawtooth",f0:46,f1:72,dur:1.2,vol:.2,attack:.15,reverb:.9}),this._tone({type:"sawtooth",f0:92,f1:132,dur:.9,vol:.08,attack:.2,reverb:.8}),this._noise({dur:.8,type:"lowpass",f0:700,f1:260,vol:.16,attack:.1,buf:"brown"}))}rageOff(){this.ready&&(this._noise({dur:.7,type:"bandpass",f0:520,f1:180,q:1.2,vol:.1,attack:.12,reverb:.6}),this._tone({type:"sine",f0:98,f1:58,dur:.7,vol:.07,attack:.12}))}echoOn(){this.ready&&(this._tone({type:"sine",f0:620,f1:610,dur:1.6,vol:.07,attack:.4,reverb:1.4}),this._tone({type:"sine",f0:930,f1:920,dur:1.4,vol:.04,when:.15,attack:.4,reverb:1.4}))}echoOff(){this.ready&&this._tone({type:"sine",f0:400,f1:280,dur:.5,vol:.04,attack:.1,reverb:1})}holdoutOn(){if(this.ready){for(let t=0;t<2;t++)this._tone({type:"square",f0:392,f1:392,dur:.12,vol:.05,when:t*.32,attack:.01,reverb:.5}),this._tone({type:"square",f0:523,f1:523,dur:.14,vol:.05,when:t*.32+.13,attack:.01,reverb:.5});this._tone({type:"sawtooth",f0:55,f1:55,dur:1.4,vol:.06,attack:.4,reverb:.6})}}holdoutOff(){this.ready&&this._tone({type:"sine",f0:340,f1:120,dur:.55,vol:.09,attack:.03,reverb:.5})}holdoutBeacon(){this.ready&&(this._tone({type:"triangle",f0:587,f1:587,dur:.22,vol:.055,attack:.02,reverb:.9}),this._tone({type:"triangle",f0:440,f1:440,dur:.3,vol:.05,when:.22,attack:.02,reverb:.9}))}}});var ma,Nc=we(()=>{ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Rn,Sv,kc,Ev,Ni,Vs=we(()=>{gn();Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sv=new xr(-1,1,1,-1,0,1),kc=class extends Fe{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}},Ev=new kc,Ni=class{constructor(t){this._mesh=new J(Ev,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Sv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ws,zc=we(()=>{gn();Vs();Ws=class extends Rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ii.clone(t.uniforms),this.material=new Ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ni(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Ar,ga,Oc=we(()=>{Vs();Ar=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ga=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var xa,Ld=we(()=>{gn();Nc();zc();Oc();Oc();xa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ws(ma),this.copyPass.material.blending=Zn,this.clock=new na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ar!==void 0&&(o instanceof Ar?n=!0:o instanceof ga&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var ya,Id=we(()=>{gn();Vs();ya=class extends Rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}});var Dd,Ud=we(()=>{gn();Dd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Xs,Nd=we(()=>{gn();Vs();Nc();Ud();Xs=class i extends Rn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new pn(r,o,{type:Wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new pn(r,o,{type:Wn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Dd;this.highPassUniforms=Ii.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ma;this.copyUniforms=Ii.clone(h.uniforms),this.blendMaterial=new Ge({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new Ni(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ge({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Xs.BlurDirectionX=new ft(1,0);Xs.BlurDirectionY=new ft(0,1)});var kd,zd=we(()=>{kd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var va,Od=we(()=>{gn();Vs();zd();va=class extends Rn{constructor(){super();let t=kd;this.uniforms=Ii.clone(t.uniforms),this.material=new jo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ni(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Tv,_a,Fd=we(()=>{gn();Ld();Id();Nd();Od();zc();Tv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new ft(1920,1080)},uTerror:{value:0},uPulse:{value:0},uFlash:{value:0},uDead:{value:0},uFade:{value:0},uSat:{value:1},uReduceFx:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uTerror;
    uniform float uPulse;
    uniform float uFlash;
    uniform float uDead;
    uniform float uFade;
    uniform float uSat;
    uniform float uReduceFx;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;
      float aspect = uResolution.x / uResolution.y;
      vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
      float r = length(centered);

      float t2 = uTerror * uTerror;
      float calm = 1.0 - uReduceFx * 0.8;
      float wob = (t2 + uPulse * uPulse * 0.35) * calm;

      // \u6050\u60E7\u65F6\u7684\u547C\u5438\u5F0F\u626D\u66F2
      uv.x += (sin(uv.y * 17.0 + uTime * 5.3) * 0.0016 + sin(uv.y * 61.0 + uTime * 19.0) * 0.0007) * wob;
      uv.y += cos(uv.x * 13.0 + uTime * 4.1) * 0.0012 * wob;

      // \u5076\u53D1\u7684 VHS \u6C34\u5E73\u6495\u88C2
      float band = floor(uv.y * 42.0);
      float tearSeed = floor(uTime * 8.0);
      float tear = step(0.975, hash(vec2(band, tearSeed)));
      uv.x += tear * calm * (hash(vec2(band, tearSeed + 3.0)) - 0.5) * 0.045 * (t2 + uPulse * 0.6);
      uv = clamp(uv, 0.001, 0.999);

      // \u5F84\u5411\u8272\u6563
      float ca = (0.0010 + (uTerror * 0.0060 + uPulse * 0.0022) * (0.35 + 0.65 * calm)) * (0.25 + r * 1.9);
      vec2 dir = normalize(centered + vec2(1e-5));
      vec2 off = dir * ca * vec2(1.0 / aspect, 1.0);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;

      // \u8C03\u8272\uFF1A\u4F4E\u9971\u548C\u3001\u80F6\u7247 S \u66F2\u7EBF\u3001\u51B7\u6697\u90E8 / \u6696\u9AD8\u5149\u5206\u79BB
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float sat = 0.9 * uSat;
      col = mix(vec3(lum), col, sat);
      float lum2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 tint = mix(vec3(0.92, 0.99, 0.96), vec3(1.065, 1.005, 0.9), smoothstep(0.06, 0.72, lum2));
      col *= tint;
      col = clamp(col, 0.0, 1.5);
      vec3 curved = col * col * (3.0 - 2.0 * col);
      col = mix(col, curved, 0.26);
      col = (col - 0.5) * 1.1 + 0.505;
      col = max(col, vec3(0.0));
      col += vec3(0.006, 0.009, 0.004) * (1.0 - smoothstep(0.0, 0.42, lum));

      // \u6697\u89D2
      float vig = smoothstep(1.10, 0.24, length((uv - 0.5) * vec2(aspect * 0.86, 1.0)));
      float vigAmt = 0.36 + uTerror * 0.26 + uPulse * 0.08;
      col *= mix(1.0, vig, clamp(vigAmt, 0.0, 0.92));

      // \u6050\u60E7\u65F6\u89C6\u91CE\u8FB9\u7F18\u6CDB\u7EA2
      float edge = smoothstep(0.52, 1.14, r) * (uTerror * 0.32 + uPulse * 0.20);
      col += vec3(0.44, 0.018, 0.0) * edge;

      // \u80F6\u7247\u9897\u7C92
      float g1 = hash(gl_FragCoord.xy * 0.7 + fract(uTime) * 471.3) - 0.5;
      float g2 = hash(floor(gl_FragCoord.xy * 0.5) + floor(uTime * 24.0) * 17.0) - 0.5;
      col += (g1 * 0.6 + g2 * 0.4) * (0.044 + uTerror * 0.06);

      // \u6781\u6DE1\u7684\u626B\u63CF\u7EBF
      col *= 1.0 - 0.026 * (0.5 + 0.5 * sin(gl_FragCoord.y * 1.57));

      // \u6B7B\u4EA1\uFF1A\u6697\u7EA2\u538B\u6697
      float dl = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(dl * 0.5, 0.008, 0.004), uDead);

      // \u95EA\u767D
      col = mix(col, vec3(1.0, 0.965, 0.88), clamp(uFlash * (1.0 - 0.6 * uReduceFx), 0.0, 1.0));
      col *= (1.0 - uFade);

      gl_FragColor = vec4(col, 1.0);
    }
  `},_a=class{constructor(t,e,n){this.renderer=t,this.composer=new xa(t),this.renderPass=new ya(e,n),this.bloomPass=new Xs(new ft(1280,720),.42,.62,.86),this.outputPass=new va,this.gradePass=new Ws(Tv),this.gradePass.renderToScreen=!0,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.composer.addPass(this.gradePass),this.uniforms=this.gradePass.uniforms,this.params={time:0,terror:0,pulse:0,flash:0,dead:0,fade:0,sat:1,bloom:.5,reduceFx:0}}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.uniforms.uResolution.value.set(Math.max(1,Math.floor(t*n)),Math.max(1,Math.floor(e*n)))}setBloom(t){this.bloomPass.strength=t}setBloomEnabled(t){this.bloomPass.enabled=!!t}render(t){let e=this.params,n=this.uniforms;n.uTime.value=e.time,n.uTerror.value=e.terror,n.uPulse.value=e.pulse,n.uFlash.value=e.flash,n.uDead.value=e.dead,n.uFade.value=e.fade,n.uSat.value=e.sat,n.uReduceFx.value=e.reduceFx,this.composer.render(t)}}});function Hd(i){return Av.encode(i)}function ba(i){let t=Hd(i),e=new Uint8Array(2+t.length);return e[0]=t.length>>8&255,e[1]=t.length&255,e.set(t,2),e}function Rv(i){let t=[];do{let e=i%128;i=Math.floor(i/128),i>0&&(e|=128),t.push(e)}while(i>0);return new Uint8Array(t)}function Rr(i,t,e){let n=0;for(let a of e)n+=a.length;let s=Rv(n),r=new Uint8Array(1+s.length+n);r[0]=i<<4|t,r.set(s,1);let o=1+s.length;for(let a of e)r.set(a,o),o+=a.length;return r}function Cv(i){let t=[],e=0;for(;e<i.length&&!(e+2>i.length);){let n=i[e],s=1,r=0,o=e+1,a=!1;for(let f=0;f<4&&!(o>=i.length);f++){let g=i[o++];if(r+=(g&127)*s,s*=128,!(g&128)){a=!0;break}}if(!a||o+r>i.length)break;let l=i.subarray(o,o+r),c=n>>4,h=n&15,u=null,d=l;if(c===3){let f=l[0]<<8|l[1];u=Bd.decode(l.subarray(2,2+f)),d=l.subarray(2+f)}t.push({type:c,flags:h,topic:u,payload:d}),e=o+r}return{packets:t,rest:i.subarray(e)}}async function Gd(i,t=9e3){let e=null;for(let n of i){let s=new Cr(n);try{return await s.connect(t),s}catch(r){e=r,s.close()}}throw e||new Error("\u6CA1\u6709\u53EF\u7528\u7684\u4E2D\u7EE7\u670D\u52A1\u5668")}function Vd(){let i=typeof location<"u"&&location.protocol==="https:",t=["wss://broker.emqx.io:8084/mqtt"];return i||t.push("ws://broker.emqx.io:8083/mqtt"),t}var Av,Bd,Cr,Wd=we(()=>{Av=new TextEncoder,Bd=new TextDecoder;Cr=class{constructor(t,e={}){this.url=t,this.clientId=e.clientId||"brl0"+Math.random().toString(36).slice(2,12),this.keepAlive=e.keepAlive||45,this.ws=null,this.connected=!1,this._buf=new Uint8Array(0),this._subs=new Map,this._pendingSubs=[],this._subId=1,this.onClose=()=>{},this._pingTimer=null,this._closedByUs=!1}connect(t=12e3){return new Promise((e,n)=>{let s=!1,r=(l,c)=>{s||(s=!0,clearTimeout(o),l(c))},o=setTimeout(()=>{r(n,new Error("MQTT \u8FDE\u63A5\u8D85\u65F6"));try{this.ws&&this.ws.close()}catch{}},t),a;try{a=new WebSocket(this.url,["mqtt"])}catch(l){r(n,new Error("\u65E0\u6CD5\u521B\u5EFA MQTT \u8FDE\u63A5\uFF1A"+l.message));return}a.binaryType="arraybuffer",this.ws=a,this._buf=new Uint8Array(0),a.onopen=()=>{let c=new Uint8Array([this.keepAlive>>8&255,this.keepAlive&255]),h=[ba("MQTT"),new Uint8Array([4,2]),c,ba(this.clientId)];try{a.send(Rr(1,0,h))}catch{r(n,new Error("MQTT \u63E1\u624B\u53D1\u9001\u5931\u8D25"))}},a.onerror=()=>{r(n,new Error("MQTT \u8FDE\u63A5\u5931\u8D25"))},a.onclose=()=>{this.connected=!1,this._stopPing(),s?this._closedByUs||this.onClose():r(n,new Error("MQTT \u8FDE\u63A5\u88AB\u5173\u95ED"))},a.onmessage=l=>{let c=new Uint8Array(l.data),h=new Uint8Array(this._buf.length+c.length);h.set(this._buf,0),h.set(c,this._buf.length);let{packets:u,rest:d}=Cv(h);this._buf=d;for(let f of u)if(f.type===2){let g=f.payload[1];if(g!==0){r(n,new Error("MQTT \u8BA4\u8BC1\u88AB\u62D2\u7EDD\uFF08rc="+g+"\uFF09"));return}this.connected=!0,this._startPing();for(let y of this._pendingSubs)this._rawSubscribe(y);this._pendingSubs=[],r(e,!0)}else if(f.type===3){let g=this._subs.get(f.topic);if(g){let y=Bd.decode(f.payload);for(let x of g)try{x(f.topic,y)}catch{}}}}})}_rawSubscribe(t){if(this.connected)try{this.ws.send(Rr(8,2,[new Uint8Array([this._subId>>8&255,this._subId&255]),ba(t),new Uint8Array([0])])),this._subId=this._subId%65535+1}catch{}}_startPing(){this._stopPing(),this._pingTimer=setInterval(()=>{if(this.connected)try{this.ws.send(Rr(12,0,[]))}catch{}},Math.max(10,this.keepAlive*.6)*1e3)}_stopPing(){this._pingTimer&&(clearInterval(this._pingTimer),this._pingTimer=null)}subscribe(t,e){let n=this._subs.get(t),s=!n;n||(n=[],this._subs.set(t,n)),n.push(e),s&&(this.connected?this._rawSubscribe(t):this._pendingSubs.push(t))}publish(t,e){if(!this.connected)return!1;try{return this.ws.send(Rr(3,0,[ba(t),Hd(e)])),!0}catch{return!1}}close(){this._closedByUs=!0,this._stopPing(),this.connected=!1;try{this.ws&&this.ws.readyState===WebSocket.OPEN&&(this.ws.send(Rr(14,0,[])),this.ws.close())}catch{}this.ws=null}}});function qd(){return typeof location<"u"&&/[?&]relay=1/.test(location.search)}function Yd(){let i="";for(let t=0;t<4;t++)i+=wa[Math.floor(Math.random()*wa.length)];return i}function Uv(i){let t="";for(let e=0;e<8;e++)t+=wa[Math.floor(Math.random()*wa.length)].toLowerCase();return(i||"")+t}function $d(){return typeof window<"u"&&typeof window.Peer=="function"}function ki(i){if(typeof i!="string")return i;try{return JSON.parse(i)}catch{return null}}var Fc,wa,Ma,Bc,Pv,Lv,Iv,Dv,Xd,Sa,Zd=we(()=>{Wd();Fc="brl0-",wa="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ma=4,Bc="brl0v1/",Pv={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]},{urls:"stun:stun.miwifi.com:3478"},{urls:"stun:stun.chat.bilibili.com:3478"},{urls:"stun:stun.hitv.com:3478"},{urls:"stun:stun.nextcloud.com:3478"},{urls:"stun:stun.voip.blackberry.com:3478"}]},Lv=7e3,Iv=12e3,Dv=8e3,Xd=26e3;Sa=class{constructor(){this.ws=null,this.active=!1,this.inGame=!1,this.roomCode="",this.selfId="",this.hostId="",this.isHost=!1,this.name="\u8C03\u67E5\u5458",this.peers=new Map,this.voiceEnabled=!0,this.localStream=null,this.voiceError="",this.entitySnap=null,this.transport="",this.onStatus=()=>{},this.onRoom=()=>{},this.onPeersChanged=()=>{},this.onData=()=>{},this.onClosed=()=>{},this.onVoice=()=>{},this._ctrl=null,this._busy=!1,this._mqtt=null,this._relayCode="",this._relaySeen=new Map,this._relayWatch=0,this._relayHostSeen=0,this._relayJoined=!1}async initVoice(){if(this.localStream)return!0;if(!this.voiceEnabled)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return this.voiceError="\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u4F7F\u7528\u9EA6\u514B\u98CE\uFF08\u8BF7\u7528 HTTPS \u6253\u5F00\uFF09",this.voiceEnabled=!1,this.onVoice(),!1;try{return this.localStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},video:!1}),this.voiceError="",this.onVoice(),!0}catch{return this.voiceError="\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650\uFF0C\u8BED\u97F3\u5DF2\u5173\u95ED",this.voiceEnabled=!1,this.onVoice(),!1}}async initVoiceSafe(t=3500){if(this.localStream)return!0;if(!this.voiceEnabled)return!1;let e=null,n=new Promise(r=>{e=setTimeout(()=>r("__timeout__"),t)}),s;try{s=await Promise.race([this.initVoice(),n])}finally{e&&clearTimeout(e)}return s==="__timeout__"?(this.voiceError="\u7B49\u5F85\u9EA6\u514B\u98CE\u6743\u9650\u8D85\u65F6\uFF0C\u8BED\u97F3\u6682\u4E0D\u53EF\u7528\uFF08\u53EF\u7A0D\u540E\u5728\u5927\u5385\u91CD\u5F00\uFF09",this.onVoice(),!1):!!s}_makePeer(t){return new window.Peer(t||void 0,{host:"0.peerjs.com",port:443,secure:!0,path:"/",key:"peerjs",config:Pv,debug:0})}_waitOpen(t,e){return new Promise((n,s)=>{let r=!1,o=(l,c)=>{r||(r=!0,clearTimeout(a),l(c))},a=setTimeout(()=>o(s,new Error("\u4FE1\u4EE4\u670D\u52A1\u5668\u8FDE\u63A5\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC")),e||12e3);t.on("open",()=>o(n)),t.on("error",l=>{let c=l&&l.type?l.type:"";c==="unavailable-id"?o(s,new Error("unavailable-id")):(c==="network"||c==="server-error"||c==="socket-error"||c==="socket-closed")&&o(s,new Error("\u65E0\u6CD5\u8FDE\u63A5\u4FE1\u4EE4\u670D\u52A1\u5668\uFF08"+c+"\uFF09\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC"))})})}_bindPeer(t){t.on("error",e=>{let n=e&&e.type?e.type:"";n!=="peer-unavailable"&&this.active&&this.transport!=="relay"&&this.onStatus("\u4FE1\u4EE4\u5F02\u5E38\uFF1A"+(e&&e.message?e.message:n))}),t.on("disconnected",()=>{if(this.active)try{t.reconnect()}catch{}}),t.on("connection",e=>this._onIncomingConn(e)),t.on("call",e=>this._onIncomingCall(e))}async hostRoom(t){if(!this._busy){this._busy=!0,this.name=String(t||"").trim().slice(0,12)||"\u8C03\u67E5\u5458";try{await this.initVoiceSafe();let e=null,n="",s=null;if($d()&&!qd())for(let r=0;r<8;r++){n=Yd();let o=this._makePeer(Fc+n);try{await this._waitOpen(o,12e3),e=o;break}catch(a){s=a;try{o.destroy()}catch{}if(!/unavailable-id/.test(String(a&&a.message)))break}}n||(n=Yd()),this.ws=e,this.active=!0,this.inGame=!1,this.roomCode=n,this.selfId=e?e.id:"rh-"+n.toLowerCase(),this.hostId=this.selfId,this.isHost=!0,this.transport=e?"p2p":"relay",e&&this._bindPeer(e);try{await this._relayHostStart(n)}catch{if(!e)throw new Error("\u8054\u673A\u670D\u52A1\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5")}this.onStatus(""),this.onRoom()}catch(e){throw this._teardown(),e}finally{this._busy=!1}}}async joinRoom(t,e){if(this._busy)return;this._busy=!0,this.name=String(e||"").trim().slice(0,12)||"\u8C03\u67E5\u5458";let n=String(t||"").trim().toUpperCase();try{if(n.length!==4)throw new Error("\u623F\u95F4\u53F7\u5E94\u4E3A 4 \u4F4D\u5B57\u6BCD\u6216\u6570\u5B57");if(await this.initVoiceSafe(),$d()&&!qd()){let s=null;try{s=this._makePeer(null),await this._waitOpen(s,9e3)}catch{s=null}if(s)try{await this._joinP2P(s,n),this.onStatus(""),this.onRoom();return}catch{try{s.destroy()}catch{}this.ws=null,this._ctrl=null,this.peers.clear()}}await this._joinRelay(n),this.onStatus(""),this.onRoom()}catch(s){throw this._teardown(),s}finally{this._busy=!1}}async _joinP2P(t,e){this.ws=t,this.transport="p2p",this._bindPeer(t);let n=t.connect(Fc+e,{reliable:!0,metadata:{kind:"ctrl"}});this._ctrl=n;let s=await new Promise((o,a)=>{let l=!1,c=(u,d)=>{l||(l=!0,clearTimeout(h),u(d))},h=setTimeout(()=>c(a,new Error("\u76F4\u8FDE\u8D85\u65F6")),Lv);n.on("open",()=>{try{n.send(JSON.stringify({t:"hello",name:this.name}))}catch{}}),n.on("data",u=>{let d=ki(u);d&&(d.t==="welcome"?c(o,d):d.t==="error"&&c(a,new Error(d.msg||"\u65E0\u6CD5\u52A0\u5165\u623F\u95F4")))}),n.on("close",()=>c(a,new Error("\u76F4\u8FDE\u4E2D\u65AD"))),n.on("error",()=>c(a,new Error("\u76F4\u8FDE\u5931\u8D25")))});this.roomCode=s.code||e,this.selfId=t.id,this.hostId=s.hostId||Fc+e,this.isHost=this.hostId===this.selfId,this.active=!0,this.inGame=!1;let r=(s.peers||[]).filter(o=>o&&o.id&&o.id!==this.selfId);for(let o of r)this.peers.set(o.id,this._newLink(o));for(let o of r)this._initiate(o.id)}async _relayHostStart(t){let e=await this._openMqtt();this._mqtt=e,this._relayCode=t,e.onClose=()=>{!this.active||!this.isHost||this._relayReconnectHost()},e.subscribe(this._hubTopic(),(n,s)=>this._onRelayHub(n,s)),this._relayWatch=setInterval(()=>this._relayHousekeeping(),2e3)}_hubTopic(){return Bc+this._relayCode+"/hub"}_bcTopic(){return Bc+this._relayCode+"/bc"}_dmTopic(t){return Bc+this._relayCode+"/b/"+t}_onRelayHub(t,e){let n=ki(e);if(!n||!n.f)return;let s=n.f;if(s===this.selfId)return;let r=n.d;if(!r||typeof r!="object")return;if(r.t==="hello"){this._relayRegister(s,r.name);return}this._relaySeen.set(s,Date.now());let o=n.to||this.selfId;if(o==="*")for(let a of this.peers.values())a.id!==s&&this._relayDeliver(a.id,r,s);else o===this.selfId?this.onData(r,s):this._relayDeliver(o,r,s)}_relayDeliver(t,e,n){let s=this._mqtt;s&&s.publish(this._dmTopic(t),JSON.stringify({f:n||this.selfId,d:e}))}_relayRegister(t,e){let n=String(e||"").slice(0,12)||"\u8C03\u67E5\u5458";this._relaySeen.set(t,Date.now());let s=this.peers.get(t);if(!s&&this.peers.size+2>Ma){this._relayDeliver(t,{t:"error",msg:`\u623F\u95F4\u5DF2\u6EE1\uFF08\u6700\u591A ${Ma} \u4EBA\uFF09\u3002`},this.selfId);return}if(s){s.name=n,this._relayDeliver(t,{t:"welcome",code:this.roomCode,hostId:this.hostId,peers:[{id:this.selfId,name:this.name},...[...this.peers.values()].map(o=>({id:o.id,name:o.name}))]},this.selfId),this.onPeersChanged();return}let r=this._newLink({id:t,name:n});r.connected=!0,r.dc={send:o=>{let a=ki(o);a&&this._relayDeliver(t,a,this.selfId)},close:()=>{},get readyState(){return"open"}},this.peers.set(t,r),this._relayDeliver(t,{t:"welcome",code:this.roomCode,hostId:this.hostId,peers:[{id:this.selfId,name:this.name},...[...this.peers.values()].map(o=>({id:o.id,name:o.name}))]},this.selfId);for(let o of this.peers.values())o.id!==t&&this._relayDeliver(o.id,{t:"peer-joined",peer:{id:t,name:n}},this.selfId);this.onPeersChanged()}_relayHousekeeping(){if(!this.active||!this.isHost||!this._relayCode)return;let t=Date.now();for(let[e,n]of[...this._relaySeen.entries()])t-n<Xd||(this._relaySeen.delete(e),this.peers.has(e)&&this._dropPeer(e,!0))}async _relayReconnectHost(){if(!(!this.active||!this.isHost||!this._relayCode))try{let t=await this._openMqtt();this._mqtt=t,t.subscribe(this._hubTopic(),(e,n)=>this._onRelayHub(e,n))}catch{setTimeout(()=>this._relayReconnectHost(),3e3)}}async _joinRelay(t){let e=await this._openMqtt();this._mqtt=e,this._relayCode=t,this.transport="relay",this.roomCode=t,this.isHost=!1,this.selfId=Uv("rc-"),this._relayJoined=!1,e.onClose=()=>{this.active&&this._handleClosed("\u4E2D\u7EE7\u8FDE\u63A5\u5DF2\u65AD\u5F00")};let n=null,s=new Promise(c=>{let h=setTimeout(()=>c(null),Iv),u=d=>{n||(n=d,clearTimeout(h),c(d))};e.subscribe(this._dmTopic(this.selfId),(d,f)=>{let g=ki(f);if(!g||!g.d)return;let y=g.d;if(this._relayHostSeen=Date.now(),y.t==="welcome"){y.hostId&&(this.hostId=y.hostId),u(y);return}if(y.t==="error"){u({error:y.msg||"\u65E0\u6CD5\u52A0\u5165\u623F\u95F4"});return}this._onRelayIncoming(g.f||this.hostId,y)}),e.subscribe(this._bcTopic(),(d,f)=>{let g=ki(f);!g||!g.d||(this._relayHostSeen=Date.now(),this._onRelayIncoming(g.f||this.hostId,g.d))})});await new Promise(c=>setTimeout(c,350));let r=setInterval(()=>{if(n){clearInterval(r);return}e.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:this.hostId||"*",d:{t:"hello",name:this.name}}))},1600);e.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:"*",d:{t:"hello",name:this.name}}));let o=await s;if(clearInterval(r),!o)throw new Error("\u623F\u95F4\u6CA1\u6709\u54CD\u5E94\uFF08\u623F\u95F4\u53F7\u662F\u5426\u6B63\u786E\uFF1F\u623F\u4E3B\u662F\u5426\u5DF2\u521B\u5EFA\u623F\u95F4\uFF1F\uFF09");if(o.error)throw new Error(o.error);this.hostId=o.hostId||this.hostId||"rh-"+t.toLowerCase(),this.active=!0,this.inGame=!1,this._relayJoined=!0;let a=(o.peers||[]).filter(c=>c&&c.id&&c.id!==this.selfId);for(let c of a)this.peers.set(c.id,this._newLink(c));let l=this.peers.get(this.hostId)||this._newLink({id:this.hostId,name:"\u623F\u4E3B"});l.connected=!0,l.dc=this._relayShim(c=>this._relayPublishTo(this.hostId,c)),this.peers.set(this.hostId,l);for(let c of a){let h=this.peers.get(c.id);h&&(h.connected=!0,h.dc=this._relayShim(u=>this._relayPublishTo(c.id,u)))}this.voiceError?this.voiceError=this.voiceError:this.voiceError="\u4E2D\u7EE7\u6A21\u5F0F\u4E0D\u652F\u6301\u8BED\u97F3\uFF0C\u8BF7\u7528\u6587\u5B57/\u8BED\u97F3\u8F6F\u4EF6\u914D\u5408",this.onVoice(),this._relayWatch=setInterval(()=>this._relayClientTick(),Dv)}_relayShim(t){return{send:e=>{let n=ki(e);n&&t(n)},close:()=>{},get readyState(){return"open"}}}_relayPublishTo(t,e){let n=this._mqtt;n&&n.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:t,d:e}))}_onRelayIncoming(t,e){if(!(!e||typeof e!="object")){if(t===this.hostId||t===this.selfId){if(e.t==="peer-joined"){if(e.peer&&e.peer.id&&e.peer.id!==this.selfId){let n=this._ensureLink(e.peer.id,e.peer.name);n.connected=!0,n.dc||(n.dc=this._relayShim(s=>this._relayPublishTo(e.peer.id,s)))}return}if(e.t==="peer-left"){e.id&&this._dropPeer(e.id,!1);return}if(e.t==="room-closed"){this._handleClosed("\u623F\u4E3B\u5DF2\u79BB\u5F00\uFF0C\u623F\u95F4\u5173\u95ED");return}}this.onData(e,t)}}_relayClientTick(){if(!this.active||this.isHost||!this._mqtt)return;let t=Date.now();if(t-this._relayHostSeen>Xd){this._handleClosed("\u4E0E\u623F\u4E3B\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00");return}this._mqtt.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:this.hostId,d:{t:"ping",at:t}}))}async _openMqtt(){let t=Vd(),e=new Cr(t[0]);try{return await e.connect(1e4),e}catch{e.close()}return await Gd(t.slice(1),8e3)}_ensureLink(t,e){let n=this.peers.get(t);return n?(!n.name&&e&&(n.name=e),n):(n=this._newLink({id:t,name:e||"\u8C03\u67E5\u5458"}),this.peers.set(t,n),this.onPeersChanged(),n)}_onIncomingConn(t){if((t.metadata&&t.metadata.kind)==="ctrl"){if(!this.isHost)return;this._onCtrlFrom(t);return}let n=t.metadata&&t.metadata.name||"\u8C03\u67E5\u5458",s=()=>{if(!this.active){try{t.close()}catch{}return}let r=this._ensureLink(t.peer,n);this._bindDataConn(r,t)};t.open?s():t.on("open",s)}_onCtrlFrom(t){let e=!1;t.on("data",n=>{let s=ki(n);if(s)if(s.t==="hello"&&!e){e=!0;let r=t.peer,o=String(s.name||"").slice(0,12)||"\u8C03\u67E5\u5458";if(this.peers.size+2>Ma){try{t.send(JSON.stringify({t:"error",msg:`\u623F\u95F4\u5DF2\u6EE1\uFF08\u6700\u591A ${Ma} \u4EBA\uFF09\u3002`}))}catch{}setTimeout(()=>{try{t.close()}catch{}},150);return}this.peers.has(r)&&(this._cleanupLink(this.peers.get(r)),this.peers.delete(r));let a=this._newLink({id:r,name:o});a.ctrl=t,this.peers.set(r,a);let l=[{id:this.selfId,name:this.name},...[...this.peers.values()].map(h=>({id:h.id,name:h.name}))];try{t.send(JSON.stringify({t:"welcome",code:this.roomCode,hostId:this.hostId,peers:l}))}catch{}let c=JSON.stringify({t:"peer-joined",peer:{id:r,name:o}});for(let h of this.peers.values())if(h.id!==r&&h.dc&&h.dc.readyState==="open")try{h.dc.send(c)}catch{}this.onPeersChanged()}else s.t==="leave"&&this._dropPeer(t.peer,!0)}),t.on("close",()=>this._dropPeer(t.peer,!0)),t.on("error",()=>{})}_onIncomingCall(t){let e=t.metadata&&t.metadata.name||"\u8C03\u67E5\u5458",n=this._ensureLink(t.peer,e);n.call=t;try{t.answer(this.localStream||void 0)}catch{try{t.answer()}catch{}}t.on("stream",s=>this._attachRemoteStream(n,s)),t.on("error",()=>{})}_attachRemoteStream(t,e){if(!e)return;if(t.stream=e,t.audioEl)t.audioEl.srcObject=e;else{let s=document.createElement("audio");s.autoplay=!0,s.playsInline=!0,s.volume=0,s.srcObject=e,document.body.appendChild(s),t.audioEl=s}let n=t.audioEl.play();n&&n.catch&&n.catch(()=>{})}_newLink(t){return{id:t.id,name:t.name,pc:null,dc:null,conn:null,ctrl:null,call:null,stream:null,audioEl:null,state:null,connected:!1,lateSent:!1,ready:!1,_vol:0}}_bindDataConn(t,e){t.conn===e&&t.connected||(t.conn=e,t.dc={send:n=>{try{e.send(n)}catch{}},close:()=>{try{e.close()}catch{}},get readyState(){return e.open?"open":"connecting"}},t.connected=!0,e.on("data",n=>{let s=ki(n);if(s){if(s.t==="peer-joined"){s.peer&&s.peer.id&&s.peer.id!==this.selfId&&this._ensureLink(s.peer.id,s.peer.name);return}if(s.t==="peer-left"){s.id&&this._dropPeer(s.id,!1);return}if(s.t==="room-closed"){this._handleClosed("\u623F\u4E3B\u5DF2\u79BB\u5F00\uFF0C\u623F\u95F4\u5173\u95ED");return}this.onData(s,t.id)}}),e.on("close",()=>{if(t.connected=!1,!!this.active){if(!this.isHost&&t.id===this.hostId){this._handleClosed("\u4E0E\u623F\u4E3B\u7684\u8FDE\u63A5\u5DF2\u65AD\u5F00");return}this._dropPeer(t.id,this.isHost)}}),e.on("error",()=>{}),this.onPeersChanged())}_initiate(t){let e=this.ws,n=this.peers.get(t);if(!e||!n||n.conn)return;let s=null;try{s=e.connect(t,{reliable:!0,metadata:{kind:"data",name:this.name}})}catch{return}let r=()=>this._bindDataConn(n,s);if(s.open?r():s.on("open",r),s.on("error",()=>{}),this.localStream)try{let o=e.call(t,this.localStream,{metadata:{name:this.name}});o&&(n.call=o,o.on("stream",a=>this._attachRemoteStream(n,a)),o.on("error",()=>{}))}catch{}}sendAll(t,e=null){if(this.transport==="relay"){let s=this._mqtt;if(!s)return;this.isHost?s.publish(this._bcTopic(),JSON.stringify({f:this.selfId,d:t})):s.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:"*",d:t}));return}let n=JSON.stringify(t);for(let s of this.peers.values())if(s.id!==e&&s.dc&&s.dc.readyState==="open")try{s.dc.send(n)}catch{}}sendTo(t,e){if(this.transport==="relay"){let s=this._mqtt;if(!s)return;this.isHost?s.publish(this._dmTopic(t),JSON.stringify({f:this.selfId,d:e})):s.publish(this._hubTopic(),JSON.stringify({f:this.selfId,to:t,d:e}));return}let n=this.peers.get(t);if(n&&n.dc&&n.dc.readyState==="open")try{n.dc.send(JSON.stringify(e))}catch{}}sendToHost(t){this.isHost||this.sendTo(this.hostId,t)}peerName(t){if(t===this.selfId)return this.name;let e=this.peers.get(t);return e?e.name:"\u961F\u53CB"}updateVoice(t,e,n){for(let s of this.peers.values()){if(!s.audioEl)continue;let r=0;if(n&&s.state&&!s.state.dead&&typeof s.state.x=="number"){let o=Math.hypot(s.state.x-e.x,s.state.z-e.z);o<3?r=1:o<11?r=(11-o)/8:r=0,r=r*r*.95}s._vol+=(r-s._vol)*Math.min(1,t*8),s.audioEl.volume=Math.max(0,Math.min(1,s._vol))}}setLocalMuted(t){if(this.localStream)for(let e of this.localStream.getAudioTracks())e.enabled=!t}_dropPeer(t,e){let n=this.peers.get(t);if(n){if(this.peers.delete(t),this._cleanupLink(n),this._relaySeen.delete(t),e&&this.isHost){if(this.transport==="relay"||this._mqtt)for(let r of this.peers.values())this._relayDeliver(r.id,{t:"peer-left",id:t},this.selfId);let s=JSON.stringify({t:"peer-left",id:t});for(let r of this.peers.values())if(r.dc&&r.dc.readyState==="open")try{r.dc.send(s)}catch{}}this.onPeersChanged()}}_cleanupLink(t){try{t.call&&t.call.close()}catch{}try{t.conn&&t.conn.close()}catch{}try{t.ctrl&&t.ctrl.close()}catch{}if(t.audioEl)try{t.audioEl.pause(),t.audioEl.srcObject=null,t.audioEl.remove()}catch{}}_teardown(){let t=this.ws;if(this.ws=null,this._ctrl=null,t)try{t.destroy()}catch{}if(this._mqtt){try{this._mqtt.close()}catch{}this._mqtt=null}this._relayWatch&&(clearInterval(this._relayWatch),this._relayWatch=0)}leave(){let t=this.ws;if(this.isHost&&this.active){let e=JSON.stringify({t:"room-closed"});for(let n of this.peers.values())if(n.dc&&n.dc.readyState==="open")try{n.dc.send(e)}catch{}if(this._mqtt&&this._relayCode){this._mqtt.publish(this._bcTopic(),JSON.stringify({f:this.selfId,d:{t:"room-closed"}}));for(let n of this.peers.keys())this._mqtt.publish(this._dmTopic(n),JSON.stringify({f:this.selfId,d:{t:"room-closed"}}))}}if(this._ctrl&&this._ctrl.open)try{this._ctrl.send(JSON.stringify({t:"leave"}))}catch{}this._ctrl=null,this.ws=null,this.active=!1,this.inGame=!1,this.transport="",this._relayJoined=!1;for(let e of this.peers.values())this._cleanupLink(e);if(this.peers.clear(),this._relaySeen.clear(),t)try{t.destroy()}catch{}if(this._mqtt){try{this._mqtt.close()}catch{}this._mqtt=null}if(this._relayWatch&&(clearInterval(this._relayWatch),this._relayWatch=0),this.localStream){for(let e of this.localStream.getTracks())e.stop();this.localStream=null}this.roomCode="",this.selfId="",this.hostId="",this.isHost=!1,this.entitySnap=null,this.voiceError=""}_handleClosed(t){let e=this.active;this.leave(),e&&this.onClosed(t)}}});var I_=Ff(()=>{gn();Cc();is();xd();Td();Ad();Cd();Pd();Fd();Pc();Zd();di();var X=i=>document.getElementById(i),ss={high:{pr:1.75,lights:9,dust:!0,bloom:.46,label:"\u9AD8"},medium:{pr:1.35,lights:6,dust:!0,bloom:.43,label:"\u4E2D"},low:{pr:1,lights:4,dust:!1,bloom:.36,label:"\u4F4E"}},af="backrooms_level0_settings_v1",m={state:"boot",time:0,dt:0,runTime:0,introTime:0,introToken:0,attackTime:0,winTime:0,titleTime:0,quality:"high",sensitivity:1,muted:!1,reducedFx:!1,crouchToggle:!1,volume:82,fov:74,bloomOff:!1,fps60:!1,resScale:1,seed:1,levelId:0,completedLevels:0,autoHud:!0,hudIdle:0,fuses:0,batteriesUsed:0,notesRead:0,bottles:0,bottlesThrown:0,almondsUsed:0,tapes:0,selfRescueUsed:!1,pendingDowned:!1,pressure:0,prevEntityState:"",entityGrace:0,entityActive:!1,fear:0,terror:0,pulse:0,traceTimer:0,traceCooldown:0,holdProgress:0,holdId:null,workSoundTimer:0,denyCooldown:0,interactTarget:null,toastTimer:0,toastQueue:[],pointerLocked:!1,lockWarned:!1,lockSkip:0,perfSlow:0,autoDowngraded:!1,snapTimer:0,netSendTimer:0,entityTargetId:"self",winFromPos:new N,winToPos:new N,winFromYaw:0,winFromPitch:0,hideDust:!1,rule:null,ruleId:"blackout",ruleActive:!1,ruleNext:30,ruleRemain:0,ruleWarned:!1,ruleClock:0,holdoutActive:!1,holdoutTime:0,holdoutTotal:16,holdoutInRange:!0,holdoutPulse:0},Jd={fuses:{slots:["\u4FDD\u9669\u4E1D 01","\u4FDD\u9669\u4E1D 02","\u4FDD\u9669\u4E1D 03"],signal:"\u4FDD\u9669\u4E1D\u4FE1\u53F7",title:"\u627E\u5230\u5E76\u56DE\u6536 3 \u679A\u4FDD\u9669\u4E1D",sub:"\u5B83\u4EEC\u88AB\u843D\u5728\u8FF7\u5BAB\u7684\u67D0\u4E2A\u89D2\u843D \xB7 \u6309 Q \u53D1\u5C04\u4FE1\u53F7\u8109\u51B2",doneTitle:"\u524D\u5F80\u51FA\u53E3\uFF0C\u6062\u590D\u4F9B\u7535",doneSub:"\u5BFB\u627E\u53D1\u7EA2\u5149\u7684 EXIT \u706F\u724C \xB7 \u6309 Q \u53EF\u8FFD\u8E2A\u51FA\u53E3\u65B9\u5411",intro:"\u76EE\u6807\uFF1A\u627E\u5230 3 \u679A\u4FDD\u9669\u4E1D\uFF0C\u4FEE\u590D\u51FA\u53E3\u914D\u7535\u7BB1",toastOne:i=>`\u4FDD\u9669\u4E1D\u5DF2\u56DE\u6536\uFF08${i} / 3\uFF09`,toastAll:"3 \u679A\u4FDD\u9669\u4E1D\u5DF2\u96C6\u9F50\u3002\u524D\u5F80\u7EA2\u8272 EXIT \u706F\u724C\uFF0C\u6062\u590D\u4F9B\u7535\u3002",cue:"\u2026\u2026\u914D\u7535\u7BB1\u7684\u7535\u6D41\u58F0\u5728\u8D70\u5ECA\u91CC\u56DE\u8361\u3002",readyLabel:"\u6309\u4F4F E \xB7 \u6062\u590D\u4F9B\u7535\uFF0C\u6253\u5F00\u51FA\u53E3",readyDuration:2.8,lockedLabel:i=>`\u6309\u4F4F E \xB7 \u914D\u7535\u7BB1\u8FD8\u5DEE ${i} \u679A\u4FDD\u9669\u4E1D`,denyToast:i=>i===3?"\u914D\u7535\u7BB1\u6CA1\u6709\u53CD\u5E94\u3002\u8FD8\u5DEE 3 \u679A\u4FDD\u9669\u4E1D\u3002":`\u914D\u7535\u7BB1\u7684\u6307\u793A\u706F\u8FD8\u6697\u7740\u3002\u8FD8\u5DEE ${i} \u679A\u4FDD\u9669\u4E1D\u3002`},generator:{slots:["\u673A\u7EC4 01","\u673A\u7EC4 02","\u673A\u7EC4 03"],signal:"\u53D1\u7535\u673A\u4FE1\u53F7",title:"\u542F\u52A8 3 \u53F0\u5907\u7528\u53D1\u7535\u673A",sub:"\u6309\u4F4F E \u9010\u53F0\u542F\u52A8\uFF0C\u6307\u793A\u706F\u9010\u6BB5\u4EAE\u8D77 \xB7 \u8F70\u9E23\u4F1A\u5F15\u6765\u6CE8\u610F",doneTitle:"\u524D\u5F80\u51FA\u53E3\uFF0C\u5408\u4E0A\u603B\u95F8",doneSub:"\u5BFB\u627E\u53D1\u7EA2\u5149\u7684 EXIT \u706F\u724C \xB7 \u6309 Q \u53EF\u8FFD\u8E2A\u51FA\u53E3\u65B9\u5411",intro:"\u76EE\u6807\uFF1A\u542F\u52A8 3 \u53F0\u5907\u7528\u53D1\u7535\u673A\uFF0C\u4E3A\u51FA\u53E3\u5408\u4E0A\u603B\u95F8",toastOne:i=>`\u5907\u7528\u53D1\u7535\u673A\u5DF2\u542F\u52A8\uFF08${i} / 3\uFF09`,toastAll:"3 \u53F0\u53D1\u7535\u673A\u5DF2\u5C31\u7EEA\u3002\u524D\u5F80\u7EA2\u8272 EXIT \u706F\u724C\uFF0C\u5408\u4E0A\u603B\u95F8\u3002",cue:"\u2026\u2026\u53D1\u7535\u673A\u7684\u8F70\u9E23\u58F0\u5728\u8D70\u5ECA\u91CC\u56DE\u8361\u3002",readyLabel:"\u6309\u4F4F E \xB7 \u5408\u4E0A\u603B\u95F8\uFF0C\u6253\u5F00\u51FA\u53E3",readyDuration:1.8,lockedLabel:i=>`\u6309\u4F4F E \xB7 \u603B\u95F8\u672A\u901A\u7535\uFF0C\u8FD8\u6709 ${i} \u53F0\u673A\u7EC4\u672A\u542F\u52A8`,denyToast:i=>`\u603B\u95F8\u6CA1\u6709\u53CD\u5E94\u3002\u8FD8\u6709 ${i} \u53F0\u53D1\u7535\u673A\u6CA1\u542F\u52A8\u3002`},valves:{slots:["\u9600\u95E8 01","\u9600\u95E8 02","\u9600\u95E8 03"],signal:"\u9600\u95E8\u4FE1\u53F7",title:"\u5173\u95ED 3 \u5904\u6CC4\u6F0F\u9600\u95E8",sub:"\u6309\u4F4F E \u62E7\u7D27\u9600\u8F6E\uFF0C\u6B62\u4F4F\u79EF\u6C34\u540E\u51FA\u53E3\u624D\u4F1A\u89E3\u9501",doneTitle:"\u524D\u5F80\u51FA\u53E3\uFF0C\u6253\u5F00\u95F8\u95E8",doneSub:"\u5BFB\u627E\u53D1\u7EA2\u5149\u7684 EXIT \u706F\u724C \xB7 \u6309 Q \u53EF\u8FFD\u8E2A\u51FA\u53E3\u65B9\u5411",intro:"\u76EE\u6807\uFF1A\u5173\u95ED 3 \u5904\u6CC4\u6F0F\u9600\u95E8\uFF0C\u89E3\u9664\u51FA\u53E3\u6C34\u538B\u9501",toastOne:i=>`\u6CC4\u6F0F\u9600\u95E8\u5DF2\u5173\u95ED\uFF08${i} / 3\uFF09`,toastAll:"3 \u5904\u6CC4\u6F0F\u5747\u5DF2\u6B62\u4F4F\u3002\u524D\u5F80\u7EA2\u8272 EXIT \u706F\u724C\uFF0C\u6253\u5F00\u95F8\u95E8\u3002",cue:"\u2026\u2026\u7BA1\u9053\u7684\u91D1\u5C5E\u58F0\u987A\u7740\u5899\u58C1\u4F20\u4E86\u51FA\u53BB\u3002",readyLabel:"\u6309\u4F4F E \xB7 \u6392\u7A7A\u79EF\u6C34\uFF0C\u6253\u5F00\u51FA\u53E3",readyDuration:2.2,lockedLabel:i=>`\u6309\u4F4F E \xB7 \u6C34\u538B\u9501\u672A\u89E3\u9664\uFF0C\u8FD8\u6709 ${i} \u5904\u9600\u95E8\u6CC4\u6F0F`,denyToast:i=>`\u95F8\u95E8\u88AB\u6C34\u538B\u9501\u6B7B\u3002\u8FD8\u6709 ${i} \u5904\u9600\u95E8\u5728\u6F0F\u3002`}};function Qs(){return Jd[G&&G.scheme||"fuses"]||Jd.fuses}function Vc(){let i=m.rule;if(!i)return 1;let t=1;return i.id==="echo"?t*=m.ruleActive?2:1.25:i.id==="blackout"&&m.ruleActive?t*=1.25:i.id==="enrage"&&m.ruleActive&&(t*=1.35),t}function Ca(){let i=m.rule,t=!!m.ruleActive;G&&i&&i.id==="blackout"?G.blackout!==t&&G.setBlackout(t):G&&G.blackout&&G.setBlackout(!1),W&&(W.overdrive=t&&i&&i.id==="enrage"?1.22:1,W.sightMul=i&&i.id==="echo"?.82:1),I&&(I.sprintDrainMul=t&&m.levelId===2?2:1,I.batteryDrainMul=t&&m.levelId===3?3:1),G&&G.level&&(G.eventActive=t)}function Nv(){let i=m.rule||Zs[0],[t,e]=i.interval,n=Math.abs(Math.sin((m.ruleClock+m.seed*.013)*3.17)*.66+.17);return t+n*(e-t)}function $c(i){if(!m.rule)return;if(A&&A.active&&!A.isHost){Ca();return}let t=m.rule;m.ruleClock+=i,m.ruleActive?(m.ruleRemain-=i,m.ruleRemain<=0&&(m.ruleActive=!1,m.ruleRemain=0,m.ruleNext=Nv(),Ht(Hc("end"),2.2,"amber",!0),t.id==="blackout"?j.blackoutOff():t.id==="enrage"?j.rageOff():j.echoOff())):(m.ruleNext-=i,!m.ruleWarned&&m.ruleNext<=t.warn&&(m.ruleWarned=!0,Ht(Hc("warn"),3.4,"amber",!0),j.ruleWarn(t.id)),m.ruleNext<=0&&(m.ruleActive=!0,m.ruleWarned=!1,m.ruleRemain=t.active,Ht(Hc("active"),3.8,"danger",!0),t.id==="blackout"?j.blackoutOn():t.id==="enrage"?(j.rageOn(),G.flickerSurge(1)):j.echoOn())),Ca()}function lf(){let i=!!(A&&A.active);return Math.max(8,(i?18:16)-m.tapes*2)}function kv(i,t){return!G||!G.exit?1/0:Math.hypot(G.exit.interactPos.x-i,G.exit.interactPos.z-t)}function zv(){if(!G||!G.exit)return!1;let i=(t,e)=>kv(t,e)<=7;if(m.state==="playing"&&!I.hidden&&i(I.x,I.z))return!0;if(A&&A.active&&A.isHost)for(let t of A.peers.values()){let e=t.state;if(!(!e||typeof e.x!="number"||e.dead||e.downed||e.hidden)&&i(e.x,e.z))return!0}return!1}function cf(){m.holdoutActive||m.fuses<3||(m.holdoutActive=!0,m.holdoutTime=0,m.holdoutTotal=lf(),m.holdoutInRange=!0,m.holdoutPulse=.8,v.holdout&&v.holdout.classList.remove("hidden"),j.holdoutOn(),Ht(`\u51FA\u53E3\u89E3\u9501\u542F\u52A8\uFF01\u5728\u51FA\u53E3\u9644\u8FD1\u575A\u5B88 ${m.holdoutTotal} \u79D2\u2014\u2014\u5B83\u4F1A\u5FAA\u7740\u7535\u6D41\u58F0\u8D76\u6765\u3002`,4.4,"danger",!0),Pa(),A&&A.active&&A.isHost&&Sn())}function Kd(i=!0){m.holdoutActive&&(m.holdoutActive=!1,m.holdoutTime=0,m.holdoutTotal=0,v.holdout&&v.holdout.classList.add("hidden"),j.holdoutOff(),i&&(Ht("\u51FA\u53E3\u89E3\u9501\u4E2D\u65AD\u2014\u2014\u56DE\u5230\u51FA\u53E3\u65C1\u91CD\u65B0\u542F\u52A8\u3002",3,"amber",!0),A&&A.active&&A.isHost&&Sn()))}function Pa(){if(!v.holdout)return;let i=Math.max(0,m.holdoutTotal-m.holdoutTime),t=m.holdoutTotal>0?st(m.holdoutTime/m.holdoutTotal,0,1)*100:0;if(v.holdoutBar&&(v.holdoutBar.style.width=`${t.toFixed(1)}%`),v.holdoutTimer){let e=`${i.toFixed(1)}s`;v.holdoutTimer.textContent!==e&&(v.holdoutTimer.textContent=e)}if(v.holdoutHint){let e=m.holdoutInRange?"\u7559\u5728\u51FA\u53E3 7 \u7C73\u5185 \xB7 \u89E3\u9501\u5B8C\u6210\u540E\u901A\u9053\u5F00\u542F":"\u56DE\u5230\u51FA\u53E3\u9644\u8FD1\uFF01\u89E3\u9501\u8FDB\u5EA6\u6B63\u5728\u5012\u9000";v.holdoutHint.textContent!==e&&(v.holdoutHint.textContent=e)}v.holdout.classList.toggle("out",!m.holdoutInRange)}function Zc(i){if(!m.holdoutActive){v.holdout&&!v.holdout.classList.contains("hidden")&&v.holdout.classList.add("hidden");return}let t=!(A&&A.active);if(t&&m.state==="downed"){Pa();return}if(t||A.isHost){let n=zv();if(m.holdoutInRange=n,n){if(m.holdoutTime+=i,m.holdoutPulse-=i,m.holdoutPulse<=0&&(m.holdoutPulse=4.4,j.holdoutBeacon(),W.active)){let s=G.exit.interactPos;W.hearDisturbance(s.x,s.z,m.time)}if(m.holdoutTime>=m.holdoutTotal){Kd(!1),A&&A.active?A.isHost&&(m.state==="playing"?Na():(A.sendAll({t:"win"}),Sn())):Na();return}}else if(m.holdoutTime=Math.max(0,m.holdoutTime-i*.5),m.holdoutTime<=.01){Kd(!0);return}}Pa(),G&&m.holdoutInRange&&Math.sin(m.time*6)>.95&&G.flickerSurge(.18)}var La=[{title:"\u5458\u5DE5\u987B\u77E5 \xB7 \u7B2C 7 \u6761",body:`\u6B22\u8FCE\u6210\u4E3A Level 0 \u7684\u7EF4\u62A4\u4EBA\u5458\u3002

\u8BF7\u52FF\u5954\u8DD1\uFF1A\u5730\u6BEF\u4E0B\u7684\u6F6E\u6C14\u4F1A\u8BA9\u811A\u6B65\u58F0\u4F20\u5F97\u6BD4\u4F60\u4EE5\u4E3A\u7684\u66F4\u8FDC\u3002
\u8BF7\u52FF\u76F4\u89C6\u65E5\u5149\u706F\u8FC7\u4E45\uFF1A\u5B83\u4F1A\u8BB0\u4F4F\u4F60\u7684\u8138\u3002

\u5982\u542C\u5230\u8D70\u5ECA\u6DF1\u5904\u4F20\u6765\u4E0D\u5C5E\u4E8E\u81EA\u5DF1\u7684\u811A\u6B65\uFF0C\u8BF7\u8E72\u4E0B\uFF0C\u5C4F\u4F4F\u547C\u5438\uFF0C\u7B49\u5B83\u8D70\u8FDC\u3002

\u2014\u2014\u5B83\u6709\u65F6\u4F1A\u5047\u88C5\u8D70\u8FDC\u3002`},{title:"B-07 \u533A\u7EF4\u62A4\u8BB0\u5F55",body:`7 \u6708 9 \u65E5\uFF1A\u914D\u7535\u7BB1\u7B2C\u4E09\u6B21\u8DF3\u95F8\u3002
7 \u6708 10 \u65E5\uFF1A\u6709\u4EBA\u628A\u4E09\u679A\u4FDD\u9669\u4E1D\u62C6\u4E0B\u6765\uFF0C\u85CF\u8FDB\u4E86\u8FF7\u5BAB\u6DF1\u5904\u3002
7 \u6708 11 \u65E5\uFF1A\u706F\u5F00\u59CB\u81EA\u5DF1\u95EA\u3002
7 \u6708 12 \u65E5\uFF1A\u6211\u4EEC\u628A\u51FA\u53E3\u4ECE\u91CC\u9762\u5C01\u6B7B\u4E86\u2014\u2014\u5B83\u8DDF\u7740\u7535\u6D41\u58F0\u8D70\u3002

\u5982\u679C\u4F60\u627E\u5230\u4E86\u8FD9\u5F20\u7EB8\uFF0C\u8BF4\u660E\u5B83\u8FD8\u6CA1\u627E\u5230\u4F60\u3002`},{title:"\u5199\u5728\u5899\u89D2\u7684\u5B57\u6761",body:`\u8E72\u4E0B\u3002
\u522B\u5F00\u624B\u7535\u3002
\u522B\u76F8\u4FE1\u201C\u811A\u6B65\u58F0\u8FDC\u4E86\u201D\u3002

\u6211\u6570\u5230\u7B2C\u4E03\u5929\u7684\u65F6\u5019\uFF0C\u5B83\u4ECE\u6211\u6765\u65F6\u7684\u65B9\u5411\u7ED5\u4E86\u56DE\u6765\u3002
\u5B83\u8BB0\u5F97\u6211\u6700\u540E\u4E00\u6B21\u5F04\u51FA\u58F0\u54CD\u7684\u5730\u65B9\u3002`},{title:"\u503C\u73ED\u65E5\u5FD7\uFF08\u6B8B\u9875\uFF09",body:`\u7B2C 14 \u5929\u3002
\u5899\u7EB8\u53C8\u53D7\u6F6E\u4E86\uFF0C\u9709\u6591\u50CF\u4E00\u5F20\u5F20\u4FA7\u8FC7\u6765\u7684\u8138\u3002
\u5929\u82B1\u677F\u4E0A\u7684\u706F\u7BA1\u5728\u534A\u591C\u540C\u65F6\u6697\u4E86\u4E00\u77AC\uFF0C\u50CF\u6709\u4EC0\u4E48\u4E1C\u897F\u4ECE\u4E0B\u9762\u8D70\u8FC7\u3002

\u6211\u628A\u5269\u4E0B\u7684\u7535\u6C60\u653E\u5728\u7EB8\u7BB1\u4E0A\u3002
\u5982\u679C\u4F60\u770B\u5230\u8FD9\u6761\u8BB0\u5F55\uFF0C\u8BF4\u660E\u4F60\u8981\u4E48\u5F88\u5E78\u8FD0\uFF0C\u8981\u4E48\u79BB\u5B83\u975E\u5E38\u8FD1\u3002`},{title:"\u4E00\u5F20\u63C9\u76B1\u7684\u4FBF\u6761",body:`\u4ED6\u4EEC\u8BF4\u7EA2\u8272 EXIT \u706F\u724C\u540E\u9762\u662F\u81EA\u7531\u7684\u7A7A\u6C14\u3002
\u6211\u63A8\u5F00\u90A3\u6247\u95E8\u65F6\uFF0C\u53EA\u542C\u89C1\u4E86\u53E6\u4E00\u6761\u8D70\u5ECA\u91CC\u540C\u6837\u719F\u6089\u7684\u55E1\u9E23\u3002

\u2014\u2014\u51FA\u53E3\u4E0D\u662F\u79BB\u5F00\uFF0C\u53EA\u662F\u6362\u4E00\u6761\u8D70\u5ECA\u3002
\u2014\u2014\u4F46\u81F3\u5C11\uFF0C\u706F\u662F\u4EAE\u7684\u3002`}],Ia=[{title:"\u78C1\u5E26 01 \xB7 \u5DE1\u67E5\u5F55\u97F3",body:`[\u78C1\u5E26\u6C99\u6C99\u4F5C\u54CD]

\u201C\u2026\u2026\u4ECA\u5929\u662F\u7B2C 4 \u5929\u3002\u529E\u516C\u533A\u7684\u706F\u53C8\u5F00\u59CB\u95EA\u4E86\u3002
\u6211\u628A\u7A7A\u7F50\u5B50\u653E\u5728\u8D70\u5ECA\u62D0\u89D2\uFF0C\u8EAB\u4E0A\u8FD8\u5269\u4E24\u4E2A\u3002

\u5982\u679C\u4F60\u542C\u89C1\u7F50\u5B50\u7838\u5728\u5730\u4E0A\u7684\u58F0\u97F3\u2014\u2014\u522B\u56DE\u5934\u3002
\u90A3\u662F\u7ED9\u5B83\u7684\u3002\u201D

[\u5F55\u97F3\u5728\u4E00\u58F0\u91D1\u5C5E\u6EDA\u52A8\u91CC\u4E2D\u65AD]`},{title:"\u78C1\u5E26 02 \xB7 \u6C42\u6551\u5F55\u97F3",body:`[\u80CC\u666F\u662F\u6301\u7EED\u7684\u6C34\u58F0\u548C\u65E5\u5149\u706F\u55E1\u9E23]

\u201C\u6CF3\u6C60\u623F\u7684\u6C34\u6392\u4E0D\u5E72\uFF0C\u9600\u95E8\u4E00\u76F4\u6F0F\u3002
\u6211\u4EEC\u4E09\u4E2A\u4EBA\u8F6E\u6D41\u62E7\uFF0C\u8C01\u90FD\u4E0D\u80AF\u4E00\u4E2A\u4EBA\u53BB\u3002

\u540E\u6765\u6709\u4EBA\u8EB2\u8FDB\u4E86\u50A8\u7269\u67DC\u3002
\u67DC\u95E8\u5408\u4E0A\u7684\u90A3\u4E00\u523B\uFF0C\u6211\u542C\u89C1\u5B83\u5728\u5916\u9762\u505C\u4E86\u4E09\u79D2\u2026\u2026
\u5343\u4E07\u522B\u8BA9\u5B83\u770B\u89C1\u4F60\u94BB\u8FDB\u53BB\u3002\u201D

[\u5F55\u97F3\u7ED3\u675F]`},{title:"\u78C1\u5E26 03 \xB7 \u6700\u540E\u4E00\u6BB5",body:`[\u547C\u5438\u6025\u4FC3\uFF0C\u811A\u6B65\u58F0\u5728\u8FDC\u5904\u56DE\u54CD]

\u201C\u4ED3\u5E93\u7684\u8D27\u67B6\u540E\u9762\u6709\u674F\u4EC1\u6C34\u3002\u559D\u4E86\u80FD\u8BA9\u624B\u4E0D\u6296\u3002
\u6211\u628A\u4E09\u679A\u2026\u2026\u4E0D\uFF0C\u4E09\u5904\u673A\u5173\u90FD\u505A\u597D\u4E86\u3002

\u5982\u679C\u6211\u5012\u4E0B\u4E86\uFF0C\u522B\u7BA1\u6211\u3002
\u628A\u78C1\u5E26\u653E\u56DE\u53BB\uFF0C\u7136\u540E\u53BB\u5F00\u95E8\u3002\u201D

[\u78C1\u5E26\u4ECD\u5728\u8F6C\u52A8\uFF0C\u4F46\u5DF2\u7ECF\u6CA1\u6709\u58F0\u97F3\u4E86]`}],Zs=[{id:"blackout",name:"\u505C\u7535\u591C",desc:"\u6BCF\u9694\u7EA6\u534A\u5206\u949F\u706F\u5149\u4F1A\u7184\u706D\u6570\u79D2\uFF1B\u9ED1\u6697\u91CC\u5B83\u7684\u611F\u77E5\u66F4\u654F\u9510\uFF0C\u624B\u7535\u4E5F\u4F1A\u66F4\u663E\u773C\u3002",interval:[28,38],active:9,warn:4},{id:"enrage",name:"\u730E\u6740\u65F6\u523B",desc:"\u5B83\u4F1A\u5468\u671F\u6027\u9677\u5165\u72C2\u66B4\uFF1A\u79FB\u52A8\u901F\u5EA6\u3001\u542C\u89C9\u4E0E\u89C6\u8DDD\u5927\u5E45\u589E\u5F3A\uFF0C\u63D0\u524D\u627E\u63A9\u4F53\u6216\u51C6\u5907\u8BF1\u9975\u3002",interval:[36,46],active:12,warn:4},{id:"echo",name:"\u56DE\u54CD\u8D70\u5ECA",desc:"\u5B83\u7684\u89C6\u529B\u53D8\u5DEE\uFF0C\u4F46\u58F0\u97F3\u4F20\u5F97\u66F4\u8FDC\uFF1B\u56DE\u54CD\u6D8C\u8D77\u65F6\u4EFB\u4F55\u811A\u6B65\u90FD\u4F1A\u88AB\u653E\u5927\u6570\u500D\u3002",interval:[30,40],active:8,warn:4}],Da={blackout:{warn:"\u5934\u9876\u7684\u706F\u7BA1\u5F00\u59CB\u4E0D\u7A33\u5B9A\u5730\u55E1\u9E23\u2026\u2026\u51E0\u79D2\u540E\u6574\u7247\u533A\u57DF\u5C06\u65AD\u7535\u3002",active:"\u65AD\u7535\u4E86\uFF01\u9ED1\u6697\u91CC\u5B83\u66F4\u654F\u9510\u2014\u2014\u522B\u8BA9\u624B\u7535\u6216\u811A\u6B65\u66B4\u9732\u4F60\u3002",end:"\u2026\u2026\u706F\u5149\u6062\u590D\u4E86\u3002"},enrage:{warn:"\u8D70\u5ECA\u6DF1\u5904\u4F20\u6765\u4F4E\u6C89\u7684\u5589\u97F3\u2026\u2026\u5B83\u5373\u5C06\u8FDB\u5165\u730E\u6740\u65F6\u523B\u3002",active:"\u730E\u6740\u65F6\u523B\uFF01\u5B83\u52A0\u901F\u4E86\u2014\u2014\u627E\u50A8\u7269\u67DC\u3001\u8E72\u4E0B\uFF0C\u6216\u7528\u8BF1\u9975\u5F15\u5F00\u5B83\u3002",end:"\u2026\u2026\u5B83\u7684\u547C\u5438\u6E10\u6E10\u5E73\u590D\u4E0B\u6765\u3002"},echo:{warn:"\u5899\u58C1\u5F00\u59CB\u56DE\u54CD\u2026\u2026\u4F60\u7684\u811A\u6B65\u4F1A\u88AB\u4F20\u5F97\u66F4\u8FDC\u3002",active:"\u56DE\u54CD\u6D8C\u8D77\uFF01\u505C\u6B62\u5954\u8DD1\uFF0C\u8E72\u4E0B\u6216\u9759\u6B62\uFF0C\u522B\u8BA9\u58F0\u97F3\u51FA\u5356\u4F60\u3002",end:"\u56DE\u54CD\u9000\u53BB\u4E86\u3002"}};function Hc(i){return m.rule&&m.rule.messages&&m.rule.messages[i]?m.rule.messages[i]:(Da[m.rule&&m.rule.id]||Da.blackout)[i]}function Ov(i){let t=ns(m.levelId).rule;if(t)return t;let e=Math.abs(Math.floor(i))%Zs.length;return Zs[e]}function Ea(i,t=!0,e=!1){if(A&&A.active&&!A.isHost&&!e)return;let n=(Math.trunc(i)%rn.length+rn.length)%rn.length;n===m.levelId&&!t||(m.levelId=n,Je(),Pn(),document.title=`THE BACKROOMS \xB7 ${ns(n).code}`,t&&G&&m.state==="title"&&(m.seed=Ks(),G.build(m.seed,m.levelId),m.titleTime=0,W&&W.deactivate()),A&&A.active&&A.isHost&&Kc())}var ke,Kn,dt,wt,G,I,W,j,Te,jd,Fn=0,Cn=!1,Pr=0,Lr=0,Pe=new Set,v={},A=null,pi=new Map,zi=null,Ir=0,Ta=!1,gi=!1,Or={},mi=null,Wc=!1,qs=0,Aa=0,Ys="",Ur=0,Xc=new Set,de={locker:null,yawOffset:0,pitch:0,cooldown:0,releaseWait:!1},me={timer:0,total:25,progress:0,helper:!1,uiKey:"",sendTimer:0},$s=[],Js=null,ut={active:!1,targetId:null,mode:"third",yawOffset:0,pitch:0,zoom:0,dragging:!1,camInit:!1,camX:0,camY:0,camZ:0,camYaw:0,uiKey:""},ye={st:-1,bat:-1,noise:-1,tc:"",flash:"",lowS:null,lowB:null,loud:null},Be=new N,lb=new N;function Ks(){return(Date.now()&16777215^Math.floor(Math.random()*4294967295))>>>0}function Nr(i){return i<10?"0"+i:""+i}function Fv(i){let t=Math.max(0,Math.floor(i));return`${Nr(Math.floor(t/3600))}:${Nr(Math.floor(t/60)%60)}:${Nr(t%60)}`}function hf(i){let t=Math.max(0,Math.floor(i));return`${Nr(Math.floor(t/60))}:${Nr(t%60)}`}function Qd(){let i=0;for(let t=0;t<rn.length;t++)m.completedLevels&1<<t&&i++;return i}function Jc(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function Bv(){v={boot:X("boot"),bootNote:X("bootNote"),hud:X("hud"),hudVitals:document.querySelector(".hud-vitals"),objective:document.querySelector(".hud-objective"),prevLevel:X("prevLevel"),nextLevel:X("nextLevel"),levelCode:X("levelCode"),levelName:X("levelName"),levelProgress:X("levelProgress"),titleDesc:X("titleDesc"),objKicker:document.querySelector(".obj-kicker"),introKicker:X("introKicker"),introLines:Array.from(document.querySelectorAll("#intro .intro-line:not(.accent)")),winKicker:X("winKicker"),winTwist:X("winTwist"),winProgress:X("winProgress"),bootSub:document.querySelector(".boot-sub"),lobbyLevel:X("lobbyLevel"),timecode:X("timecode"),objTitle:X("objTitle"),objSub:X("objSub"),fuseSlots:Array.from(document.querySelectorAll(".fuse-slot")),signal:X("signal"),signalArrow:X("signalArrow"),signalLabel:X("signalLabel"),signalDist:X("signalDist"),staminaPct:X("staminaPct"),staminaBar:X("staminaBar"),batteryPct:X("batteryPct"),batteryBar:X("batteryBar"),noiseBars:X("noiseBars"),noiseBarItems:Array.from(document.querySelectorAll("#noiseBars i")),flashHint:X("flashHint"),invBottle:X("invBottle"),invTape:X("invTape"),throwHint:X("throwHint"),hideOverlay:X("hideOverlay"),downedPanel:X("downedPanel"),downedSub:X("downedSub"),downedBar:X("downedBar"),downedTimer:X("downedTimer"),noteKicker:X("noteKicker"),ruleChip:X("ruleChip"),ruleName:X("ruleName"),ruleState:X("ruleState"),holdout:X("holdout"),holdoutTimer:X("holdoutTimer"),holdoutBar:X("holdoutBar"),holdoutHint:X("holdoutHint"),crosshair:X("crosshair"),prompt:X("prompt"),promptText:X("promptText"),promptBar:X("promptBar"),toast:X("toast"),intro:X("intro"),fade:X("fade"),title:X("title"),titleQualityLabel:X("titleQualityLabel"),btnStart:X("btnStart"),btnLan:X("btnLan"),introGoal:X("introGoal"),lobby:X("lobby"),lobbyEntry:X("lobbyEntry"),lobbyRoom:X("lobbyRoom"),lobbyName:X("lobbyName"),lobbyCode:X("lobbyCode"),lobbyVoice:X("lobbyVoice"),lobbyVoiceInfo:X("lobbyVoiceInfo"),lobbyStatus:X("lobbyStatus"),lobbyUrl:X("lobbyUrl"),lobbyPlayers:X("lobbyPlayers"),lobbyReadyInfo:X("lobbyReadyInfo"),lobbyCountdown:X("lobbyCountdown"),lobbyCountdownNum:X("lobbyCountdownNum"),lobbyCountdownHint:X("lobbyCountdownHint"),btnLobbyReady:X("btnLobbyReady"),btnLobbyReadyLabel:X("btnLobbyReadyLabel"),roomCodeText:X("roomCodeText"),btnCreateRoom:X("btnCreateRoom"),btnJoinRoom:X("btnJoinRoom"),btnLanStart:X("btnLanStart"),btnLanLeave:X("btnLanLeave"),btnHow:X("btnHow"),btnSettings:X("btnSettings"),panelHow:X("panelHow"),panelSettings:X("panelSettings"),titleSens:X("titleSens"),titleSensVal:X("titleSensVal"),titleVolume:X("titleVolume"),titleVolumeVal:X("titleVolumeVal"),titleFov:X("titleFov"),titleFovVal:X("titleFovVal"),titleQuality:X("titleQuality"),titleResScale:X("titleResScale"),titleMute:X("titleMute"),titleReduceFx:X("titleReduceFx"),titleCrouchToggle:X("titleCrouchToggle"),titleAutoHud:X("titleAutoHud"),titleBloomOff:X("titleBloomOff"),titleFps60:X("titleFps60"),titleFullscreen:X("titleFullscreen"),pause:X("pause"),btnResume:X("btnResume"),btnRestartPause:X("btnRestartPause"),btnQuit:X("btnQuit"),pauseSens:X("pauseSens"),pauseSensVal:X("pauseSensVal"),pauseVolume:X("pauseVolume"),pauseVolumeVal:X("pauseVolumeVal"),pauseFov:X("pauseFov"),pauseFovVal:X("pauseFovVal"),pauseQuality:X("pauseQuality"),pauseResScale:X("pauseResScale"),pauseMute:X("pauseMute"),pauseReduceFx:X("pauseReduceFx"),pauseCrouchToggle:X("pauseCrouchToggle"),pauseAutoHud:X("pauseAutoHud"),pauseBloomOff:X("pauseBloomOff"),pauseFps60:X("pauseFps60"),pauseFullscreen:X("pauseFullscreen"),teamPanel:X("teamPanel"),teamCount:X("teamCount"),teamList:X("teamList"),keyHelp:X("keyHelp"),note:X("note"),noteTitle:X("noteTitle"),noteBody:X("noteBody"),death:X("death"),deathTime:X("deathTime"),deathFuses:X("deathFuses"),deathBatteries:X("deathBatteries"),deathNotes:X("deathNotes"),btnRetry:X("btnRetry"),btnDeathTitle:X("btnDeathTitle"),spectatePanel:X("spectatePanel"),specTarget:X("specTarget"),specIndex:X("specIndex"),specHint:X("specHint"),specViewLabel:X("specViewLabel"),btnSpecPrev:X("btnSpecPrev"),btnSpecNext:X("btnSpecNext"),btnSpecView:X("btnSpecView"),btnSpecTitle:X("btnSpecTitle"),win:X("win"),winTime:X("winTime"),winBatteries:X("winBatteries"),winNotes:X("winNotes"),btnAgain:X("btnAgain"),btnContinue:X("btnContinue"),btnWinTitle:X("btnWinTitle")}}function Hv(){try{let i=localStorage.getItem(af);if(!i)return;let t=JSON.parse(i);Number.isInteger(t.levelId)&&(m.levelId=st(t.levelId,0,rn.length-1)),Number.isInteger(t.completedLevels)&&(m.completedLevels=t.completedLevels&(1<<rn.length)-1),typeof t.autoHud=="boolean"&&(m.autoHud=t.autoHud),Number.isFinite(t.sensitivity)&&(m.sensitivity=st(t.sensitivity,.3,2.2)),t.quality&&ss[t.quality]&&(m.quality=t.quality),typeof t.muted=="boolean"&&(m.muted=t.muted),typeof t.reducedFx=="boolean"&&(m.reducedFx=t.reducedFx),typeof t.crouchToggle=="boolean"&&(m.crouchToggle=t.crouchToggle),Number.isFinite(t.volume)&&(m.volume=st(Math.round(t.volume),0,100)),Number.isFinite(t.fov)&&(m.fov=st(Math.round(t.fov),65,95)),typeof t.bloomOff=="boolean"&&(m.bloomOff=t.bloomOff),typeof t.fps60=="boolean"&&(m.fps60=t.fps60),Number.isFinite(t.resScale)&&(m.resScale=[1,.85,.7].includes(t.resScale)?t.resScale:1)}catch{}}function Pn(){try{localStorage.setItem(af,JSON.stringify({levelId:m.levelId,completedLevels:m.completedLevels,autoHud:m.autoHud,sensitivity:m.sensitivity,quality:m.quality,muted:m.muted,reducedFx:m.reducedFx,crouchToggle:m.crouchToggle,volume:m.volume,fov:m.fov,bloomOff:m.bloomOff,fps60:m.fps60,resScale:m.resScale}))}catch{}}function uf(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Gv(){A=new Sa,A.onStatus=i=>{v.lobbyStatus&&(v.lobbyStatus.textContent=i||"")},A.onVoice=()=>ka(),A.onRoom=()=>{A.inGame=!1,df(),Fr(),v.lobbyStatus&&(v.lobbyStatus.textContent="")},A.onPeersChanged=()=>{let i=new Set(A.peers.keys());if(Ur=0,Ys="",m.state==="title")A.isHost&&A.active?Kc():Fr();else if(A.active){for(let t of Xc)if(!i.has(t)&&t!==A.selfId){Ht("\u4E00\u540D\u961F\u53CB\u79BB\u5F00\u4E86\u623F\u95F4",2.8,"amber",!0);break}}Xc=i},A.onClosed=i=>{let t=m.state!=="title"&&m.state!=="boot";as(),Hr(!0),t?(Fi(),Ht(i||"\u8054\u673A\u5DF2\u65AD\u5F00",3.2,"danger",!0)):(v.lobbyStatus&&(v.lobbyStatus.textContent=i||"\u8FDE\u63A5\u5DF2\u65AD\u5F00"),v.lobbyEntry.classList.remove("hidden"),v.lobbyRoom.classList.add("hidden"))},A.onData=(i,t)=>Jv(i,t)}function ka(){!v.lobbyVoiceInfo||!A||(A.localStream?v.lobbyVoiceInfo.textContent="\u8BED\u97F3\uFF1A\u5DF2\u5F00\u542F \xB7 \u9760\u8FD1\u961F\u53CB\u624D\u80FD\u542C\u6E05":A.voiceError?v.lobbyVoiceInfo.textContent=`\u8BED\u97F3\uFF1A${A.voiceError}`:v.lobbyVoiceInfo.textContent=A.voiceEnabled?"\u8BED\u97F3\uFF1A\u7B49\u5F85\u5F00\u542F\uFF08\u8BF7\u5141\u8BB8\u9EA6\u514B\u98CE\u6743\u9650\uFF09":"\u8BED\u97F3\uFF1A\u5DF2\u5173\u95ED")}function Vv(){m.state!=="title"||!v.lobby||(v.lobby.classList.remove("hidden"),v.lobbyEntry.classList.remove("hidden"),v.lobbyRoom.classList.add("hidden"),v.lobbyStatus.textContent="",v.lobbyName.value||(v.lobbyName.value="\u8C03\u67E5\u5458"+Math.floor(100+Math.random()*900)),v.lobbyCode.value="",v.lobbyUrl.textContent=location.protocol==="file:"?"\u672C\u5730\u6587\u4EF6\u6A21\u5F0F\uFF1A\u5EFA\u8BAE\u7528 https \u9875\u9762\u6253\u5F00\u4EE5\u4FBF\u8BED\u97F3\u53EF\u7528":`\u5F53\u524D\u5730\u5740\uFF1A${location.origin}`,ka())}function Hr(i=!1){v.lobby&&(v.lobby.classList.add("hidden"),i||(v.lobbyEntry.classList.remove("hidden"),v.lobbyRoom.classList.add("hidden"),v.lobbyStatus.textContent=""))}function df(){gi=!1,Or={},Xc=new Set(A?A.peers.keys():[]),rs(),as()}function tf(i){if(rs(),!i)return;let t=i.querySelector(".btn-label");i._origLabel=t?t.textContent:"",t&&(t.textContent=i===v.btnQuit?"\u786E\u8BA4\u79BB\u5F00\uFF1F\u961F\u53CB\u5C06\u65AD\u5F00":"\u786E\u8BA4\u79BB\u5F00\uFF1F\u518D\u70B9\u4E00\u6B21"),i.classList.add("confirming"),qs=performance.now()+4e3,Aa=setTimeout(rs,4e3)}function rs(){Aa&&clearTimeout(Aa),Aa=0,qs=0;for(let i of[v.btnLanLeave,v.btnQuit])if(i){if(i._origLabel){let t=i.querySelector(".btn-label");t&&(t.textContent=i._origLabel),i._origLabel=""}i.classList.remove("confirming")}}function Wv(){rs(),as();let i=m.state!=="title"&&m.state!=="boot";A&&A.leave(),th(),Hr(),df(),i&&Fi()}function Fr(){if(!A||!A.active||!v.lobbyPlayers)return;v.lobbyEntry.classList.add("hidden"),v.lobbyRoom.classList.remove("hidden"),v.roomCodeText.textContent=A.roomCode,v.lobbyUrl.textContent=location.protocol==="file:"?"":`\u9875\u9762\u5730\u5740\uFF1A${location.origin}`;let i=[{id:A.selfId,name:A.name,host:A.isHost,connected:!0}];for(let r of A.peers.values())i.push({id:r.id,name:r.name,host:r.id===A.hostId,connected:!!r.connected});let t=r=>{if(r.host)return!0;if(r.id===A.selfId)return gi;if(A.isHost){let o=A.peers.get(r.id);return!!(o&&o.ready)}return!!Or[r.id]},e=0,n=i.length,s=i.map(r=>{let o=t(r);o&&e++;let a=!r.host&&o?'<b class="ready-tag">\u5DF2\u51C6\u5907</b>':"";return`<li class="${r.id===A.selfId?"me":""}${o&&!r.host?" ready":""}"><span>${uf(r.name)}</span>${r.host?"<em>\u623F\u4E3B</em>":""}${r.id===A.selfId?"<em>\u4F60</em>":""}${a}<i class="${r.connected?"ok":""}"></i></li>`}).join("");v.lobbyPlayers.innerHTML=s,v.lobbyReadyInfo&&(n<=1?v.lobbyReadyInfo.textContent="\u7B49\u5F85\u961F\u53CB\u52A0\u5165\u623F\u95F4\u2026":e>=n?v.lobbyReadyInfo.textContent=`\u5168\u5458\u5DF2\u51C6\u5907\uFF08${e} / ${n}\uFF09\uFF0C\u53EF\u4EE5\u5F00\u59CB`:v.lobbyReadyInfo.textContent=`\u5DF2\u51C6\u5907 ${e} / ${n}`),v.btnLanStart.classList.toggle("hidden",!A.isHost),v.btnLobbyReady&&(v.btnLobbyReady.classList.toggle("hidden",A.isHost),v.btnLobbyReady.classList.toggle("btn-primary",!gi),v.btnLobbyReadyLabel&&(v.btnLobbyReadyLabel.textContent=gi?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907\u5C31\u7EEA")),ka()}function Kc(){if(!A||!A.isHost)return;let i={};for(let t of A.peers.values())t.ready&&(i[t.id]=!0);A.sendAll({t:"ready-state",states:i,levelId:m.levelId}),m.state==="title"&&Fr()}function as(){Wc=!1,mi&&mi.timer&&clearTimeout(mi.timer),mi=null,v&&v.lobbyCountdown&&v.lobbyCountdown.classList.add("hidden"),v&&v.btnLanStart&&(v.btnLanStart.disabled=!1)}function ff(i){v.lobbyCountdown&&(v.lobbyCountdown.classList.remove("hidden"),v.lobbyCountdownNum&&(v.lobbyCountdownNum.textContent=String(i)),v.lobbyCountdownHint&&(v.lobbyCountdownHint.textContent="\u8C03\u6574\u547C\u5438\uFF0C\u51C6\u5907\u51FA\u53D1"))}function Xv(){if(!A||!A.isHost||Wc)return;let i=Ks();if(A.inGame=!0,Wc=!0,![...A.peers.values()].filter(r=>r.dc&&r.dc.readyState==="open").length){ef(i,!0);return}v.btnLanStart&&(v.btnLanStart.disabled=!0),A.sendAll({t:"countdown",seconds:3}),ff(3);let e={};mi={token:e,timer:0};let n=3,s=()=>{!mi||mi.token!==e||(n--,n>0?(v.lobbyCountdownNum&&(v.lobbyCountdownNum.textContent=String(n)),mi.timer=setTimeout(s,1e3)):(as(),ef(i,!1)))};mi.timer=setTimeout(s,1e3)}function ef(i,t){as();for(let e of A.peers.values())e.dc&&e.dc.readyState==="open"&&(e.lateSent=!0);A.sendAll({t:"start",seed:i,levelId:m.levelId}),Hr(),Oi(!0,i,m.levelId),Ht(t?"\u8054\u673A\u5408\u4F5C\u5DF2\u5F00\u59CB \xB7 \u7B49\u5F85\u961F\u53CB\u63A5\u5165\u2026":"\u8054\u673A\u5408\u4F5C\u5DF2\u5F00\u59CB \xB7 \u627E\u5230\u76EE\u6807\u5E76\u6D3B\u4E0B\u53BB",3,"amber",!0)}function qv(){if(!(!A||!A.active||!A.isHost||!A.inGame)&&!(!["intro","playing","reading","attacking","dead"].includes(m.state)||!G))for(let i of A.peers.values())i.lateSent||!i.dc||i.dc.readyState!=="open"||(i.lateSent=!0,A.sendTo(i.id,{t:"start",seed:m.seed,levelId:m.levelId,late:!0}),Yv(i),Ht(`${i.name} \u4E2D\u9014\u52A0\u5165\u4E86\u672C\u5C40`,2.8,"amber"),Sn())}function Yv(i){!A||!G||A.sendTo(i.id,{t:"full",tasks:G.tasks.map(t=>!!t.done),fuses:m.fuses,tapes:m.tapes,notes:G.notes.map((t,e)=>t.collected?e:-1).filter(t=>t>=0),batts:G.items.filter(t=>t.type==="battery"&&t.collected).map(t=>t.id),picks:G.items.filter(t=>["bottle","almond","tape"].includes(t.type)&&t.collected).map(t=>({type:t.type,id:t.id}))})}function $v(i){if(!(!G||!A||A.isHost)){i.tasks&&G.tasks.forEach((t,e)=>{i.tasks[e]&&!t.done&&G.completeTask(t)}),typeof i.fuses=="number"&&(m.fuses=st(i.fuses,0,3)),typeof i.tapes=="number"&&(m.tapes=i.tapes);for(let t of i.notes||[]){let e=G.notes[t];e&&!e.collected&&G.collectNote(e)}m.notesRead=(i.notes||[]).length;for(let t of i.batts||[]){let e=G.items.find(n=>n.type==="battery"&&n.id===t);e&&!e.collected&&G.collectItem(e)}for(let t of i.picks||[]){let e=G.items.find(n=>n.type===t.type&&n.id===t.id);e&&!e.collected&&G.collectItem(e)}Oa(),v.objective&&v.objective.classList.toggle("done",m.fuses>=3)}}function Sn(){if(!A||!A.active||!A.isHost||!G||!I)return;let i=[{id:A.selfId,name:A.name,x:+I.x.toFixed(2),z:+I.z.toFixed(2),yaw:+I.yaw.toFixed(2),flash:I.flashlightOn&&I.flashFactor>.4,crouch:I.crouching,sprint:I.sprinting,dead:m.state==="dead"||m.state==="attacking",downed:m.state==="downed",hidden:!!I.hidden,revive:Js||null}];for(let t of A.peers.values()){if(!t.connected)continue;let e=t.state;!e||typeof e.x!="number"||i.push({...e,id:t.id,name:t.name,x:+e.x.toFixed(2),z:+e.z.toFixed(2)})}A.sendAll({t:"snap",players:i,tasks:G.tasks.map(t=>t.done),fuses:m.fuses,tapes:m.tapes,rule:{active:!!m.ruleActive,next:+m.ruleNext.toFixed(2),remain:+m.ruleRemain.toFixed(2)},holdout:{active:!!m.holdoutActive,time:+m.holdoutTime.toFixed(2),total:m.holdoutTotal,inRange:!!m.holdoutInRange},ent:{active:W.active,x:+W.x.toFixed(2),z:+W.z.toFixed(2),yaw:+W.yaw.toFixed(2),state:W.state}})}function Zv(i){if(!G)return;let t=!1;i.tasks&&G.tasks.forEach((e,n)=>{i.tasks[n]&&!e.done&&(G.completeTask(e),t=!0)}),typeof i.fuses=="number"&&i.fuses!==m.fuses&&(m.fuses=i.fuses,t=!0),t&&(Oa(),m.fuses>=3&&v.objective.classList.add("done"),m.state==="playing"&&m.fuses>0&&Ht(Qs().toastOne(m.fuses),2.2,"amber"));for(let e of i.players||[]){if(e.id===A.selfId)continue;let n=A.peers.get(e.id);n&&(n.state=e)}if(i.ent&&(A.entitySnap=i.ent),i.rule){let e=m.ruleActive;if(m.ruleActive=!!i.rule.active,typeof i.rule.next=="number"&&(m.ruleNext=i.rule.next),typeof i.rule.remain=="number"&&(m.ruleRemain=i.rule.remain),m.ruleActive!==e){let n=m.rule||Zs[0];m.ruleActive?(Ht(Da[n.id].active,3.6,"danger",!0),n.id==="blackout"?j.blackoutOn():n.id==="enrage"?(j.rageOn(),G.flickerSurge(1)):j.echoOn()):(Ht(Da[n.id].end,2.2,"amber",!0),n.id==="blackout"?j.blackoutOff():n.id==="enrage"?j.rageOff():j.echoOff())}Ca()}if(i.holdout){let e=m.holdoutActive;m.holdoutActive=!!i.holdout.active,typeof i.holdout.time=="number"&&(m.holdoutTime=i.holdout.time),typeof i.holdout.total=="number"&&(m.holdoutTotal=i.holdout.total),m.holdoutInRange=i.holdout.inRange!==!1,m.holdoutActive?(v.holdout&&v.holdout.classList.remove("hidden"),e||j.holdoutOn(),Pa()):e&&(v.holdout&&v.holdout.classList.add("hidden"),j.holdoutOff())}typeof i.tapes=="number"&&i.tapes!==m.tapes&&(m.tapes=i.tapes,v.invTape&&(v.invTape.textContent=String(m.tapes)))}function Jv(i,t){if(!(!i||!i.t||!A))if(i.t==="start"){if(A.isHost)return;as(),A.inGame=!0,Hr(),gi=!1,Or={},Oi(!0,i.seed,Number.isInteger(i.levelId)?i.levelId:m.levelId),i.late?(Br(),Ht("\u5DF2\u4E2D\u9014\u52A0\u5165\u5F53\u524D\u5BF9\u5C40 \xB7 \u8DDF\u4E0A\u961F\u53CB",3.2,"amber",!0)):Ht("\u5DF2\u8FDE\u63A5\u5230\u4E3B\u673A\u7684\u8FF7\u5BAB \xB7 \u5408\u4F5C\u5F00\u59CB",3,"amber",!0)}else if(i.t==="countdown")A.isHost||ff(Math.max(1,Math.round(i.seconds||3)));else if(i.t==="ready"){if(!A.isHost)return;let e=A.peers.get(t);e&&(e.ready=!!i.on,Kc())}else if(i.t==="ready-state"){if(A.isHost)return;Or=i.states||{},Number.isInteger(i.levelId)&&Ea(i.levelId,!1,!0),m.state==="title"&&Fr()}else if(i.t==="full")A.isHost||$v(i);else if(i.t==="p"){if(!A.isHost)return;let e=A.peers.get(t);if(e){let n=!!(e.state&&e.state.hidden);i.hidden&&!n&&W.active&&typeof i.x=="number"&&Math.hypot(W.x-i.x,W.z-i.z)<10&&W.hearDisturbance(i.x,i.z,m.time),e.state={id:t,name:e.name,x:i.x,z:i.z,yaw:i.yaw,flash:i.flash,crouch:i.crouch,sprint:i.sprint,dead:i.dead,downed:!!i.downed,hidden:!!i.hidden,revive:i.revive||null,nr:i.nr}}}else if(i.t==="noise"){if(!A.isHost||!G)return;W.active&&typeof i.x=="number"&&typeof i.z=="number"&&W.hearDisturbance(i.x,i.z,m.time)&&A.sendAll({t:"toast",text:"\u6709\u4EC0\u4E48\u4E1C\u897F\u88AB\u58F0\u54CD\u5F15\u8D70\u4E86\u2026\u2026"})}else if(i.t==="pick-taken"){if(!A.isHost||!G)return;let e=G.items.find(n=>n.type===i.kind&&n.id===i.id);e&&!e.collected&&(G.collectItem(e),i.kind==="tape"&&m.tapes++,A.sendAll({t:"pick",kind:i.kind,id:i.id}),Sn())}else if(i.t==="pick"){if(!A.isHost&&G){let e=G.items.find(n=>n.type===i.kind&&n.id===i.id);e&&!e.collected&&G.collectItem(e)}}else if(i.t==="revived"){if(!A.isHost)return;let e=A.peers.get(t);if(e&&e.state){e.state={...e.state,downed:!1,dead:!1};let n=e.state.x,s=e.state.z;W.backOff(m.time,n,s),Sn(),Ht(`${e.name} \u88AB\u6276\u4E86\u8D77\u6765\u3002`,2.4,"amber",!0)}}else if(i.t==="revive-helper"){if(!A.isHost)return;let e=A.peers.get(t);e&&e.state&&(e.state.revive=i.target||null)}else if(i.t==="downed-dead"){if(!A.isHost)return;let e=A.peers.get(t);e&&e.state&&(e.state={...e.state,downed:!1,dead:!0,revive:null},Sn(),Ht(`${e.name} \u5012\u4E0B\u4E86\u2026\u2026`,2.8,"danger",!0))}else if(i.t==="snap")A.isHost||Zv(i);else if(i.t==="task-done"){if(!A.isHost||!G)return;let e=G.tasks[i.id];e&&!e.done&&Fa(e,A.peerName(t)),Sn()}else if(i.t==="note-taken"){if(!A.isHost||!G)return;let e=G.notes[i.id];e&&!e.collected&&(G.collectNote(e),A.sendAll({t:"note",id:i.id}))}else if(i.t==="note")!A.isHost&&G&&G.notes[i.id]&&G.collectNote(G.notes[i.id]);else if(i.t==="batt-taken"){if(!A.isHost||!G)return;let e=G.items.find(n=>n.type==="battery"&&n.id===i.id);e&&!e.collected&&(G.collectItem(e),A.sendAll({t:"batt",id:i.id}))}else if(i.t==="batt"){if(!A.isHost&&G){let e=G.items.find(n=>n.type==="battery"&&n.id===i.id);e&&!e.collected&&G.collectItem(e)}}else if(i.t==="holdout-start"){if(!A.isHost||!G)return;m.fuses>=3&&!m.holdoutActive&&(cf(),Sn())}else if(i.t==="win-req"){if(!A.isHost)return;m.fuses>=3?m.state==="playing"?Na():A.sendAll({t:"win"}):A.sendTo(t,{t:"toast",text:"\u76EE\u6807\u5C1A\u672A\u5168\u90E8\u5B8C\u6210\uFF0C\u65E0\u6CD5\u79BB\u5F00\u3002"})}else i.t==="win"?!A.isHost&&(m.state==="playing"||m.state==="reading")&&Na():i.t==="caught"?!A.isHost&&i.id===A.selfId&&m.state==="playing"&&Ua():i.t==="toast"?A.isHost||Ht(i.text||"",2.8,"amber",!0):i.t==="host-dead"&&(A.isHost||Ht("\u4E3B\u673A\u5DF2\u5012\u4E0B\u2026\u2026\u4F46\u8D70\u5ECA\u91CC\u7684\u4E1C\u897F\u8FD8\u5728\u3002",3.4,"danger",!0))}function Kv(i){let t=[];m.state==="playing"&&t.push({id:"self",x:I.x,z:I.z,nr:i.noiseRadius*(1+.22*m.pressure)*Vc(),flash:i.flashlightOn,hidden:!!I.hidden});for(let r of A.peers.values()){if(!r.connected)continue;let o=r.state;!o||typeof o.x!="number"||o.dead||o.downed||t.push({id:r.id,x:o.x,z:o.z,nr:(o.nr??2)*(1+.22*m.pressure)*Vc(),flash:!!o.flash,hidden:!!o.hidden})}if(!t.length)return{id:"self",x:I.x,z:I.z,nr:0,flash:!1,hidden:!1};let e=t.find(r=>r.id===m.entityTargetId);if(e&&(W.state==="hunt"||W.state==="feint"))return e;let n=t[0],s=-1/0;for(let r of t){let o=Math.hypot(r.x-W.x,r.z-W.z),a=G.maze.lineOfSight(W.x,W.z,r.x,r.z),c=(r.hidden?.15:r.nr||.7)*.5-o*.32+(a?2.5:0)+(r.flash&&!r.hidden?.8:0);r.hidden&&(c-=6.5),c>s&&(s=c,n=r)}return n}function jc(i,t,e){let n=t||{noiseRadius:0,rightX:1,rightZ:0,flashlightOn:!1,flashOnEntity:0},s=Kv(n),r=s.id;m.entityTargetId=r;let o={x:s.x,z:s.z,hidden:!!s.hidden},a={...n,noiseRadius:s.nr,flashlightOn:!!s.flash,flashOnEntity:0,hidden:!!s.hidden};if(e&&r==="self")return{info:{active:W.active,spotted:!1,attack:!1,state:W.state,dist:1/0,los:!1,x:W.x,z:W.z,yaw:W.yaw,speed:0},attackSelf:!1};let l=W.update(i,m.time,o,a,j);l.spotted&&!e&&(G.flickerSurge(1.6),Ht(r==="self"?"\u5B83\u770B\u89C1\u4F60\u4E86\u3002":"\u5B83\u53D1\u73B0\u4E86\u4F60\u4EEC\u3002",2.2,"danger",!0));let c=!1;if(l.attack)if(r==="self")c=!e;else{let h=A&&A.peers.get(r);h&&!(h.state&&(h.state.dead||h.state.downed))&&(h.state={...h.state||{},id:r,name:h.name,dead:!1,downed:!0,x:o.x,z:o.z},A.sendTo(r,{t:"caught",id:r}),Ht(`\u5B83\u6251\u5012\u4E86 ${h.name}\uFF01\u9760\u8FD1\u5E76\u6309\u4F4F E \u628A\u961F\u53CB\u6276\u8D77\u6765\u3002`,3.4,"danger",!0)),W.backOff(m.time,o.x,o.z),Sn(),l.attack=!1}return{info:l,attackSelf:c}}function Qc(i,t){let e=A.entitySnap;if(!e||!e.active)return W.active=!1,W.root.visible=!1,W.state="dormant",{active:!1,state:"dormant",dist:999,los:!1,spotted:!1,attack:!1,x:W.x,z:W.z,yaw:0,speed:0};W.active=!0,W.root.visible=!0,(W.state==="attack"||Math.abs(W.root.scale.x-(W.cfg.scale||1))>.01)&&(W.root.scale.setScalar(W.cfg.scale||1),W.attackT=0,W.body.position.set(0,0,0),W.body.rotation.set(0,0,0));let n=e.x-W.x,s=e.z-W.z,r=Math.hypot(n,s);W.x+=n*Math.min(1,i*14),W.z+=s*Math.min(1,i*14),W.yaw+=Jc(W.yaw,e.yaw)*Math.min(1,i*12),W.state=e.state,W.playerX=I.x,W.playerZ=I.z;let o=Math.hypot(W.x-I.x,W.z-I.z),a=G.maze.lineOfSight(W.x,W.z,I.x,I.z);return W._updatePose(i,t,r,o,a),{active:!0,state:W.state,dist:o,los:a,spotted:!1,attack:!1,x:W.x,z:W.z,yaw:W.yaw,speed:0}}function jv(){zi||(zi={torso:new Jn(.16,.52,4,8),head:new kn(.145,12,10),limb:new Jn(.055,.42,4,8),leg:new Jn(.065,.5,4,8),torch:new Mt(.06,.06,.16),hair:new kn(.152,12,8,0,Math.PI*2,0,Math.PI*.55)})}function Qv(i){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.clearRect(0,0,256,64),e.font='600 26px "Consolas", "Microsoft YaHei", monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(8, 7, 4, 0.55)",e.fillRect(30,12,196,40),e.fillStyle="rgba(236, 224, 188, 0.92)",e.fillText(String(i).slice(0,10),128,33);let n=new sn(t);n.colorSpace=le;let s=new mn({map:n,transparent:!0,depthWrite:!1}),r=new bn(s);return r.scale.set(1.15,.29,1),r.position.set(0,2.04,0),r.renderOrder=6,r}function t_(i,t){jv();let e=new Qt,n=0;for(let S=0;S<i.length;S++)n=n*31+i.charCodeAt(S)>>>0;let s=[3029572,4864555,3686450,4535621],r=new Tt({color:s[n%s.length],roughness:.86,metalness:.06}),o=new Tt({color:1447964,roughness:.9}),a=new Tt({color:10848882,roughness:.8}),l=new Tt({color:1380879,roughness:.95}),c=new J(zi.torso,r);c.position.y=1.16,c.castShadow=!0,e.add(c);let h=new J(zi.head,a);h.position.y=1.66,h.castShadow=!0,e.add(h);let u=new J(zi.hair,l);u.position.y=1.685,e.add(u);let d=[];for(let S of[-1,1]){let R=new Qt;R.position.set(S*.095,.88,0);let E=new J(zi.leg,o);E.position.y=-.38,E.castShadow=!0,R.add(E),e.add(R),d.push(R)}let f=[];for(let S of[-1,1]){let R=new Qt;R.position.set(S*.22,1.42,0);let E=new J(zi.limb,r);E.position.y=-.24,E.castShadow=!0,R.add(E),e.add(R),f.push(R)}let g=new Qt,y=new Oe({color:new gt(2.2,1.95,1.3)}),x=new J(zi.torch,y);x.position.set(.22,1.06,.24),g.add(x);let p=new mn({map:G.assets.glow,color:new gt(1,.82,.46),transparent:!0,opacity:.48,blending:fn,depthWrite:!1}),M=new bn(p);M.scale.setScalar(.48),M.position.set(.22,1.06,.3),g.add(M),g.visible=!1,e.add(g);let _=Qv(t);return e.add(_),e.visible=!1,Kn.add(e),{group:e,legs:d,arms:f,light:g,nameSprite:_,x:0,z:0,yaw:0,phase:0,inited:!1}}function th(){for(let i of pi.values()){i.group.parent&&i.group.parent.remove(i.group);let t=i.nameSprite&&i.nameSprite.material;t&&(t.map&&t.map.dispose(),t.dispose())}pi.clear()}function eh(i){if(!(!A||!A.active)){for(let t of A.peers.values()){let e=t.state;if(!e||typeof e.x!="number"||e.dead||e.hidden){let g=pi.get(t.id);g&&(g.group.visible=!1,g.group.visible===!1&&e&&e.dead&&(g.group.rotation.z=1.2));continue}let n=pi.get(t.id);if(n||(n=t_(t.id,t.name),pi.set(t.id,n),n.x=e.x,n.z=e.z,n.yaw=e.yaw||0,n.inited=!0),e.downed){n.x+=(e.x-n.x)*Math.min(1,i*10),n.z+=(e.z-n.z)*Math.min(1,i*10),n.group.visible=!0,n.group.position.set(n.x,.24,n.z),n.group.rotation.y=e.yaw||0,n.group.rotation.z=1.32,n.group.scale.set(1,1,1),n.legs[0].rotation.x=0,n.legs[1].rotation.x=0,n.arms[0].rotation.x=0,n.arms[1].rotation.x=0,n.light.visible=!1;let g=ut.active?dt.position.x:I.x,y=ut.active?dt.position.z:I.z,x=Math.hypot(n.x-g,n.z-y);n.nameSprite.material.opacity=st(1.25-x/13,.25,.95),n.nameSprite.material.color.setRGB(1,.55,.45);continue}n.group.rotation.z=0,n.nameSprite.material.color.setRGB(1,1,1);let s=n.x,r=n.z;n.x+=(e.x-n.x)*Math.min(1,i*12),n.z+=(e.z-n.z)*Math.min(1,i*12);let o=Math.hypot(n.x-s,n.z-r);n.yaw+=Jc(n.yaw,e.yaw||0)*Math.min(1,i*10);let a=o>4e-4;n.phase+=o*2.4+i*(a?e.sprint?10:7:0);let l=a?Math.sin(n.phase)*(e.sprint?.62:.42):0,c=e.crouch?.4:0,h=a?Math.abs(Math.cos(n.phase))*(e.sprint?.045:.03):0;n.group.visible=!0,n.group.position.set(n.x,-c+h,n.z),n.group.rotation.y=n.yaw+Math.PI,n.group.scale.set(1,1-c*.2,1),n.legs[0].rotation.x=l,n.legs[1].rotation.x=-l,n.arms[0].rotation.x=-l*.8,n.arms[1].rotation.x=l*.8,n.light.visible=!!e.flash;let u=ut.active?dt.position.x:I.x,d=ut.active?dt.position.z:I.z,f=Math.hypot(n.x-u,n.z-d);n.nameSprite.material.opacity=st(1.25-f/13,.18,.92)}for(let[t,e]of pi)A.peers.has(t)||(e.group.parent&&e.group.parent.remove(e.group),pi.delete(t))}}function e_(){let i=X("stage"),t=null;try{t=document.createElement("canvas").getContext("webgl2")}catch{t=null}if(!t)throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301 WebGL2\uFF0C\u65E0\u6CD5\u542F\u52A8 3D \u573A\u666F\u3002\u8BF7\u4F7F\u7528\u8F83\u65B0\u7684 Chrome / Edge / Firefox\uFF0C\u5E76\u786E\u8BA4\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002");ke=new yr({antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"}),ke.setClearColor(zn.fog,1),ke.outputColorSpace=le,ke.toneMapping=Er,ke.toneMappingExposure=1.04,ke.shadowMap.enabled=!0,ke.shadowMap.type=yc,i.appendChild(ke.domElement),ke.domElement.tabIndex=0,ke.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),(m.state==="playing"||m.state==="reading")&&kr(),Ht("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026\u2026\u82E5\u957F\u65F6\u95F4\u65E0\u54CD\u5E94\u8BF7\u5237\u65B0\u9875\u9762\u3002",4.5,"danger",!0)}),ke.domElement.addEventListener("webglcontextrestored",()=>{Ht("\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6E38\u620F\u3002",3,"amber",!0)}),Kn=new Wo,Kn.background=new gt(zn.fog),Kn.fog=new Vo(zn.fog,.04),dt=new je(70,window.innerWidth/window.innerHeight,.05,95),dt.rotation.order="YXZ",Kn.add(dt),jd=new Qo(zn.ambientSky,zn.ambientGround,.16),Kn.add(jd);let e=gd();Te=new ea(16772552,0,34,.45,.62,1.18),Te.position.set(.17,-.13,.04),Te.map=e.flashlightCookie;let n=new Re;n.position.set(0,-.06,-8),dt.add(n),Te.target=n,dt.add(Te),Te.castShadow=!0,Te.shadow.mapSize.set(1024,1024),Te.shadow.camera.near=.2,Te.shadow.camera.far=27,Te.shadow.bias=-9e-4,Te.shadow.normalBias=.035,wt=new _a(ke,Kn,dt),G=new ha(Kn,e,ke),I=new ua(dt),W=new fa(Kn,e),j=new pa,j.onAmbient=R_,j.muted=m.muted,j.masterVolume=st(m.volume/100,0,1),I.crouchToggle=m.crouchToggle,ih(m.quality),window.addEventListener("resize",i_)}function n_(){let i=ss[m.quality]||ss.high;return Math.max(.5,Math.min(window.devicePixelRatio||1,i.pr)*m.resScale)}function nh(){let i=n_();ke.setPixelRatio(i),ke.setSize(window.innerWidth,window.innerHeight),wt.setSize(window.innerWidth,window.innerHeight,i),dt.aspect=window.innerWidth/window.innerHeight,dt.updateProjectionMatrix()}function ih(i){ss[i]||(i="high"),m.quality=i;let t=ss[i];nh(),wt.setBloom(t.bloom),wt.setBloomEnabled(!m.bloomOff),G.activeLights=t.lights,m.hideDust=!t.dust,v.titleQualityLabel&&(v.titleQualityLabel.textContent=`\u753B\u8D28\uFF1A${t.label}`),Je()}function i_(){ke&&nh()}function Je(){if(pf(),!v.titleSens)return;for(let[n,s]of[[v.titleSens,v.titleSensVal],[v.pauseSens,v.pauseSensVal]])n&&(n.value=m.sensitivity.toFixed(2)),s&&(s.textContent=m.sensitivity.toFixed(2));for(let[n,s]of[[v.titleVolume,v.titleVolumeVal],[v.pauseVolume,v.pauseVolumeVal]])n&&(n.value=String(m.volume)),s&&(s.textContent=`${m.volume}%`);for(let[n,s]of[[v.titleFov,v.titleFovVal],[v.pauseFov,v.pauseFovVal]])n&&(n.value=String(m.fov)),s&&(s.textContent=`${m.fov}\xB0`);v.titleQuality&&(v.titleQuality.value=m.quality),v.pauseQuality&&(v.pauseQuality.value=m.quality);for(let n of[v.titleResScale,v.pauseResScale])n&&(n.value=String(m.resScale));for(let n of[v.titleMute,v.pauseMute])n&&(n.checked=m.muted);for(let n of[v.titleReduceFx,v.pauseReduceFx])n&&(n.checked=m.reducedFx);for(let n of[v.titleAutoHud,v.pauseAutoHud])n&&(n.checked=m.autoHud);let i=ns(m.levelId);document.title=`THE BACKROOMS \xB7 ${i.code}`,v.levelCode&&(v.levelCode.textContent=i.code),v.levelName&&(v.levelName.textContent=i.name),v.levelProgress&&(v.levelProgress.textContent=`\u5DF2\u901A\u5173 ${Qd()} / ${rn.length}`),v.lobbyLevel&&(v.lobbyLevel.textContent=i.name),v.titleDesc&&(v.titleDesc.innerHTML=i.lines.join("<br />")),v.objKicker&&(v.objKicker.innerHTML=`${i.code} <span>//</span> ${i.name}`),v.introKicker&&(v.introKicker.innerHTML=`FOUND FOOTAGE <span>//</span> ${i.code}`),v.introLines&&v.introLines.forEach((n,s)=>{i.lines[s]&&(n.textContent=i.lines[s])}),v.winKicker&&(v.winKicker.textContent=`SIGNAL RESTORED // ${i.code}`),v.winTwist&&(v.winTwist.textContent=i.twist),v.bootSub&&(v.bootSub.textContent=`${i.code} \xB7 ${i.name}`);let t=!!(A&&A.active&&!A.isHost);v.prevLevel&&(v.prevLevel.disabled=t),v.nextLevel&&(v.nextLevel.disabled=t),v.winProgress&&(v.winProgress.textContent=`\u5DF2\u901A\u5173 ${Qd()} / ${rn.length}`);for(let n of[v.titleCrouchToggle,v.pauseCrouchToggle])n&&(n.checked=m.crouchToggle);for(let n of[v.titleBloomOff,v.pauseBloomOff])n&&(n.checked=m.bloomOff);for(let n of[v.titleFps60,v.pauseFps60])n&&(n.checked=m.fps60);let e=typeof document<"u"&&!!document.fullscreenElement;for(let n of[v.titleFullscreen,v.pauseFullscreen])n&&(n.checked=e)}function pf(){G&&(G.reducedFx=m.reducedFx),wt&&(wt.params.reduceFx=m.reducedFx?1:0),I&&(I.crouchToggle=m.crouchToggle)}function s_(i){m.sensitivity=st(parseFloat(i)||1,.3,2.2),Je(),Pn()}function r_(i){ss[i]||(i="high"),m.autoDowngraded=!1,m.perfSlow=0,ih(i),Pn()}function Gc(i){m.muted=!!i,j&&j.setMuted(m.muted),Je(),Pn()}function o_(i){m.reducedFx=!!i,Je(),Pn()}function a_(i){m.crouchToggle=!!i,I&&(I.crouchToggle=m.crouchToggle,m.crouchToggle||(I.crouchLatched=!1)),Je(),Pn()}function l_(i){m.volume=st(Math.round(parseFloat(i)||0),0,100),j&&j.setVolume(m.volume/100),Je(),Pn()}function c_(i){m.fov=st(Math.round(parseFloat(i)||74),65,95),Je(),Pn()}function h_(i){let t=parseFloat(i);m.resScale=[1,.85,.7].includes(t)?t:1,ke&&nh(),Je(),Pn()}function u_(i){m.bloomOff=!!i,wt&&wt.setBloomEnabled(!m.bloomOff),Je(),Pn()}function d_(i){m.fps60=!!i,Ir=0,Je(),Pn()}function f_(i){m.autoHud=!!i,m.hudIdle=0,v.hud&&v.hud.classList.remove("quiet-goal","quiet-vitals"),Je(),Pn()}function nf(i){if(typeof document>"u")return;let t=i==null?!document.fullscreenElement:!!i;try{if(t&&!document.fullscreenElement){if(document.documentElement.requestFullscreen){let e=document.documentElement.requestFullscreen();e&&e.catch&&e.catch(()=>Je())}}else if(!t&&document.fullscreenElement&&document.exitFullscreen){let e=document.exitFullscreen();e&&e.catch&&e.catch(()=>Je())}}catch{}}function p_(){v.keyHelp&&(Ta=!Ta,v.keyHelp.classList.toggle("hidden",!Ta))}function Gr(){Ta=!1,v.keyHelp&&v.keyHelp.classList.add("hidden")}function Ht(i,t=3.2,e="",n=!1){if(m.hudIdle=0,v.hud&&v.hud.classList.remove("quiet-goal","quiet-vitals"),n&&v.toast){m.toastQueue.length=0,v.toast.textContent=i,v.toast.className="show"+(e?" "+e:""),m.toastTimer=t;return}m.toastQueue.length>4&&m.toastQueue.shift(),m.toastQueue.push({text:i,dur:t,tone:e})}function sh(i){let t=v.toast;if(t){if(m.toastTimer>0)m.toastTimer-=i,m.toastTimer<=0&&t.classList.remove("show");else if(m.toastQueue.length){let e=m.toastQueue.shift();t.textContent=e.text,t.classList.remove("amber","danger"),e.tone&&t.classList.add(e.tone),t.offsetWidth,t.classList.add("show"),m.toastTimer=e.dur}}}function rh(){for(let i of $s)i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.mesh&&i.mesh.geometry&&i.mesh.geometry.dispose(),i.mesh&&i.mesh.material&&i.mesh.material.dispose();$s=[]}function oh(){de.locker&&(de.locker.occupied=!1),de.locker=null,de.yawOffset=0,de.pitch=0,de.cooldown=0,de.releaseWait=!1,I&&(I.hidden=!1),v.hideOverlay&&v.hideOverlay.classList.add("hidden")}function za(){me.timer=0,me.total=25,me.progress=0,me.helper=!1,me.uiKey="",me.sendTimer=0,Js=null,m.pendingDowned=!1,m.downed=!1,v.downedPanel&&v.downedPanel.classList.add("hidden")}function m_(i=!1){Ba(),oh(),za(),rh(),m.state="title",m.titleTime=0,m.fear=0,m.terror=0,m.pulse=0,v.boot.classList.add("boot-done"),setTimeout(()=>v.boot.classList.add("hidden"),800),v.title.classList.remove("hidden"),v.hud.classList.add("hidden"),v.intro.classList.add("hidden"),v.pause.classList.add("hidden"),v.death.classList.add("hidden"),v.win.classList.add("hidden"),v.note&&v.note.classList.add("hidden"),v.prompt.classList.remove("show"),v.signal.classList.remove("show"),v.toast.classList.remove("show"),v.fade.style.background="#000",v.fade.style.opacity="0",wt.params.dead=0,wt.params.flash=0,wt.params.terror=0,wt.params.pulse=0,Te.intensity=0,W.deactivate(),document.pointerLockElement&&document.exitPointerLock(),document.body.style.cursor="default",Fn=performance.now()}function Oi(i,t=null,e=m.levelId){Ba(),oh(),za(),rh(),Gr(),rs(),Ys="",Ur=0,v.teamPanel&&v.teamPanel.classList.add("hidden"),j.init(),j.setVolume(m.volume/100),j.reset(),j.setPaused(!1),j.setAmbientLevel(1),j.setChase(0),j.setEntityVoice(0,0),Number.isInteger(e)&&(m.levelId=st(e,0,rn.length-1)),i?(m.seed=t??Ks(),G.build(m.seed,m.levelId)):(!G.maze||G.level.id!==m.levelId)&&(m.seed=Ks(),G.build(m.seed,m.levelId));let n=!!(A&&A.active);m.entityTargetId="self",m.snapTimer=0,m.netSendTimer=0,m.runTime=0,m.introTime=0,m.attackTime=0,m.winTime=0,m.fuses=0,m.batteriesUsed=0,m.notesRead=0,m.bottles=0,m.bottlesThrown=0,m.almondsUsed=0,m.tapes=0,m.selfRescueUsed=!1,Js=null,m.pressure=0,m.holdoutActive=!1,m.holdoutTime=0,m.holdoutTotal=0,m.holdoutInRange=!0,m.holdoutPulse=0,v.holdout&&v.holdout.classList.add("hidden"),m.rule=Ov(m.seed),m.ruleId=m.rule.id,m.ruleActive=!1,m.ruleWarned=!1,m.ruleRemain=0,m.ruleClock=0,m.ruleNext=22+Math.abs(Math.sin(m.seed*.017))*8,m.prevEntityState="",m.holdProgress=0,m.holdId=null,m.workSoundTimer=0,m.denyCooldown=0,m.traceTimer=0,m.traceCooldown=0,m.toastTimer=0,m.toastQueue.length=0,m.fear=0,m.terror=0,m.pulse=0,m.entityGrace=11.5,m.entityActive=!1,m.interactTarget=null,m.lockWarned=!1,m.lockSkip=0,G&&(G.pressure=0),pf();let s=G.maze,r=G.spawnView,o=s.cellCenter(s.start.i,s.start.j);if(I.spawn(r.x,r.z,r.yaw),W.setVariant(s.entityVariant||"smiler"),W.reset(s,s.entitySpawn,o),Ca(),n){let a=[A.selfId,...A.peers.keys()].sort(),l=Math.max(0,a.indexOf(A.selfId));if(a.length>1){let c=l/a.length*Math.PI*2+.6;I.x=o.x+Math.cos(c)*.62,I.z=o.z+Math.sin(c)*.62,I.applyCamera(0,0)}th()}if(Pe.clear(),Cn=!1,wt.params.flash=0,wt.params.dead=0,wt.params.fade=0,wt.params.terror=0,wt.params.pulse=0,v.fade.style.background="#000",v.fade.style.opacity="0",v.fade.style.transition="opacity 0.45s ease",v.title.classList.add("hidden"),v.death.classList.add("hidden"),v.win.classList.add("hidden"),v.pause.classList.add("hidden"),v.note&&v.note.classList.add("hidden"),v.hud.classList.add("hidden"),v.signal.classList.remove("show"),v.prompt.classList.remove("show"),v.crosshair.classList.remove("active"),v.toast.classList.remove("show"),v.objective.classList.remove("done"),y_(),Oa(),v.btnRetry&&v.btnRetry.classList.toggle("hidden",n),v.btnAgain&&v.btnAgain.classList.toggle("hidden",n),v.btnRestartPause&&v.btnRestartPause.classList.toggle("hidden",n),v.introGoal){let a={fuses:"\u627E\u5230 3 \u679A\u4FDD\u9669\u4E1D\uFF0C\u4FEE\u597D\u51FA\u53E3\u3002",generator:"\u542F\u52A8 3 \u53F0\u5907\u7528\u53D1\u7535\u673A\uFF0C\u5408\u4E0A\u603B\u95F8\u3002",valves:"\u5173\u95ED 3 \u5904\u6CC4\u6F0F\u9600\u95E8\uFF0C\u6253\u5F00\u95F8\u95E8\u3002"},l=m.rule||Zs[0];v.introGoal.innerHTML=`${n?"\u548C\u961F\u53CB\u4E00\u8D77":""}${a[s.scheme]||a.fuses}<br />\u62B5\u8FBE\u51FA\u53E3\u540E\u8FD8\u9700\u575A\u5B88\u89E3\u9501 \xB7 \u522B\u8DD1\uFF0C\u9664\u975E\u4E0D\u5F97\u4E0D\u51FA\u58F0\u3002<br /><span class="intro-rule">\u672C\u5C40\u89C4\u5219 \xB7 ${l.name}\uFF1A${l.desc}</span>`}Je(),m.hudIdle=0,m.introToken++,v.intro.classList.remove("hidden","fade-out"),m.state="intro",os(),Fn=performance.now()}function Br(){if(m.state!=="intro")return;m.state="playing";let i=++m.introToken;v.intro.classList.add("fade-out"),setTimeout(()=>{i===m.introToken&&v.intro.classList.add("hidden")},1150),v.hud.classList.remove("hidden"),m.entityGrace=12,Fn=performance.now(),os(),Ht(Qs().intro,4.4,"amber"),m.rule&&Ht(`\u672C\u5C40\u89C4\u5219 \xB7 ${m.rule.name}\uFF1A${m.rule.desc}`,5.2,"amber",!0),Ht("Q \u4FE1\u53F7\u8FFD\u8E2A \xB7 F \u624B\u7535 \xB7 C \u6F5C\u884C \xB7 R \u6295\u63B7\u8BF1\u9975 \xB7 E \u8EB2\u8FDB\u50A8\u7269\u67DC",4.6,"")}function Fi(){Gr(),oh(),za(),rh(),rs(),as(),gi=!1,Or={},Ys="",Pe.clear(),Cn=!1,Ba(),A&&A.active&&A.leave(),th(),Hr(!0),v.btnRetry&&v.btnRetry.classList.remove("hidden"),v.btnAgain&&v.btnAgain.classList.remove("hidden"),v.btnRestartPause&&v.btnRestartPause.classList.remove("hidden"),W.deactivate(),j.setPaused(!1),j.reset(),j.setAmbientLevel(1),j.setChase(0),j.setEntityVoice(0,0),m.seed=Ks(),G.build(m.seed,m.levelId),m.fear=0,m.terror=0,m.pulse=0,m.fuses=0,m.batteriesUsed=0,m.bottles=0,m.tapes=0,m.almondsUsed=0,m.holdoutActive=!1,m.ruleActive=!1,v.holdout&&v.holdout.classList.add("hidden"),G&&G.setBlackout(!1),I.flashlightOn=!1,Te.intensity=0,v.pause.classList.add("hidden"),v.death.classList.add("hidden"),v.win.classList.add("hidden"),v.note&&v.note.classList.add("hidden"),v.hud.classList.add("hidden"),v.intro.classList.add("hidden"),v.fade.style.background="#000",v.fade.style.opacity="0",wt.params.dead=0,wt.params.flash=0,wt.params.terror=0,wt.params.pulse=0,document.pointerLockElement&&document.exitPointerLock(),v.title.classList.remove("hidden"),m.titleTime=0,m.state="title",Fn=performance.now(),document.body.style.cursor="default"}function kr(){m.state!=="playing"&&m.state!=="reading"||(m.state="paused",Gr(),Pe.clear(),Cn=!1,v.note&&v.note.classList.add("hidden"),v.prompt.classList.remove("show"),v.signal.classList.remove("show"),v.btnRestartPause&&v.btnRestartPause.classList.toggle("hidden",!!(A&&A.active)),v.pause.classList.remove("hidden"),j.setPaused(!0),document.pointerLockElement&&document.exitPointerLock(),document.body.style.cursor="default")}function qc(){m.state==="paused"&&(m.state="playing",Pe.clear(),v.pause.classList.add("hidden"),j.setPaused(!1),Fn=performance.now(),os())}function os(){let i=ke.domElement;if(!(!i||!i.requestPointerLock)&&document.pointerLockElement!==i)try{let t=i.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}function g_(){window.addEventListener("pointerdown",()=>{j.ctx||j.init()},{capture:!0}),window.addEventListener("keydown",i=>{let t=i.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t)&&i.preventDefault(),!i.repeat){if(t==="F10"||i.altKey&&t==="Enter"){i.preventDefault(),nf();return}if(m.state==="reading"){["KeyE","Enter","Space","Escape"].includes(t)&&rf();return}if(Pe.add(t),m.state==="intro"){Br();return}if(m.state==="playing")!m.pointerLocked&&!Cn&&!m.lockWarned&&t!=="Escape"&&t!=="KeyP"&&os(),t==="KeyF"?yf():t==="KeyQ"?vf():t==="KeyR"?gf():t==="KeyP"||t==="Escape"?kr():t==="KeyM"?Gc(!m.muted):t==="KeyH"?p_():t==="KeyC"&&m.crouchToggle&&(I.crouchLatched=!I.crouchLatched);else if(m.state==="paused")t==="KeyP"||t==="Enter"?qc():t==="KeyM"&&Gc(!m.muted);else if(m.state==="dead"&&ut.active){t==="KeyA"||t==="ArrowLeft"?Dr(-1):t==="KeyD"||t==="ArrowRight"||t==="Tab"?Dr(1):t==="KeyV"?Yc():t==="Escape"&&Fi();return}}}),window.addEventListener("keyup",i=>{Pe.delete(i.code)}),window.addEventListener("blur",()=>{Pe.clear(),Cn=!1}),document.addEventListener("mousemove",i=>{if(m.state==="dead"&&ut.active){if(!ut.dragging)return;let t=.0022*m.sensitivity;ut.yawOffset-=(i.movementX||0)*t,ut.pitch=st(ut.pitch-(i.movementY||0)*t,-.95,.95);return}if(m.state==="playing"){if(m.hiding){if(m.pointerLocked||Cn){let t=i.movementX||0,e=i.movementY||0;!m.pointerLocked&&!t&&!e&&(t=i.clientX-Pr,e=i.clientY-Lr),Pr=i.clientX,Lr=i.clientY;let n=.0016*m.sensitivity;de.yawOffset=st(de.yawOffset-t*n,-.55,.55),de.pitch=st(de.pitch-e*n,-.45,.4)}return}if(m.pointerLocked||Cn){let t=i.movementX||0,e=i.movementY||0;if(m.pointerLocked){if(m.lockSkip>0){m.lockSkip--;return}}else!t&&!e&&(t=i.clientX-Pr,e=i.clientY-Lr),Pr=i.clientX,Lr=i.clientY;I.addLook(t,e,m.sensitivity)}}}),ke.domElement.addEventListener("mousedown",i=>{m.state==="playing"?(Cn=!0,Pr=i.clientX,Lr=i.clientY,m.pointerLocked||os()):m.state==="dead"&&ut.active&&(ut.dragging=!0,document.body.style.cursor="grabbing")}),window.addEventListener("mouseup",()=>{Cn=!1,ut.dragging&&(ut.dragging=!1,m.state==="dead"&&ut.active&&(document.body.style.cursor="grab"))}),ke.domElement.addEventListener("wheel",i=>{m.state!=="dead"||!ut.active||ut.mode!=="third"||(i.preventDefault(),ut.zoom=st(ut.zoom+(i.deltaY>0?.35:-.35),-1.6,2.6))},{passive:!1}),ke.domElement.addEventListener("contextmenu",i=>i.preventDefault()),document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===ke.domElement,t=m.pointerLocked;m.pointerLocked=i,i?(m.lockWarned=!1,m.lockSkip=t?0:1):t&&m.state==="playing"&&kr()}),document.addEventListener("pointerlockerror",()=>{m.pointerLocked=!1,m.state==="playing"&&!m.lockWarned&&(m.lockWarned=!0,Ht("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807\u89C6\u89D2\uFF0C\u4E5F\u53EF\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u73AF\u987E\u56DB\u5468",3.8,""))}),v.intro.addEventListener("click",Br),v.btnStart.addEventListener("click",()=>{j.init(),Oi(!1)}),v.prevLevel&&v.prevLevel.addEventListener("click",()=>Ea(m.levelId-1)),v.nextLevel&&v.nextLevel.addEventListener("click",()=>Ea(m.levelId+1)),v.btnHow.addEventListener("click",()=>sf("how")),v.btnSettings.addEventListener("click",()=>sf("settings"));for(let i of[v.titleSens,v.pauseSens])i&&i.addEventListener("input",()=>s_(i.value));for(let i of[v.titleVolume,v.pauseVolume])i&&i.addEventListener("input",()=>l_(i.value));for(let i of[v.titleFov,v.pauseFov])i&&i.addEventListener("input",()=>c_(i.value));for(let i of[v.titleQuality,v.pauseQuality])i&&i.addEventListener("change",()=>r_(i.value));for(let i of[v.titleResScale,v.pauseResScale])i&&i.addEventListener("change",()=>h_(i.value));for(let i of[v.titleMute,v.pauseMute])i&&i.addEventListener("change",()=>Gc(i.checked));for(let i of[v.titleReduceFx,v.pauseReduceFx])i&&i.addEventListener("change",()=>o_(i.checked));for(let i of[v.titleAutoHud,v.pauseAutoHud])i&&i.addEventListener("change",()=>f_(i.checked));for(let i of[v.titleCrouchToggle,v.pauseCrouchToggle])i&&i.addEventListener("change",()=>a_(i.checked));for(let i of[v.titleBloomOff,v.pauseBloomOff])i&&i.addEventListener("change",()=>u_(i.checked));for(let i of[v.titleFps60,v.pauseFps60])i&&i.addEventListener("change",()=>d_(i.checked));for(let i of[v.titleFullscreen,v.pauseFullscreen])i&&i.addEventListener("change",()=>nf(i.checked));document.addEventListener("fullscreenchange",()=>Je()),v.note&&v.note.addEventListener("click",rf),v.btnLan&&v.btnLan.addEventListener("click",Vv),v.btnCreateRoom&&v.btnCreateRoom.addEventListener("click",async()=>{if(A){v.lobbyStatus&&(v.lobbyStatus.textContent="\u6B63\u5728\u8FDE\u63A5\u623F\u95F4\u670D\u52A1\u5668\u2026");try{A.voiceEnabled=v.lobbyVoice?v.lobbyVoice.checked:!0,await A.hostRoom(v.lobbyName.value)}catch(i){v.lobbyStatus&&(v.lobbyStatus.textContent=i.message||"\u8FDE\u63A5\u5931\u8D25")}}}),v.btnJoinRoom&&v.btnJoinRoom.addEventListener("click",async()=>{if(!A)return;let i=(v.lobbyCode.value||"").trim().toUpperCase();if(!i){v.lobbyStatus&&(v.lobbyStatus.textContent="\u8BF7\u8F93\u5165\u623F\u95F4\u53F7");return}v.lobbyStatus&&(v.lobbyStatus.textContent="\u6B63\u5728\u8FDE\u63A5\u623F\u95F4\u670D\u52A1\u5668\u2026");try{A.voiceEnabled=v.lobbyVoice?v.lobbyVoice.checked:!0,await A.joinRoom(i,v.lobbyName.value)}catch(t){v.lobbyStatus&&(v.lobbyStatus.textContent=t.message||"\u8FDE\u63A5\u5931\u8D25")}}),v.btnLanLeave&&v.btnLanLeave.addEventListener("click",()=>{if(A&&A.active&&A.isHost&&A.peers.size>0&&!(qs&&performance.now()<qs)){tf(v.btnLanLeave),v.lobbyStatus&&(v.lobbyStatus.textContent="\u623F\u4E3B\u79BB\u5F00\u4F1A\u89E3\u6563\u623F\u95F4\u5E76\u65AD\u5F00\u6240\u6709\u961F\u53CB\uFF0C\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u79BB\u5F00\u3002");return}Wv()}),v.btnLobbyReady&&v.btnLobbyReady.addEventListener("click",()=>{!A||!A.active||(gi=!gi,A.sendToHost({t:"ready",on:gi}),Fr())}),v.btnLanStart&&v.btnLanStart.addEventListener("click",Xv),v.lobbyVoice&&v.lobbyVoice.addEventListener("change",()=>{A&&(A.voiceEnabled=v.lobbyVoice.checked,A.active&&(A.voiceEnabled?A.initVoice():(A.setLocalMuted(!0),ka())))}),document.addEventListener("visibilitychange",()=>{j.ctx&&(document.hidden?j.ctx.state==="running"&&j.ctx.suspend().catch(()=>{}):j.ctx.state==="suspended"&&m.state!=="paused"&&j.ctx.resume().catch(()=>{}))}),v.btnResume.addEventListener("click",qc),v.btnRestartPause.addEventListener("click",()=>{j.setPaused(!1),Fn=performance.now(),Oi(!0)}),v.btnQuit.addEventListener("click",()=>{if(A&&A.active&&A.isHost&&A.peers.size>0&&!(qs&&performance.now()<qs)){tf(v.btnQuit);return}rs(),Fi()}),v.btnRetry.addEventListener("click",()=>Oi(!0)),v.btnDeathTitle.addEventListener("click",Fi),v.btnSpecPrev&&v.btnSpecPrev.addEventListener("click",()=>Dr(-1)),v.btnSpecNext&&v.btnSpecNext.addEventListener("click",()=>Dr(1)),v.btnSpecView&&v.btnSpecView.addEventListener("click",Yc),v.btnSpecTitle&&v.btnSpecTitle.addEventListener("click",Fi),v.btnAgain.addEventListener("click",()=>Oi(!0)),v.btnContinue&&v.btnContinue.addEventListener("click",()=>{Ea((m.levelId+1)%rn.length,!1),Oi(!0)}),v.btnWinTitle.addEventListener("click",Fi)}function sf(i){let t=i==="how"?v.panelHow.classList.contains("hidden"):!1,e=i==="settings"?v.panelSettings.classList.contains("hidden"):!1;v.panelHow.classList.toggle("hidden",!t),v.panelSettings.classList.toggle("hidden",!e),v.btnHow.classList.toggle("open",t),v.btnSettings.classList.toggle("open",e),v.btnHow.setAttribute("aria-expanded",String(t)),v.btnSettings.setAttribute("aria-expanded",String(e))}function mf(i){if(!(!i||m.hiding||m.state!=="playing")){if(m.hiding=!0,I.hidden=!0,I.flashlightOn=!1,I.flashFactor=0,Te.intensity=0,I.vx=0,I.vz=0,de.locker=i,de.yawOffset=0,de.pitch=0,de.cooldown=.35,de.releaseWait=!0,i.occupied=!0,!A||!A.active||A.isHost){let t=Math.hypot(W.x-I.x,W.z-I.z);W.active&&t<10&&W.hearDisturbance(i.x,i.z,m.time)}v.hideOverlay&&v.hideOverlay.classList.remove("hidden"),m.interactTarget=null,m.holdProgress=0,m.holdId=null,v.prompt.classList.remove("show"),v.crosshair.classList.remove("active"),j.lockerEnter(),Ht("\u4F60\u7F29\u8FDB\u50A8\u7269\u67DC\u7684\u9634\u5F71\u91CC\uFF0C\u5C4F\u4F4F\u547C\u5438\u2026\u2026",2.4,"",!1)}}function zr(i=!1){if(!m.hiding)return;let t=de.locker;if(t){t.occupied=!1;let e=t.x+t.frontX*.82,n=t.z+t.frontZ*.82;G&&!G.collides(e,n,I.radius)?(I.x=e,I.z=n):(I.x=t.x,I.z=t.z),I.yaw=t.hideYaw,I.pitch=0,I.vx=0,I.vz=0,I.applyCamera(0,0)}I.hidden=!1,m.hiding=!1,de.locker=null,de.yawOffset=0,de.pitch=0,v.hideOverlay&&v.hideOverlay.classList.add("hidden"),i||(j.lockerExit(),Ht("\u4F60\u63A8\u5F00\u67DC\u95E8\uFF0C\u56DE\u5230\u8D70\u5ECA\u3002",1.8,"",!1))}function gf(){if(m.state!=="playing"||m.hiding||m.downed)return;if(m.bottles<=0){j.emptyBattery(),Ht("\u6CA1\u6709\u566A\u97F3\u8BF1\u9975\u3002\u7559\u610F\u8FF7\u5BAB\u91CC\u7684\u7A7A\u7F50\u3002",2,"");return}m.bottles--,m.bottlesThrown++;let i=-Math.sin(I.yaw),t=-Math.cos(I.yaw),e=13.5;for(let o=.7;o<=13.5;o+=.32){let a=I.x+i*o,l=I.z+t*o,c=G.maze.worldToCell(a,l);if(G.maze.isWall(c.i,c.j)){e=Math.max(.8,o-.32);break}}let n=I.x+i*e,s=I.z+t*e,r=new J(new he(.045,.045,.14,10),new Tt({color:10115628,roughness:.4,metalness:.65}));r.position.set(I.x,1.45,I.z),Kn.add(r),$s.push({mesh:r,sx:I.x,sy:1.45,sz:I.z,tx:n,ty:.12,tz:s,t:0,dur:Math.max(.32,e/13.5),landed:!1,landT:0}),j.throwWhoosh(),v.invBottle&&(v.invBottle.textContent=String(m.bottles))}function xf(i){if(!(!i||i.collected)){if(i.type==="bottle")G.collectItem(i),m.bottles=Math.min(9,m.bottles+1),j.pickup("bottle"),Ht(`\u62FE\u53D6\u566A\u97F3\u8BF1\u9975\uFF08${m.bottles}\uFF09\xB7 \u6309 R \u6295\u63B7\u5F15\u5F00\u5B83`,2.8,"amber",!0);else if(i.type==="almond")G.collectItem(i),m.almondsUsed++,I.drinkAlmond(),j.pickup("almond"),Ht("\u4F60\u559D\u4E0B\u674F\u4EC1\u6C34 \xB7 \u4F53\u529B\u56DE\u6EE1\uFF0C25 \u79D2\u5185\u811A\u6B65\u66F4\u8F7B",3,"amber",!0);else if(i.type==="tape"){G.collectItem(i),m.tapes++,j.pickup("tape"),A&&A.active&&(A.isHost?A.sendAll({t:"pick",kind:i.type,id:i.id}):A.sendToHost({t:"pick-taken",kind:i.type,id:i.id}));let t=Ia[i.id%Ia.length];Mf(t,"tape");return}A&&A.active&&(A.isHost?A.sendAll({t:"pick",kind:i.type,id:i.id}):A.sendToHost({t:"pick-taken",kind:i.type,id:i.id})),v.invBottle&&(v.invBottle.textContent=String(m.bottles))}}function x_(i){for(let t=$s.length-1;t>=0;t--){let e=$s[t];e.t+=i;let n=Math.min(1,e.t/e.dur),s=Mn(e.sx,e.tx,n),r=Mn(e.sz,e.tz,n),o=Mn(e.sy,e.ty,n*n)+Math.sin(n*Math.PI)*1.5;e.landed?(e.landT+=i,e.mesh.position.x+=i*.5*Math.sign(Math.cos(e.t*2)),e.mesh.position.y=Math.max(.055,e.mesh.position.y-i*5),e.landT>1.6&&(e.mesh.parent&&e.mesh.parent.remove(e.mesh),e.mesh.geometry&&e.mesh.geometry.dispose(),e.mesh.material&&e.mesh.material.dispose(),$s.splice(t,1))):(e.mesh.position.set(s,o,r),e.mesh.rotation.x+=i*11,e.mesh.rotation.z+=i*6,n>=1&&(e.landed=!0,e.landT=0,j.bottleImpact(e.tx,e.tz),A&&A.active?A.isHost?W.active&&W.hearDisturbance(e.tx,e.tz,m.time):A.sendToHost({t:"noise",x:+e.tx.toFixed(2),z:+e.tz.toFixed(2)}):W.active&&W.hearDisturbance(e.tx,e.tz,m.time),m.state==="playing"&&Ht("\u8BF1\u9975\u843D\u5730\u53D1\u51FA\u4E00\u58F0\u8106\u54CD\u2026\u2026",1.6,"")))}}function yf(){if(m.hiding||m.downed)return;I.toggleFlashlight().empty&&(j.emptyBattery(),Ht("\u624B\u7535\u6CA1\u7535\u4E86\u3002\u627E\u4E00\u8282\u5907\u7528\u7535\u6C60\u3002",2.6,"danger",!0))}function vf(){if(m.traceCooldown>0){Ht("\u4FE1\u53F7\u8FFD\u8E2A\u5668\u5145\u80FD\u4E2D\u2026\u2026",1.2,"");return}m.traceCooldown=5,m.traceTimer=4.2,j.pulse(),_f()}function _f(){if(m.traceTimer<=0){v.signal.classList.remove("show");return}let i,t,e=Qs().signal,n=G.tasks.filter(c=>!c.done);if(n.length){let c=n[0],h=1/0;for(let u of n){let d=Math.hypot(u.x-I.x,u.z-I.z);d<h&&(h=d,c=u)}i=c.x,t=c.z}else if(G.exit)i=G.exit.interactPos.x,t=G.exit.interactPos.z,e="\u51FA\u53E3\u4FE1\u53F7";else{v.signal.classList.remove("show");return}let s=i-I.x,r=t-I.z,o=Math.hypot(s,r),a=Math.atan2(-s,-r),l=(I.yaw-a)*180/Math.PI;l=((l+180)%360+360)%360-180,v.signalArrow.style.transform=`rotate(${l.toFixed(1)}deg)`,v.signalLabel.textContent!==e&&(v.signalLabel.textContent=e),v.signalDist.textContent=`${Math.round(o)} m`,v.signal.classList.add("show")}function Oa(){let i=Qs();m.hudIdle=0,v.hud&&v.hud.classList.remove("quiet-goal","quiet-vitals"),v.fuseSlots.forEach((t,e)=>{t.classList.toggle("filled",e<m.fuses);let n=t.querySelector("span");n&&i.slots[e]&&n.textContent!==i.slots[e]&&(n.textContent=i.slots[e])}),m.fuses>=3?(v.objTitle.textContent=i.doneTitle,v.objSub.textContent=`${i.doneSub} \xB7 \u542F\u52A8\u540E\u9700\u5728\u51FA\u53E3\u65C1\u575A\u5B88\u89E3\u9501`):(v.objTitle.textContent=i.title,v.objSub.textContent=i.sub)}function y_(){ye.st=-1,ye.bat=-1,ye.noise=-1,ye.tc="",ye.flash="",ye.lowS=null,ye.lowB=null,ye.loud=null,ye.inv="",v.invBottle&&(v.invBottle.textContent="0"),v.invTape&&(v.invTape.textContent="0"),v.staminaBar.style.width="100%",v.batteryBar.style.width="100%",v.staminaPct.textContent="100",v.batteryPct.textContent="100%",v.noiseBarItems.forEach(i=>i.classList.remove("on")),v.flashHint.textContent="[F] \u624B\u7535 \xB7 \u5173",v.flashHint.classList.remove("on"),v.promptBar.style.width="0%",v.prompt.classList.remove("show"),v.timecode.textContent="00:00:00",v.ruleChip&&v.ruleChip.classList.remove("active","warn")}function bf(i){m.hudIdle+=i;let t=m.autoHud&&m.hudIdle>4.2&&!Pe.has("Tab");v.hud.classList.toggle("quiet-goal",t),v.hud.classList.toggle("quiet-vitals",t);let e=Fv(m.runTime);e!==ye.tc&&(ye.tc=e,v.timecode.textContent=e);let n=Math.round(I.stamina);if(Math.abs(n-ye.st)>=1){ye.st=n,v.staminaPct.textContent=String(n),v.staminaBar.style.width=`${st(I.stamina,0,100)}%`;let c=I.exhausted||I.stamina<20;c!==ye.lowS&&(ye.lowS=c,v.staminaBar.closest(".vital").classList.toggle("low",c))}let s=Math.round(I.battery);if(Math.abs(s-ye.bat)>=1){ye.bat=s,v.batteryPct.textContent=`${s}%`,v.batteryBar.style.width=`${st(I.battery,0,100)}%`;let c=I.battery<20;c!==ye.lowB&&(ye.lowB=c,v.batteryBar.closest(".vital").classList.toggle("low",c))}let r=Math.round(I.noiseLevel()*5);r!==ye.noise&&(ye.noise=r,v.noiseBarItems.forEach((c,h)=>c.classList.toggle("on",h<r)));let o=I.sprinting;o!==ye.loud&&(ye.loud=o,v.noiseBars.classList.toggle("loud",o));let a=`[F] \u624B\u7535 \xB7 ${I.flashlightOn?"\u5F00":"\u5173"}`;a!==ye.flash&&(ye.flash=a,v.flashHint.textContent=a,v.flashHint.classList.toggle("on",I.flashlightOn));let l=`${m.bottles}|${m.tapes}|${I.calmTimer>0?1:0}`;l!==ye.inv&&(ye.inv=l,v.invBottle&&(v.invBottle.textContent=String(m.bottles)),v.invTape&&(v.invTape.textContent=String(m.tapes)),v.throwHint&&(v.throwHint.classList.toggle("ready",m.bottles>0),v.throwHint.textContent=m.bottles>0?I.calmTimer>0?"[R] \u6295\u63B7\u8BF1\u9975 \xB7 \u9547\u9759\u4E2D":"[R] \u6295\u63B7\u8BF1\u9975":"\u6CA1\u6709\u8BF1\u9975")),v_(),__(i)}function v_(){if(!v.ruleChip)return;let t=`\u89C4\u5219 \xB7 ${(m.rule||Zs[0]).name}`;v.ruleName&&v.ruleName.textContent!==t&&(v.ruleName.textContent=t);let e;m.holdoutActive?e=`\u575A\u5B88\u4E2D \xB7 ${Math.max(0,m.holdoutTotal-m.holdoutTime).toFixed(1)}s`:m.ruleActive?e=`\u751F\u6548\u4E2D \xB7 ${Math.max(0,m.ruleRemain).toFixed(1)}s`:m.ruleNext<=4?e=`\u5373\u5C06\u5230\u6765 \xB7 ${Math.max(0,m.ruleNext).toFixed(1)}s`:e=`${Math.ceil(Math.max(0,m.ruleNext))}s \u540E`,v.ruleState&&v.ruleState.textContent!==e&&(v.ruleState.textContent=e),v.ruleChip&&(v.ruleChip.classList.toggle("active",!!m.ruleActive),v.ruleChip.classList.toggle("warn",!m.ruleActive&&m.ruleNext<=4))}function __(i){if(!v.teamPanel||!v.teamList)return;if(!A||!A.active){v.teamPanel.classList.contains("hidden")||v.teamPanel.classList.add("hidden"),Ys="";return}if(v.teamPanel.classList.remove("hidden"),Ur-=i,Ur>0)return;Ur=.25;let t=!!(A.localStream&&A.localStream.getAudioTracks().some(s=>s.enabled)),e=[{id:A.selfId,name:A.name,host:A.isHost,status:"alive",mic:t,flash:I.flashlightOn&&I.flashFactor>.4,me:!0}];for(let s of A.peers.values()){let r=s.state,o="alive";s.connected?r?r.dead?o="dead":r.downed&&(o="downed"):o="sync":o="offline";let a=o==="alive",l=!!(s.stream&&s.stream.getAudioTracks().some(c=>!c.muted));e.push({id:s.id,name:s.name,host:s.id===A.hostId,status:o,mic:a&&l,flash:a&&!!r.flash,me:!1})}let n=e.map(s=>{let r=s.status==="alive",o=[];s.host&&o.push('<em class="host">\u623F\u4E3B</em>'),s.status==="dead"?o.push('<em class="dead">\u9635\u4EA1</em>'):s.status==="downed"?o.push('<em class="dead">\u5012\u5730</em>'):s.status==="offline"?o.push('<em class="dead">\u79BB\u7EBF</em>'):s.status==="sync"&&o.push('<em class="sync">\u540C\u6B65\u4E2D</em>'),r&&s.mic&&o.push('<em class="mic">\u8BED\u97F3</em>'),r&&s.flash&&o.push('<em class="flash">\u624B\u7535</em>');let a=r?"ok":s.status==="sync"?"sync":"off";return`<li class="${s.status==="sync"?"sync":r?"":"out"}${s.me?" me":""}"><i class="${a}"></i><span>${uf(s.name)}${s.me?"\uFF08\u4F60\uFF09":""}</span>${o.join("")}</li>`}).join("");n!==Ys&&(Ys=n,v.teamList.innerHTML=n,v.teamCount&&(v.teamCount.textContent=String(e.length)))}function b_(i){if(!(!i||i.collected))if(i.type==="fuse"){let t=G.tasks.find(e=>e.item===i||e.scheme==="fuses"&&e.id===i.id);Fa(t||{scheme:"fuses",done:!1,item:i,id:i.id})}else G.collectItem(i),j.pickup(i.type),I.addBattery(45),m.batteriesUsed++,Ht("\u66F4\u6362\u7535\u6C60 \xB7 \u624B\u7535\u7535\u91CF +45%",2.6,"",!0),A&&A.active&&(A.isHost?A.sendAll({t:"batt",id:i.id}):A.sendToHost({t:"batt-taken",id:i.id}))}function Fa(i,t=null){if(!i||i.done)return;let e=Qs(),n=G.scheme||"fuses";G.completeTask(i),n==="fuses"?j.pickup("fuse"):n==="generator"?(j.generatorDone(),G.flickerSurge(1.4),I.addShake(.08)):j.valveDone(),m.fuses++,G.installFuse(),Oa(),m.fuses>=3?(v.objective.classList.add("done"),Ht(t?`${t} \u5B8C\u6210\u4E86\u4E00\u5904\u76EE\u6807\uFF0C\u5168\u90E8\u76EE\u6807\u5DF2\u5C31\u7EEA\u3002`:e.toastAll,4.6,"amber",!0)):t?Ht(`${t} \u5B8C\u6210\u4E86\u4E00\u5904\u76EE\u6807\uFF08${m.fuses} / 3\uFF09`,2.8,"amber",!0):Ht(e.toastOne(m.fuses),2.6,"amber",!0);let s=I.x,r=I.z;if(t&&A&&A.active&&A.isHost){for(let o of A.peers.values())if(o.name===t&&o.state){s=o.state.x,r=o.state.z;break}}W.active?W.hearDisturbance(s,r,m.time)&&(t||Ht(e.cue,3,"amber")):m.entityActive||(m.entityGrace=Math.min(m.entityGrace,n==="generator"?3:4.5)),A&&A.active&&A.isHost&&Sn()}function M_(i){if(!i||i.collected)return;G.collectNote(i),j.pickup("note"),m.notesRead++,A&&A.active&&(A.isHost?A.sendAll({t:"note",id:i.id}):A.sendToHost({t:"note-taken",id:i.id}));let t=La[i.id%La.length];Mf(t,"note")}function Mf(i,t="note"){m.state==="playing"&&(m.state="reading",Pe.clear(),Cn=!1,v.prompt.classList.remove("show"),v.signal.classList.remove("show"),v.crosshair.classList.remove("active"),v.noteKicker&&(v.noteKicker.textContent=t==="tape"?"FOUND TAPE // \u5F55\u50CF\u5E26":"FOUND DOCUMENT // \u4FBF\u6761"),v.noteTitle.textContent=i.title,v.noteBody.textContent=i.body,v.note.classList.remove("hidden"),j.setChase(0),j.setEntityVoice(0,0))}function rf(){m.state==="reading"&&(v.note.classList.add("hidden"),m.state="playing",Pe.clear(),Fn=performance.now(),os())}function w_(i){if(Js=null,m.hiding){m.interactTarget=null,m.holdProgress=0,m.holdId=null,v.prompt.classList.remove("show"),v.crosshair.classList.remove("active");return}let t=dt.position;dt.getWorldDirection(Be);let e=null,n=-1/0;if(A&&A.active&&!m.hiding)for(let h of A.peers.values()){let u=h.state;if(!u||typeof u.x!="number"||u.dead||!u.downed)continue;let d=Math.hypot(u.x-I.x,u.z-I.z);if(d>2.45)continue;let f=5.2-d*.35;f>n&&(n=f,e={type:"revive",peerId:h.id,name:h.name||"\u961F\u53CB",id:`revive-${h.id}`})}for(let h of G.items){if(h.collected||h.type==="fuse")continue;let u=h.x-I.x,d=h.z-I.z,f=Math.hypot(u,d);if(f>2.05)continue;let g=h.target.x-t.x,y=h.target.y-t.y,x=h.target.z-t.z,p=Math.hypot(g,y,x)||1,M=(g*Be.x+y*Be.y+x*Be.z)/p;if(M<.32)continue;let _=M*2-f*.4;_>n&&(n=_,e={type:"item",item:h,id:`${h.type}-${h.id}`})}for(let h of G.tasks){if(h.done)continue;let u=Math.hypot(h.x-I.x,h.z-I.z),d=h.scheme==="valves"?2.35:2.15;if(u>d)continue;let f=h.target.x-t.x,g=h.target.y-t.y,y=h.target.z-t.z,x=Math.hypot(f,g,y)||1,p=(f*Be.x+g*Be.y+y*Be.z)/x;if(p<.25)continue;let M=p*2-u*.4+.1;M>n&&(n=M,e={type:"task",task:h,id:`${h.scheme}-${h.id}`})}for(let h of G.notes){if(h.collected)continue;let u=Math.hypot(h.x-I.x,h.z-I.z);if(u>1.95)continue;let d=h.target.x-t.x,f=h.target.y-t.y,g=h.target.z-t.z,y=Math.hypot(d,f,g)||1,x=(d*Be.x+f*Be.y+g*Be.z)/y;if(x<.22)continue;let p=x*2-u*.4-.15;p>n&&(n=p,e={type:"note",note:h,id:`note-${h.id}`})}if(G.lockers&&G.lockers.length&&!m.hiding)for(let h of G.lockers){if(h.occupied)continue;let u=Math.hypot(h.x-I.x,h.z-I.z);if(u>2.15)continue;let d=h.interactPos.x-t.x,f=h.interactPos.y-t.y,g=h.interactPos.z-t.z,y=Math.hypot(d,f,g)||1,x=(d*Be.x+f*Be.y+g*Be.z)/y;if(x<.25)continue;let p=x*2-u*.38+.02;p>n&&(n=p,e={type:"locker",locker:h,id:`locker-${h.id}`})}if(G.exit&&!m.holdoutActive){let h=G.exit.interactPos,u=Math.hypot(h.x-I.x,h.z-I.z);if(u<2.6){let d=h.x-t.x,f=h.y-t.y,g=h.z-t.z,y=Math.hypot(d,f,g)||1,x=(d*Be.x+f*Be.y+g*Be.z)/y;if(x>.25){let p=x*2-u*.35+.2;p>n&&(n=p,e={type:"exit",id:"exit"})}}}if(m.interactTarget=e,!e){m.holdProgress=Math.max(0,m.holdProgress-i*4),m.holdId=null,v.prompt.classList.remove("show"),v.crosshair.classList.remove("active");return}v.prompt.classList.add("show"),v.crosshair.classList.add("active");let s=Qs(),r,o=!0,a=.5;if(e.type==="item")e.item.type==="bottle"?r="\u6309\u4F4F E \xB7 \u62FE\u53D6\u566A\u97F3\u8BF1\u9975\uFF08\u6309 R \u6295\u63B7\uFF09":e.item.type==="almond"?r="\u6309\u4F4F E \xB7 \u559D\u4E0B\u674F\u4EC1\u6C34\uFF08\u6062\u590D\u4F53\u529B \xB7 \u9547\u9759\uFF09":e.item.type==="tape"?r="\u6309\u4F4F E \xB7 \u62FE\u53D6\u5F55\u50CF\u5E26":r="\u6309\u4F4F E \xB7 \u66F4\u6362\u624B\u7535\u7535\u6C60\uFF08+45%\uFF09",a=e.item.type==="tape"?.4:.5;else if(e.type==="locker")r="\u6309\u4F4F E \xB7 \u8EB2\u8FDB\u50A8\u7269\u67DC",a=.28;else if(e.type==="revive")r=`\u6309\u4F4F E \xB7 \u6276\u8D77 ${e.name}`,a=2.4;else if(e.type==="task"){let h=e.task;h.scheme==="fuses"?(r="\u6309\u4F4F E \xB7 \u62FE\u53D6\u4FDD\u9669\u4E1D",a=.5):h.scheme==="generator"?(r="\u6309\u4F4F E \xB7 \u542F\u52A8\u5907\u7528\u53D1\u7535\u673A",a=2):(r="\u6309\u4F4F E \xB7 \u5173\u95ED\u6CC4\u6F0F\u9600\u95E8",a=.9)}else e.type==="note"?(r="\u6309\u4F4F E \xB7 \u9605\u8BFB\u4FBF\u6761",a=.45):m.fuses>=3?(r=`\u6309\u4F4F E \xB7 \u542F\u52A8\u51FA\u53E3\u89E3\u9501\uFF08\u9700\u5728\u51FA\u53E3\u9644\u8FD1\u575A\u5B88 ${lf()} \u79D2\uFF09`,a=1.2):(r=s.lockedLabel(3-m.fuses),o=!1);v.promptText.textContent!==r&&(v.promptText.textContent=r),m.holdId!==e.id&&(m.holdId=e.id,m.holdProgress=0,m.workSoundTimer=0);let l=Pe.has("KeyE");if(e.type==="revive"){l?(Js=e.peerId,m.holdProgress=st(m.holdProgress+i/2.4,0,1)):m.holdProgress=Math.max(0,m.holdProgress-i*3),v.promptBar.style.width=`${st(m.holdProgress,0,1)*100}%`;return}let c=e.type==="task"?e.task:null;if(c&&l&&o&&(c.work=1,c.scheme==="generator"&&(c.progress=st(m.holdProgress,0,1)),c.scheme==="valves"&&(c.spin=1)),l)if(o){if(c&&(m.workSoundTimer-=i,m.workSoundTimer<=0&&(c.scheme==="generator"?(j.engineChug(),m.workSoundTimer=.62):c.scheme==="valves"&&(j.valveTurn(),m.workSoundTimer=.3))),m.holdProgress+=i/a,c&&c.scheme==="generator"&&(c.progress=st(m.holdProgress,0,1)),m.holdProgress>=1){if(m.holdProgress=0,m.holdId=null,v.promptBar.style.width="0%",e.type==="item")e.item.type==="battery"?b_(e.item):xf(e.item);else if(e.type==="locker")mf(e.locker);else if(e.type==="task"){let h=G.tasks.indexOf(c);Fa(c),A&&A.active&&!A.isHost&&A.sendToHost({t:"task-done",id:h})}else e.type==="note"?M_(e.note):A&&A.active&&!A.isHost?A.sendToHost({t:"holdout-start"}):cf();return}}else m.denyCooldown<=0&&(j.doorLocked(m.fuses),I.addShake(.12),m.denyCooldown=1.8,Ht(s.denyToast(3-m.fuses),2.8,"danger",!0));else m.holdProgress=Math.max(0,m.holdProgress-i*3.5);v.promptBar.style.width=`${st(m.holdProgress,0,1)*100}%`}function Vr(){if(!A||!A.active)return[];let i=[];for(let t of A.peers.values()){let e=t.state;!e||typeof e.x!="number"||e.dead||e.downed||i.push({id:t.id,name:t.name||"\u8C03\u67E5\u5458",x:e.x,z:e.z,yaw:typeof e.yaw=="number"?e.yaw:0,crouch:!!e.crouch,host:t.id===A.hostId})}return i.sort((t,e)=>Number(e.host)-Number(t.host)||String(t.name).localeCompare(String(e.name),"zh-Hans-CN")||String(t.id).localeCompare(String(e.id))),i}function S_(){if(!A||!A.active)return!1;let i=Vr();return i.length?(ut.active=!0,ut.mode="third",ut.targetId=i[0].id,ut.yawOffset=0,ut.pitch=0,ut.zoom=0,ut.dragging=!1,ut.camInit=!1,ut.uiKey="",js(),!0):!1}function Ba(){ut.active=!1,ut.dragging=!1,ut.targetId=null,ut.camInit=!1,ut.uiKey="",v.death&&v.death.classList.remove("spectating"),v.spectatePanel&&v.spectatePanel.classList.add("hidden"),document.body&&(document.body.style.cursor="default")}function Dr(i){if(!ut.active)return;let t=Vr();if(!t.length){js();return}let e=t.findIndex(n=>n.id===ut.targetId);e=e<0?0:(e+i+t.length)%t.length,ut.targetId=t[e].id,ut.yawOffset=0,ut.pitch=0,ut.camInit=!1,ut.uiKey="",js()}function Yc(){ut.active&&(ut.mode=ut.mode==="first"?"third":"first",ut.yawOffset=0,ut.pitch=0,ut.camInit=!1,ut.uiKey="",js())}function js(){if(!v.spectatePanel)return;let i=Vr(),t=i.findIndex(n=>n.id===ut.targetId),e=`${ut.active}|${t}|${i.length}|${t>=0?i[t].id:""}|${ut.mode}`;e!==ut.uiKey&&(ut.uiKey=e,v.spectatePanel.classList.toggle("hidden",!ut.active),t>=0?(v.specTarget.textContent=i[t].name,v.specIndex.textContent=`${t+1} / ${i.length}`,v.specHint&&(v.specHint.textContent="A / D \u6216 \u2190 / \u2192 \u5207\u6362\u961F\u53CB \xB7 V \u5207\u6362\u7B2C\u4E00\u4EBA\u79F0 / \u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u753B\u9762\u73AF\u987E \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 Esc \u8FD4\u56DE\u6807\u9898")):(v.specTarget.textContent="\u6CA1\u6709\u5B58\u6D3B\u7684\u961F\u53CB",v.specIndex.textContent=`0 / ${i.length}`,v.specHint&&(v.specHint.textContent="\u6240\u6709\u961F\u53CB\u90FD\u5DF2\u5012\u4E0B \xB7 \u6309 Esc \u8FD4\u56DE\u6807\u9898")),v.specViewLabel&&(v.specViewLabel.textContent=ut.mode==="first"?"\u7B2C\u4E00\u4EBA\u79F0":"\u7B2C\u4E09\u4EBA\u79F0"),v.btnSpecView&&(v.btnSpecView.setAttribute("aria-pressed",String(ut.mode==="first")),v.btnSpecView.dataset.mode=ut.mode))}function E_(i){if(!G||!dt)return;let t=Vr();if(!t.length){js();return}let e=t.find(p=>p.id===ut.targetId);e||(e=t[0],ut.targetId=e.id,ut.yawOffset=0,ut.pitch=0,ut.camInit=!1,ut.uiKey="",js());let n=pi.get(e.id),s=n?n.x:e.x,r=n?n.z:e.z,o=n?n.yaw:e.yaw;if(n&&(n.group.visible=ut.mode!=="first"),ut.mode==="first"){let p=e.crouch?1.06:1.66;dt.position.set(s,p+Math.sin(m.time*1.3)*.005,r),dt.rotation.order="YXZ",dt.rotation.set(st(ut.pitch,-1.2,1.2),o+ut.yawOffset,0),dt.fov=Et(dt.fov,72,5,i),dt.updateProjectionMatrix(),ut.camInit=!1;return}let a=o+ut.yawOffset,l=st(.26-ut.pitch,.04,.85),c=st(3.2+ut.zoom,1.4,6),h=Math.sin(a)*Math.cos(l),u=Math.cos(a)*Math.cos(l),d=c;if(G.maze&&G.maze.lineOfSight&&!G.maze.lineOfSight(s,r,s+h*d,r+u*d)){let p=.45,M=c;for(let _=0;_<9;_++){let S=(p+M)/2;G.maze.lineOfSight(s,r,s+h*S,r+u*S)?p=S:M=S}d=p}let f=e.crouch?1:1.38,g=s+h*d,y=st(f+Math.sin(l)*d,.6,3.4),x=r+u*d;if(!ut.camInit)ut.camX=g,ut.camY=y,ut.camZ=x,ut.camInit=!0;else{let p=1-Math.exp(-i*11);ut.camX+=(g-ut.camX)*p,ut.camY+=(y-ut.camY)*p,ut.camZ+=(x-ut.camZ)*p}dt.position.set(ut.camX,ut.camY,ut.camZ),dt.up.set(0,1,0),Be.set(s,f,r),dt.lookAt(Be),dt.fov=Et(dt.fov,62,5,i),dt.updateProjectionMatrix()}function T_(i){if(!A||!A.active){Ba();return}if(!A.isHost)Qc(i,m.time);else{$c(i);let n=dt.rotation.y,s={noiseRadius:0,rightX:Math.cos(n),rightZ:-Math.sin(n),flashlightOn:!1,flashOnEntity:0};jc(i,s,!0),Zc(i),m.snapTimer-=i,m.snapTimer<=0&&(m.snapTimer=.08,Sn())}eh(i),E_(i);let e=W.active?{x:W.x,z:W.z}:null;G.update(i,m.time,dt.position,{entityPos:e,entityHunting:W.state==="hunt"||W.state==="search",hideDust:m.hideDust}),j.ready&&(j.setAmbientLevel(.26),j.setChase(0),j.setEntityVoice(0,0),j.update(i,{fear:0,active:!0})),wt.params.terror=.05,wt.params.pulse=0,wt.params.flash=0,wt.params.dead=.16,sh(i)}function Ua(){if(m.state!=="playing")return;m.hiding&&zr(!0);let i=!!(A&&A.active);m.pendingDowned=i||!m.selfRescueUsed,m.state="attacking",m.attackTime=0,Gr(),Pe.clear(),Cn=!1,m.traceTimer=0,m.holdProgress=0,m.holdId=null,v.prompt.classList.remove("show"),v.signal.classList.remove("show"),v.crosshair.classList.remove("active"),v.toast.classList.remove("show"),v.hud.classList.add("hidden"),v.downedPanel&&v.downedPanel.classList.add("hidden");let t=-Math.sin(I.yaw),e=-Math.cos(I.yaw);W.startAttack({x:I.x,z:I.z},I.yaw,{x:t,z:e}),W.root.updateMatrixWorld(!0),j.jumpscare(),j.setChase(0),j.setEntityVoice(0,0),j.setAmbientLevel(.18),I.flashlightOn=!1,Te.intensity=0,m.fear=1,m.terror=1,m.pulse=1,document.pointerLockElement&&document.exitPointerLock(),document.body.style.cursor="default"}function Ra(){m.state="dead",v.downedPanel&&v.downedPanel.classList.add("hidden"),za(),j.setProximity(0),v.fade.style.transition="opacity 0.45s ease",v.fade.style.opacity="0",v.fade.style.background="#050101",v.hud.classList.add("hidden"),v.signal.classList.remove("show"),v.prompt.classList.remove("show"),v.deathTime.textContent=hf(m.runTime),v.deathFuses.textContent=`${m.fuses} / 3`,v.deathBatteries.textContent=String(m.batteriesUsed),v.deathNotes&&(v.deathNotes.textContent=`${m.notesRead} / ${La.length} \xB7 \u78C1\u5E26 ${m.tapes} / ${Ia.length}`),v.btnRetry&&v.btnRetry.classList.toggle("hidden",!!(A&&A.active)),A&&A.active&&A.isHost&&W.state==="attack"&&(W.recoverFromAttack(),W.feintCooldown=m.time+5,W._pickPatrolGoal(),m.entityTargetId="");let i=S_();v.death.classList.toggle("spectating",i),v.spectatePanel&&v.spectatePanel.classList.toggle("hidden",!i),v.death.classList.remove("hidden"),j.setChase(0),j.setEntityVoice(0,0),j.setAmbientLevel(i?.26:.12),j.setPaused(!1),Pe.clear(),A&&A.active&&A.isHost&&A.sendAll({t:"host-dead"}),document.pointerLockElement&&document.exitPointerLock(),document.body.style.cursor=i?"grab":"default"}function Na(){m.state==="playing"&&(A&&A.active&&A.isHost&&A.sendAll({t:"win"}),m.state="winning",m.winTime=0,m.holdoutActive&&(m.holdoutActive=!1,m.holdoutTime=0,v.holdout&&v.holdout.classList.add("hidden")),Gr(),Pe.clear(),Cn=!1,m.traceTimer=0,m.holdProgress=0,m.holdId=null,v.hud.classList.add("hidden"),v.prompt.classList.remove("show"),v.signal.classList.remove("show"),v.crosshair.classList.remove("active"),v.toast.classList.remove("show"),m.winFromPos.copy(dt.position),m.winFromYaw=I.yaw,m.winFromPitch=I.pitch,m.winToPos.set(0,1.56,1.62),G.exit.group.localToWorld(m.winToPos),W.deactivate(),G.openExit(),G.flickerSurge(1.9),j.setChase(0),j.setEntityVoice(0,0),j.setAmbientLevel(.32),j.powerUp(),j.doorCreak(1.5),I.flashlightOn=!1,Te.intensity=0,document.pointerLockElement&&document.exitPointerLock(),document.body.style.cursor="default")}function A_(){if(m.state="won",m.completedLevels|=1<<m.levelId,Pn(),Je(),v.fade.style.transition="opacity 0.5s ease",v.fade.style.opacity="0",v.win.classList.remove("hidden"),v.winTime.textContent=hf(m.runTime),v.winBatteries.textContent=String(m.batteriesUsed),v.winNotes&&(v.winNotes.textContent=`${m.notesRead} / ${La.length} \xB7 \u78C1\u5E26 ${m.tapes} / ${Ia.length}`),v.btnAgain&&v.btnAgain.classList.toggle("hidden",!!(A&&A.active)),v.btnContinue){let i=rn[(m.levelId+1)%rn.length],t=v.btnContinue.querySelector(".btn-label");t&&(t.textContent=m.levelId===rn.length-1?`\u8FD4\u56DE ${i.code} \xB7 ${i.name}`:`\u8FDB\u5165 ${i.code} \xB7 ${i.name}`),v.btnContinue.classList.toggle("hidden",!!(A&&A.active))}wt.params.flash=0,wt.params.terror=0,wt.params.pulse=0,wt.params.dead=0,j.setChase(0),j.setAmbientLevel(0),Pe.clear(),document.pointerLockElement&&document.exitPointerLock()}function R_(i){m.state==="playing"?i==="zap"?G.flickerSurge(1.5):i==="thud"?(I.addShake(.6),G.flickerSurge(.45)):i==="clang"?I.addShake(.22):i==="slam"&&(G.flickerSurge(.85),I.addShake(.4),Ht("\u2026\u2026\u67D0\u6247\u95E8\u5728\u8EAB\u540E\u81EA\u5DF1\u5173\u4E0A\u4E86\u3002",2.4,"amber")):(m.state==="title"||m.state==="intro"||m.state==="paused")&&(i==="zap"||i==="thud"||i==="clang"||i==="slam")&&G.flickerSurge(1.1)}function C_(i){m.titleTime+=i;let t=G.titleView,e=m.titleTime,n=-Math.sin(t.yaw),s=-Math.cos(t.yaw),r=Math.cos(t.yaw),o=-Math.sin(t.yaw),a=.28+Math.sin(e*.055)*.24;dt.fov=Et(dt.fov,66,2,i),dt.updateProjectionMatrix(),dt.position.set(t.x+n*a+r*Math.sin(e*.09)*.08,1.56+Math.sin(e*.33)*.025,t.z+s*a+o*Math.sin(e*.09)*.08),dt.rotation.set(.014+Math.sin(e*.21)*.012,t.yaw+Math.sin(e*.08)*.05+Math.sin(e*.19)*.012,Math.sin(e*.13)*.008),Te.intensity=0,G.update(i,m.time,dt.position,{title:!0,hideDust:m.hideDust}),j.ready&&j.update(i,{fear:0,active:!0}),wt.params.terror=.04,wt.params.pulse=0,wt.params.dead=0,wt.params.flash=0}function wf(i){m.introTime+=i,G.update(i,m.time,dt.position,{hideDust:m.hideDust}),j.ready&&j.update(i,{fear:0,active:!0}),wt.params.terror=0,wt.params.pulse=0,wt.params.dead=0,wt.params.flash=0,m.introTime>5.5&&Br()}function Sf(i){if(m.runTime+=i,$c(i),m.entityGrace>0&&!(A&&A.active&&!A.isHost)&&(m.entityGrace-=i,m.entityGrace<=0&&!m.entityActive&&(W.activate(),m.entityActive=!0,G.flickerSurge(1.3),Ht("\u2026\u2026\u8FDC\u5904\u8D70\u5ECA\u91CC\u7684\u706F\uFF0C\u5FFD\u7136\u6697\u4E86\u4E00\u4E0B\u3002",3.2,"amber"))),m.traceCooldown>0&&(m.traceCooldown-=i),m.traceTimer>0&&(m.traceTimer-=i,m.traceTimer<=0&&v.signal.classList.remove("show")),m.denyCooldown>0&&(m.denyCooldown-=i),m.hiding&&de.locker){let g=de.locker;de.cooldown=Math.max(0,de.cooldown-i),I.vx=0,I.vz=0,I.speed=0,I.moving=!1,I.sprinting=!1,I.stamina=Math.min(100,I.stamina+9*i),I.eyeCur=1.5,dt.position.set(g.x-g.frontX*.05,1.5+Math.sin(m.time*1.25)*.007,g.z-g.frontZ*.05),dt.rotation.order="YXZ",dt.rotation.set(de.pitch,g.hideYaw+de.yawOffset,Math.sin(m.time*1.4)*.004),dt.fov=Et(dt.fov,64,5,i),dt.updateProjectionMatrix(),Te.intensity=0,Pe.has("KeyE")||(de.releaseWait=!1),Pe.has("KeyE")&&!de.releaseWait&&de.cooldown<=0&&zr(!1)}else{let g=I.update(i,Pe,G,m.time);g.stepped&&j.footstep(g.stepped),g.batteryEmpty&&(j.emptyBattery(),Ht("\u624B\u7535\u7535\u91CF\u8017\u5C3D\u3002",2.6,"danger",!0)),g.lowTick&&j.lowBatteryTick(),Te.intensity=Et(Te.intensity,I.flashlightOn?58*I.flashFactor:0,18,i);let y=m.fov+(I.sprinting?3.4:0)-(I.crouching?1.2:0);dt.fov=Et(dt.fov,y,6,i),dt.updateProjectionMatrix()}j.ready&&j.setListener(dt.position.x,dt.position.y,dt.position.z,dt.rotation.y,dt.rotation.x),x_(i);let t=st(m.fuses/3*.55+st(m.runTime/210,0,.22)+(I.sprinting?.1:0),0,1);m.pressure=Et(m.pressure,t,.4,i),G.pressure=m.pressure;let e=0;m.ruleActive&&m.rule&&(m.rule.id==="blackout"||m.rule.id==="enrage")&&(e+=.35),m.holdoutActive&&(e+=.4),W.aggression=st(m.pressure+e,0,1.4),A&&A.active&&(A.isHost?(m.snapTimer-=i,m.snapTimer<=0&&(m.snapTimer=.08,Sn())):(m.netSendTimer-=i,m.netSendTimer<=0&&(m.netSendTimer=.06,A.sendToHost({t:"p",x:+I.x.toFixed(2),z:+I.z.toFixed(2),yaw:+I.yaw.toFixed(2),nr:+I.noiseRadius().toFixed(2),flash:I.flashlightOn&&I.flashFactor>.4,crouch:I.crouching,sprint:I.sprinting,dead:!1,downed:!1,hidden:!!I.hidden,revive:Js||null}))));let n=I.yaw,s=Math.cos(n),r=-Math.sin(n),o=-Math.sin(n),a=-Math.cos(n),l=0;if(W.active){let g=W.x-I.x,y=W.z-I.z,x=Math.hypot(g,y)||1;l=(g*o+y*a)/x}let c={noiseRadius:I.hidden?0:I.noiseRadius()*(1+.22*m.pressure),rightX:s,rightZ:r,flashlightOn:!I.hidden&&I.flashlightOn&&I.flashFactor>.45,flashOnEntity:l,hidden:!!I.hidden},h;if(A&&A.active&&!A.isHost)h=Qc(i,m.time);else if(A&&A.active&&A.isHost){let g=jc(i,c,!1);if(h=g.info,g.attackSelf){m.hiding&&zr(!0),Ua();return}}else{let g={...c,noiseRadius:c.noiseRadius*Vc()};h=W.update(i,m.time,{x:I.x,z:I.z,hidden:!!I.hidden},g,j)}if(h.active&&h.state!==m.prevEntityState&&(h.state==="feint"&&Ht("\u2026\u2026\u811A\u6B65\u58F0\u5FFD\u7136\u8FDC\u53BB\u4E86\u3002",2.4,"amber"),m.prevEntityState=h.state),h.attack&&(m.hiding||!(A&&A.active))){m.hiding&&zr(!0),Ua();return}if(h.active&&I.flashlightOn&&Te.intensity>4&&h.dist<8.5&&!I.hidden&&Math.sin(m.time*43+I.flashFlickerSeed)*Math.sin(m.time*71+I.flashFlickerSeed*.7)>.05&&(Te.intensity*=.42),h.active){let g=h.dist,y=!h.los;if(g<21){let x=(W.x-I.x)/Math.max(g,.01),p=(W.z-I.z)/Math.max(g,.01),M=st(x*s+p*r,-1,1),_=Math.pow(st(1-g/21,0,1),1.5)*(W.state==="hunt"?.66:.32);j.setEntityVoice(_,M,{x:W.x,z:W.z,occluded:y})}else j.setEntityVoice(0,0,{x:W.x,z:W.z,occluded:!0});j.setChase(W.state==="hunt"?1:0),j.setProximity(st(1-g/9.5,0,1)*(W.state==="hunt"?1:.55))}else j.setEntityVoice(0,0,{x:W.x,z:W.z,occluded:!0}),j.setChase(0),j.setProximity(0);let u=0;if(h.active&&Number.isFinite(h.dist)){let g=h.dist;h.state==="hunt"?u=1:h.state==="investigate"||h.state==="search"?u=st(1-g/14,.16,.82)*(h.los?1.05:.72):u=st(1-g/11,0,.5)*(h.los?1:.5)}m.holdoutActive&&(u=Math.max(u,.58)),m.ruleActive&&m.rule&&m.rule.id!=="echo"&&(u=Math.max(u,.3)),u=st(u,0,1),m.fear=Et(m.fear,u,u>m.fear?2.8:.8,i);let d=h.active&&W.state==="hunt"?.12:0;m.terror=Et(m.terror,st(m.fear*.88+d,0,1),1.9,i);let f=2.2+m.fear*4.2;m.pulse=Math.pow(.5+.5*Math.sin(m.time*f-Math.PI/2),2.4)*m.fear,G.update(i,m.time,dt.position,{entityPos:h.active?{x:W.x,z:W.z}:null,entityHunting:W.state==="hunt"||W.state==="search",hideDust:m.hideDust}),w_(i),m.state==="playing"&&(Zc(i),m.state==="playing"&&(A&&A.active&&eh(i),_f(),bf(i),sh(i),j.update(i,{fear:m.fear,active:!0}),wt.params.terror=m.terror,wt.params.pulse=m.pulse,wt.params.dead=0,wt.params.flash=0))}function Ef(i){m.attackTime+=i;let t=m.time;W.updateAttack(i,t),W.root.updateMatrixWorld(!0);let e=m.reducedFx?.25:1;dt.position.set(I.x+(Math.sin(t*57)*.016+Math.sin(t*91)*.008)*e,1.62+Math.sin(t*49)*.022*e,I.z+Math.cos(t*61)*.016*e),Be.set(0,-.01,.17),W.head.localToWorld(Be),dt.up.set(0,1,0),dt.lookAt(Be),dt.rotateZ((Math.sin(t*43)*.035+Math.sin(t*67)*.02)*e),dt.fov=Et(dt.fov,57,9,i),dt.updateProjectionMatrix(),G.update(i,t,dt.position,{entityPos:{x:W.x,z:W.z},entityHunting:!0,hideDust:!0}),m.fear=1,m.terror=1,m.pulse=1,wt.params.terror=1,wt.params.pulse=1,wt.params.flash=Math.max(0,1-m.attackTime*6)*.45*e,wt.params.dead=0;let n=On(.95,1.32,m.attackTime);v.fade.style.background="#050101",v.fade.style.transition="none",v.fade.style.opacity=String(n*.9),m.attackTime>1.4&&(m.pendingDowned?Tf():Ra())}function Tf(){m.state="downed",m.downed=!0,m.pendingDowned=!1,me.progress=0,me.helper=!1,me.uiKey="",me.sendTimer=0;let i=!(A&&A.active);me.total=i?6:30,me.timer=me.total,i&&(m.selfRescueUsed=!0),Pe.clear(),Cn=!1,v.prompt.classList.remove("show"),v.crosshair.classList.remove("active"),v.signal.classList.remove("show"),v.fade.style.opacity="0",v.fade.style.background="#000",v.hud.classList.remove("hidden"),v.hideOverlay&&v.hideOverlay.classList.add("hidden"),v.downedPanel&&v.downedPanel.classList.remove("hidden"),(!A||!A.active||A.isHost)&&(W.state==="attack"&&W.recoverFromAttack(),W.backOff(m.time,I.x,I.z)),j.setChase(0),j.setEntityVoice(0,0),j.setProximity(0),j.setAmbientLevel(.24),j.downed(),Te.intensity=0,I.flashlightOn=!1,I.flashFactor=0,wt.params.dead=.1,Ht(i?"\u4F60\u88AB\u6251\u5012\u4E86\uFF01\u6309\u4F4F E \u6323\u8131\uFF08\u672C\u5C40\u4EC5\u4E00\u6B21\u673A\u4F1A\uFF09":"\u4F60\u5012\u4E0B\u4E86\uFF01\u7B49\u961F\u53CB\u9760\u8FD1\u6309\u4F4F E \u6551\u63F4\uFF0C\u6216\u6309\u4F4F E \u6323\u624E",3.8,"danger",!0)}function Af(){m.state="playing",m.downed=!1,me.progress=0,v.downedPanel&&v.downedPanel.classList.add("hidden"),I.stamina=Math.max(I.stamina,62),I.exhausted=!1,I.pitch=0,I.hidden=!1,v.hideOverlay&&v.hideOverlay.classList.add("hidden"),j.revive(),Ht("\u4F60\u6491\u8D77\u8EAB\u5B50\uFF0C\u91CD\u65B0\u7AD9\u4E86\u8D77\u6765\u3002",2.6,"amber",!0),A&&A.active&&(A.isHost||A.sendToHost({t:"revived"})),W.backOff(m.time,I.x,I.z),W.pacifyUntil=Math.max(W.pacifyUntil||0,m.time+7),Pe.clear(),m.lockSkip=0,Fn=performance.now(),os()}function Rf(i){let t=!(A&&A.active);$c(i),me.timer-=i;let e=!1;if(!t)for(let c of A.peers.values()){let h=c.state;if(!(!h||h.dead||h.downed)&&h.revive===A.selfId&&typeof h.x=="number"&&Math.hypot(h.x-I.x,h.z-I.z)<2.8){e=!0;break}}let n=Pe.has("KeyE");e?me.progress+=i/2.4:n?me.progress+=i/(t?2.4:7.5):me.progress=Math.max(0,me.progress-i*.12),me.helper=e;let s=m.time;dt.position.set(I.x+Math.sin(s*.53)*.015,.44+Math.sin(s*.9)*.012,I.z+Math.cos(s*.47)*.015),dt.rotation.order="YXZ",dt.rotation.set(.1+Math.sin(s*.7)*.03,I.yaw+Math.sin(s*.33)*.22,.5+Math.sin(s*.9)*.06),dt.fov=Et(dt.fov,70,5,i),dt.updateProjectionMatrix(),Te.intensity=0;let r={active:!1,state:"dormant",dist:1/0,los:!1},o=Math.cos(I.yaw),a=-Math.sin(I.yaw);if(t?r=W.update(i,m.time,{x:I.x,z:I.z,hidden:!0},{noiseRadius:0,flashlightOn:!1,flashOnEntity:0,rightX:o,rightZ:a,hidden:!0},j):A.isHost?(r=jc(i,{noiseRadius:0,rightX:o,rightZ:a,flashlightOn:!1,flashOnEntity:0},!0).info,m.snapTimer-=i,m.snapTimer<=0&&(m.snapTimer=.08,Sn())):(r=Qc(i,m.time),me.sendTimer-=i,me.sendTimer<=0&&(me.sendTimer=.1,A.sendToHost({t:"p",x:+I.x.toFixed(2),z:+I.z.toFixed(2),yaw:+I.yaw.toFixed(2),nr:0,flash:!1,crouch:!0,sprint:!1,dead:!1,downed:!0,hidden:!1,revive:null}))),A&&A.active&&eh(i),r.active){let c=r.dist,h=(W.x-I.x)/Math.max(c,.01),u=(W.z-I.z)/Math.max(c,.01),d=st(h*o+u*a,-1,1),f=Math.pow(st(1-c/21,0,1),1.5)*.4;j.setEntityVoice(f,d,{x:W.x,z:W.z,occluded:!r.los}),j.setChase(0),j.setProximity(st(1-c/9.5,0,1)*.6)}else j.setEntityVoice(0,0,{x:W.x,z:W.z,occluded:!0}),j.setChase(0),j.setProximity(0);m.fear=Et(m.fear,.72,2.2,i),m.terror=Et(m.terror,.55,1.8,i);let l=2.2+m.fear*4.2;if(m.pulse=Math.pow(.5+.5*Math.sin(m.time*l-Math.PI/2),2.4)*m.fear,G.update(i,m.time,dt.position,{entityPos:r.active?{x:W.x,z:W.z}:null,entityHunting:!1,hideDust:m.hideDust}),Zc(i),bf(i),sh(i),j.update(i,{fear:m.fear,active:!0}),wt.params.terror=m.terror,wt.params.pulse=m.pulse,wt.params.dead=.12,wt.params.flash=0,v.downedSub){let c=e?"\u961F\u53CB\u6B63\u5728\u628A\u4F60\u6276\u8D77\u6765\u2026\u2026":t?"\u6309\u4F4F E \u6323\u8131":"\u6309\u4F4F E \u6323\u624E \xB7 \u961F\u53CB\u9760\u8FD1\u5E76\u6309\u4F4F E \u53EF\u5FEB\u901F\u6551\u63F4";v.downedSub.textContent!==c&&(v.downedSub.textContent=c)}if(v.downedTimer){let c=`${Math.max(0,me.timer).toFixed(1)}s`;v.downedTimer.textContent!==c&&(v.downedTimer.textContent=c)}if(v.downedBar&&(v.downedBar.style.width=`${st(me.progress,0,1)*100}%`),v.downedPanel&&v.downedPanel.classList.toggle("help",e),me.progress>=1){Af();return}me.timer<=0&&(A&&A.active&&(A.isHost||A.sendToHost({t:"downed-dead"})),Ra())}function Cf(i){if(ut.active){T_(i);return}G.update(i,m.time,dt.position,{hideDust:!0}),j.ready&&j.update(i,{fear:0,active:!1}),wt.params.terror=.12,wt.params.pulse=0,wt.params.flash=0,wt.params.dead=.95}function Pf(i){m.winTime+=i;let e=G.exit.group.rotation.y,n=On(0,2.4,m.winTime);dt.position.lerpVectors(m.winFromPos,m.winToPos,n),dt.position.y+=Math.sin(m.time*1.6)*.006,dt.rotation.order="YXZ",dt.rotation.set(Mn(m.winFromPitch,.02,n),m.winFromYaw+Jc(m.winFromYaw,e)*n,Math.sin(n*Math.PI)*.006),dt.fov=Et(dt.fov,63,2.5,i),dt.updateProjectionMatrix(),Te.intensity=0,G.update(i,m.time,dt.position,{hideDust:m.hideDust}),j.ready&&j.update(i,{fear:0,active:!1}),m.terror=Et(m.terror,.04,1.5,i),m.fear=Et(m.fear,0,2.5,i),m.pulse=0,wt.params.terror=m.terror*(1-n),wt.params.pulse=0,wt.params.dead=0,wt.params.flash=On(2.25,3.05,m.winTime)*.92,v.fade.style.background="#f4ead2",v.fade.style.transition="none",v.fade.style.opacity=String(On(2.65,3.3,m.winTime)),m.winTime>3.3&&A_()}function Lf(i){G.update(i,m.time,dt.position,{hideDust:!0}),j.ready&&j.update(i,{fear:0,active:!1}),wt.params.terror=0,wt.params.pulse=0,wt.params.flash=0,wt.params.dead=0}function If(i){G.update(i,m.time,dt.position,{hideDust:m.hideDust}),j.ready&&j.update(i,{fear:0,active:!0}),m.fear=Et(m.fear,0,2.2,i),m.terror=Et(m.terror,.04,2,i),m.pulse=0,wt.params.terror=m.terror,wt.params.pulse=0,wt.params.dead=0,wt.params.flash=0}function Df(i){if(requestAnimationFrame(Df),m.fps60&&!document.hidden){if(Ir&&i-Ir<15.2)return;Ir=i}else Ir=i;let t=(i-Fn)/1e3;Fn=i;let e=st(Number.isFinite(t)?t:.016,1e-4,.06);switch(m.time+=e,m.dt=e,m.state){case"title":C_(e);break;case"intro":wf(e);break;case"playing":Sf(e);break;case"reading":If(e);break;case"attacking":Ef(e);break;case"downed":Rf(e);break;case"dead":Cf(e);break;case"winning":Pf(e);break;case"won":Lf(e);break;default:break}if(A&&A.active&&A.isHost&&qv(),m.state==="playing"||m.state==="title"||m.state==="intro")if(t>1e-4&&t<.2){if(t>1/31?m.perfSlow+=t:m.perfSlow=Math.max(0,m.perfSlow-t*.5),m.perfSlow>3.5&&!m.autoDowngraded&&m.quality!=="low"){m.autoDowngraded=!0,m.perfSlow=0;let n=m.quality==="high"?"medium":"low";ih(n),m.state==="playing"&&Ht(`\u68C0\u6D4B\u5230\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u5207\u6362\u5230\u300C${ss[n].label}\u300D\u753B\u8D28`,3.2,"amber",!0)}}else t>=.2&&(m.perfSlow=Math.max(0,m.perfSlow-t*.25));if(j&&dt&&j.setListener(dt.position.x,dt.position.y,dt.position.z,dt.rotation.y,dt.rotation.x),A&&A.active){let n=m.state==="playing"||m.state==="dead"&&ut.active,s=ut.active?dt.position:I;A.updateVoice(e,s,n)}wt.params.time=m.time,wt.render(e)}function P_(){Bv(),Hv();let i=/[?&]debug\b/.test(location.search)||location.hash.includes("debug");if(i)try{Ed(new URLSearchParams(location.search).get("scheme"))}catch{}v.bootNote.textContent="\u6B63\u5728\u6821\u51C6\u78C1\u5E26\u4FE1\u53F7\u2026",requestAnimationFrame(()=>{setTimeout(()=>{try{v.bootNote.textContent=`\u6B63\u5728\u751F\u6210 ${ns(m.levelId).code} \u7684\u573A\u666F\u4E0E\u706F\u5149\u2026`,e_(),m.seed=Ks(),G.build(m.seed,m.levelId),Gv(),g_(),Je(),m.state="title",m_(!0),Fn=performance.now(),requestAnimationFrame(Df),i&&L_()}catch(t){console.error(t),v.bootNote.textContent="\u521D\u59CB\u5316\u5931\u8D25\uFF1A"+(t&&t.message?t.message:t),v.bootNote.style.color="#e07a60"}},60)})}function L_(){window.__game={G:m,get state(){return m.state},get player(){return I},get world(){return G},get entity(){return W},get audio(){return j},get post(){return wt},get camera(){return dt},get net(){return A},get avatars(){return pi},get spec(){return ut},get hideState(){return de},get downedState(){return me},enterLocker:mf,leaveLocker:zr,throwBottle:gf,takeLoot:xf,enterDowned:Tf,reviveFromDowned:Af,spectateTargets:Vr,cycleSpectate:Dr,toggleSpectateView:Yc,keys:Pe,startRun:Oi,endIntro:Br,pauseGame:kr,resumeGame:qc,returnToTitle:Fi,triggerPulse:vf,toggleFlash:yf,beginAttack:Ua,teleport(i,t,e,n=0){I.x=i,I.z=t,typeof e=="number"&&(I.yaw=e),I.pitch=n,I.vx=0,I.vz=0,I.applyCamera(0,0)},tpFuse(i=0,t=null){let e=G.tasks.filter(y=>!y.done),n=e[st(i,0,e.length-1)];if(!n)return null;let s=1.15,r=G.maze.worldToCell(n.x,n.z),o=G.maze.cellCenter(r.i,r.j),a=o.x-n.x,l=o.z-n.z,c=Math.hypot(a,l)||1;a/=c,l/=c;let h=n.x+a*s,u=n.z+l*s,d=n.x-h,f=n.z-u,g=Math.atan2(n.target.y-1.62,s);return this.teleport(h,u,Math.atan2(-d,-f),t===null?st(g*.9,-1.1,.6):t),n},tpNote(i=0,t=-.95){let e=G.notes.filter(f=>!f.collected),n=e[st(i,0,e.length-1)];if(!n)return null;let s=G.maze.worldToCell(n.x,n.z),r=G.maze.cellCenter(s.i,s.j),o=r.x-n.x,a=r.z-n.z,l=Math.hypot(o,a)||1,c=n.x+o/l*.95,h=n.z+a/l*.95,u=n.x-c,d=n.z-h;return this.teleport(c,h,Math.atan2(-u,-d),t),n},tpExit(){let i=G.exit.interactPos,t=new N(0,0,1).applyQuaternion(G.exit.group.quaternion);I.x=i.x+t.x*1.2,I.z=i.z+t.z*1.2;let e=i.x-I.x,n=i.z-I.z;return this.teleport(I.x,I.z,Math.atan2(-e,-n),.02),{x:I.x,z:I.z}},tpEntityNear(i=2){let t=G.maze.worldToCell(I.x,I.z),e=-Math.sin(I.yaw),n=-Math.cos(I.yaw),r=[Math.abs(e)>Math.abs(n)?[Math.sign(e)||1,0]:[0,Math.sign(n)||-1],[1,0],[-1,0],[0,1],[0,-1]];for(let o=i;o>=1;o--)for(let[a,l]of r){let c=!0;for(let u=1;u<=o;u++)if(!G.maze.isOpen(t.i+a*u,t.j+l*u)){c=!1;break}if(!c)continue;let h=G.maze.cellCenter(t.i+a*o,t.j+l*o);return W.x=h.x,W.z=h.z,W.yaw=Math.atan2(I.x-h.x,I.z-h.z),W.targetYaw=W.yaw,W.active||(W.activate(),m.entityActive=!0,m.entityGrace=0),W.state="hunt",W.lastKnown={x:I.x,z:I.z},W.lastSeenTime=m.time,W.replanTimer=0,W._setPathTo(I.x,I.z),I.yaw=Math.atan2(-(h.x-I.x),-(h.z-I.z)),I.pitch=.06,I.applyCamera(0,0),h}return null},setKey(i,t){t?Pe.add(i):Pe.delete(i)},forceFuses(i){for(;m.fuses<i;){let t=G.tasks.find(e=>!e.done);if(!t)break;Fa(t)}},advance(i,t=1/60){let e=Math.max(1,Math.round(i/t));for(let n=0;n<e;n++)if(m.time+=t,m.dt=t,m.state==="intro")wf(t);else if(m.state==="playing"){if(Sf(t),m.state!=="playing")break}else m.state==="attacking"?Ef(t):m.state==="winning"?Pf(t):m.state==="downed"?Rf(t):m.state==="dead"?Cf(t):m.state==="won"?Lf(t):m.state==="reading"&&If(t);return Fn=performance.now(),m.state}}}window.addEventListener("DOMContentLoaded",P_)});I_();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
