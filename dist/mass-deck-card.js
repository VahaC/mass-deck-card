"use strict";(()=>{var K=globalThis,W=K.ShadowRoot&&(K.ShadyCSS===void 0||K.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,lt=Symbol(),$t=new WeakMap,I=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==lt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(W&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=$t.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&$t.set(t,e))}return e}toString(){return this.cssText}},wt=r=>new I(typeof r=="string"?r:r+"",void 0,lt),U=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,s,n)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[n+1],r[0]);return new I(t,r,lt)},kt=(r,e)=>{if(W)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=K.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,r.appendChild(i)}},ct=W?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return wt(t)})(r):r;var{is:re,defineProperty:ne,getOwnPropertyDescriptor:ae,getOwnPropertyNames:oe,getOwnPropertySymbols:le,getPrototypeOf:ce}=Object,F=globalThis,At=F.trustedTypes,pe=At?At.emptyScript:"",de=F.reactiveElementPolyfillSupport,N=(r,e)=>r,pt={toAttribute(r,e){switch(e){case Boolean:r=r?pe:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Tt=(r,e)=>!re(r,e),Et={attribute:!0,type:String,converter:pt,reflect:!1,useDefault:!1,hasChanged:Tt};Symbol.metadata??=Symbol("metadata"),F.litPropertyMetadata??=new WeakMap;var k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Et){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&ne(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:n}=ae(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:s,set(a){let o=s?.call(this);n?.call(this,a),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Et}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let e=ce(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let t=this.properties,i=[...oe(t),...le(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(ct(s))}else e!==void 0&&t.push(ct(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return kt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:pt).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let n=i.getPropertyOptions(s),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:pt;this._$Em=s;let o=a.fromAttribute(t,n.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(e,t,i,s=!1,n){if(e!==void 0){let a=this.constructor;if(s===!1&&(n=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??Tt)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:n},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),n!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,n]of i){let{wrapped:a}=n,o=this[s];a!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,n,o)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[N("elementProperties")]=new Map,k[N("finalized")]=new Map,de?.({ReactiveElement:k}),(F.reactiveElementVersions??=[]).push("2.1.2");var ht=globalThis,Ct=r=>r,Y=ht.trustedTypes,St=Y?Y.createPolicy("lit-html",{createHTML:r=>r}):void 0,ut="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,_t="?"+A,he=`<${_t}>`,S=document,z=()=>S.createComment(""),j=r=>r===null||typeof r!="object"&&typeof r!="function",mt=Array.isArray,Lt=r=>mt(r)||typeof r?.[Symbol.iterator]=="function",dt=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pt=/-->/g,Rt=/>/g,T=RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qt=/'/g,Mt=/"/g,It=/^(?:script|style|textarea|title)$/i,gt=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),c=gt(1),Ce=gt(2),Se=gt(3),f=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ht=new WeakMap,C=S.createTreeWalker(S,129);function Ut(r,e){if(!mt(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return St!==void 0?St.createHTML(e):e}var Nt=(r,e)=>{let t=r.length-1,i=[],s,n=e===2?"<svg>":e===3?"<math>":"",a=O;for(let o=0;o<t;o++){let l=r[o],h,g,p=-1,m=0;for(;m<l.length&&(a.lastIndex=m,g=a.exec(l),g!==null);)m=a.lastIndex,a===O?g[1]==="!--"?a=Pt:g[1]!==void 0?a=Rt:g[2]!==void 0?(It.test(g[2])&&(s=RegExp("</"+g[2],"g")),a=T):g[3]!==void 0&&(a=T):a===T?g[0]===">"?(a=s??O,p=-1):g[1]===void 0?p=-2:(p=a.lastIndex-g[2].length,h=g[1],a=g[3]===void 0?T:g[3]==='"'?Mt:qt):a===Mt||a===qt?a=T:a===Pt||a===Rt?a=O:(a=T,s=void 0);let u=a===T&&r[o+1].startsWith("/>")?" ":"";n+=a===O?l+he:p>=0?(i.push(h),l.slice(0,p)+ut+l.slice(p)+A+u):l+A+(p===-2?o:u)}return[Ut(r,n+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},B=class r{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let n=0,a=0,o=e.length-1,l=this.parts,[h,g]=Nt(e,t);if(this.el=r.createElement(h,i),C.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=C.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(ut)){let m=g[a++],u=s.getAttribute(p).split(A),v=/([.?@])?(.*)/.exec(m);l.push({type:1,index:n,name:v[2],strings:u,ctor:v[1]==="."?Z:v[1]==="?"?J:v[1]==="@"?X:R}),s.removeAttribute(p)}else p.startsWith(A)&&(l.push({type:6,index:n}),s.removeAttribute(p));if(It.test(s.tagName)){let p=s.textContent.split(A),m=p.length-1;if(m>0){s.textContent=Y?Y.emptyScript:"";for(let u=0;u<m;u++)s.append(p[u],z()),C.nextNode(),l.push({type:2,index:++n});s.append(p[m],z())}}}else if(s.nodeType===8)if(s.data===_t)l.push({type:2,index:n});else{let p=-1;for(;(p=s.data.indexOf(A,p+1))!==-1;)l.push({type:7,index:n}),p+=A.length-1}n++}}static createElement(e,t){let i=S.createElement("template");return i.innerHTML=e,i}};function P(r,e,t=r,i){if(e===f)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,n=j(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(r),s._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=P(r,s._$AS(r,e.values),s,i)),e}var G=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??S).importNode(t,!0);C.currentNode=s;let n=C.nextNode(),a=0,o=0,l=i[0];for(;l!==void 0;){if(a===l.index){let h;l.type===2?h=new H(n,n.nextSibling,this,e):l.type===1?h=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(h=new tt(n,this,e)),this._$AV.push(h),l=i[++o]}a!==l?.index&&(n=C.nextNode(),a++)}return C.currentNode=S,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},H=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),j(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==f&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Lt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&j(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=B.createElement(Ut(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let n=new G(s,this),a=n.u(this.options);n.p(t),this.T(a),this._$AH=n}}_$AC(e){let t=Ht.get(e.strings);return t===void 0&&Ht.set(e.strings,t=new B(e)),t}k(e){mt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let n of e)s===t.length?t.push(i=new r(this.O(z()),this.O(z()),this,this.options)):i=t[s],i._$AI(n),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Ct(e).nextSibling;Ct(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,s){let n=this.strings,a=!1;if(n===void 0)e=P(this,e,t,0),a=!j(e)||e!==this._$AH&&e!==f,a&&(this._$AH=e);else{let o=e,l,h;for(e=n[0],l=0;l<n.length-1;l++)h=P(this,o[i+l],t,l),h===f&&(h=this._$AH[l]),a||=!j(h)||h!==this._$AH[l],h===d?e=d:e!==d&&(e+=(h??"")+n[l+1]),this._$AH[l]=h}a&&!s&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Z=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},J=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},X=class extends R{constructor(e,t,i,s,n){super(e,t,i,s,n),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??d)===f)return;let i=this._$AH,s=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==d&&(i===d||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},tt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}},Ot={M:ut,P:A,A:_t,C:1,L:Nt,R:G,D:Lt,V:P,I:H,H:R,N:J,U:X,B:Z,F:tt},ue=ht.litHtmlPolyfillSupport;ue?.(B,H),(ht.litHtmlVersions??=[]).push("3.3.3");var zt=(r,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let n=t?.renderBefore??null;i._$litPart$=s=new H(e.insertBefore(z(),n),n,void 0,t??{})}return s._$AI(r),s};var vt=globalThis,b=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=zt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return f}};b._$litElement$=!0,b.finalized=!0,vt.litElementHydrateSupport?.({LitElement:b});var _e=vt.litElementPolyfillSupport;_e?.({LitElement:b});(vt.litElementVersions??=[]).push("4.2.2");var y={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$=r=>(...e)=>({_$litDirective$:r,values:e}),x=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:me}=Ot,jt=r=>r;var Dt=r=>r.strings===void 0,Bt=()=>document.createComment(""),L=(r,e,t)=>{let i=r._$AA.parentNode,s=e===void 0?r._$AB:e._$AA;if(t===void 0){let n=i.insertBefore(Bt(),s),a=i.insertBefore(Bt(),s);t=new me(n,a,r,r.options)}else{let n=t._$AB.nextSibling,a=t._$AM,o=a!==r;if(o){let l;t._$AQ?.(r),t._$AM=r,t._$AP!==void 0&&(l=r._$AU)!==a._$AU&&t._$AP(l)}if(n!==s||o){let l=t._$AA;for(;l!==n;){let h=jt(l).nextSibling;jt(i).insertBefore(l,s),l=h}}}return t},E=(r,e,t=r)=>(r._$AI(e,t),r),ge={},et=(r,e=ge)=>r._$AH=e,Vt=r=>r._$AH,it=r=>{r._$AR(),r._$AA.remove()};var Qt=(r,e,t)=>{let i=new Map;for(let s=e;s<=t;s++)i.set(r[s],s);return i},Kt=$(class extends x{constructor(r){if(super(r),r.type!==y.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,e,t){let i;t===void 0?t=e:e!==void 0&&(i=e);let s=[],n=[],a=0;for(let o of r)s[a]=i?i(o,a):a,n[a]=t(o,a),a++;return{values:n,keys:s}}render(r,e,t){return this.dt(r,e,t).values}update(r,[e,t,i]){let s=Vt(r),{values:n,keys:a}=this.dt(e,t,i);if(!Array.isArray(s))return this.ut=a,n;let o=this.ut??=[],l=[],h,g,p=0,m=s.length-1,u=0,v=n.length-1;for(;p<=m&&u<=v;)if(s[p]===null)p++;else if(s[m]===null)m--;else if(o[p]===a[u])l[u]=E(s[p],n[u]),p++,u++;else if(o[m]===a[v])l[v]=E(s[m],n[v]),m--,v--;else if(o[p]===a[v])l[v]=E(s[p],n[v]),L(r,l[v+1],s[p]),p++,v--;else if(o[m]===a[u])l[u]=E(s[m],n[u]),L(r,s[p],s[m]),m--,u++;else if(h===void 0&&(h=Qt(a,u,v),g=Qt(o,p,m)),h.has(o[p]))if(h.has(o[m])){let w=g.get(a[u]),ot=w!==void 0?s[w]:null;if(ot===null){let xt=L(r,s[p]);E(xt,n[u]),l[u]=xt}else l[u]=E(ot,n[u]),L(r,s[p],ot),s[w]=null;u++}else it(s[m]),m--;else it(s[p]),p++;for(;u<=v;){let w=L(r,l[v+1]);E(w,n[u]),l[u++]=w}for(;p<=m;){let w=s[p++];w!==null&&it(w)}return this.ut=a,et(r,l),f}});var Wt=$(class extends x{constructor(r){if(super(r),r.type!==y.PROPERTY&&r.type!==y.ATTRIBUTE&&r.type!==y.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Dt(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[e]){if(e===f||e===d)return e;let t=r.element,i=r.name;if(r.type===y.PROPERTY){if(e===t[i])return f}else if(r.type===y.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(i))return f}else if(r.type===y.ATTRIBUTE&&t.getAttribute(i)===e+"")return f;return et(r),e}});var Ft="important",ve=" !"+Ft,st=$(class extends x{constructor(r){if(super(r),r.type!==y.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((e,t)=>{let i=r[t];return i==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(r,[e]){let{style:t}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?t.removeProperty(i):t[i]=null);for(let i in e){let s=e[i];if(s!=null){this.ft.add(i);let n=typeof s=="string"&&s.endsWith(ve);i.includes("-")||n?t.setProperty(i,n?s.slice(0,-11):s,n?Ft:""):t[i]=s}}return f}});var Yt=U`
  :host {
    display: block;
    --text: var(--primary-text-color, #e6e6e6);
    --sub: var(--secondary-text-color, #a3a3a3);
    --accent: var(--primary-color, #29b6f6);
    --on-accent: var(--text-primary-color, #fff);
    --card: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --line: var(--divider-color, rgba(127, 127, 127, 0.3));
    --ctl: color-mix(in srgb, var(--text) 9%, transparent);
    --track: color-mix(in srgb, var(--text) 20%, transparent);
    --tint: color-mix(in srgb, var(--accent) 16%, transparent);
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    height: var(--deck-height, 620px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    color: var(--text);
  }
  ha-card.dragging {
    user-select: none;
    -webkit-user-select: none;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  p {
    margin: 0;
  }
  .msg {
    padding: 16px;
    font-size: 14px;
    line-height: 20px;
    color: var(--sub);
  }
  .msg button {
    display: block;
    margin-top: 8px;
    color: var(--accent);
    font-weight: 500;
    min-height: 44px;
  }

  /* ---------- shared controls ---------- */
  .ib {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    position: relative;
    touch-action: manipulation;
  }
  .ib:hover:not(:disabled) {
    background: var(--ctl);
  }
  .ib.dim {
    color: var(--sub);
  }
  .ib.act {
    color: var(--accent);
  }
  .ib.sm {
    width: 36px;
    height: 36px;
  }
  .ib .one {
    position: absolute;
    font-size: 9px;
    font-weight: 700;
    transform: translate(11px, -9px);
  }
  .cover {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    overflow: hidden;
    background: var(--ctl);
    color: var(--sub);
  }
  .cover .img {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }
  .clamp2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .ell {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 12px 0 10px;
    border-radius: 18px;
    background: var(--ctl);
    font-size: 13px;
    font-weight: 500;
    min-width: 0;
    max-width: 100%;
  }
  .chip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chip svg {
    flex: none;
  }

  /* ---------- sliders ---------- */
  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    height: 36px;
    margin: 0;
    flex: 1;
    min-width: 0;
    cursor: pointer;
    --h: 6px;
    --th: 16px;
  }
  input[type='range']::-webkit-slider-runnable-track {
    height: var(--h);
    border-radius: 99px;
    background: linear-gradient(to right, var(--accent) var(--v), var(--track) var(--v));
  }
  input[type='range']::-moz-range-track {
    height: var(--h);
    border-radius: 99px;
    background: linear-gradient(to right, var(--accent) var(--v), var(--track) var(--v));
  }
  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: var(--th);
    height: var(--th);
    border-radius: 50%;
    background: var(--accent);
    border: 0;
    margin-top: calc((var(--h) - var(--th)) / 2);
  }
  input[type='range']::-moz-range-thumb {
    width: var(--th);
    height: var(--th);
    border-radius: 50%;
    background: var(--accent);
    border: 0;
  }
  input.thin {
    --h: 4px;
    --th: 12px;
    height: 20px;
  }
  input.thick {
    --h: 40px;
    --th: 0px;
    height: 40px;
  }

  .prog {
    display: flex;
    flex-direction: column;
  }
  .prog .times {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
  }
  .prog.inline {
    flex-direction: row;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
  }

  /* ---------- transport ---------- */
  .tr {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .tr .play {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--accent);
    color: var(--on-accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .tr .skip {
    width: 52px;
    height: 52px;
  }
  .compact .tr .play {
    width: 56px;
    height: 56px;
  }

  /* ---------- volume ---------- */
  .vol {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .vol .val {
    width: 40px;
    text-align: right;
    font-size: 13px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
    flex: none;
  }
  .vol .sq {
    width: 48px;
    height: 40px;
    border-radius: 12px;
    background: var(--ctl);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    touch-action: manipulation;
  }
  .vol .sq:hover {
    background: var(--track);
  }
  .vol .thickwrap {
    position: relative;
    flex: 1;
    display: flex;
    min-width: 0;
    margin: 0 4px;
  }
  .vol .thickwrap .val {
    position: absolute;
    right: 12px;
    top: 0;
    line-height: 40px;
    color: var(--text);
    pointer-events: none;
    font-weight: 500;
  }
  .vol .stepper {
    display: flex;
    background: var(--ctl);
    border-radius: 22px;
    flex: none;
    margin-left: 6px;
  }
  .vol .stepper .ib:first-child {
    border-radius: 22px 0 0 22px;
  }
  .vol .stepper .ib + .ib {
    border-left: 1px solid var(--line);
    border-radius: 0 22px 22px 0;
  }

  /* ---------- tabs ---------- */
  .tabs {
    display: flex;
    flex: none;
    border-top: 1px solid var(--line);
  }
  .tabs button {
    flex: 1;
    min-width: 0;
    min-height: 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    font-size: 11px;
    font-weight: 500;
    color: var(--sub);
  }
  .tabs button .pill {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 28px;
    border-radius: 14px;
  }
  .tabs button.on {
    color: var(--text);
  }
  .tabs button.on .pill {
    background: var(--tint);
    color: var(--accent);
  }
  .tabs.icons button {
    min-height: 52px;
  }
  .tabs.icons button.on {
    color: var(--accent);
    box-shadow: inset 0 2px 0 var(--accent);
  }
  .tabs.text {
    border-top: 0;
    margin: 12px 12px 0;
    background: var(--ctl);
    border-radius: 10px;
    padding: 3px;
    gap: 2px;
  }
  .tabs.text button {
    min-height: 38px;
    border-radius: 8px;
    font-size: 12.5px;
    flex-direction: row;
  }
  .tabs.text button.on {
    background: var(--card);
    color: var(--accent);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  /* ---------- now playing ---------- */
  .t1 {
    font-size: 18px;
    line-height: 24px;
    font-weight: 600;
  }
  .t2 {
    font-size: 14px;
    line-height: 20px;
    margin-top: 2px;
    color: var(--sub);
  }
  .now {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .now.classic {
    padding: 14px 18px;
  }
  .now.classic .hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .now.classic .cover {
    width: 204px;
    height: 204px;
    border-radius: 16px;
    align-self: center;
  }
  .now.classic .meta {
    text-align: center;
  }
  .now.compact {
    padding: 14px 16px 16px;
  }
  .now.compact .head {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }
  .now.compact .cover {
    width: 108px;
    height: 108px;
    border-radius: 12px;
  }
  .now.compact .meta {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    height: 108px;
  }
  .now.compact .t1 {
    font-size: 17px;
    line-height: 22px;
  }
  .now.compact .dev {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .now.compact .tr {
    padding: 0 6px;
  }
  .now.cover-first {
    justify-content: flex-start;
  }
  .hero {
    position: relative;
    height: 292px;
    flex: none;
  }
  .hero .cover {
    position: absolute;
    inset: 0;
  }
  .hero .scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--card) 0%, var(--card) 16%, transparent 72%);
  }
  .hero .topbar {
    position: absolute;
    left: 12px;
    right: 12px;
    top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .hero .chip,
  .hero .ib {
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .hero .meta {
    position: absolute;
    left: 18px;
    right: 18px;
    bottom: 6px;
  }
  .hero .t1 {
    font-size: 20px;
    line-height: 26px;
  }
  .now.cover-first .rest {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 4px 18px 14px;
  }

  /* ---------- mini strip ---------- */
  .mini {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 8px 12px;
    flex: none;
    border: 0 solid var(--line);
  }
  .mini.top {
    border-bottom-width: 1px;
  }
  .mini.bot {
    border-top-width: 1px;
  }
  .mini .cover {
    width: 40px;
    height: 40px;
    border-radius: 8px;
  }
  .mini .tx {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    line-height: 18px;
  }
  .mini .tx b {
    display: block;
    font-weight: 600;
  }
  .mini .tx span {
    display: block;
    color: var(--sub);
  }

  /* ---------- panes ---------- */
  .pane {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 4px 8px 8px;
    scrollbar-width: thin;
  }
  .ph {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 8px 4px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--sub);
    min-height: 44px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .q li {
    display: flex;
    align-items: center;
    gap: 6px;
    border-radius: 10px;
    min-height: 56px;
    padding-right: 2px;
  }
  .q li.cur {
    background: var(--tint);
  }
  .q li.played {
    opacity: 0.5;
  }
  .q li.drag {
    background: var(--ctl);
    box-shadow: 0 0 0 1px var(--accent);
  }
  .q .grip {
    width: 36px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--sub);
    flex: none;
  }
  .q button.grip {
    cursor: grab;
    touch-action: none;
  }
  .q li.cur .grip {
    color: var(--accent);
  }
  .q .cover {
    width: 40px;
    height: 40px;
    border-radius: 6px;
  }
  .q .main {
    flex: 1;
    min-width: 0;
    text-align: left;
    font-size: 14px;
    line-height: 19px;
    padding: 8px 4px;
    display: block;
  }
  .q .main b {
    display: block;
    font-weight: 500;
  }
  .q .main span {
    display: block;
    font-size: 12.5px;
    color: var(--sub);
  }
  .q .gap {
    width: 36px;
    flex: none;
  }
  .q.dense li {
    min-height: 46px;
  }
  .q.dense .main {
    padding: 4px;
  }

  .grid {
    display: grid;
    gap: 12px;
    padding: 4px 8px 8px;
  }
  .grid.c3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .grid.c2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .grid button {
    text-align: left;
    font-size: 13px;
    line-height: 17px;
    display: block;
    min-width: 0;
  }
  .grid .cover {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 10px;
    margin-bottom: 6px;
  }
  .pl li button {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    padding: 5px 8px;
    border-radius: 10px;
    min-height: 48px;
    font-size: 14px;
  }
  .pl li button:hover,
  .sp .prow:hover:not(:disabled),
  .grid button:hover .cover {
    background-color: var(--track);
  }
  .pl .cover {
    width: 40px;
    height: 40px;
    border-radius: 6px;
  }
  .pl .nm {
    flex: 1;
    min-width: 0;
  }

  .sp li {
    border-radius: 10px;
  }
  .sp li.on {
    background: var(--tint);
  }
  .sp .prow {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    padding: 6px 10px;
    min-height: 56px;
    border-radius: 10px;
  }
  .sp .ico {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--ctl);
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .sp li.on .ico {
    background: var(--accent);
    color: var(--on-accent);
  }
  .sp .nm {
    flex: 1;
    min-width: 0;
    font-size: 14px;
    line-height: 19px;
  }
  .sp .nm b {
    display: block;
    font-weight: 500;
  }
  .sp .nm span {
    display: block;
    font-size: 12.5px;
    color: var(--sub);
  }
  .sp .radio {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid var(--sub);
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .sp li.on .radio {
    border-color: var(--accent);
  }
  .sp li.on .radio::after {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
  }
  .sp .pv {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px 6px 58px;
    color: var(--sub);
  }
  .sp .pv .val {
    font-size: 12px;
    width: 34px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .sp.dense .prow {
    min-height: 48px;
    padding: 4px 10px;
  }
`;var q=class extends x{constructor(e){if(super(e),this.it=d,e.type!==y.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===d||e==null)return this._t=void 0,this.it=e;if(e===f)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};q.directiveName="unsafeHTML",q.resultType=1;var mi=$(q);var D=class extends q{};D.directiveName="unsafeSVG",D.resultType=2;var Gt=$(D);var fe={play:'<polygon points="7 4 20 12 7 20" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',prev:'<polygon points="19 20 9 12 19 4" fill="currentColor"/><line x1="5" y1="5" x2="5" y2="19"/>',next:'<polygon points="5 4 15 12 5 20" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19"/>',shuffle:'<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',vol:'<path d="M11 5 6.5 8.5H3v7h3.5L11 19z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6a9 9 0 0 1 0 12"/>',mute:'<path d="M11 5 6.5 8.5H3v7h3.5L11 19z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',heartFull:'<path fill="currentColor" d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',grip:'<circle cx="9" cy="6" r="1.2" fill="currentColor"/><circle cx="15" cy="6" r="1.2" fill="currentColor"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="18" r="1.2" fill="currentColor"/><circle cx="15" cy="18" r="1.2" fill="currentColor"/>',eq:'<line x1="6" y1="20" x2="6" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="13"/>',x:'<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',queue:'<path d="M21 15V6"/><circle cx="18.5" cy="15.5" r="2.5"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',speaker:'<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="3.5"/><circle cx="12" cy="6.5" r=".8" fill="currentColor"/>',group:'<rect x="2" y="5" width="9" height="14" rx="2"/><rect x="13" y="5" width="9" height="14" rx="2"/><circle cx="6.5" cy="14" r="2"/><circle cx="17.5" cy="14" r="2"/>',chev:'<path d="m6 9 6 6 6-6"/>',refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>'},_=(r,e=22)=>c`<svg
    width=${e}
    height=${e}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${Gt(fe[r]??"")}
  </svg>`;var Zt={tab_now:"Player",tab_queue:"Queue",tab_lists:"Playlists",tab_spk:"Speakers",nothing_playing:"Nothing playing",up_next:"Up next \xB7 {n}",queue_empty:"The queue is empty.",queue_error:'Could not load the queue. This tab needs the "Music Assistant Queue Items" (mass_queue) integration.',lists_empty:"No playlists to show.",lists_error:"Could not load playlists from Music Assistant.",loading:"Loading\u2026",retry:"Retry",no_entity:"Entity {e} was not found.",playing:"Playing",paused:"Paused",idle:"Idle",off:"Off",unavailable:"Unavailable",group_of:"Group of {n}",play:"Play",pause:"Pause",next:"Next track",prev:"Previous track",shuffle:"Shuffle",repeat:"Repeat",mute:"Mute",unmute:"Unmute",vol_up:"Volume up",vol_down:"Volume down",volume:"Volume",seek:"Seek",fav_add:"Add to favourites",fav_remove:"Remove from favourites",remove:"Remove from queue",drag:"Drag to reorder",change_speaker:"Change speaker",ed_entity:"Default player",ed_layout:"Layout",ed_layout_classic:"A \xB7 Classic \u2014 big cover, tabs at the bottom",ed_layout_compact:"B \xB7 Compact \u2014 low card, tabs on top",ed_layout_cover:"C \xB7 Cover first \u2014 full-width cover",ed_volume_step:"Volume step for \u2212 / +",ed_height:"Card height (empty = default for the layout)",ed_hidden_players:"Hidden speakers",ed_hidden_playlists:"Hidden playlists",ed_none:"None"},ye={tab_now:"\u041F\u043B\u0435\u0454\u0440",tab_queue:"\u0427\u0435\u0440\u0433\u0430",tab_lists:"\u041F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0438",tab_spk:"\u041A\u043E\u043B\u043E\u043D\u043A\u0438",nothing_playing:"\u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0433\u0440\u0430\u0454",up_next:"\u0414\u0430\u043B\u0456 \xB7 {n}",queue_empty:"\u0427\u0435\u0440\u0433\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F.",queue_error:"\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0447\u0435\u0440\u0433\u0443. \u0414\u043B\u044F \u0446\u0456\u0454\u0457 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u043F\u043E\u0442\u0440\u0456\u0431\u043D\u0430 \u0456\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0456\u044F \xABMusic Assistant Queue Items\xBB (mass_queue).",lists_empty:"\u041D\u0435\u043C\u0430\u0454 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0456\u0432 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0443.",lists_error:"\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0438 \u0437 Music Assistant.",loading:"\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F\u2026",retry:"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438",no_entity:"\u0421\u0443\u0442\u043D\u0456\u0441\u0442\u044C {e} \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.",playing:"\u0413\u0440\u0430\u0454",paused:"\u041F\u0430\u0443\u0437\u0430",idle:"\u041E\u0447\u0456\u043A\u0443\u0454",off:"\u0412\u0438\u043C\u043A\u043D\u0435\u043D\u043E",unavailable:"\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",group_of:"\u0413\u0440\u0443\u043F\u0430 \u0437 {n}",play:"\u0413\u0440\u0430\u0442\u0438",pause:"\u041F\u0430\u0443\u0437\u0430",next:"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u0442\u0440\u0435\u043A",prev:"\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0442\u0440\u0435\u043A",shuffle:"\u041F\u0435\u0440\u0435\u043C\u0456\u0448\u0430\u0442\u0438",repeat:"\u041F\u043E\u0432\u0442\u043E\u0440",mute:"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A",unmute:"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A",vol_up:"\u0413\u0443\u0447\u043D\u0456\u0448\u0435",vol_down:"\u0422\u0438\u0445\u0456\u0448\u0435",volume:"\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C",seek:"\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u0430\u0442\u0438",fav_add:"\u0414\u043E\u0434\u0430\u0442\u0438 \u0432 \u0443\u043B\u044E\u0431\u043B\u0435\u043D\u0456",fav_remove:"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438 \u0437 \u0443\u043B\u044E\u0431\u043B\u0435\u043D\u0438\u0445",remove:"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438 \u0437 \u0447\u0435\u0440\u0433\u0438",drag:"\u041F\u0435\u0440\u0435\u0442\u044F\u0433\u043D\u0443\u0442\u0438",change_speaker:"\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043A\u043E\u043B\u043E\u043D\u043A\u0443",ed_entity:"\u041F\u043B\u0435\u0454\u0440 \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",ed_layout:"\u041B\u0435\u0439\u0430\u0443\u0442",ed_layout_classic:"A \xB7 Classic \u2014 \u0432\u0435\u043B\u0438\u043A\u0430 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043A\u0430, \u0442\u0430\u0431\u0438 \u0437\u043D\u0438\u0437\u0443",ed_layout_compact:"B \xB7 Compact \u2014 \u043D\u0438\u0437\u044C\u043A\u0430 \u043A\u0430\u0440\u0442\u043A\u0430, \u0442\u0430\u0431\u0438 \u0437\u0432\u0435\u0440\u0445\u0443",ed_layout_cover:"C \xB7 Cover first \u2014 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043A\u0430 \u043D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443",ed_volume_step:"\u041A\u0440\u043E\u043A \u0433\u0443\u0447\u043D\u043E\u0441\u0442\u0456 \u0434\u043B\u044F \u2212 / +",ed_height:"\u0412\u0438\u0441\u043E\u0442\u0430 \u043A\u0430\u0440\u0442\u043A\u0438 (\u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E = \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u0430 \u0434\u043B\u044F \u043B\u0435\u0439\u0430\u0443\u0442\u0430)",ed_hidden_players:"\u041F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u0456 \u043A\u043E\u043B\u043E\u043D\u043A\u0438",ed_hidden_playlists:"\u041F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u0456 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0438",ed_none:"\u041D\u0435\u043C\u0430\u0454"},rt=(r,e,t)=>{let i=((r??"en").startsWith("uk")?ye:Zt)[e]??Zt[e];if(t)for(let[s,n]of Object.entries(t))i=i.replace(`{${s}}`,String(n));return i};var Xt="mass_music_assistant",te=async(r,e,t,i,s)=>(await r.callWS({type:"call_service",domain:e,service:t,service_data:i,target:s,return_response:!0})).response,ee=async(r,e)=>(await te(r,"mass_queue","get_queue_items",{entity:e,limit_before:3,limit_after:100}))?.[e]??[],Jt=new Map,be=async(r,e)=>{let t=Jt.get(e);if(t)return t;let i=await r.callWS({type:"config/entity_registry/get",entity_id:e});return Jt.set(e,i.config_entry_id),i.config_entry_id},nt=async(r,e)=>((await te(r,"music_assistant","get_library",{config_entry_id:await be(r,e),media_type:"playlist",limit:500,order_by:"name"}))?.items??[]).map(i=>({uri:i.uri,name:i.name,image:typeof i.image=="string"&&/^https?:\/\//.test(i.image)?i.image:void 0})),ft=(r,e=[])=>Object.values(r.states).filter(t=>t.entity_id.startsWith("media_player.")&&t.attributes.mass_player_type!==void 0&&!e.includes(t.entity_id)).sort((t,i)=>M(t).localeCompare(M(i))),M=r=>r.attributes.friendly_name??r.entity_id;var xe={entity:"ed_entity",layout:"ed_layout",volume_step:"ed_volume_step",height:"ed_height",hidden_players:"ed_hidden_players"},V=class extends b{constructor(){super(...arguments);this._err=!1;this._open=!1;this._loadedFor=""}setConfig(t){this._config=t}_t(t,i){return rt(this.hass?.locale?.language??this.hass?.language,t,i)}willUpdate(){let t=this._config?.entity;!this.hass||!t||this._loadedFor===t||(this._loadedFor=t,nt(this.hass,t).then(i=>{this._lists=i,this._err=!1},()=>this._err=!0))}_fire(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_formChanged(t){t.stopPropagation();let i={...this._config,...t.detail.value};for(let s of["height","volume_step","hidden_players"]){let n=i[s];(n==null||n===""||Array.isArray(n)&&!n.length)&&delete i[s]}this._fire(i)}_setHidden(t,i){let s=new Set(this._config?.hidden_playlists??[]);i?s.add(t):s.delete(t);let n={...this._config};s.size?n.hidden_playlists=[...s]:delete n.hidden_playlists,this._fire(n)}_playlistPicker(){let t=this._config?.hidden_playlists??[],i=this._lists??[],s=new Set(i.map(o=>o.uri)),n=[...i,...t.filter(o=>!s.has(o)).map(o=>({uri:o,name:o}))],a=n.filter(o=>t.includes(o.uri)).map(o=>o.name);return c`<div class="dd">
      <button class="head" aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>
        <div class="tx">
          <b>${this._t("ed_hidden_playlists")}</b>
          <span>${a.length?`${a.length}: ${a.join(", ")}`:this._t("ed_none")}</span>
        </div>
        ${_("chev",20)}
      </button>
      ${this._open?this._err&&!n.length?c`<p class="msg">${this._t("lists_error")}</p>`:!this._lists&&!n.length?c`<p class="msg">${this._t("loading")}</p>`:n.length?c`<ul>
                  ${n.map(o=>c`<li>
                        <label>
                          <input
                            type="checkbox"
                            .checked=${t.includes(o.uri)}
                            @change=${l=>this._setHidden(o.uri,l.target.checked)}
                          />
                          <span class="cover"
                            >${_("music",18)}${o.image?c`<span style=${st({backgroundImage:`url("${o.image.replace(/"/g,"%22")}")`})}></span>`:d}</span
                          >
                          <span class="nm">${o.name}</span>
                        </label>
                      </li>`)}
                </ul>`:c`<p class="msg">${this._t("lists_empty")}</p>`:d}
    </div>`}render(){if(!this.hass||!this._config)return d;let t={entity:{domain:"media_player",integration:"music_assistant"}},i=[{name:"entity",required:!0,selector:t},{name:"layout",selector:{select:{mode:"dropdown",options:[{value:"classic",label:this._t("ed_layout_classic")},{value:"compact",label:this._t("ed_layout_compact")},{value:"cover",label:this._t("ed_layout_cover")}]}}},{name:"volume_step",selector:{number:{min:1,max:20,mode:"box",unit_of_measurement:"%"}}},{name:"height",selector:{number:{min:300,max:1200,mode:"box",unit_of_measurement:"px"}}},{name:"hidden_players",selector:{entity:{...t.entity,multiple:!0}}}];return c`<ha-form
        .hass=${this.hass}
        .data=${{layout:"classic",volume_step:5,...this._config}}
        .schema=${i}
        .computeLabel=${s=>this._t(xe[s.name])}
        @value-changed=${this._formChanged}
      ></ha-form>
      ${this._playlistPicker()}`}};V.properties={hass:{attribute:!1},_config:{state:!0},_lists:{state:!0},_err:{state:!0},_open:{state:!0}},V.styles=U`
    .dd {
      margin-top: 24px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 8px;
      overflow: hidden;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 56px;
      padding: 8px 12px 8px 16px;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: 0;
      text-align: left;
      cursor: pointer;
    }
    .head:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .head .tx {
      flex: 1;
      min-width: 0;
    }
    .head b {
      display: block;
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .head span {
      display: block;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .head svg {
      flex: none;
      transition: transform 0.15s;
    }
    .head[aria-expanded='true'] svg {
      transform: rotate(180deg);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 4px 0;
      max-height: 320px;
      overflow-y: auto;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    }
    label {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      padding: 4px 16px;
      font-size: 14px;
      cursor: pointer;
    }
    label:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    input {
      width: 18px;
      height: 18px;
      margin: 0;
      accent-color: var(--primary-color);
      flex: none;
    }
    .cover {
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 6px;
      flex: none;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .cover span {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
    }
    .nm {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .msg {
      margin: 0;
      padding: 12px 16px;
      font-size: 13px;
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    }
  `;customElements.get("mass-deck-card-editor")||customElements.define("mass-deck-card-editor",V);var $e=[{id:"now",icon:"music",key:"tab_now"},{id:"queue",icon:"queue",key:"tab_queue"},{id:"lists",icon:"library",key:"tab_lists"},{id:"spk",icon:"speaker",key:"tab_spk"}],ie=["classic","compact","cover"],we={classic:620,compact:404,cover:620},yt=2e3,bt=(r,e,t)=>Math.max(e,Math.min(t,r)),se=r=>`${Math.floor(r/60)}:${String(Math.floor(r)%60).padStart(2,"0")}`,Q=class extends b{constructor(){super(...arguments);this._tab="now";this._player="";this._queue=[];this._queueErr=!1;this._listsErr=!1;this._tick=0;this._trackKey="";this._dragFrom=-1;this._moving=!1;this._listsLoading=!1;this._subscribed=!1;this._volSent=0;this._holdEnd=()=>{window.clearTimeout(this._holdTimeout),window.clearInterval(this._holdInterval)}}static getConfigElement(){return document.createElement("mass-deck-card-editor")}static getStubConfig(t){return{entity:ft(t)[0]?.entity_id??"",layout:"classic"}}setConfig(t){if(!t?.entity)throw new Error('mass-deck-card: "entity" is required (a Music Assistant media_player).');if(t.layout&&!ie.includes(t.layout))throw new Error(`mass-deck-card: "layout" must be one of ${ie.join(", ")}.`);this._config=t;let i=null;try{i=localStorage.getItem(this._storeKey)}catch{}this._player=i&&!(t.hidden_players??[]).includes(i)?i:t.entity}getCardSize(){return Math.ceil(this._height/50)}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{(this._st?.state==="playing"||this._volLocal||this._seekLocal)&&this._tick++,this._volLocal&&Date.now()-this._volLocal.t>yt&&(this._volLocal=void 0),this._seekLocal&&Date.now()-this._seekLocal.t>yt&&(this._seekLocal=void 0)},1e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._queueTimer),this._holdEnd(),this._unsub?.(),this._unsub=void 0,this._subscribed=!1}willUpdate(t){if(!(!this.hass||!this._config)&&(this._player&&!this.hass.states[this._player]&&this.hass.states[this._config.entity]&&(this._player=this._config.entity),this._subscribed||(this._subscribed=!0,this.hass.connection.subscribeEvents(i=>this._onMassEvent(i.data),Xt).then(i=>{this.isConnected?this._unsub=i:i()}).catch(()=>{})),t.has("hass")||t.has("_player"))){let i=this._st?.attributes,s=`${this._player}|${i?.active_queue}|${i?.media_content_id}`;s!==this._trackKey&&(this._trackKey=s,this._favLocal=void 0,this._seekLocal=void 0,this._scheduleQueue(0))}}get _storeKey(){return`mass-deck-card.player.${this._config?.entity}`}get _layout(){return this._config?.layout??"classic"}get _height(){return this._config?.height||we[this._layout]}get _st(){return this.hass?.states[this._player]}_t(t,i){return rt(this.hass?.locale?.language??this.hass?.language,t,i)}_call(t,i,s={},n){return this.hass.callService(t,i,s,n?{entity_id:n}:void 0).catch(a=>console.warn(`mass-deck-card: ${t}.${i} failed`,a))}_mp(t,i={},s=this._player){return this._call("media_player",t,i,s)}_volume(t){return this._volLocal&&Date.now()-this._volLocal.t<yt?this._volLocal.v:Math.round((t.attributes.volume_level??0)*100)}_position(t){let i=t.attributes,s=Number(i.media_position??0);return t.state==="playing"&&i.media_position_updated_at&&(s+=(Date.now()-Date.parse(i.media_position_updated_at))/1e3),bt(s,0,Number(i.media_duration)||s)}_curIndex(){let t=this._st?.attributes.media_content_id;return t?this._queue.findIndex(i=>i.media_content_id===t):-1}_favButton(){let t=this.hass?.entities,i=t?.[this._player]?.device_id;if(!(!t||!i))return Object.values(t).find(s=>s.device_id===i&&s.entity_id.startsWith("button.")&&(s.translation_key==="favorite_current_song"||s.entity_id.includes("favorite")))?.entity_id}_onMassEvent(t){String(t?.type??"").startsWith("queue")&&(t.object_id&&t.object_id!==this._st?.attributes.active_queue||this._scheduleQueue(300))}_scheduleQueue(t){window.clearTimeout(this._queueTimer),this._queueTimer=window.setTimeout(()=>this._refreshQueue(),t)}async _refreshQueue(){if(!this.hass||this._dragId||this._moving)return;let t=this._player;if(this.hass.states[t])try{let i=await ee(this.hass,t);if(t!==this._player||this._dragId||this._moving)return;this._queue=i,this._queueErr=!1}catch(i){console.warn("mass-deck-card: could not load the queue",i),this._queueErr=!0}}async _loadLists(t=!1){if(!(!this.hass||this._listsLoading||this._lists&&!t)){this._listsLoading=!0,this._listsErr=!1;try{this._lists=await nt(this.hass,this._player)}catch(i){console.warn("mass-deck-card: could not load playlists",i),this._listsErr=!0}finally{this._listsLoading=!1}}}_setTab(t){this._tab=t,t==="lists"&&this._loadLists(),t==="queue"&&this._scheduleQueue(0)}_setVolume(t){t=bt(Math.round(t),0,100),this._volLocal={v:t,t:Date.now()},window.clearTimeout(this._volTimer);let i=()=>{this._volSent=Date.now(),this._mp("volume_set",{volume_level:t/100})};Date.now()-this._volSent>150?i():this._volTimer=window.setTimeout(i,150)}_step(t){let i=this._st;i&&this._setVolume(this._volume(i)+t*(this._config?.volume_step||5))}_holdStart(t,i){t.button===0&&(this._holdEnd(),this._step(i),this._holdTimeout=window.setTimeout(()=>{this._holdInterval=window.setInterval(()=>this._step(i),160)},450))}_toggleFav(t){this._favLocal=!t,t?this._call("mass_queue","unfavorite_current_item",{entity:this._player}):this._call("button","press",{},this._favButton())}_cycleRepeat(t){let i={off:"all",all:"one",one:"off"}[t.attributes.repeat??"off"]??"off";this._mp("repeat_set",{repeat:i})}_seek(t,i){let s=Number(t.attributes.media_duration)||0;s&&this._mp("media_seek",{seek_position:s*i/100})}_playQueueItem(t){this._call("mass_queue","play_queue_item",{entity:this._player,queue_item_id:t})}_removeQueueItem(t){this._queue=this._queue.filter(i=>i.queue_item_id!==t),this._call("mass_queue","remove_queue_item",{entity:this._player,queue_item_id:t}).then(()=>this._scheduleQueue(300))}_playPlaylist(t){this._call("music_assistant","play_media",{media_id:t.uri,media_type:"playlist",enqueue:"replace"},this._player),this._tab="now"}_selectPlayer(t){if(t!==this._player){this._player=t,this._queue=[],this._volLocal=void 0;try{localStorage.setItem(this._storeKey,t)}catch{}}}_dragStart(t,i){t.button!==0||this._moving||(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._dragFrom=this._queue.findIndex(s=>s.queue_item_id===i),this._dragId=i)}_dragMove(t){if(!this._dragId)return;let i=[...this.renderRoot.querySelectorAll(".q li")],s=i.findIndex(o=>t.clientY<o.getBoundingClientRect().bottom);s<0&&(s=i.length-1),s=Math.max(s,this._curIndex()+1);let n=this._queue.findIndex(o=>o.queue_item_id===this._dragId);if(n>=0&&s!==n){let o=[...this._queue];o.splice(s,0,o.splice(n,1)[0]),this._queue=o}let a=this.renderRoot.querySelector(".pane");if(a){let o=a.getBoundingClientRect();t.clientY<o.top+32?a.scrollTop-=12:t.clientY>o.bottom-32&&(a.scrollTop+=12)}}async _dragEnd(){let t=this._dragId;if(!t)return;this._dragId=void 0;let i=this._queue.findIndex(n=>n.queue_item_id===t)-this._dragFrom;if(!i)return;let s=i>0?"move_queue_item_down":"move_queue_item_up";this._moving=!0;try{for(let n=0;n<Math.abs(i);n++)await this.hass.callService("mass_queue",s,{entity:this._player,queue_item_id:t})}catch(n){console.warn("mass-deck-card: could not move the queue item",n)}finally{this._moving=!1,this._refreshQueue()}}_cover(t,i){return c`<span class="cover"
      >${i?_("music",i):d}${t?c`<span class="img" style=${st({backgroundImage:`url("${t.replace(/"/g,"%22")}")`})}></span>`:d}</span
    >`}_range(t,i,s,n,a,o=!1){return c`<input
      type="range"
      class=${i}
      min="0"
      max="100"
      step="1"
      aria-label=${s}
      ?disabled=${o}
      style="--v:${t}%"
      .value=${Wt(String(Math.round(t)))}
      @input=${l=>n(Number(l.target.value))}
      @change=${l=>a?.(Number(l.target.value))}
    />`}_chip(t){return c`<button class="chip" aria-label=${this._t("change_speaker")} @click=${()=>this._setTab("spk")}>
      ${_(this._kind(t),18)}<span>${M(t)}</span>${_("chev",16)}
    </button>`}_fav(t){if(!t.attributes.media_title||!this._favButton())return d;let i=this._queue[this._curIndex()],s=this._favLocal??i?.favorite??!1;return c`<button
      class="ib ${s?"act":""}"
      aria-label=${this._t(s?"fav_remove":"fav_add")}
      aria-pressed=${s?"true":"false"}
      @click=${()=>this._toggleFav(s)}
    >
      ${_(s?"heartFull":"heart")}
    </button>`}_progress(t,i){let s=Number(t.attributes.media_duration)||0,n=this._seekLocal?s*this._seekLocal.v/100:this._position(t),a=s?bt(n/s*100,0,100):0,o=this._range(a,"thin",this._t("seek"),g=>this._seekLocal={v:g,t:Date.now()},g=>this._seek(t,g),!s),l=s?se(n):"\u2013:\u2013\u2013",h=s?se(s):"\u2013:\u2013\u2013";return i?c`<div class="prog inline"><span>${l}</span>${o}<span>${h}</span></div>`:c`<div class="prog">${o}<div class="times"><span>${l}</span><span>${h}</span></div></div>`}_transport(t){let i=t.state==="playing",s=t.state==="unavailable",n=t.attributes.repeat??"off";return c`<div class="tr">
      <button
        class="ib ${t.attributes.shuffle?"act":"dim"}"
        aria-label=${this._t("shuffle")}
        aria-pressed=${t.attributes.shuffle?"true":"false"}
        ?disabled=${s}
        @click=${()=>this._mp("shuffle_set",{shuffle:!t.attributes.shuffle})}
      >
        ${_("shuffle")}
      </button>
      <button class="ib skip" aria-label=${this._t("prev")} ?disabled=${s} @click=${()=>this._mp("media_previous_track")}>
        ${_("prev",26)}
      </button>
      <button class="play" aria-label=${this._t(i?"pause":"play")} ?disabled=${s} @click=${()=>this._mp("media_play_pause")}>
        ${_(i?"pause":"play",30)}
      </button>
      <button class="ib skip" aria-label=${this._t("next")} ?disabled=${s} @click=${()=>this._mp("media_next_track")}>
        ${_("next",26)}
      </button>
      <button
        class="ib ${n==="off"?"dim":"act"}"
        aria-label="${this._t("repeat")}: ${n}"
        ?disabled=${s}
        @click=${()=>this._cycleRepeat(t)}
      >
        ${_("repeat")}${n==="one"?c`<span class="one">1</span>`:d}
      </button>
    </div>`}_volBtn(t,i){return c`<button
      class=${i}
      aria-label=${this._t(t>0?"vol_up":"vol_down")}
      @pointerdown=${s=>this._holdStart(s,t)}
      @pointerup=${this._holdEnd}
      @pointerleave=${this._holdEnd}
      @pointercancel=${this._holdEnd}
      @contextmenu=${s=>s.preventDefault()}
      @click=${s=>{s.detail===0&&this._step(t)}}
    >
      ${_(t>0?"plus":"minus")}
    </button>`}_volumeRow(t){let i=!!t.attributes.is_volume_muted,s=this._volume(t),n=c`<button
      class="ib ${i?"act":""}"
      aria-label=${this._t(i?"unmute":"mute")}
      @click=${()=>this._mp("volume_mute",{is_volume_muted:!i})}
    >
      ${_(i?"mute":"vol")}
    </button>`,a=c`<span class="val">${s}%</span>`,o=l=>this._range(s,l,this._t("volume"),h=>this._setVolume(h));return this._layout==="compact"?c`<div class="vol">
        ${n}${this._volBtn(-1,"sq")}
        <div class="thickwrap">${o("thick")}${a}</div>
        ${this._volBtn(1,"sq")}
      </div>`:this._layout==="cover"?c`<div class="vol">
        ${n}${o("")}${a}
        <div class="stepper">${this._volBtn(-1,"ib")}${this._volBtn(1,"ib")}</div>
      </div>`:c`<div class="vol">${n}${this._volBtn(-1,"ib")}${o("")}${this._volBtn(1,"ib")}${a}</div>`}_tabs(){let t=this._layout==="compact"?"text":this._layout==="cover"?"icons":"labels";return c`<nav class="tabs ${t}">
      ${$e.map(i=>c`<button
            class=${this._tab===i.id?"on":""}
            aria-label=${this._t(i.key)}
            aria-current=${this._tab===i.id?"page":"false"}
            @click=${()=>this._setTab(i.id)}
          >
            ${t==="text"?this._t(i.key):t==="icons"?_(i.icon,24):c`<span class="pill">${_(i.icon,20)}</span>${this._t(i.key)}`}
          </button>`)}
    </nav>`}_mini(t,i){let s=t.state==="playing";return c`<div class="mini ${i}">
      ${this._cover(this._art(t),20)}
      <div class="tx">
        <b class="ell">${t.attributes.media_title??this._t("nothing_playing")}</b>
        <span class="ell">${[t.attributes.media_artist,M(t)].filter(Boolean).join(" \xB7 ")}</span>
      </div>
      <button class="ib" aria-label=${this._t("prev")} @click=${()=>this._mp("media_previous_track")}>${_("prev")}</button>
      <button class="ib" aria-label=${this._t(s?"pause":"play")} @click=${()=>this._mp("media_play_pause")}>
        ${_(s?"pause":"play",24)}
      </button>
      <button class="ib" aria-label=${this._t("next")} @click=${()=>this._mp("media_next_track")}>${_("next")}</button>
    </div>`}_art(t){return t.attributes.entity_picture_local??t.attributes.entity_picture??void 0}_kind(t){return t.attributes.mass_player_type==="group"||(t.attributes.group_members?.length??0)>1?"group":"speaker"}_now(t){let i=c`<div class="meta">
      <p class="t1 clamp2">${t.attributes.media_title??this._t("nothing_playing")}</p>
      <p class="t2 ell">${t.attributes.media_artist??""}</p>
      ${this._layout==="compact"?c`<div class="dev">${this._chip(t)}${this._fav(t)}</div>`:d}
    </div>`;return this._layout==="compact"?c`<div class="now compact">
        <div class="head">${this._cover(this._art(t),36)}${i}</div>
        ${this._progress(t,!0)}${this._transport(t)}${this._volumeRow(t)}
      </div>`:this._layout==="cover"?c`<div class="now cover-first">
        <div class="hero">
          ${this._cover(this._art(t),72)}
          <div class="scrim"></div>
          <div class="topbar">${this._chip(t)}${this._fav(t)}</div>
          ${i}
        </div>
        <div class="rest">${this._progress(t,!1)}${this._transport(t)}${this._volumeRow(t)}</div>
      </div>`:c`<div class="now classic">
      <div class="hd">${this._chip(t)}${this._fav(t)}</div>
      ${this._cover(this._art(t),56)}${i}${this._progress(t,!1)}${this._transport(t)}${this._volumeRow(t)}
    </div>`}_queuePane(){if(this._queueErr&&!this._queue.length)return c`<p class="msg">${this._t("queue_error")}<button @click=${()=>this._refreshQueue()}>${this._t("retry")}</button></p>`;if(!this._queue.length)return c`<p class="msg">${this._t("queue_empty")}</p>`;let t=this._curIndex(),i=this._layout==="compact";return c`<div class="ph"><span>${this._t("up_next",{n:this._queue.length-t-1})}</span></div>
      <ul class="q ${i?"dense":""}">
        ${Kt(this._queue,s=>s.queue_item_id,(s,n)=>c`<li class="${n===t?"cur":n<t?"played":""} ${this._dragId===s.queue_item_id?"drag":""}">
              ${n>t?c`<button
                    class="grip"
                    aria-label=${this._t("drag")}
                    @pointerdown=${a=>this._dragStart(a,s.queue_item_id)}
                    @pointermove=${a=>this._dragMove(a)}
                    @pointerup=${()=>this._dragEnd()}
                    @pointercancel=${()=>this._dragEnd()}
                  >
                    ${_("grip",20)}
                  </button>`:c`<span class="grip">${n===t?_("eq",18):d}</span>`}
              ${i?d:this._cover(s.media_image||void 0,18)}
              <button class="main" @click=${()=>this._playQueueItem(s.queue_item_id)}>
                <b class="ell">${s.media_title}</b><span class="ell">${s.media_artist}</span>
              </button>
              ${n===t?c`<span class="gap"></span>`:c`<button class="ib sm dim" aria-label=${this._t("remove")} @click=${()=>this._removeQueueItem(s.queue_item_id)}>
                    ${_("x",18)}
                  </button>`}
            </li>`)}
      </ul>`}_listsPane(){if(this._listsErr)return c`<p class="msg">${this._t("lists_error")}<button @click=${()=>this._loadLists(!0)}>${this._t("retry")}</button></p>`;if(!this._lists)return c`<p class="msg">${this._t("loading")}</p>`;let t=this._config?.hidden_playlists??[],i=this._lists.filter(a=>!t.includes(a.uri)),s=c`<div class="ph">
      <span>${this._t("tab_lists")}</span>
      <button class="ib sm dim" aria-label=${this._t("retry")} @click=${()=>this._loadLists(!0)}>${_("refresh",18)}</button>
    </div>`;if(!i.length)return c`${s}<p class="msg">${this._t("lists_empty")}</p>`;if(this._layout==="compact")return c`${s}
        <ul class="pl">
          ${i.map(a=>c`<li>
                <button @click=${()=>this._playPlaylist(a)}>
                  ${this._cover(a.image,18)}<span class="nm ell">${a.name}</span>${_("play",18)}
                </button>
              </li>`)}
        </ul>`;let n=this._layout==="classic";return c`${s}
      <div class="grid ${n?"c3":"c2"}">
        ${i.map(a=>c`<button @click=${()=>this._playPlaylist(a)}>
              ${this._cover(a.image,n?28:40)}<span class="clamp2">${a.name}</span>
            </button>`)}
      </div>`}_stateText(t){let i=["playing","paused","idle","off","unavailable"].find(a=>a===t.state)??"idle",s=[this._t(i)];t.state==="playing"&&t.attributes.media_title&&s.push(t.attributes.media_title);let n=t.attributes.group_members?.length??0;return n>1&&s.unshift(this._t("group_of",{n})),s.join(" \xB7 ")}_speakersPane(){let t=ft(this.hass,this._config?.hidden_players),i=this._layout==="cover";return c`<div class="ph"><span>${this._t("tab_spk")}</span></div>
      <ul class="sp ${this._layout==="compact"?"dense":""}">
        ${t.map(s=>{let n=s.entity_id===this._player,a=n?this._volume(s):Math.round((s.attributes.volume_level??0)*100);return c`<li class=${n?"on":""}>
            <button
              class="prow"
              aria-pressed=${n?"true":"false"}
              ?disabled=${s.state==="unavailable"}
              @click=${()=>this._selectPlayer(s.entity_id)}
            >
              <span class="ico">${_(this._kind(s),20)}</span>
              <span class="nm"><b class="ell">${M(s)}</b><span class="ell">${this._stateText(s)}</span></span>
              <span class="radio"></span>
            </button>
            ${i&&s.state!=="unavailable"?c`<div class="pv">
                  ${_("vol",18)}
                  ${this._range(a,"thin",`${this._t("volume")}: ${M(s)}`,o=>n?this._setVolume(o):void this._mp("volume_set",{volume_level:o/100},s.entity_id))}
                  <span class="val">${a}%</span>
                </div>`:d}
          </li>`})}
      </ul>`}render(){if(!this._config||!this.hass)return d;let t=this._st;if(!t)return c`<ha-card style="--deck-height:auto"><p class="msg">${this._t("no_entity",{e:this._player})}</p></ha-card>`;let i=this._tab==="now",s=i?d:c`<div class="pane">
          ${this._tab==="queue"?this._queuePane():this._tab==="lists"?this._listsPane():this._speakersPane()}
        </div>`,n=this._layout==="classic"?c`${i?this._now(t):c`${s}${this._mini(t,"bot")}`}${this._tabs()}`:this._layout==="compact"?c`${this._tabs()}${i?this._now(t):c`${this._mini(t,"top")}${s}`}`:c`${i?this._now(t):c`${this._mini(t,"top")}${s}`}${this._tabs()}`;return c`<ha-card class=${this._dragId?"dragging":""} style="--deck-height:${this._height}px">${n}</ha-card>`}};Q.styles=Yt,Q.properties={hass:{attribute:!1},_config:{state:!0},_tab:{state:!0},_player:{state:!0},_queue:{state:!0},_queueErr:{state:!0},_lists:{state:!0},_listsErr:{state:!0},_volLocal:{state:!0},_seekLocal:{state:!0},_favLocal:{state:!0},_dragId:{state:!0},_tick:{state:!0}};customElements.get("mass-deck-card")||customElements.define("mass-deck-card",Q);var at=window;at.customCards=at.customCards??[];at.customCards.some(r=>r.type==="mass-deck-card")||at.customCards.push({type:"mass-deck-card",name:"Mass Deck",description:"Music Assistant player: now playing, queue, playlists and speakers in one card.",preview:!0});})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
lit-html/directives/unsafe-html.js:
lit-html/directives/unsafe-svg.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
