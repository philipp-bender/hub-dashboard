function t(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const s=t=>new r("string"==typeof t?t:t+"",void 0,n),a=(t,...e)=>{const i=1===t.length?t[0]:e.reduce(((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1]),t[0]);return new r(i,t,n)},c=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return s(e)})(t):t
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:u,getOwnPropertySymbols:p,getPrototypeOf:f}=Object,v=globalThis,g=v.trustedTypes,m=g?g.emptyScript:"",y=v.reactiveElementPolyfillSupport,b=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),v.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&d(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const r=n?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=f(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...u(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(c(t))}else void 0!==t&&e.push(c(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=n;const r=o.fromAttribute(e,t.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const r=this.constructor;if(!1===n&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??x)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,y?.({ReactiveElement:$}),(v.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,E=k.trustedTypes,S=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,O="?"+A,P=`<${O}>`,T=document,M=()=>T.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,I=Array.isArray,R="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,L=/>/g,B=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,F=/"/g,U=/^(?:script|style|textarea|title)$/i,V=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),H=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),W=new WeakMap,K=T.createTreeWalker(T,129);function Y(t,e){if(!I(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}class X{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0;const s=t.length-1,a=this.parts,[c,l]=((t,e)=>{const i=t.length-1,n=[];let o,r=2===e?"<svg>":3===e?"<math>":"",s=D;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(s.lastIndex=d,c=s.exec(i),null!==c);)d=s.lastIndex,s===D?"!--"===c[1]?s=j:void 0!==c[1]?s=L:void 0!==c[2]?(U.test(c[2])&&(o=RegExp("</"+c[2],"g")),s=B):void 0!==c[3]&&(s=B):s===B?">"===c[0]?(s=o??D,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,a=c[1],s=void 0===c[3]?B:'"'===c[3]?F:N):s===F||s===N?s=B:s===j||s===L?s=D:(s=B,o=void 0);const h=s===B&&t[e+1].startsWith("/>")?" ":"";r+=s===D?i+P:l>=0?(n.push(a),i.slice(0,l)+C+i.slice(l)+A+h):i+A+(-2===l?e:h)}return[Y(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]})(t,e);if(this.el=X.createElement(c,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=K.nextNode())&&a.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(C)){const e=l[r++],i=n.getAttribute(t).split(A),s=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?tt:"?"===s[1]?et:"@"===s[1]?it:Q}),n.removeAttribute(t)}else t.startsWith(A)&&(a.push({type:6,index:o}),n.removeAttribute(t));if(U.test(n.tagName)){const t=n.textContent.split(A),e=t.length-1;if(e>0){n.textContent=E?E.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],M()),K.nextNode(),a.push({type:2,index:++o});n.append(t[e],M())}}}else if(8===n.nodeType)if(n.data===O)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(A,t+1));)a.push({type:7,index:o}),t+=A.length-1}o++}}static createElement(t,e){const i=T.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,n){if(e===H)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const r=z(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=G(t,o._$AS(t,e.values),o,n)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??T).importNode(e,!0);K.currentNode=n;let o=K.nextNode(),r=0,s=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new J(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new nt(o,this,t)),this._$AV.push(e),a=i[++s]}r!==a?.index&&(o=K.nextNode(),r++)}return K.currentNode=T,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),z(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==H&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>I(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Z(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new X(t)),e}k(t){I(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new J(this.O(M()),this.O(M()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,n){const o=this.strings;let r=!1;if(void 0===o)t=G(this,t,e,0),r=!z(t)||t!==this._$AH&&t!==H,r&&(this._$AH=t);else{const n=t;let s,a;for(t=o[0],s=0;s<o.length-1;s++)a=G(this,n[i+s],e,s),a===H&&(a=this._$AH[s]),r||=!z(a)||a!==this._$AH[s],a===q?t=q:t!==q&&(t+=(a??"")+o[s+1]),this._$AH[s]=a}r&&!n&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class et extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class it extends Q{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??q)===H)return;const i=this._$AH,n=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const ot={I:J},rt=k.litHtmlPolyfillSupport;rt?.(X,J),(k.litHtmlVersions??=[]).push("3.3.3");const st=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let at=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new J(e.insertBefore(M(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};at._$litElement$=!0,at.finalized=!0,st.litElementHydrateSupport?.({LitElement:at});const ct=st.litElementPolyfillSupport;ct?.({LitElement:at}),(st.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lt=t=>(e,i)=>{void 0!==i?i.addInitializer((()=>{customElements.define(t,e)})):customElements.define(t,e)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,dt={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:x},ht=(t=dt,e,i)=>{const{kind:n,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function ut(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}function pt(t){return ut({...t,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ft=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;function vt(t,e){return(i,n,o)=>{const r=e=>e.renderRoot?.querySelector(t)??null;if(e){const{get:t,set:e}="object"==typeof n?i:o??(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return ft(i,n,{get(){let i=t.call(this);return void 0===i&&(i=r(this),(null!==i||this.hasUpdated)&&e.call(this,i)),i}})}return ft(i,n,{get(){return r(this)}})}}const gt=t=>t.substr(0,t.indexOf(".")),mt=["lights","covers"],yt={light:{section:"lights",card:"light"},switch:{section:"lights",card:"switch"},input_boolean:{section:"lights",card:"switch"},fan:{section:"lights",card:"switch"},cover:{section:"covers",card:"cover"}},bt=["damper","door","garage","gate","window"];function _t(t,e=[]){const i=new Map(e.map(((t,e)=>[t,e]))),n=t.filter((t=>i.has(t))).sort(((t,e)=>i.get(t)-i.get(e)));return[...n,...t.filter((t=>!i.has(t)))]}function xt(t,e){return t.area_id?t.area_id:t.device_id?e[t.device_id]?.area_id??void 0:void 0}function wt(t){return!t.hidden&&!t.entity_category}function $t(t,e){const i=gt(t),n=yt[i];if(n&&("cover"!==i||!bt.includes(e?.attributes.device_class??"")))return n}function kt(t){const e=t?.attributes.entity_id;return Array.isArray(e)?e:void 0}function Et(t,e){return e.states.get(t)?.attributes.friendly_name||e.entities[t]?.name||t}function St(t,e){const i=new Map;for(const n of Object.values(t.entities)){if(!wt(n))continue;if(xt(n,t.devices)!==e)continue;const o=$t(n.entity_id,t.states.get(n.entity_id));o&&i.set(n.entity_id,o)}for(const e of[...i.keys()]){const n=kt(t.states.get(e));n?.some((t=>t!==e&&i.has(t)))&&i.delete(e)}return i}function Ct(t,e,i,n={}){const o=t.areas[e];if(!o)return;const r=St(t,e);for(const[e,i]of function(t,e){const i=new Map;for(const n of Object.keys(e.added??{})){if(!t.entities[n])continue;const e=$t(n,t.states.get(n));e&&i.set(n,e)}return i}(t,n))r.has(e)||r.set(e,{...i,added:!0});const s=new Intl.Collator(i,{numeric:!0,sensitivity:"base"}),a=mt.map((e=>{const i=function(t,e,i){const n=[...t].sort(((t,i)=>e.compare(t.sortName,i.sortName)||t.entity.localeCompare(i.entity))),o=_t(n.map((t=>t.entity)),i);return o.map((t=>{const{sortName:e,...i}=n.find((e=>e.entity===t));return i}))}([...r].filter((([,t])=>t.section===e)).map((([e,i])=>{const o=function(t,e){const{size:i,name:n,icon:o}=t.placements?.[e]??{};return{...i?{size:i}:{},...n?{name:n}:{},...o?{icon:o}:{}}}(n,e);return{entity:e,card:i.card,...o,...i.added?{added:!0}:{},sortName:o.name??Et(e,t)}})),s,n.order?.[e]);return{id:e,cards:i,order:i.map((t=>t.entity))}})),c=_t(mt,n.section_order),l=new Set(n.hidden_sections??[]),d=new Set(n.hidden??[]),h=t=>d.has(t.entity),u=c.map((t=>a.find((e=>e.id===t)))).filter((t=>t.cards.length>0)),p=u.filter((t=>!l.has(t.id))),f=p.map((t=>({...t,cards:t.cards.filter((t=>!h(t)))}))).filter((t=>t.cards.length>0)),v=p.flatMap((t=>t.cards.filter(h)));return{areaId:e,name:o.name,icon:o.icon??void 0,temperatureEntity:o.temperature_entity_id??void 0,humidityEntity:o.humidity_entity_id??void 0,sections:f,sectionOrder:c,hiddenSections:u.filter((t=>l.has(t.id))).map((t=>t.id)),hidden:v}}const At=["friendly_name","device_class","entity_id"];const Ot="hd-navigate";function Pt(t,e){t.dispatchEvent(new CustomEvent(Ot,{detail:{areaId:e},bubbles:!0,composed:!0}))}class Tt{constructor(t,e){this._connection=t,this._onChange=e,this._revision=0,this._unsaved=!1,this._saving=!1,this._queue=Promise.resolve()}get config(){return this._shown}get settled(){return this._queue}connect(){this._unsubscribe||(this._unsubscribe=this._connection.subscribe((t=>this._receive(t))),this._unsubscribe.catch((t=>{console.error("Hub Dashboard: cannot load the configuration",t),this._unsubscribe=void 0})))}disconnect(){this._unsubscribe?.then((t=>t())).catch((()=>{})),this._unsubscribe=void 0}update(t){if(!this._shown)return;const e=t(this._shown);e!==this._shown&&(this._show(e),this._unsaved=!0,this._queue=this._queue.then((()=>this._save())))}_receive(t){this._received=t,this._unsaved||this._saving||this._adoptReceived()}_adoptReceived(){!this._received||this._received.revision<this._revision||(this._revision=this._received.revision,this._show(this._received))}async _save(){if(this._unsaved){this._unsaved=!1,this._saving=!0;try{const{revision:t}=await this._connection.save(this._revision,this._shown);this._revision=t}catch(t){return console.warn("Hub Dashboard: the change was not saved, showing the saved configuration again",t),this._unsaved=!1,this._revision=this._received?.revision??this._revision,this._saving=!1,void(this._received&&this._show(this._received))}this._saving=!1,this._unsaved||this._adoptReceived()}}_show(t){t!==this._shown&&(this._shown=t,this._onChange(t))}}const Mt="hd-config-update",zt="hd-edit-mode";function It(t,e){t.dispatchEvent(new CustomEvent(Mt,{detail:e,bubbles:!0,composed:!0}))}function Rt(t,e){t.dispatchEvent(new CustomEvent(zt,{detail:e,bubbles:!0,composed:!0}))}const Dt=a`
  .round-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    background-color: #363640;
    border-radius: 999px;
    color: #ffffff;
    width: 48px;
    height: 48px;
    cursor: pointer;
    border: 0;
  }

  @media (min-width: var(--viewport-md)) {
    .round-button {
      width: 64px;
      height: 64px;
    }
  }

  .round-button:hover {
    background-color: #4a4a57;
  }

  ha-icon {
    color: #ffffff;
    --mdc-icon-size: 24px;
    width: 24px;
    height: 24px;
  }
`,jt=a`
  :root {
    --viewport-sm: 480px;   /* Smartphones */
    --viewport-md: 768px;   /* Tablets */
    --viewport-lg: 1024px;  /* Desktops */
    --viewport-xl: 1280px;  /* Large Desktops */
  }
`;const Lt={de:{state:{on:"An",off:"Aus",unavailable:"Nicht verfügbar"},layout:{default_title:"Dashboard",menu:"Menü",close:"Schließen"},card:{light:{brightness:"Helligkeit",color_temp:"Farbtemperatur"},cover:{position:"Position",tilt_position:"Lamellen",open:"Offen",closed:"Geschlossen - {position}%"}},chip:{lights:{name:"Licht",title:"Eingeschaltete Lichter",count_one:"1 Licht an",count_other:"{count} Lichter an",none:"Keine Lichter an",all_off:"Alle aus"},openings:{name:"Offen",title:"Offene Fenster und Türen",count_one:"1 offen",count_other:"{count} offen",none:"Alles zu"},climate:{name:"Klima",title:"Klima",heating_one:"1 heizt",heating_other:"{count} heizen",none:"Keine Temperatur"},covers:{name:"Rollos",title:"Offene Rollos",count:"{open} von {total} offen",none:"Alle Rollos zu"}},navigation:{other_rooms:"Weitere Räume",lights_none:"Keine Lichter an"},room_view:{section:{lights:"Licht & Schalter",covers:"Rollos"},temperature:"Temperatur",humidity:"Luftfeuchte",no_rooms:"Es gibt noch keine Räume. Lege in Home Assistant Bereiche an.",empty:"In diesem Raum gibt es nichts anzuzeigen."},edit:{title:"Bearbeiten",edit:"Bearbeiten",done:"Fertig",hide:"Ausblenden",unhide:"Einblenden",hidden_title:"Ausgeblendet",hidden_count_one:"1 ausgeblendet",hidden_count_other:"{count} ausgeblendet",move_left:"Nach links",move_right:"Nach rechts",hide_section:"Section ausblenden",reset_order:"Standard-Reihenfolge",next_size:"Größe ändern",card_settings:"Card-Einstellungen",card_settings_scope:"Gilt nur für diese Seite.",name:"Name",icon:"Icon",icon_hint:"Ein MDI-Icon, z. B. mdi:lamp. Leer lassen für das Standard-Icon.",size:"Größe",reset_card:"Zurücksetzen",apply:"Übernehmen",optional:"Optional",more_info:"Mehr Informationen",clear:"Leeren",add:"Hinzufügen",add_title:"Entität hinzufügen",add_none:"Nichts gefunden.",search:"Suchen",no_room:"Ohne Raum",remove:"Entfernen"}},en:{state:{on:"On",off:"Off",unavailable:"Unavailable"},layout:{default_title:"Dashboard",menu:"Menu",close:"Close"},card:{light:{brightness:"Brightness",color_temp:"Color temperature"},cover:{position:"Position",tilt_position:"Tilt position",open:"Open",closed:"Closed - {position}%"}},chip:{lights:{name:"Lights",title:"Lights on",count_one:"1 light on",count_other:"{count} lights on",none:"No lights on",all_off:"All off"},openings:{name:"Open",title:"Open windows and doors",count_one:"1 open",count_other:"{count} open",none:"All closed"},climate:{name:"Climate",title:"Climate",heating_one:"1 heating",heating_other:"{count} heating",none:"No temperature"},covers:{name:"Covers",title:"Open covers",count:"{open} of {total} open",none:"All covers closed"}},navigation:{other_rooms:"Other rooms",lights_none:"No lights on"},room_view:{section:{lights:"Lights & switches",covers:"Shades"},temperature:"Temperature",humidity:"Humidity",no_rooms:"There are no rooms yet. Create areas in Home Assistant.",empty:"There is nothing to show in this room."},edit:{title:"Editing",edit:"Edit",done:"Done",hide:"Hide",unhide:"Show again",hidden_title:"Hidden",hidden_count_one:"1 hidden",hidden_count_other:"{count} hidden",move_left:"Move left",move_right:"Move right",hide_section:"Hide section",reset_order:"Default order",next_size:"Change size",card_settings:"Card settings",card_settings_scope:"Applies to this page only.",name:"Name",icon:"Icon",icon_hint:"An MDI icon, such as mdi:lamp. Leave empty for the default icon.",size:"Size",reset_card:"Reset",apply:"Apply",optional:"Optional",more_info:"More information",clear:"Clear",add:"Add",add_title:"Add entity",add_none:"Nothing found.",search:"Search",no_room:"No room",remove:"Remove"}}},Bt="en";function Nt(t,e){let i=t;for(const t of e.split(".")){if("object"!=typeof i)return;i=i[t]}return"string"==typeof i?i:void 0}function Ft(t){return function(t){const e=[t,t?.split("-")[0],Bt].filter((t=>!!t));return(t,i)=>{let n=t;for(const i of e){const e=Nt(Lt[i],t);if(void 0!==e){n=e;break}}return i?n.replace(/\{(\w+)\}/g,((t,e)=>e in i?String(i[e]):t)):n}}(t?.locale?.language)}let Ut=class extends at{constructor(){super(...arguments),this.title="",this.dialog=null}firstUpdated(){this.dialog=this.renderRoot.querySelector("dialog"),this.dialog?.addEventListener("close",(()=>{this.dispatchEvent(new CustomEvent("modal-closed"))}))}showModal(){this.dialog?.showModal(),this.dispatchEvent(new CustomEvent("modal-opened"))}hideModal(){this.dialog?.close()}render(){const t=Ft(this.hass);return V`
      <dialog>
        <div class="modal__inner">
          ${this.title?V`<h2 class="modal__title">${this.title}</h2>`:null}
          <div class="modal__content">
            <slot></slot>
          </div>
          <div class="modal__actions">
            <div class="modal__left">
              <button class="round-button" @click=${this.hideModal} aria-label="${t("layout.close")}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
            <div class="modal__pagination">
              <slot name="pagination"></slot>
            </div>
            <div class="modal__right">
              <slot name="actions"></slot>
            </div>
          </div>
        </div>
      </dialog>
    `}static get styles(){return[Dt,a`
        dialog::backdrop {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(30px);
        }
        dialog {
          border: none;
          border-radius: 1.5rem;
          padding: 0;
          width: 100%;
          height: 100%;
          margin: 16px;
          background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
          color: white;
          position: relative;
          /* Only the content scrolls; the title and the buttons stay in place. */
          overflow: hidden;
        }

        @media (min-width: var(--viewport-md)) {
          dialog {
            margin: 20px;
          }
        }

        .modal__inner {
          display: flex;
          height: calc(100% - 64px - 16px);
          flex-direction: column;
          align-items: center;
          padding: 16px;
          padding-bottom: 64px;
        }

        @media (min-width: var(--viewport-md)) {
          .modal__inner {
            height: calc(100% - 84px - 20px);
            margin: 20px;
          }
        }

        .modal__title {
          font-size: 1.5rem;
          width: 100%;
          margin: 0;
          margin-bottom: 20px;
        }
        .modal__content {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        /* The scrolling area can take the focus, to scroll by keyboard; it needs no ring for that. */
        .modal__content:focus {
          outline: none;
        }
        .modal__actions {
          position: absolute;
          display: inline-flex;
          justify-content: space-between;
          bottom: 16px;
          left: 16px;
          right: 16px;
        }

        @media (min-width: var(--viewport-md)) {
          .modal__actions {
            bottom: 20px;
            left: 20px;
            right: 20px;
          }
        }

        .modal__left,
        .modal__right,
        .modal__pagination {
          width: 33%;
          display: flex;
          align-items: center;
        }
        .modal__right {
          justify-content: flex-end;
        }
        .modal__pagination {
          justify-content: center;
        }
        ::slotted([slot="actions"]) {
          display: flex;
          gap: 0.5rem;
        }
      `]}};t([ut({type:String})],Ut.prototype,"title",void 0),t([ut({attribute:!1})],Ut.prototype,"hass",void 0),t([pt()],Ut.prototype,"dialog",void 0),Ut=t([lt("hd-modal")],Ut);let Vt=class extends at{constructor(){super(),this.heading="",this.leftShadow=!1,this.rightShadow=!1,this.addEventListener(Ot,(()=>this._modal?.hideModal()))}firstUpdated(){this.scrollContainer.addEventListener("scroll",(()=>this.handleScroll())),this._resizeObserver=new ResizeObserver((()=>this.handleResize())),this._resizeObserver.observe(this),this.handleResize()}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}openNavigation(){this._modal?.showModal?.()}handleResize(){const t=this.layoutEl?.getBoundingClientRect()?.x??0;this.scrollContainer?.style.setProperty("--sidebar-width",`${t}px`),this.handleScroll()}handleScroll(){const t=this.scrollContainer;if(!t)return;const e=t.scrollLeft,i=t.scrollWidth-t.clientWidth;this.leftShadow=e>0,this.rightShadow=e<i}render(){const t=Ft(this.hass);return V`
      <div class="hd-layout">
        <aside class="sidebar">
          <nav class="nav nav--main">
            <button class="round-button" @click="${this.openNavigation}" aria-label="${t("layout.menu")}">
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>

            <div class="quick-navigation"><slot name="quick-navigation"></slot></div>
          </nav>
          <nav class="nav">
            <slot name="sidebar-bottom"></slot>
          </nav>
        </aside>

        <div class="body">
          <div class="edit-bar"><slot name="edit-bar"></slot></div>
          <header>
            <div>${this.heading||t("layout.default_title")}</div>
            <slot name="header"></slot>
          </header>

          <main>
            <div
              class="scroll ${this.leftShadow?"scroll__left-shadow":""} ${this.rightShadow?"scroll__right-shadow":""}"
            >
              <div class="inner">
                <slot @slotchange="${this.handleScroll}"></slot>
              </div>
            </div>
          </main>

          <footer><slot name="chips"></slot></footer>
        </div>
      </div>

      <hd-modal id="navigationModal" .hass=${this.hass} title="${t("layout.menu")}">
        <slot name="navigation"></slot>
      </hd-modal>
    `}static get styles(){return[Dt,jt,a`
        :host {
          display: block;
          height: 100%;
        }

        .hd-layout {
          display: flex;
          height: 100%;
          background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
          color: white;
          font-family: sans-serif;
        }

        .sidebar {
          width: 80px;
          display: flex;
          flex: none;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 0;
          overflow: hidden;
        }

        @media (min-width: var(--viewport-md)) {
          .sidebar {
            width: 104px;
          }
        }

        .nav {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        .nav--main {
          flex: 1;
          min-height: 0;
        }

        /* The Schnellnavigation scrolls below the menu button, which stays in place. */
        .quick-navigation {
          flex: 1;
          min-height: 0;
          width: 100%;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .edit-bar {
          position: fixed;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
        }

        .body {
          flex: 1;
          display: flex;
          flex-direction: column;
          height: 100%;
          width: calc(100% - 104px);
          overflow: hidden;
        }

        .scroll {
          position: relative;
          display: flex;
          overflow: auto;
          height: 100%;
          padding-right: 40px;
        }

        .scroll__left-shadow::before {
          content: "";
          position: fixed;
          left: calc(var(--sidebar-width) + 80px);
          top: 0;
          height: calc(100% - 104px);
          width: 150px;
          z-index: 2;
          box-shadow: inset 40px 0 40px -7px #0a090d;
          pointer-events: none;
        }

        .scroll__right-shadow::after {
          content: "";
          position: fixed;
          right: 0;
          top: 0;
          height: calc(100% - 104px);
          width: 150px;
          z-index: 2;
          box-shadow: inset -40px 0 40px -7px #201f25;
          pointer-events: none;
        }

        .inner {
          display: flex;
          gap: 40px;
        }

        header {
          padding: 20px 20px 0 0;
          font-size: 1.5rem;
          font-weight: bold;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        main {
          flex: 1;
          overflow: auto;
        }

        footer {
          height: 64px;
          width: 100%;
          padding: 20px 20px 20px 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 20px;
        }

        @media (min-width: var(--viewport-md)) {
          .scroll__left-shadow::before {
            left: calc(var(--sidebar-width) + 104px);
          }
        }
      `]}};t([ut({attribute:!1})],Vt.prototype,"hass",void 0),t([ut({type:String})],Vt.prototype,"heading",void 0),t([pt()],Vt.prototype,"leftShadow",void 0),t([pt()],Vt.prototype,"rightShadow",void 0),t([vt("#navigationModal")],Vt.prototype,"_modal",void 0),t([vt(".scroll")],Vt.prototype,"scrollContainer",void 0),t([vt(".hd-layout")],Vt.prototype,"layoutEl",void 0),Vt=t([lt("hd-layout")],Vt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ht=1,qt=2,Wt=3,Kt=4,Yt=t=>(...e)=>({_$litDirective$:t,values:e});let Xt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Gt}=ot,Zt=()=>document.createComment(""),Jt=(t,e,i)=>{const n=t._$AA.parentNode,o=void 0===e?t._$AB:e._$AA;if(void 0===i){const e=n.insertBefore(Zt(),o),r=n.insertBefore(Zt(),o);i=new Gt(e,r,t,t.options)}else{const e=i._$AB.nextSibling,r=i._$AM,s=r!==t;if(s){let e;i._$AQ?.(t),i._$AM=t,void 0!==i._$AP&&(e=t._$AU)!==r._$AU&&i._$AP(e)}if(e!==o||s){let t=i._$AA;for(;t!==e;){const e=t.nextSibling;n.insertBefore(t,o),t=e}}}return i},Qt=(t,e,i=t)=>(t._$AI(e,i),t),te={},ee=(t,e=te)=>t._$AH=e,ie=t=>{t._$AR(),t._$AA.remove()},ne=(t,e,i)=>{const n=new Map;for(let o=e;o<=i;o++)n.set(t[o],o);return n},oe=Yt(class extends Xt{constructor(t){if(super(t),t.type!==qt)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let n;void 0===i?i=e:void 0!==e&&(n=e);const o=[],r=[];let s=0;for(const e of t)o[s]=n?n(e,s):s,r[s]=i(e,s),s++;return{values:r,keys:o}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,n]){const o=(t=>t._$AH)(t),{values:r,keys:s}=this.dt(e,i,n);if(!Array.isArray(o))return this.ut=s,r;const a=this.ut??=[],c=[];let l,d,h=0,u=o.length-1,p=0,f=r.length-1;for(;h<=u&&p<=f;)if(null===o[h])h++;else if(null===o[u])u--;else if(a[h]===s[p])c[p]=Qt(o[h],r[p]),h++,p++;else if(a[u]===s[f])c[f]=Qt(o[u],r[f]),u--,f--;else if(a[h]===s[f])c[f]=Qt(o[h],r[f]),Jt(t,c[f+1],o[h]),h++,f--;else if(a[u]===s[p])c[p]=Qt(o[u],r[p]),Jt(t,o[h],o[u]),u--,p++;else if(void 0===l&&(l=ne(s,p,f),d=ne(a,h,u)),l.has(a[h]))if(l.has(a[u])){const e=d.get(s[p]),i=void 0!==e?o[e]:null;if(null===i){const e=Jt(t,o[h]);Qt(e,r[p]),c[p]=e}else c[p]=Qt(i,r[p]),Jt(t,o[h],i),o[e]=null;p++}else ie(o[u]),u--;else ie(o[h]),h++;for(;p<=f;){const e=Jt(t,c[f+1]);Qt(e,r[p]),c[p++]=e}for(;h<=u;){const t=o[h++];null!==t&&ie(t)}return this.ut=s,ee(t,c),H}}),re="important",se=" !"+re,ae=Yt(class extends Xt{constructor(t){if(super(t),t.type!==Ht||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce(((e,i)=>{const n=t[i];return null==n?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`}),"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const n=e[t];if(null!=n){this.ft.add(t);const e="string"==typeof n&&n.endsWith(se);t.includes("-")||e?i.setProperty(t,e?n.slice(0,-11):n,e?re:""):i[t]=n}}return H}}),ce=(t,e)=>t.length===e.length&&t.every(((t,i)=>Object.is(t,e[i]))),le=(t,e)=>{if(!t||!e)return t===e;const i=Object.keys(t);return i.length===Object.keys(e).length&&i.every((i=>t[i]===e[i]))},de=(t,e)=>t&&Object.prototype.hasOwnProperty.call(t,e)?t[e]:void 0,he=t=>(...e)=>{try{t(...e)}catch(t){setTimeout((()=>{throw t}))}},ue=(t,e,i)=>{let n,o=!1;return t((t=>{const r=e(t);o&&Object.is(r,n)||(o=!0,n=r,i(r))}))},pe="entityStatesHub",fe="states";
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ve(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class ge extends Event{constructor(t,e,i,n){super("context-request",{bubbles:!0,composed:!0}),ve(this,"context",void 0),ve(this,"contextTarget",void 0),ve(this,"callback",void 0),ve(this,"subscribe",void 0),this.context=t,this.contextTarget=e,this.callback=i,this.subscribe=n}}const me=(t,e,i)=>{let n,o=!0;return t.dispatchEvent(new ge(e,t,((t,e)=>{o?(n&&n!==e&&n(),n=e,i(t)):e?.()}),!0)),()=>{o=!1,n?.(),n=void 0}},ye=Object.freeze({replace:!0,changed:new Map}),be=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),_e=new WeakMap,xe=(t,e)=>{let i=_e.get(t);i||(i=new WeakMap,_e.set(t,i));let n=i.get(e);return n||(n=((t,e)=>{const i=new Map;for(const n of Object.keys(e)){const o=be(t,n)?t[n]:void 0;o!==e[n]&&i.set(n,o)}for(const n of Object.keys(t))be(e,n)||i.set(n,t[n]);return i})(t,e),i.set(e,n)),n},we=t=>{const e=t;return"boolean"==typeof e?.ready&&"function"==typeof e.get&&"function"==typeof e.subscribe&&"function"==typeof e.subscribeEntities&&"function"==typeof e.states?.values},$e=t=>{const e=((t,e)=>{let i={found:!1};return t.dispatchEvent(new ge(e,t,(t=>{i={found:!0,value:t}}),!1)),i})(t,pe);return e.found&&(void 0===e.value||null===e.value||we(e.value))},ke=(t,e,i)=>{let n,o=0;const r=me(t,pe,(t=>{const r=++o;if(n?.(),n=void 0,!we(t))return void i();const s=e(t);r===o?n=s:s()}));return()=>{o++,n?.(),n=void 0,r()}},Ee=(t,e,i)=>((t,e,i)=>ke(t,(t=>{let n=!0;const o=e=>t.get(e),r=()=>{n&&i(t.ready?o:null)},s=[t.subscribeEntities(e,r)];if(!t.ready&&0===e.length){const e=t.subscribe((()=>{t.ready&&(e(),r())}));s.push(e)}return r(),()=>{n=!1,s.forEach((t=>t()))}}),(()=>i(null))))(t,[e],(t=>i(t?t(e):null)));function Se(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function Ce(t){return t&&"u">typeof Symbol&&t.constructor===Symbol?"symbol":typeof t}let Ae;const Oe=(t,e)=>{let i=!1;const n=me(t,fe,(t=>{i=!0,e(t??null)}));return i||e(null),n};var Pe,Te;Pe=Symbol.iterator,Te=function(t,e){if("object"!==Ce(t)||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var n=i.call(t,e);if("object"!==Ce(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(Pe,"string"),Ae="symbol"===Ce(Te)?Te:String(Te);let Me=Ae;class ze{get size(){return this._size??=Object.keys(this._states).length,this._size}get(t){return de(this._states,t)}has(t){return Object.prototype.hasOwnProperty.call(this._states,t)}keys(){return Object.keys(this._states).values()}values(){return Object.values(this._states).values()}entries(){return Object.entries(this._states).values()}forEach(t,e){for(const[i,n]of Object.entries(this._states))t.call(e,n,i,this)}[Me](){return this.entries()}constructor(t){Se(this,"_states",void 0),Se(this,"_size",void 0),this._states=t}}const Ie=(t,{callback:e})=>{const i=he(e);if($e(t))return((t,e)=>ke(t,(t=>{let i=!0;const n=n=>{i&&e(t.ready?t.states:null,n)},o=t.subscribe(((t,e)=>n(e)));return n(ye),()=>{i=!1,o()}}),(()=>e(null,ye))))(t,i);let n=null;return ue((e=>Oe(t,e)),(t=>t),(t=>{const e=n&&t?((t,e)=>{let i;return{replace:!1,get changed(){return i??=xe(t,e),i}}})(n,t):ye;n=t,i((t=>t?new ze(t):null)(t),e)}))},Re=(t,{filter:e,callback:i})=>{const n=he(i);let o=!1,r=!1,s=null;return Ie(t,{callback:(t,i)=>{let a=null;if(t){const n=r;r=!1,a=((t,e,i,n)=>{if(!t||!i){const i={};for(const[t,o]of e)n(t,o)&&(i[t]=o);return t&&le(t,i)?t:i}let o;for(const r of i){const i=e.get(r),s=void 0!==i&&n(r,i)?i:void 0;de(o??t,r)!==s&&(o??={...t},void 0===s?delete o[r]:o[r]=s)}return o??t})(s,t,i.replace||!n?void 0:i.changed.keys(),e),r=!0}o&&a===s||(o=!0,s=a&&{...a},n(a))}})};function De(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class je{setKey(t){this._isSameKey(t)||(this._key=t,this._connected&&this._subscribe())}connect(){this._connected||(this._connected=!0,this._subscribe())}disconnect(){this._connected=!1,this._generation++,this._unsubscribe?.(),this._unsubscribe=void 0}_subscribe(){this._unsubscribe?.(),this._unsubscribe=void 0;const t=++this._generation,e=this._key;if(void 0===e)return void(void 0===this._value||this._options.keepValueWithoutKey||this._set(void 0));const i=this._options.subscribe(this._host,e,(e=>{t===this._generation&&this._set(e)}));t===this._generation?this._unsubscribe=i:i()}_isSameKey(t){return void 0===t||void 0===this._key?t===this._key:(this._options.sameKey??Object.is)(t,this._key)}_set(t){void 0!==t&&void 0!==this._value&&this._options.sameValue?.(this._value,t)||(this._value=t,this._callback(t))}constructor(t,e,i){De(this,"_host",void 0),De(this,"_options",void 0),De(this,"_callback",void 0),De(this,"_connected",void 0),De(this,"_key",void 0),De(this,"_value",void 0),De(this,"_unsubscribe",void 0),De(this,"_generation",void 0),this._host=t,this._options=e,this._callback=i,this._connected=!1,this._generation=0}}function Le(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class Be{hostConnected(){this._subscription.setKey(this._options.key()),this._subscription.connect()}hostUpdate(){this._subscription.setKey(this._options.key())}hostDisconnected(){this._subscription.disconnect()}constructor(t,e){Le(this,"_options",void 0),Le(this,"_subscription",void 0),this._options=e,this._subscription=new je(t,e,e.assign),t.addController(this)}}const Ne=t=>(e,i)=>{const n=(e,i,n)=>{let o;return new Be(e,{...t,key:()=>t.key(e),assign:r=>{const s=o;o=r,n(r),t.afterAssign?.(e,i,r,s)}})};if("object"!=typeof i)e.constructor.addInitializer((t=>{n(t,i,(e=>{t[i]=e}))}));else{const t=i;t.addInitializer((function(){const e=this;n(e,t.name,(i=>t.access.set(e,i)))}))}},Fe=t=>Ne({key:e=>((t,e)=>{const i=((t,e)=>{let i=t;for(const t of e){if(null==i)return;i=i[t]}return i})(t,e);return"string"==typeof i?i:void 0})(e,t.entityIdPath),subscribe:(t,e,i)=>((t,{entityId:e,callback:i})=>{const n=he(i);return $e(t)?ue((i=>Ee(t,e,i)),(t=>t),n):ue((e=>Oe(t,e)),(t=>t?de(t,e):null),n)})(t,{entityId:e,callback:i})}),Ue=(t={})=>{const e=new WeakMap;return Ne({key:()=>!0,subscribe:(t,i,n)=>Ie(t,{callback:(i,o)=>{e.set(t,o);try{n(i)}finally{e.delete(t)}}}),afterAssign:(i,n,o,r)=>{const s=e.get(i)??ye;(t.shouldUpdate?.(o??null,s)??1)&&i.requestUpdate(n,r,{hasChanged:()=>!0})}})};function Ve(t){return Object.fromEntries(Object.entries(t).filter((([,t])=>!(void 0===t||Array.isArray(t)&&0===t.length||function(t){return"object"==typeof t&&null!==t&&!Array.isArray(t)}(t)&&!Object.keys(t).length))))}function He(t,e,i){const n={...t.room_views,[e]:Ve(i)};return Object.keys(n[e]).length||delete n[e],Ve({...t,room_views:n})}function qe(t,e){return t?.room_views?.[e]??{}}function We(t,e){return i=>{const n=qe(i,t);return n.hidden?.includes(e)?i:He(i,t,{...n,hidden:[...n.hidden??[],e]})}}function Ke(t,e){return i=>{const n=qe(i,t);return n.hidden?.includes(e)?He(i,t,{...n,hidden:n.hidden.filter((t=>t!==e))}):i}}function Ye(t,e,i){return n=>ti(t,i)(Ke(t,e)(n))}function Xe(t,e,i){return n=>{const o=Ye(t,e,i)(n),r=qe(o,t);return r.added?.[e]===i?o:He(o,t,{...r,added:{...r.added,[e]:i}})}}function Ge(t,e){return i=>{const n=qe(i,t);if(!n.added||!(e in n.added))return i;const{[e]:o,...r}=n.added;return He(i,t,{...n,added:r})}}function Ze(t,e,i){const n=t.indexOf(e),o=t.indexOf(i);if(n<0||o<0||n===o)return t;const r=t.filter((t=>t!==e));return r.splice(o,0,e),r}function Je(t,e=[]){return[...t,...e.filter((e=>!t.includes(e)))]}function Qe(t){return!!t.section_order?.length||Object.values(t.order??{}).some((t=>t.length>0))}function ti(t,e){return i=>{const n=qe(i,t);return n.hidden_sections?.includes(e)?He(i,t,{...n,hidden_sections:n.hidden_sections.filter((t=>t!==e))}):i}}const ei=["1x1","2x1","2x2"],ii="2x2";function ni(t=ii){const[e,i]=t.split("x").map(Number);return{columns:e,rows:i}}function oi(t=ii){return ei[(ei.indexOf(t)+1)%ei.length]}function ri(t){const e=t.name?.trim(),i=t.icon?.trim();return Ve({size:t.size&&t.size!==ii?t.size:void 0,name:e||void 0,icon:i||void 0})}function si(t,e,i){return n=>{const o=qe(n,t),r=ri(i),s=o.placements?.[e]??{};if(JSON.stringify(r)===JSON.stringify(ri(s)))return n;const a={...o.placements,[e]:r};return Object.keys(r).length||delete a[e],He(n,t,{...o,placements:a})}}function ai(t,e){return Ve({...t,chips:Ve(e)})}function ci(t){return!!t?.chips?.order?.length}const li="unavailable",di=[li,"unknown","off"];function hi(t){const e=gt(t.entity_id),i=t.state;if(["button","input_button","scene"].includes(e))return i!==li;if(di.includes(i))return!1;switch(e){case"cover":case"valve":return!["closed","closing"].includes(i);case"device_tracker":case"person":return"not_home"!==i;case"media_player":return"standby"!==i;case"vacuum":return!["idle","docked","paused"].includes(i);case"plant":return"problem"===i;default:return!0}}function ui(t){return t.state!==li}const pi=["lights","openings","climate","covers"],fi=["door","window","opening","garage_door"];function vi(t){const e=new Set(t.map((t=>t.entity_id)));return t.filter((t=>{const i=t.attributes.entity_id;return!Array.isArray(i)||!i.some((i=>i!==t.entity_id&&e.has(i)))}))}function gi(t,e){return t.filter((t=>gt(t.entity_id)===e))}const mi=t=>({entity:t.entity_id});function yi(t){const e=vi(gi(t,"light"));if(!e.length)return;const i=e.filter((t=>"on"===t.state));return{id:"lights",count:i.length,reports:i.length>0,entities:i.map(mi)}}function bi(t){const e=vi(gi(t,"binary_sensor").filter((t=>fi.includes(t.attributes.device_class??""))));if(!e.length)return;const i=e.filter((t=>"on"===t.state));return{id:"openings",count:i.length,reports:i.length>0,entities:i.map(mi)}}function _i(t,e){if(!t)return;const i=e?t.attributes[e]:t.state;if(null==i||""===i)return;const n=Number(i);return Number.isFinite(n)?n:void 0}function xi(t,e){const i=vi(gi(e,"climate")),n=function(t,e){const i=Object.values(t.areas).map((e=>({area:e,stateObj:t.states.get(e.temperature_entity_id??"")}))).filter((({stateObj:t})=>void 0!==_i(t)));if(i.length){const t=i[0].stateObj.attributes.unit_of_measurement??"",e=i.filter((({stateObj:e})=>(e.attributes.unit_of_measurement??"")===t));return{entities:e.map((({area:t,stateObj:e})=>({entity:e.entity_id,label:t.name}))),values:e.map((({stateObj:t})=>_i(t))),unit:t}}const n=e.filter((t=>void 0!==_i(t,"current_temperature")));return{entities:n.map(mi),values:n.map((t=>_i(t,"current_temperature"))),unit:""}}(t,i);if(!i.length&&!n.values.length)return;const o=i.filter((t=>"heating"===t.attributes.hvac_action));return{id:"climate",heating:o.length,...n.values.length?{temperatures:{min:Math.min(...n.values),max:Math.max(...n.values),unit:n.unit}}:{},reports:!0,entities:o.length?o.map(mi):n.entities}}function wi(t){const e=vi(gi(t,"cover").filter((t=>"cover"===$t(t.entity_id,t)?.card)));if(!e.length)return;const i=e.filter((t=>hi(t)));return{id:"covers",open:i.length,total:e.length,reports:i.length>0,entities:i.map(mi)}}function $i(t,e={}){const i=function(t){return[...t.states.values()].filter((e=>{const i=t.entities[e.entity_id];return!i||wt(i)}))}(t),n={lights:yi(i),openings:bi(i),climate:xi(t,i),covers:wi(i)},o=function(t=[]){const e=t.filter((t=>pi.includes(t)));return[...new Set([...e,...pi])]}(e.order),r=o.map((t=>n[t])).filter((t=>!!t)),s=new Set(e.hidden??[]);return{shown:r.filter((t=>!s.has(t.id))),hidden:r.filter((t=>s.has(t.id))),order:o}}const ki=["light","binary_sensor","climate","cover","sensor"];let Ei=class extends at{constructor(){super(...arguments),this.label="",this.subline="",this.text="",this.active=!1,this.unavailable=!1,this.icon="emoji_objects",this.chevron=!1,this.locked=!1,this.editMode=!1}handleClick(t){this.actionRef&&this.actionRef.contains(t.target)||this.baseActionCardRef&&this.labelRef&&this.dispatchEvent(new CustomEvent("click",{detail:t}))}render(){return V`
      <div
        class="base-action-card
          ${this.active&&!this.editMode?"base-action-card--active":""}
          ${this.chevron?"base-action-card--chevron":""}
          ${this.editMode?"base-action-card--edit-mode":""}
          ${this.unavailable&&!this.editMode?"base-action-card--unavailable":""}"
        title=${this.label}
        @click=${this.handleClick}
      >
        ${this.locked?V`<div class="base-action-card__locked"><ha-icon icon="mdi:lock"></ha-icon></div>`:null}

        <div class="base-action-card__inner">
          <div class="base-action-card__content">
            <slot name="overlay"></slot>
            <slot name="icon">
              ${this.icon?V`<ha-icon class="base-action-card__icon" .icon=${this.icon}></ha-icon>`:null}
            </slot>
            <div class="base-action-card__labels">
              <h3 class="base-action-card__headline">${this.label}</h3>
              <span class="base-action-card__subline">${this.subline}</span>
              ${this.text?V`<span class="base-action-card__text text-size-sm">${this.text}</span>`:null}
            </div>
            <slot name="media"></slot>
            ${this.editMode?null:V`
                  <div class="base-action-card__actions">
                    <slot name="action"></slot>
                  </div>
                `}
          </div>
          ${this.chevron||this.editMode?V`
                <svg class="base-action-card__chevron" viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8,0 C8.55228475,0 9,0.44771525 9,1 L9,8 C9,8.55228475 8.55228475,9 8,9 L1,9 C0.44771525,9 0,8.55228475 0,8 C0,7.44771525 0.44771525,7 1,7 L7,7 L7,1 C7,0.487164161 7.38604019,0.0644928393 7.88337887,0.00672773133 L8,0 Z"
                    fill="currentColor"
                    fill-rule="nonzero"
                  ></path>
                </svg>
              `:null}
        </div>
      </div>
    `}};Ei.styles=a`
    .base-action-card {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: var(--base-action-card-background, #363640);
      color: var(--base-action-card-color, #fff);
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      container-type: size;
    }

    .base-action-card.base-action-card--active {
      background-color: var(--base-action-card-active-background, #ffd300);
      color: var(--base-action-card-active-color, #17161c);
    }

    .base-action-card--active .base-action-card__subline,
    .base-action-card--active .base-action-card__text {
      color: var(--base-action-card-active-color, #23232a);
    }
    .base-action-card--unavailable {
      opacity: 0.4;
      pointer-events: none;
    }
    .base-action-card--chevron {
      border-radius: 24px 24px 0 24px;
    }
    .base-action-card--edit-mode .base-action-card__headline,
    .base-action-card--edit-mode .base-action-card__icon,
    .base-action-card--edit-mode .base-action-card__text,
    .base-action-card--edit-mode .base-action-card__subline {
      color: #444;
    }
    .base-action-card--edit-mode .base-action-card__actions {
      display: none;
    }
    .base-action-card__inner {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      padding: 12px;
      z-index: 1;
    }
    .base-action-card__content {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 0;
      z-index: 1;
    }
    .base-action-card__labels {
      z-index: 3;
    }
    .base-action-card__icon {
      width: 48px;
      height: 48px;
      font-size: 2rem;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .base-action-card__headline {
      font-size: 1rem;
      line-height: 1rem;
      margin-top: 0;
      word-break: break-all;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      margin-block-start: 0;
      margin-block-end: 0;
    }
    .base-action-card__subline {
      font-size: 0.875rem;
      opacity: 0.7;
    }
    .base-action-card__text {
      color: #888;
      font-size: 0.875rem;
      display: block;
    }
    .base-action-card__actions {
      margin-top: 8px;
      display: block;
    }
    .base-action-card__locked {
      position: absolute;
      top: 20px;
      left: 20px;
    }
    .base-action-card__chevron {
      position: absolute;
      right: 8px;
      bottom: 8px;
      left: auto;
      width: 9px;
      height: 9px;
    }

    /* Low cards (2×1): icon beside the labels. */
    @container (max-height: 120px) {
      .base-action-card__inner {
        align-items: flex-start;
        padding: 8px 12px;
      }
      .base-action-card__content {
        flex-direction: row;
        gap: 8px;
        text-align: left;
      }
      .base-action-card__icon {
        flex: none;
        width: 32px;
        height: 32px;
        --mdc-icon-size: 28px;
      }
      .base-action-card__headline {
        -webkit-line-clamp: 1;
        line-clamp: 1;
      }
      .base-action-card__actions {
        display: none;
      }
    }

    /* Small cards (1×1): the icon only; the name stays in the title. */
    @container (max-width: 120px) and (max-height: 120px) {
      .base-action-card__inner {
        align-items: center;
        padding: 0;
      }
      .base-action-card__labels {
        display: none;
      }
    }
  `,t([ut({type:String})],Ei.prototype,"label",void 0),t([ut({type:String})],Ei.prototype,"subline",void 0),t([ut({type:String})],Ei.prototype,"text",void 0),t([ut({type:Boolean})],Ei.prototype,"active",void 0),t([ut({type:Boolean})],Ei.prototype,"unavailable",void 0),t([ut({type:String})],Ei.prototype,"icon",void 0),t([ut({type:Boolean})],Ei.prototype,"chevron",void 0),t([ut({type:Boolean})],Ei.prototype,"locked",void 0),t([ut({type:Boolean})],Ei.prototype,"editMode",void 0),t([vt(".base-action-card")],Ei.prototype,"baseActionCardRef",void 0),t([vt(".base-action-card__actions")],Ei.prototype,"actionRef",void 0),t([vt(".base-action-card__headline")],Ei.prototype,"labelRef",void 0),Ei=t([lt("hd-base-action-card")],Ei);let Si=class extends at{constructor(){super(...arguments),this.label="",this.subline="",this.icon="",this.chevron=!1,this.wide=!1}render(){return V`
      <button class="hd-base-button-card">
        <div class="hd-base-button-card__icon">
          <ha-icon .icon="${this.icon}"></ha-icon>
        </div>
        <div class="hd-base-button-card__inner">
          <slot>
            <div class="text-size-base">${this.label}</div>
            ${this.subline?V`<div class="hd-base-button-card__subline text-size-sm">${this.subline}</div>`:""}
          </slot>
        </div>
        ${this.chevron?V`
              <div class="button-card__chevron">
                <ha-icon icon="mdi:chevron-right"></ha-icon>
              </div>
            `:""}
        <md-ripple></md-ripple>
      </button>
    `}};Si.styles=a`
    :host([wide]) {
      display: block;
    }
    :host([wide]) .hd-base-button-card {
      width: 100%;
      text-align: left;
    }
    .hd-base-button-card {
      position: relative;
      display: inline-flex;
      align-items: center;
      background-color: #363640;
      gap: 12px;
      border-radius: 999px;
      border: 0;
      padding: 8px 32px 8px 8px;
      color: #ffffff;
      cursor: pointer;
    }
    .hd-base-button-card__icon {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      color: #17161c;
      border-radius: 999px;
      background-color: #ffd300;
    }
    .hd-base-button-card__inner {
      display: flex;
      align-items: flex-start;
      flex-direction: column;
      flex: 1;
    }
    .hd-base-button-card__subline {
      font-size: 0.875rem;
      opacity: 0.7;
    }
    .button-card__chevron {
      margin-left: 8px;
      display: flex;
      align-items: center;
    }
  `,t([ut({type:String})],Si.prototype,"label",void 0),t([ut({type:String})],Si.prototype,"subline",void 0),t([ut({type:String})],Si.prototype,"icon",void 0),t([ut({type:Boolean})],Si.prototype,"chevron",void 0),t([ut({type:Boolean,reflect:!0})],Si.prototype,"wide",void 0),Si=t([lt("hd-base-button-card")],Si);const Ci=(t,e)=>Ai(t.attributes,e),Ai=(t,e)=>0!=(t.supported_features&e),Oi=["hs","xy","rgb","rgbw","rgbww","color_temp","brightness","white"];let Pi=class extends at{constructor(){super(...arguments),this.value=0,this.unit="%",this.orientation="horizontal",this.flip=!1,this.min=0,this.max=100,this.size=200,this.height=64,this.step=1,this.tooltip=!1,this.disabled=!1,this.type="dimmable"}_onInput(t){const e=t.target.valueAsNumber;this.value=e,this.dispatchEvent(new CustomEvent("update",{detail:e}))}_onChange(t){const e=t.target.valueAsNumber;this.value=e,this.dispatchEvent(new CustomEvent("drag-end",{detail:e}))}render(){const t=["slider-input__input","vertical"===this.orientation?"slider-input__input--vertical":"",this.type?`slider-input__input--${this.type}`:"",this.flip?"slider-input__input--rtl":""].join(" "),e="vertical"===this.orientation?`height: ${this.size}px;`:`width: ${this.size}px;`;return V`
      <div class="slider-input">
        ${this.tooltip?V`<div class="slider-input__tooltip">${this.value}${this.unit}</div>`:null}
        <input
          type="range"
          class="${t}"
          style="${e}"
          .value=${String(this.value)}
          .min=${String(this.min)}
          .max=${String(this.max)}
          .step=${String(this.step)}
          @input=${this._onInput}
          @change=${this._onChange}
          ?disabled=${this.disabled}
        />
      </div>
    `}};Pi.styles=a`
    .slider-input {
      position: relative;
      display: inline-block;
    }
    .slider-input__tooltip {
      position: absolute;
      top: -2.5em;
      left: 50%;
      width: 60px;
      height: 1em;
      text-align: center;
      color: #81b5cc;
      font-weight: bold;
      white-space: nowrap;
      transform: translateX(-50%);
      pointer-events: none;
      z-index: 2;
    }
    .slider-input__input {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      cursor: pointer;
      outline: none;
      overflow: hidden;
      border-radius: 20px;
      background: #b0b0b0;
      height: 40px;
      transition: background 0.2s;
    }
    .slider-input__input--vertical {
      writing-mode: vertical-lr;
      width: 40px;
      height: 200px;
    }
    .slider-input__input--rtl {
      direction: rtl;
    }
    /* Track */
    .slider-input__input::-webkit-slider-runnable-track {
      height: 40px;
      background: #b0b0b0;
      border-radius: 20px;
    }
    .slider-input__input::-moz-range-track {
      height: 40px;
      background: #b0b0b0;
      border-radius: 20px;
    }
    /* Thumb */
    .slider-input__input::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      height: 40px;
      width: 40px;
      background-color: #fff;
      border-radius: 20px;
      box-shadow: -420px 0 0 400px #ffd300;
      transition: box-shadow 0.2s;
    }
    .slider-input__input--shutter::-webkit-slider-thumb {
      box-shadow: -420px 0 0 400px #85b639;
    }
    .slider-input__input--heating::-webkit-slider-thumb {
      box-shadow: -420px 0 0 400px #2d8eff;
    }
    .slider-input__input--vertical::-webkit-slider-thumb {
      box-shadow: 0 -420px 0 400px #85b639;
    }
    .slider-input__input::-moz-range-thumb {
      height: 40px;
      width: 40px;
      background-color: #fff;
      border-radius: 20px;
      box-shadow: -420px 0 0 400px #ffd300;
      transition: box-shadow 0.2s;
    }
    .slider-input__input--shutter::-moz-range-thumb {
      box-shadow: -420px 0 0 400px #85b639;
    }
    .slider-input__input--heating::-moz-range-thumb {
      box-shadow: -420px 0 0 400px #2d8eff;
    }
    .slider-input__input--vertical::-moz-range-thumb {
      box-shadow: 0 -420px 0 400px #85b639;
    }
  `,t([ut({type:Number})],Pi.prototype,"value",void 0),t([ut({type:String})],Pi.prototype,"unit",void 0),t([ut({type:String})],Pi.prototype,"orientation",void 0),t([ut({type:Boolean})],Pi.prototype,"flip",void 0),t([ut({type:Number})],Pi.prototype,"min",void 0),t([ut({type:Number})],Pi.prototype,"max",void 0),t([ut({type:Number})],Pi.prototype,"size",void 0),t([ut({type:Number})],Pi.prototype,"height",void 0),t([ut({type:Number})],Pi.prototype,"step",void 0),t([ut({type:Boolean})],Pi.prototype,"tooltip",void 0),t([ut({type:Boolean})],Pi.prototype,"disabled",void 0),t([ut({type:String})],Pi.prototype,"type",void 0),Pi=t([lt("hd-slider-input")],Pi);const Ti=a`
  .vertical-list {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  .vertical-list__item {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
`;let Mi=class extends at{constructor(){super(...arguments),this.icon="mdi:lightbulb"}onChange(t){const e=t.detail;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,brightness_pct:e/255*100})}colorTemperature(t){this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,color_temp_kelvin:t})}render(){const t=Ft(this.hass),e=this.entity.attributes.brightness||0;return V`
      <div class="vertical-list">
        <div class="vertical-list__item">
            <div class="light-color-temp-controls__label">${t("card.light.brightness")}</div>
            <div class="light-color-temp-controls__value">
            <hd-slider-input
                class="light-color-temp-control"
                .value=${e}
                .disabled=${!ui(this.entity)}
                .inactive=${!hi(this.entity)}
                .min=${0}
                .max=${255}
                @drag-end=${this.onChange}
                .size=${350}
            />
            </div>
        </div>
        <div class="vertical-list__item">
            <div class="light-color-temp-controls__label">${t("card.light.color_temp")}</div>
            <div class="light-color-temp-controls__value">
            <button class="round-button" style="color: #C1DFF7" @click=${()=>this.colorTemperature(6e3)}>
                <ha-icon .icon="${this.icon}"></ha-icon>
            </button>
            <button class="round-button" style="color: #E4F2FD" @click=${()=>this.colorTemperature(5e3)}>
                <ha-icon .icon="${this.icon}"></ha-icon>
            </button>
            <button class="round-button" style="color: #FAF4C2" @click=${()=>this.colorTemperature(4e3)}>
                <ha-icon .icon="${this.icon}"></ha-icon>
            </button>
            <button class="round-button" style="color: #FBE59C" @click=${()=>this.colorTemperature(3300)}>
                <ha-icon .icon="${this.icon}"></ha-icon>
            </button>
            <button class="round-button" style="color: #F5B549" @click=${()=>this.colorTemperature(2700)}>
                <ha-icon .icon="${this.icon}"></ha-icon>
            </button>
            </div>
        </div>
      </div>
    `}static get styles(){return[Dt,Ti,a``]}};function zi(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}t([ut({attribute:!1})],Mi.prototype,"hass",void 0),t([ut({attribute:!1})],Mi.prototype,"entity",void 0),t([ut({type:String})],Mi.prototype,"icon",void 0),Mi=t([lt("hd-light-card-color-temp-controls")],Mi);var Ii,Ri={exports:{}};function Di(){return Ii||(Ii=1,(t=Ri).exports=function(){function e(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),i.push.apply(i,n)}return i}function i(t){for(var i=1;i<arguments.length;i++){var n=null!=arguments[i]?arguments[i]:{};i%2?e(Object(n),!0).forEach((function(e){a(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):e(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function n(t){return n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},n(t)}function o(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function r(t,e){for(var i=0;i<e.length;i++){var n=e[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function s(t,e,i){return e&&r(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function a(t,e,i){return(e=f(e))in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function c(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}function l(t){return l=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},l(t)}function d(t,e){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},d(t,e)}function h(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function u(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var i,n=l(t);if(e){var o=l(this).constructor;i=Reflect.construct(n,arguments,o)}else i=n.apply(this,arguments);return function(t,e){if(e&&("object"==typeof e||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return h(t)}(this,i)}}function p(){return p="undefined"!=typeof Reflect&&Reflect.get?Reflect.get.bind():function(t,e,i){var n=function(t,e){for(;!Object.prototype.hasOwnProperty.call(t,e)&&null!==(t=l(t)););return t}(t,e);if(n){var o=Object.getOwnPropertyDescriptor(n,e);return o.get?o.get.call(arguments.length<3?t:i):o.value}},p.apply(this,arguments)}function f(t){var e=function(t,e){if("object"!=typeof t||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var n=i.call(t,e);if("object"!=typeof n)return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==typeof e?e:e+""}var v=function(t){return!(!t||!t.Window)&&t instanceof t.Window},g=void 0,m=void 0;function y(t){g=t;var e=t.document.createTextNode("");e.ownerDocument!==t.document&&"function"==typeof t.wrap&&t.wrap(e)===e&&(t=t.wrap(t)),m=t}function b(t){return v(t)?t:(t.ownerDocument||t).defaultView||m.window}"undefined"!=typeof window&&window&&y(window);var _=function(t){return!!t&&"object"===n(t)},x=function(t){return"function"==typeof t},w={window:function(t){return t===m||v(t)},docFrag:function(t){return _(t)&&11===t.nodeType},object:_,func:x,number:function(t){return"number"==typeof t},bool:function(t){return"boolean"==typeof t},string:function(t){return"string"==typeof t},element:function(t){if(!t||"object"!==n(t))return!1;var e=b(t)||m;return/object|function/.test("undefined"==typeof Element?"undefined":n(Element))?t instanceof Element||t instanceof e.Element:1===t.nodeType&&"string"==typeof t.nodeName},plainObject:function(t){return _(t)&&!!t.constructor&&/function Object\b/.test(t.constructor.toString())},array:function(t){return _(t)&&void 0!==t.length&&x(t.splice)}};function $(t){var e=t.interaction;if("drag"===e.prepared.name){var i=e.prepared.axis;"x"===i?(e.coords.cur.page.y=e.coords.start.page.y,e.coords.cur.client.y=e.coords.start.client.y,e.coords.velocity.client.y=0,e.coords.velocity.page.y=0):"y"===i&&(e.coords.cur.page.x=e.coords.start.page.x,e.coords.cur.client.x=e.coords.start.client.x,e.coords.velocity.client.x=0,e.coords.velocity.page.x=0)}}function k(t){var e=t.iEvent,i=t.interaction;if("drag"===i.prepared.name){var n=i.prepared.axis;if("x"===n||"y"===n){var o="x"===n?"y":"x";e.page[o]=i.coords.start.page[o],e.client[o]=i.coords.start.client[o],e.delta[o]=0}}}var E={id:"actions/drag",install:function(t){var e=t.actions,i=t.Interactable,n=t.defaults;i.prototype.draggable=E.draggable,e.map.drag=E,e.methodDict.drag="draggable",n.actions.drag=E.defaults},listeners:{"interactions:before-action-move":$,"interactions:action-resume":$,"interactions:action-move":k,"auto-start:check":function(t){var e=t.interaction,i=t.interactable,n=t.buttons,o=i.options.drag;if(o&&o.enabled&&(!e.pointerIsDown||!/mouse|pointer/.test(e.pointerType)||0!=(n&i.options.drag.mouseButtons)))return t.action={name:"drag",axis:"start"===o.lockAxis?o.startAxis:o.lockAxis},!1}},draggable:function(t){return w.object(t)?(this.options.drag.enabled=!1!==t.enabled,this.setPerAction("drag",t),this.setOnEvents("drag",t),/^(xy|x|y|start)$/.test(t.lockAxis)&&(this.options.drag.lockAxis=t.lockAxis),/^(xy|x|y)$/.test(t.startAxis)&&(this.options.drag.startAxis=t.startAxis),this):w.bool(t)?(this.options.drag.enabled=t,this):this.options.drag},beforeMove:$,move:k,defaults:{startAxis:"xy",lockAxis:"xy"},getCursor:function(){return"move"},filterEventType:function(t){return 0===t.search("drag")}},S=E,C={init:function(t){var e=t;C.document=e.document,C.DocumentFragment=e.DocumentFragment||A,C.SVGElement=e.SVGElement||A,C.SVGSVGElement=e.SVGSVGElement||A,C.SVGElementInstance=e.SVGElementInstance||A,C.Element=e.Element||A,C.HTMLElement=e.HTMLElement||C.Element,C.Event=e.Event,C.Touch=e.Touch||A,C.PointerEvent=e.PointerEvent||e.MSPointerEvent},document:null,DocumentFragment:null,SVGElement:null,SVGSVGElement:null,SVGElementInstance:null,Element:null,HTMLElement:null,Event:null,Touch:null,PointerEvent:null};function A(){}var O=C,P={init:function(t){var e=O.Element,i=t.navigator||{};P.supportsTouch="ontouchstart"in t||w.func(t.DocumentTouch)&&O.document instanceof t.DocumentTouch,P.supportsPointerEvent=!1!==i.pointerEnabled&&!!O.PointerEvent,P.isIOS=/iP(hone|od|ad)/.test(i.platform),P.isIOS7=/iP(hone|od|ad)/.test(i.platform)&&/OS 7[^\d]/.test(i.appVersion),P.isIe9=/MSIE 9/.test(i.userAgent),P.isOperaMobile="Opera"===i.appName&&P.supportsTouch&&/Presto/.test(i.userAgent),P.prefixedMatchesSelector="matches"in e.prototype?"matches":"webkitMatchesSelector"in e.prototype?"webkitMatchesSelector":"mozMatchesSelector"in e.prototype?"mozMatchesSelector":"oMatchesSelector"in e.prototype?"oMatchesSelector":"msMatchesSelector",P.pEventTypes=P.supportsPointerEvent?O.PointerEvent===t.MSPointerEvent?{up:"MSPointerUp",down:"MSPointerDown",over:"mouseover",out:"mouseout",move:"MSPointerMove",cancel:"MSPointerCancel"}:{up:"pointerup",down:"pointerdown",over:"pointerover",out:"pointerout",move:"pointermove",cancel:"pointercancel"}:null,P.wheelEvent=O.document&&"onmousewheel"in O.document?"mousewheel":"wheel"},supportsTouch:null,supportsPointerEvent:null,isIOS7:null,isIOS:null,isIe9:null,isOperaMobile:null,prefixedMatchesSelector:null,pEventTypes:null,wheelEvent:null},T=P;function M(t,e){if(t.contains)return t.contains(e);for(;e;){if(e===t)return!0;e=e.parentNode}return!1}function z(t,e){for(;w.element(t);){if(R(t,e))return t;t=I(t)}return null}function I(t){var e=t.parentNode;if(w.docFrag(e)){for(;(e=e.host)&&w.docFrag(e););return e}return e}function R(t,e){return m!==g&&(e=e.replace(/\/deep\//g," ")),t[T.prefixedMatchesSelector](e)}var D=function(t){return t.parentNode||t.host};function j(t,e){for(var i,n=[],o=t;(i=D(o))&&o!==e&&i!==o.ownerDocument;)n.unshift(o),o=i;return n}function L(t,e,i){for(;w.element(t);){if(R(t,e))return!0;if((t=I(t))===i)return R(t,e)}return!1}function B(t){return t.correspondingUseElement||t}function N(t){var e=t instanceof O.SVGElement?t.getBoundingClientRect():t.getClientRects()[0];return e&&{left:e.left,right:e.right,top:e.top,bottom:e.bottom,width:e.width||e.right-e.left,height:e.height||e.bottom-e.top}}function F(t){var e,i=N(t);if(!T.isIOS7&&i){var n={x:(e=(e=b(t))||m).scrollX||e.document.documentElement.scrollLeft,y:e.scrollY||e.document.documentElement.scrollTop};i.left+=n.x,i.right+=n.x,i.top+=n.y,i.bottom+=n.y}return i}function U(t){for(var e=[];t;)e.push(t),t=I(t);return e}function V(t){return!!w.string(t)&&(O.document.querySelector(t),!0)}function H(t,e){for(var i in e)t[i]=e[i];return t}function q(t,e,i){return"parent"===t?I(i):"self"===t?e.getRect(i):z(i,t)}function W(t,e,i,n){var o=t;return w.string(o)?o=q(o,e,i):w.func(o)&&(o=o.apply(void 0,n)),w.element(o)&&(o=F(o)),o}function K(t){return t&&{x:"x"in t?t.x:t.left,y:"y"in t?t.y:t.top}}function Y(t){return!t||"x"in t&&"y"in t||((t=H({},t)).x=t.left||0,t.y=t.top||0,t.width=t.width||(t.right||0)-t.x,t.height=t.height||(t.bottom||0)-t.y),t}function X(t,e,i){t.left&&(e.left+=i.x),t.right&&(e.right+=i.x),t.top&&(e.top+=i.y),t.bottom&&(e.bottom+=i.y),e.width=e.right-e.left,e.height=e.bottom-e.top}function G(t,e,i){var n=i&&t.options[i];return K(W(n&&n.origin||t.options.origin,t,e,[t&&e]))||{x:0,y:0}}function Z(t,e){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(t){return!0},n=arguments.length>3?arguments[3]:void 0;if(n=n||{},w.string(t)&&-1!==t.search(" ")&&(t=J(t)),w.array(t))return t.forEach((function(t){return Z(t,e,i,n)})),n;if(w.object(t)&&(e=t,t=""),w.func(e)&&i(t))n[t]=n[t]||[],n[t].push(e);else if(w.array(e))for(var o=0,r=e;o<r.length;o++){var s=r[o];Z(t,s,i,n)}else if(w.object(e))for(var a in e)Z(J(a).map((function(e){return"".concat(t).concat(e)})),e[a],i,n);return n}function J(t){return t.trim().split(/ +/)}var Q=function(t,e){return Math.sqrt(t*t+e*e)},tt=["webkit","moz"];function et(t,e){t.__set||(t.__set={});var i=function(i){if(tt.some((function(t){return 0===i.indexOf(t)})))return 1;"function"!=typeof t[i]&&"__set"!==i&&Object.defineProperty(t,i,{get:function(){return i in t.__set?t.__set[i]:t.__set[i]=e[i]},set:function(e){t.__set[i]=e},configurable:!0})};for(var n in e)i(n);return t}function it(t,e){t.page=t.page||{},t.page.x=e.page.x,t.page.y=e.page.y,t.client=t.client||{},t.client.x=e.client.x,t.client.y=e.client.y,t.timeStamp=e.timeStamp}function nt(t){t.page.x=0,t.page.y=0,t.client.x=0,t.client.y=0}function ot(t){return t instanceof O.Event||t instanceof O.Touch}function rt(t,e,i){return t=t||"page",(i=i||{}).x=e[t+"X"],i.y=e[t+"Y"],i}function st(t,e){return e=e||{x:0,y:0},T.isOperaMobile&&ot(t)?(rt("screen",t,e),e.x+=window.scrollX,e.y+=window.scrollY):rt("page",t,e),e}function at(t){return w.number(t.pointerId)?t.pointerId:t.identifier}function ct(t,e,i){var n=e.length>1?dt(e):e[0];st(n,t.page),function(t,e){e=e||{},T.isOperaMobile&&ot(t)?rt("screen",t,e):rt("client",t,e)}(n,t.client),t.timeStamp=i}function lt(t){var e=[];return w.array(t)?(e[0]=t[0],e[1]=t[1]):"touchend"===t.type?1===t.touches.length?(e[0]=t.touches[0],e[1]=t.changedTouches[0]):0===t.touches.length&&(e[0]=t.changedTouches[0],e[1]=t.changedTouches[1]):(e[0]=t.touches[0],e[1]=t.touches[1]),e}function dt(t){for(var e={pageX:0,pageY:0,clientX:0,clientY:0,screenX:0,screenY:0},i=0;i<t.length;i++){var n=t[i];for(var o in e)e[o]+=n[o]}for(var r in e)e[r]/=t.length;return e}function ht(t){if(!t.length)return null;var e=lt(t),i=Math.min(e[0].pageX,e[1].pageX),n=Math.min(e[0].pageY,e[1].pageY),o=Math.max(e[0].pageX,e[1].pageX),r=Math.max(e[0].pageY,e[1].pageY);return{x:i,y:n,left:i,top:n,right:o,bottom:r,width:o-i,height:r-n}}function ut(t,e){var i=e+"X",n=e+"Y",o=lt(t),r=o[0][i]-o[1][i],s=o[0][n]-o[1][n];return Q(r,s)}function pt(t,e){var i=e+"X",n=e+"Y",o=lt(t),r=o[1][i]-o[0][i],s=o[1][n]-o[0][n];return 180*Math.atan2(s,r)/Math.PI}function ft(t){return w.string(t.pointerType)?t.pointerType:w.number(t.pointerType)?[void 0,void 0,"touch","pen","mouse"][t.pointerType]:/touch/.test(t.type||"")||t instanceof O.Touch?"touch":"mouse"}function vt(t){var e=w.func(t.composedPath)?t.composedPath():t.path;return[B(e?e[0]:t.target),B(t.currentTarget)]}var gt=function(){function t(e){o(this,t),this.immediatePropagationStopped=!1,this.propagationStopped=!1,this._interaction=e}return s(t,[{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}]),t}();Object.defineProperty(gt.prototype,"interaction",{get:function(){return this._interaction._proxy},set:function(){}});var mt=function(t,e){for(var i=0;i<e.length;i++){var n=e[i];t.push(n)}return t},yt=function(t){return mt([],t)},bt=function(t,e){for(var i=0;i<t.length;i++)if(e(t[i],i,t))return i;return-1},_t=function(t,e){return t[bt(t,e)]},xt=function(t){c(i,t);var e=u(i);function i(t,n,r){var s;o(this,i),(s=e.call(this,n._interaction)).dropzone=void 0,s.dragEvent=void 0,s.relatedTarget=void 0,s.draggable=void 0,s.propagationStopped=!1,s.immediatePropagationStopped=!1;var a="dragleave"===r?t.prev:t.cur,c=a.element,l=a.dropzone;return s.type=r,s.target=c,s.currentTarget=c,s.dropzone=l,s.dragEvent=n,s.relatedTarget=n.target,s.draggable=n.interactable,s.timeStamp=n.timeStamp,s}return s(i,[{key:"reject",value:function(){var t=this,e=this._interaction.dropState;if("dropactivate"===this.type||this.dropzone&&e.cur.dropzone===this.dropzone&&e.cur.element===this.target)if(e.prev.dropzone=this.dropzone,e.prev.element=this.target,e.rejected=!0,e.events.enter=null,this.stopImmediatePropagation(),"dropactivate"===this.type){var n=e.activeDrops,o=bt(n,(function(e){var i=e.dropzone,n=e.element;return i===t.dropzone&&n===t.target}));e.activeDrops.splice(o,1);var r=new i(e,this.dragEvent,"dropdeactivate");r.dropzone=this.dropzone,r.target=this.target,this.dropzone.fire(r)}else this.dropzone.fire(new i(e,this.dragEvent,"dragleave"))}},{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}]),i}(gt);function wt(t,e){for(var i=0,n=t.slice();i<n.length;i++){var o=n[i],r=o.dropzone,s=o.element;e.dropzone=r,e.target=s,r.fire(e),e.propagationStopped=e.immediatePropagationStopped=!1}}function $t(t,e){for(var i=function(t,e){for(var i=[],n=0,o=t.interactables.list;n<o.length;n++){var r=o[n];if(r.options.drop.enabled){var s=r.options.drop.accept;if(!(w.element(s)&&s!==e||w.string(s)&&!R(e,s)||w.func(s)&&!s({dropzone:r,draggableElement:e})))for(var a=0,c=r.getAllElements();a<c.length;a++){var l=c[a];l!==e&&i.push({dropzone:r,element:l,rect:r.getRect(l)})}}}return i}(t,e),n=0;n<i.length;n++){var o=i[n];o.rect=o.dropzone.getRect(o.element)}return i}function kt(t,e,i){for(var n=t.dropState,o=t.interactable,r=t.element,s=[],a=0,c=n.activeDrops;a<c.length;a++){var l=c[a],d=l.dropzone,h=l.element,u=l.rect,p=d.dropCheck(e,i,o,r,h,u);s.push(p?h:null)}var f=function(t){for(var e,i,n,o=[],r=0;r<t.length;r++){var s=t[r],a=t[e];if(s&&r!==e)if(a){var c=D(s),l=D(a);if(c!==s.ownerDocument)if(l!==s.ownerDocument)if(c!==l){o=o.length?o:j(a);var d=void 0;if(a instanceof O.HTMLElement&&s instanceof O.SVGElement&&!(s instanceof O.SVGSVGElement)){if(s===l)continue;d=s.ownerSVGElement}else d=s;for(var h=j(d,a.ownerDocument),u=0;h[u]&&h[u]===o[u];)u++;var p=[h[u-1],h[u],o[u]];if(p[0])for(var f=p[0].lastChild;f;){if(f===p[1]){e=r,o=h;break}if(f===p[2])break;f=f.previousSibling}}else n=a,(parseInt(b(i=s).getComputedStyle(i).zIndex,10)||0)>=(parseInt(b(n).getComputedStyle(n).zIndex,10)||0)&&(e=r);else e=r}else e=r}return e}(s);return n.activeDrops[f]||null}function Et(t,e,i){var n=t.dropState,o={enter:null,leave:null,activate:null,deactivate:null,move:null,drop:null};return"dragstart"===i.type&&(o.activate=new xt(n,i,"dropactivate"),o.activate.target=null,o.activate.dropzone=null),"dragend"===i.type&&(o.deactivate=new xt(n,i,"dropdeactivate"),o.deactivate.target=null,o.deactivate.dropzone=null),n.rejected||(n.cur.element!==n.prev.element&&(n.prev.dropzone&&(o.leave=new xt(n,i,"dragleave"),i.dragLeave=o.leave.target=n.prev.element,i.prevDropzone=o.leave.dropzone=n.prev.dropzone),n.cur.dropzone&&(o.enter=new xt(n,i,"dragenter"),i.dragEnter=n.cur.element,i.dropzone=n.cur.dropzone)),"dragend"===i.type&&n.cur.dropzone&&(o.drop=new xt(n,i,"drop"),i.dropzone=n.cur.dropzone,i.relatedTarget=n.cur.element),"dragmove"===i.type&&n.cur.dropzone&&(o.move=new xt(n,i,"dropmove"),i.dropzone=n.cur.dropzone)),o}function St(t,e){var i=t.dropState,n=i.activeDrops,o=i.cur,r=i.prev;e.leave&&r.dropzone.fire(e.leave),e.enter&&o.dropzone.fire(e.enter),e.move&&o.dropzone.fire(e.move),e.drop&&o.dropzone.fire(e.drop),e.deactivate&&wt(n,e.deactivate),i.prev.dropzone=o.dropzone,i.prev.element=o.element}function Ct(t,e){var i=t.interaction,n=t.iEvent,o=t.event;if("dragmove"===n.type||"dragend"===n.type){var r=i.dropState;e.dynamicDrop&&(r.activeDrops=$t(e,i.element));var s=n,a=kt(i,s,o);r.rejected=r.rejected&&!!a&&a.dropzone===r.cur.dropzone&&a.element===r.cur.element,r.cur.dropzone=a&&a.dropzone,r.cur.element=a&&a.element,r.events=Et(i,0,s)}}var At={id:"actions/drop",install:function(t){var e=t.actions,i=t.interactStatic,n=t.Interactable,o=t.defaults;t.usePlugin(S),n.prototype.dropzone=function(t){return function(t,e){if(w.object(e)){if(t.options.drop.enabled=!1!==e.enabled,e.listeners){var i=Z(e.listeners),n=Object.keys(i).reduce((function(t,e){return t[/^(enter|leave)/.test(e)?"drag".concat(e):/^(activate|deactivate|move)/.test(e)?"drop".concat(e):e]=i[e],t}),{}),o=t.options.drop.listeners;o&&t.off(o),t.on(n),t.options.drop.listeners=n}return w.func(e.ondrop)&&t.on("drop",e.ondrop),w.func(e.ondropactivate)&&t.on("dropactivate",e.ondropactivate),w.func(e.ondropdeactivate)&&t.on("dropdeactivate",e.ondropdeactivate),w.func(e.ondragenter)&&t.on("dragenter",e.ondragenter),w.func(e.ondragleave)&&t.on("dragleave",e.ondragleave),w.func(e.ondropmove)&&t.on("dropmove",e.ondropmove),/^(pointer|center)$/.test(e.overlap)?t.options.drop.overlap=e.overlap:w.number(e.overlap)&&(t.options.drop.overlap=Math.max(Math.min(1,e.overlap),0)),"accept"in e&&(t.options.drop.accept=e.accept),"checker"in e&&(t.options.drop.checker=e.checker),t}return w.bool(e)?(t.options.drop.enabled=e,t):t.options.drop}(this,t)},n.prototype.dropCheck=function(t,e,i,n,o,r){return function(t,e,i,n,o,r,s){var a=!1;if(!(s=s||t.getRect(r)))return!!t.options.drop.checker&&t.options.drop.checker(e,i,a,t,r,n,o);var c=t.options.drop.overlap;if("pointer"===c){var l=G(n,o,"drag"),d=st(e);d.x+=l.x,d.y+=l.y;var h=d.x>s.left&&d.x<s.right,u=d.y>s.top&&d.y<s.bottom;a=h&&u}var p=n.getRect(o);if(p&&"center"===c){var f=p.left+p.width/2,v=p.top+p.height/2;a=f>=s.left&&f<=s.right&&v>=s.top&&v<=s.bottom}return p&&w.number(c)&&(a=Math.max(0,Math.min(s.right,p.right)-Math.max(s.left,p.left))*Math.max(0,Math.min(s.bottom,p.bottom)-Math.max(s.top,p.top))/(p.width*p.height)>=c),t.options.drop.checker&&(a=t.options.drop.checker(e,i,a,t,r,n,o)),a}(this,t,e,i,n,o,r)},i.dynamicDrop=function(e){return w.bool(e)?(t.dynamicDrop=e,i):t.dynamicDrop},H(e.phaselessTypes,{dragenter:!0,dragleave:!0,dropactivate:!0,dropdeactivate:!0,dropmove:!0,drop:!0}),e.methodDict.drop="dropzone",t.dynamicDrop=!1,o.actions.drop=At.defaults},listeners:{"interactions:before-action-start":function(t){var e=t.interaction;"drag"===e.prepared.name&&(e.dropState={cur:{dropzone:null,element:null},prev:{dropzone:null,element:null},rejected:null,events:null,activeDrops:[]})},"interactions:after-action-start":function(t,e){var i=t.interaction,n=(t.event,t.iEvent);if("drag"===i.prepared.name){var o=i.dropState;o.activeDrops=[],o.events={},o.activeDrops=$t(e,i.element),o.events=Et(i,0,n),o.events.activate&&(wt(o.activeDrops,o.events.activate),e.fire("actions/drop:start",{interaction:i,dragEvent:n}))}},"interactions:action-move":Ct,"interactions:after-action-move":function(t,e){var i=t.interaction,n=t.iEvent;if("drag"===i.prepared.name){var o=i.dropState;St(i,o.events),e.fire("actions/drop:move",{interaction:i,dragEvent:n}),o.events={}}},"interactions:action-end":function(t,e){if("drag"===t.interaction.prepared.name){var i=t.interaction,n=t.iEvent;Ct(t,e),St(i,i.dropState.events),e.fire("actions/drop:end",{interaction:i,dragEvent:n})}},"interactions:stop":function(t){var e=t.interaction;if("drag"===e.prepared.name){var i=e.dropState;i&&(i.activeDrops=null,i.events=null,i.cur.dropzone=null,i.cur.element=null,i.prev.dropzone=null,i.prev.element=null,i.rejected=!1)}}},getActiveDrops:$t,getDrop:kt,getDropEvents:Et,fireDropEvents:St,filterEventType:function(t){return 0===t.search("drag")||0===t.search("drop")},defaults:{enabled:!1,accept:null,overlap:"pointer"}},Ot=At;function Pt(t){var e=t.interaction,i=t.iEvent,n=t.phase;if("gesture"===e.prepared.name){var o=e.pointers.map((function(t){return t.pointer})),r="start"===n,s="end"===n,a=e.interactable.options.deltaSource;if(i.touches=[o[0],o[1]],r)i.distance=ut(o,a),i.box=ht(o),i.scale=1,i.ds=0,i.angle=pt(o,a),i.da=0,e.gesture.startDistance=i.distance,e.gesture.startAngle=i.angle;else if(s||e.pointers.length<2){var c=e.prevEvent;i.distance=c.distance,i.box=c.box,i.scale=c.scale,i.ds=0,i.angle=c.angle,i.da=0}else i.distance=ut(o,a),i.box=ht(o),i.scale=i.distance/e.gesture.startDistance,i.angle=pt(o,a),i.ds=i.scale-e.gesture.scale,i.da=i.angle-e.gesture.angle;e.gesture.distance=i.distance,e.gesture.angle=i.angle,w.number(i.scale)&&i.scale!==1/0&&!isNaN(i.scale)&&(e.gesture.scale=i.scale)}}var Tt={id:"actions/gesture",before:["actions/drag","actions/resize"],install:function(t){var e=t.actions,i=t.Interactable,n=t.defaults;i.prototype.gesturable=function(t){return w.object(t)?(this.options.gesture.enabled=!1!==t.enabled,this.setPerAction("gesture",t),this.setOnEvents("gesture",t),this):w.bool(t)?(this.options.gesture.enabled=t,this):this.options.gesture},e.map.gesture=Tt,e.methodDict.gesture="gesturable",n.actions.gesture=Tt.defaults},listeners:{"interactions:action-start":Pt,"interactions:action-move":Pt,"interactions:action-end":Pt,"interactions:new":function(t){t.interaction.gesture={angle:0,distance:0,scale:1,startAngle:0,startDistance:0}},"auto-start:check":function(t){if(!(t.interaction.pointers.length<2)){var e=t.interactable.options.gesture;if(e&&e.enabled)return t.action={name:"gesture"},!1}}},defaults:{},getCursor:function(){return""},filterEventType:function(t){return 0===t.search("gesture")}},Mt=Tt;function zt(t,e,i,n,o,r,s){if(!e)return!1;if(!0===e){var a=w.number(r.width)?r.width:r.right-r.left,c=w.number(r.height)?r.height:r.bottom-r.top;if(s=Math.min(s,Math.abs(("left"===t||"right"===t?a:c)/2)),a<0&&("left"===t?t="right":"right"===t&&(t="left")),c<0&&("top"===t?t="bottom":"bottom"===t&&(t="top")),"left"===t){var l=a>=0?r.left:r.right;return i.x<l+s}if("top"===t){var d=c>=0?r.top:r.bottom;return i.y<d+s}if("right"===t)return i.x>(a>=0?r.right:r.left)-s;if("bottom"===t)return i.y>(c>=0?r.bottom:r.top)-s}return!!w.element(n)&&(w.element(e)?e===n:L(n,e,o))}function It(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.resizeAxes){var n=e;i.interactable.options.resize.square?("y"===i.resizeAxes?n.delta.x=n.delta.y:n.delta.y=n.delta.x,n.axes="xy"):(n.axes=i.resizeAxes,"x"===i.resizeAxes?n.delta.y=0:"y"===i.resizeAxes&&(n.delta.x=0))}}var Rt,Dt,jt={id:"actions/resize",before:["actions/drag"],install:function(t){var e=t.actions,i=t.browser,n=t.Interactable,o=t.defaults;jt.cursors=function(t){return t.isIe9?{x:"e-resize",y:"s-resize",xy:"se-resize",top:"n-resize",left:"w-resize",bottom:"s-resize",right:"e-resize",topleft:"se-resize",bottomright:"se-resize",topright:"ne-resize",bottomleft:"ne-resize"}:{x:"ew-resize",y:"ns-resize",xy:"nwse-resize",top:"ns-resize",left:"ew-resize",bottom:"ns-resize",right:"ew-resize",topleft:"nwse-resize",bottomright:"nwse-resize",topright:"nesw-resize",bottomleft:"nesw-resize"}}(i),jt.defaultMargin=i.supportsTouch||i.supportsPointerEvent?20:10,n.prototype.resizable=function(e){return function(t,e,i){return w.object(e)?(t.options.resize.enabled=!1!==e.enabled,t.setPerAction("resize",e),t.setOnEvents("resize",e),w.string(e.axis)&&/^x$|^y$|^xy$/.test(e.axis)?t.options.resize.axis=e.axis:null===e.axis&&(t.options.resize.axis=i.defaults.actions.resize.axis),w.bool(e.preserveAspectRatio)?t.options.resize.preserveAspectRatio=e.preserveAspectRatio:w.bool(e.square)&&(t.options.resize.square=e.square),t):w.bool(e)?(t.options.resize.enabled=e,t):t.options.resize}(this,e,t)},e.map.resize=jt,e.methodDict.resize="resizable",o.actions.resize=jt.defaults},listeners:{"interactions:new":function(t){t.interaction.resizeAxes="xy"},"interactions:action-start":function(t){!function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e,o=i.rect;i._rects={start:H({},o),corrected:H({},o),previous:H({},o),delta:{left:0,right:0,width:0,top:0,bottom:0,height:0}},n.edges=i.prepared.edges,n.rect=i._rects.corrected,n.deltaRect=i._rects.delta}}(t),It(t)},"interactions:action-move":function(t){!function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e,o=i.interactable.options.resize.invert,r="reposition"===o||"negate"===o,s=i.rect,a=i._rects,c=a.start,l=a.corrected,d=a.delta,h=a.previous;if(H(h,l),r){if(H(l,s),"reposition"===o){if(l.top>l.bottom){var u=l.top;l.top=l.bottom,l.bottom=u}if(l.left>l.right){var p=l.left;l.left=l.right,l.right=p}}}else l.top=Math.min(s.top,c.bottom),l.bottom=Math.max(s.bottom,c.top),l.left=Math.min(s.left,c.right),l.right=Math.max(s.right,c.left);for(var f in l.width=l.right-l.left,l.height=l.bottom-l.top,l)d[f]=l[f]-h[f];n.edges=i.prepared.edges,n.rect=l,n.deltaRect=d}}(t),It(t)},"interactions:action-end":function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e;n.edges=i.prepared.edges,n.rect=i._rects.corrected,n.deltaRect=i._rects.delta}},"auto-start:check":function(t){var e=t.interaction,i=t.interactable,n=t.element,o=t.rect,r=t.buttons;if(o){var s=H({},e.coords.cur.page),a=i.options.resize;if(a&&a.enabled&&(!e.pointerIsDown||!/mouse|pointer/.test(e.pointerType)||0!=(r&a.mouseButtons))){if(w.object(a.edges)){var c={left:!1,right:!1,top:!1,bottom:!1};for(var l in c)c[l]=zt(l,a.edges[l],s,e._latestPointer.eventTarget,n,o,a.margin||jt.defaultMargin);c.left=c.left&&!c.right,c.top=c.top&&!c.bottom,(c.left||c.right||c.top||c.bottom)&&(t.action={name:"resize",edges:c})}else{var d="y"!==a.axis&&s.x>o.right-jt.defaultMargin,h="x"!==a.axis&&s.y>o.bottom-jt.defaultMargin;(d||h)&&(t.action={name:"resize",axes:(d?"x":"")+(h?"y":"")})}return!t.action&&void 0}}}},defaults:{square:!1,preserveAspectRatio:!1,axis:"xy",margin:NaN,edges:null,invert:"none"},cursors:null,getCursor:function(t){var e=t.edges,i=t.axis,n=t.name,o=jt.cursors,r=null;if(i)r=o[n+i];else if(e){for(var s="",a=0,c=["top","bottom","left","right"];a<c.length;a++){var l=c[a];e[l]&&(s+=l)}r=o[s]}return r},filterEventType:function(t){return 0===t.search("resize")},defaultMargin:null},Lt=jt,Bt={id:"actions",install:function(t){t.usePlugin(Mt),t.usePlugin(Lt),t.usePlugin(S),t.usePlugin(Ot)}},Nt=0,Ft={request:function(t){return Rt(t)},cancel:function(t){return Dt(t)},init:function(t){if(Rt=t.requestAnimationFrame,Dt=t.cancelAnimationFrame,!Rt)for(var e=["ms","moz","webkit","o"],i=0;i<e.length;i++){var n=e[i];Rt=t["".concat(n,"RequestAnimationFrame")],Dt=t["".concat(n,"CancelAnimationFrame")]||t["".concat(n,"CancelRequestAnimationFrame")]}Rt=Rt&&Rt.bind(t),Dt=Dt&&Dt.bind(t),Rt||(Rt=function(e){var i=Date.now(),n=Math.max(0,16-(i-Nt)),o=t.setTimeout((function(){e(i+n)}),n);return Nt=i+n,o},Dt=function(t){return clearTimeout(t)})}},Ut={defaults:{enabled:!1,margin:60,container:null,speed:300},now:Date.now,interaction:null,i:0,x:0,y:0,isScrolling:!1,prevTime:0,margin:0,speed:0,start:function(t){Ut.isScrolling=!0,Ft.cancel(Ut.i),t.autoScroll=Ut,Ut.interaction=t,Ut.prevTime=Ut.now(),Ut.i=Ft.request(Ut.scroll)},stop:function(){Ut.isScrolling=!1,Ut.interaction&&(Ut.interaction.autoScroll=null),Ft.cancel(Ut.i)},scroll:function(){var t=Ut.interaction,e=t.interactable,i=t.element,n=t.prepared.name,o=e.options[n].autoScroll,r=Vt(o.container,e,i),s=Ut.now(),a=(s-Ut.prevTime)/1e3,c=o.speed*a;if(c>=1){var l={x:Ut.x*c,y:Ut.y*c};if(l.x||l.y){var d=Ht(r);w.window(r)?r.scrollBy(l.x,l.y):r&&(r.scrollLeft+=l.x,r.scrollTop+=l.y);var h=Ht(r),u={x:h.x-d.x,y:h.y-d.y};(u.x||u.y)&&e.fire({type:"autoscroll",target:i,interactable:e,delta:u,interaction:t,container:r})}Ut.prevTime=s}Ut.isScrolling&&(Ft.cancel(Ut.i),Ut.i=Ft.request(Ut.scroll))},check:function(t,e){var i;return null==(i=t.options[e].autoScroll)?void 0:i.enabled},onInteractionMove:function(t){var e=t.interaction,i=t.pointer;if(e.interacting()&&Ut.check(e.interactable,e.prepared.name))if(e.simulation)Ut.x=Ut.y=0;else{var n,o,r,s,a=e.interactable,c=e.element,l=e.prepared.name,d=a.options[l].autoScroll,h=Vt(d.container,a,c);if(w.window(h))s=i.clientX<Ut.margin,n=i.clientY<Ut.margin,o=i.clientX>h.innerWidth-Ut.margin,r=i.clientY>h.innerHeight-Ut.margin;else{var u=N(h);s=i.clientX<u.left+Ut.margin,n=i.clientY<u.top+Ut.margin,o=i.clientX>u.right-Ut.margin,r=i.clientY>u.bottom-Ut.margin}Ut.x=o?1:s?-1:0,Ut.y=r?1:n?-1:0,Ut.isScrolling||(Ut.margin=d.margin,Ut.speed=d.speed,Ut.start(e))}}};function Vt(t,e,i){return(w.string(t)?q(t,e,i):t)||b(i)}function Ht(t){return w.window(t)&&(t=window.document.body),{x:t.scrollLeft,y:t.scrollTop}}var qt={id:"auto-scroll",install:function(t){var e=t.defaults,i=t.actions;t.autoScroll=Ut,Ut.now=function(){return t.now()},i.phaselessTypes.autoscroll=!0,e.perAction.autoScroll=Ut.defaults},listeners:{"interactions:new":function(t){t.interaction.autoScroll=null},"interactions:destroy":function(t){t.interaction.autoScroll=null,Ut.stop(),Ut.interaction&&(Ut.interaction=null)},"interactions:stop":Ut.stop,"interactions:action-move":function(t){return Ut.onInteractionMove(t)}}},Wt=qt;function Kt(t,e){var i=!1;return function(){return i||(m.console.warn(e),i=!0),t.apply(this,arguments)}}function Yt(t,e){return t.name=e.name,t.axis=e.axis,t.edges=e.edges,t}function Xt(t){return w.bool(t)?(this.options.styleCursor=t,this):null===t?(delete this.options.styleCursor,this):this.options.styleCursor}function Gt(t){return w.func(t)?(this.options.actionChecker=t,this):null===t?(delete this.options.actionChecker,this):this.options.actionChecker}var Zt={id:"auto-start/interactableMethods",install:function(t){var e=t.Interactable;e.prototype.getAction=function(e,i,n,o){var r=function(t,e,i,n,o){var r=t.getRect(n),s={action:null,interactable:t,interaction:i,element:n,rect:r,buttons:e.buttons||{0:1,1:4,3:8,4:16}[e.button]};return o.fire("auto-start:check",s),s.action}(this,i,n,o,t);return this.options.actionChecker?this.options.actionChecker(e,i,r,this,o,n):r},e.prototype.ignoreFrom=Kt((function(t){return this._backCompatOption("ignoreFrom",t)}),"Interactable.ignoreFrom() has been deprecated. Use Interactble.draggable({ignoreFrom: newValue})."),e.prototype.allowFrom=Kt((function(t){return this._backCompatOption("allowFrom",t)}),"Interactable.allowFrom() has been deprecated. Use Interactble.draggable({allowFrom: newValue})."),e.prototype.actionChecker=Gt,e.prototype.styleCursor=Xt}};function Jt(t,e,i,n,o){return e.testIgnoreAllow(e.options[t.name],i,n)&&e.options[t.name].enabled&&ie(e,i,t,o)?t:null}function Qt(t,e,i,n,o,r,s){for(var a=0,c=n.length;a<c;a++){var l=n[a],d=o[a],h=l.getAction(e,i,t,d);if(h){var u=Jt(h,l,d,r,s);if(u)return{action:u,interactable:l,element:d}}}return{action:null,interactable:null,element:null}}function te(t,e,i,n,o){var r=[],s=[],a=n;function c(t){r.push(t),s.push(a)}for(;w.element(a);){r=[],s=[],o.interactables.forEachMatch(a,c);var l=Qt(t,e,i,r,s,n,o);if(l.action&&!l.interactable.options[l.action.name].manualStart)return l;a=I(a)}return{action:null,interactable:null,element:null}}function ee(t,e,i){var n=e.action,o=e.interactable,r=e.element;n=n||{name:null},t.interactable=o,t.element=r,Yt(t.prepared,n),t.rect=o&&n.name?o.getRect(r):null,re(t,i),i.fire("autoStart:prepared",{interaction:t})}function ie(t,e,i,n){var o=t.options,r=o[i.name].max,s=o[i.name].maxPerElement,a=n.autoStart.maxInteractions,c=0,l=0,d=0;if(!(r&&s&&a))return!1;for(var h=0,u=n.interactions.list;h<u.length;h++){var p=u[h],f=p.prepared.name;if(p.interacting()){if(++c>=a)return!1;if(p.interactable===t){if((l+=f===i.name?1:0)>=r)return!1;if(p.element===e&&(d++,f===i.name&&d>=s))return!1}}}return a>0}function ne(t,e){return w.number(t)?(e.autoStart.maxInteractions=t,this):e.autoStart.maxInteractions}function oe(t,e,i){var n=i.autoStart.cursorElement;n&&n!==t&&(n.style.cursor=""),t.ownerDocument.documentElement.style.cursor=e,t.style.cursor=e,i.autoStart.cursorElement=e?t:null}function re(t,e){var i=t.interactable,n=t.element,o=t.prepared;if("mouse"===t.pointerType&&i&&i.options.styleCursor){var r="";if(o.name){var s=i.options[o.name].cursorChecker;r=w.func(s)?s(o,i,n,t._interacting):e.actions.map[o.name].getCursor(o)}oe(t.element,r||"",e)}else e.autoStart.cursorElement&&oe(e.autoStart.cursorElement,"",e)}var se={id:"auto-start/base",before:["actions"],install:function(t){var e=t.interactStatic,i=t.defaults;t.usePlugin(Zt),i.base.actionChecker=null,i.base.styleCursor=!0,H(i.perAction,{manualStart:!1,max:1/0,maxPerElement:1,allowFrom:null,ignoreFrom:null,mouseButtons:1}),e.maxInteractions=function(e){return ne(e,t)},t.autoStart={maxInteractions:1/0,withinInteractionLimit:ie,cursorElement:null}},listeners:{"interactions:down":function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;i.interacting()||ee(i,te(i,n,o,r,e),e)},"interactions:move":function(t,e){!function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;"mouse"!==i.pointerType||i.pointerIsDown||i.interacting()||ee(i,te(i,n,o,r,e),e)}(t,e),function(t,e){var i=t.interaction;if(i.pointerIsDown&&!i.interacting()&&i.pointerWasMoved&&i.prepared.name){e.fire("autoStart:before-start",t);var n=i.interactable,o=i.prepared.name;o&&n&&(n.options[o].manualStart||!ie(n,i.element,i.prepared,e)?i.stop():(i.start(i.prepared,n,i.element),re(i,e)))}}(t,e)},"interactions:stop":function(t,e){var i=t.interaction,n=i.interactable;n&&n.options.styleCursor&&oe(i.element,"",e)}},maxInteractions:ne,withinInteractionLimit:ie,validateAction:Jt},ae=se,ce={id:"auto-start/dragAxis",listeners:{"autoStart:before-start":function(t,e){var i=t.interaction,n=t.eventTarget,o=t.dx,r=t.dy;if("drag"===i.prepared.name){var s=Math.abs(o),a=Math.abs(r),c=i.interactable.options.drag,l=c.startAxis,d=s>a?"x":s<a?"y":"xy";if(i.prepared.axis="start"===c.lockAxis?d[0]:c.lockAxis,"xy"!==d&&"xy"!==l&&l!==d){i.prepared.name=null;for(var h=n,u=function(t){if(t!==i.interactable){var o=i.interactable.options.drag;if(!o.manualStart&&t.testIgnoreAllow(o,h,n)){var r=t.getAction(i.downPointer,i.downEvent,i,h);if(r&&"drag"===r.name&&function(t,e){if(!e)return!1;var i=e.options.drag.startAxis;return"xy"===t||"xy"===i||i===t}(d,t)&&ae.validateAction(r,t,h,n,e))return t}}};w.element(h);){var p=e.interactables.forEachMatch(h,u);if(p){i.prepared.name="drag",i.interactable=p,i.element=h;break}h=I(h)}}}}}};function le(t){var e=t.prepared&&t.prepared.name;if(!e)return null;var i=t.interactable.options;return i[e].hold||i[e].delay}var de={id:"auto-start/hold",install:function(t){var e=t.defaults;t.usePlugin(ae),e.perAction.hold=0,e.perAction.delay=0},listeners:{"interactions:new":function(t){t.interaction.autoStartHoldTimer=null},"autoStart:prepared":function(t){var e=t.interaction,i=le(e);i>0&&(e.autoStartHoldTimer=setTimeout((function(){e.start(e.prepared,e.interactable,e.element)}),i))},"interactions:move":function(t){var e=t.interaction,i=t.duplicate;e.autoStartHoldTimer&&e.pointerWasMoved&&!i&&(clearTimeout(e.autoStartHoldTimer),e.autoStartHoldTimer=null)},"autoStart:before-start":function(t){var e=t.interaction;le(e)>0&&(e.prepared.name=null)}},getHoldDuration:le},he=de,ue={id:"auto-start",install:function(t){t.usePlugin(ae),t.usePlugin(he),t.usePlugin(ce)}},pe=function(t){return/^(always|never|auto)$/.test(t)?(this.options.preventDefault=t,this):w.bool(t)?(this.options.preventDefault=t?"always":"never",this):this.options.preventDefault};function fe(t){var e=t.interaction,i=t.event;e.interactable&&e.interactable.checkAndPreventDefault(i)}var ve={id:"core/interactablePreventDefault",install:function(t){var e=t.Interactable;e.prototype.preventDefault=pe,e.prototype.checkAndPreventDefault=function(e){return function(t,e,i){var n=t.options.preventDefault;if("never"!==n)if("always"!==n){if(e.events.supportsPassive&&/^touch(start|move)$/.test(i.type)){var o=b(i.target).document,r=e.getDocOptions(o);if(!r||!r.events||!1!==r.events.passive)return}/^(mouse|pointer|touch)*(down|start)/i.test(i.type)||w.element(i.target)&&R(i.target,"input,select,textarea,[contenteditable=true],[contenteditable=true] *")||i.preventDefault()}else i.preventDefault()}(this,t,e)},t.interactions.docEvents.push({type:"dragstart",listener:function(e){for(var i=0,n=t.interactions.list;i<n.length;i++){var o=n[i];if(o.element&&(o.element===e.target||M(o.element,e.target)))return void o.interactable.checkAndPreventDefault(e)}}})},listeners:["down","move","up","cancel"].reduce((function(t,e){return t["interactions:".concat(e)]=fe,t}),{})};function ge(t,e){if(e.phaselessTypes[t])return!0;for(var i in e.map)if(0===t.indexOf(i)&&t.substr(i.length)in e.phases)return!0;return!1}function me(t){var e={};for(var i in t){var n=t[i];w.plainObject(n)?e[i]=me(n):w.array(n)?e[i]=yt(n):e[i]=n}return e}var ye=function(){function t(e){o(this,t),this.states=[],this.startOffset={left:0,right:0,top:0,bottom:0},this.startDelta=void 0,this.result=void 0,this.endResult=void 0,this.startEdges=void 0,this.edges=void 0,this.interaction=void 0,this.interaction=e,this.result=be(),this.edges={left:!1,right:!1,top:!1,bottom:!1}}return s(t,[{key:"start",value:function(t,e){var i,n,o=t.phase,r=this.interaction,s=function(t){var e=t.interactable.options[t.prepared.name],i=e.modifiers;return i&&i.length?i:["snap","snapSize","snapEdges","restrict","restrictEdges","restrictSize"].map((function(t){var i=e[t];return i&&i.enabled&&{options:i,methods:i._methods}})).filter((function(t){return!!t}))}(r);this.prepareStates(s),this.startEdges=H({},r.edges),this.edges=H({},this.startEdges),this.startOffset=(n=e,(i=r.rect)?{left:n.x-i.left,top:n.y-i.top,right:i.right-n.x,bottom:i.bottom-n.y}:{left:0,top:0,right:0,bottom:0}),this.startDelta={x:0,y:0};var a=this.fillArg({phase:o,pageCoords:e,preEnd:!1});return this.result=be(),this.startAll(a),this.result=this.setAll(a)}},{key:"fillArg",value:function(t){var e=this.interaction;return t.interaction=e,t.interactable=e.interactable,t.element=e.element,t.rect||(t.rect=e.rect),t.edges||(t.edges=this.startEdges),t.startOffset=this.startOffset,t}},{key:"startAll",value:function(t){for(var e=0,i=this.states;e<i.length;e++){var n=i[e];n.methods.start&&(t.state=n,n.methods.start(t))}}},{key:"setAll",value:function(t){var e=t.phase,i=t.preEnd,n=t.skipModifiers,o=t.rect,r=t.edges;t.coords=H({},t.pageCoords),t.rect=H({},o),t.edges=H({},r);for(var s=n?this.states.slice(n):this.states,a=be(t.coords,t.rect),c=0;c<s.length;c++){var l,d=s[c],h=d.options,u=H({},t.coords),p=null;null!=(l=d.methods)&&l.set&&this.shouldDo(h,i,e)&&(t.state=d,p=d.methods.set(t),X(t.edges,t.rect,{x:t.coords.x-u.x,y:t.coords.y-u.y})),a.eventProps.push(p)}H(this.edges,t.edges),a.delta.x=t.coords.x-t.pageCoords.x,a.delta.y=t.coords.y-t.pageCoords.y,a.rectDelta.left=t.rect.left-o.left,a.rectDelta.right=t.rect.right-o.right,a.rectDelta.top=t.rect.top-o.top,a.rectDelta.bottom=t.rect.bottom-o.bottom;var f=this.result.coords,v=this.result.rect;if(f&&v){var g=a.rect.left!==v.left||a.rect.right!==v.right||a.rect.top!==v.top||a.rect.bottom!==v.bottom;a.changed=g||f.x!==a.coords.x||f.y!==a.coords.y}return a}},{key:"applyToInteraction",value:function(t){var e=this.interaction,i=t.phase,n=e.coords.cur,o=e.coords.start,r=this.result,s=this.startDelta,a=r.delta;"start"===i&&H(this.startDelta,r.delta);for(var c=0,l=[[o,s],[n,a]];c<l.length;c++){var d=l[c],h=d[0],u=d[1];h.page.x+=u.x,h.page.y+=u.y,h.client.x+=u.x,h.client.y+=u.y}var p=this.result.rectDelta,f=t.rect||e.rect;f.left+=p.left,f.right+=p.right,f.top+=p.top,f.bottom+=p.bottom,f.width=f.right-f.left,f.height=f.bottom-f.top}},{key:"setAndApply",value:function(t){var e=this.interaction,i=t.phase,n=t.preEnd,o=t.skipModifiers,r=this.setAll(this.fillArg({preEnd:n,phase:i,pageCoords:t.modifiedCoords||e.coords.cur.page}));if(this.result=r,!r.changed&&(!o||o<this.states.length)&&e.interacting())return!1;if(t.modifiedCoords){var s=e.coords.cur.page,a={x:t.modifiedCoords.x-s.x,y:t.modifiedCoords.y-s.y};r.coords.x+=a.x,r.coords.y+=a.y,r.delta.x+=a.x,r.delta.y+=a.y}this.applyToInteraction(t)}},{key:"beforeEnd",value:function(t){var e=t.interaction,i=t.event,n=this.states;if(n&&n.length){for(var o=!1,r=0;r<n.length;r++){var s=n[r];t.state=s;var a=s.options,c=s.methods,l=c.beforeEnd&&c.beforeEnd(t);if(l)return this.endResult=l,!1;o=o||!o&&this.shouldDo(a,!0,t.phase,!0)}o&&e.move({event:i,preEnd:!0})}}},{key:"stop",value:function(t){var e=t.interaction;if(this.states&&this.states.length){var i=H({states:this.states,interactable:e.interactable,element:e.element,rect:null},t);this.fillArg(i);for(var n=0,o=this.states;n<o.length;n++){var r=o[n];i.state=r,r.methods.stop&&r.methods.stop(i)}this.states=null,this.endResult=null}}},{key:"prepareStates",value:function(t){this.states=[];for(var e=0;e<t.length;e++){var i=t[e],n=i.options,o=i.methods,r=i.name;this.states.push({options:n,methods:o,index:e,name:r})}return this.states}},{key:"restoreInteractionCoords",value:function(t){var e=t.interaction,i=e.coords,n=e.rect,o=e.modification;if(o.result){for(var r=o.startDelta,s=o.result,a=s.delta,c=s.rectDelta,l=0,d=[[i.start,r],[i.cur,a]];l<d.length;l++){var h=d[l],u=h[0],p=h[1];u.page.x-=p.x,u.page.y-=p.y,u.client.x-=p.x,u.client.y-=p.y}n.left-=c.left,n.right-=c.right,n.top-=c.top,n.bottom-=c.bottom}}},{key:"shouldDo",value:function(t,e,i,n){return!(!t||!1===t.enabled||n&&!t.endOnly||t.endOnly&&!e||"start"===i&&!t.setStart)}},{key:"copyFrom",value:function(t){this.startOffset=t.startOffset,this.startDelta=t.startDelta,this.startEdges=t.startEdges,this.edges=t.edges,this.states=t.states.map((function(t){return me(t)})),this.result=be(H({},t.result.coords),H({},t.result.rect))}},{key:"destroy",value:function(){for(var t in this)this[t]=null}}]),t}();function be(t,e){return{rect:e,coords:t,delta:{x:0,y:0},rectDelta:{left:0,right:0,top:0,bottom:0},eventProps:[],changed:!0}}function _e(t,e){var i=t.defaults,n={start:t.start,set:t.set,beforeEnd:t.beforeEnd,stop:t.stop},o=function(t){var o=t||{};for(var r in o.enabled=!1!==o.enabled,i)r in o||(o[r]=i[r]);var s={options:o,methods:n,name:e,enable:function(){return o.enabled=!0,s},disable:function(){return o.enabled=!1,s}};return s};return e&&"string"==typeof e&&(o._defaults=i,o._methods=n),o}function xe(t){var e=t.iEvent,i=t.interaction.modification.result;i&&(e.modifiers=i.eventProps)}var we={id:"modifiers/base",before:["actions"],install:function(t){t.defaults.perAction.modifiers=[]},listeners:{"interactions:new":function(t){var e=t.interaction;e.modification=new ye(e)},"interactions:before-action-start":function(t){var e=t.interaction,i=t.interaction.modification;i.start(t,e.coords.start.page),e.edges=i.edges,i.applyToInteraction(t)},"interactions:before-action-move":function(t){var e=t.interaction,i=e.modification,n=i.setAndApply(t);return e.edges=i.edges,n},"interactions:before-action-end":function(t){var e=t.interaction,i=e.modification,n=i.beforeEnd(t);return e.edges=i.startEdges,n},"interactions:action-start":xe,"interactions:action-move":xe,"interactions:action-end":xe,"interactions:after-action-start":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:after-action-move":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:stop":function(t){return t.interaction.modification.stop(t)}}},$e=we,ke={base:{preventDefault:"auto",deltaSource:"page"},perAction:{enabled:!1,origin:{x:0,y:0}},actions:{}},Ee=function(t){c(i,t);var e=u(i);function i(t,n,r,s,a,c,l){var d;o(this,i),(d=e.call(this,t)).relatedTarget=null,d.screenX=void 0,d.screenY=void 0,d.button=void 0,d.buttons=void 0,d.ctrlKey=void 0,d.shiftKey=void 0,d.altKey=void 0,d.metaKey=void 0,d.page=void 0,d.client=void 0,d.delta=void 0,d.rect=void 0,d.x0=void 0,d.y0=void 0,d.t0=void 0,d.dt=void 0,d.duration=void 0,d.clientX0=void 0,d.clientY0=void 0,d.velocity=void 0,d.speed=void 0,d.swipe=void 0,d.axes=void 0,d.preEnd=void 0,a=a||t.element;var u=t.interactable,p=(u&&u.options||ke).deltaSource,f=G(u,a,r),v="start"===s,g="end"===s,m=v?h(d):t.prevEvent,y=v?t.coords.start:g?{page:m.page,client:m.client,timeStamp:t.coords.cur.timeStamp}:t.coords.cur;return d.page=H({},y.page),d.client=H({},y.client),d.rect=H({},t.rect),d.timeStamp=y.timeStamp,g||(d.page.x-=f.x,d.page.y-=f.y,d.client.x-=f.x,d.client.y-=f.y),d.ctrlKey=n.ctrlKey,d.altKey=n.altKey,d.shiftKey=n.shiftKey,d.metaKey=n.metaKey,d.button=n.button,d.buttons=n.buttons,d.target=a,d.currentTarget=a,d.preEnd=c,d.type=l||r+(s||""),d.interactable=u,d.t0=v?t.pointers[t.pointers.length-1].downTime:m.t0,d.x0=t.coords.start.page.x-f.x,d.y0=t.coords.start.page.y-f.y,d.clientX0=t.coords.start.client.x-f.x,d.clientY0=t.coords.start.client.y-f.y,d.delta=v||g?{x:0,y:0}:{x:d[p].x-m[p].x,y:d[p].y-m[p].y},d.dt=t.coords.delta.timeStamp,d.duration=d.timeStamp-d.t0,d.velocity=H({},t.coords.velocity[p]),d.speed=Q(d.velocity.x,d.velocity.y),d.swipe=g||"inertiastart"===s?d.getSwipe():null,d}return s(i,[{key:"getSwipe",value:function(){var t=this._interaction;if(t.prevEvent.speed<600||this.timeStamp-t.prevEvent.timeStamp>150)return null;var e=180*Math.atan2(t.prevEvent.velocityY,t.prevEvent.velocityX)/Math.PI;e<0&&(e+=360);var i=112.5<=e&&e<247.5,n=202.5<=e&&e<337.5;return{up:n,down:!n&&22.5<=e&&e<157.5,left:i,right:!i&&(292.5<=e||e<67.5),angle:e,speed:t.prevEvent.speed,velocity:{x:t.prevEvent.velocityX,y:t.prevEvent.velocityY}}}},{key:"preventDefault",value:function(){}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}}]),i}(gt);Object.defineProperties(Ee.prototype,{pageX:{get:function(){return this.page.x},set:function(t){this.page.x=t}},pageY:{get:function(){return this.page.y},set:function(t){this.page.y=t}},clientX:{get:function(){return this.client.x},set:function(t){this.client.x=t}},clientY:{get:function(){return this.client.y},set:function(t){this.client.y=t}},dx:{get:function(){return this.delta.x},set:function(t){this.delta.x=t}},dy:{get:function(){return this.delta.y},set:function(t){this.delta.y=t}},velocityX:{get:function(){return this.velocity.x},set:function(t){this.velocity.x=t}},velocityY:{get:function(){return this.velocity.y},set:function(t){this.velocity.y=t}}});var Se=s((function t(e,i,n,r,s){o(this,t),this.id=void 0,this.pointer=void 0,this.event=void 0,this.downTime=void 0,this.downTarget=void 0,this.id=e,this.pointer=i,this.event=n,this.downTime=r,this.downTarget=s})),Ce=function(t){return t.interactable="",t.element="",t.prepared="",t.pointerIsDown="",t.pointerWasMoved="",t._proxy="",t}({}),Ae=function(t){return t.start="",t.move="",t.end="",t.stop="",t.interacting="",t}({}),Oe=0,Pe=function(){function t(e){var i=this,n=e.pointerType,r=e.scopeFire;o(this,t),this.interactable=null,this.element=null,this.rect=null,this._rects=void 0,this.edges=null,this._scopeFire=void 0,this.prepared={name:null,axis:null,edges:null},this.pointerType=void 0,this.pointers=[],this.downEvent=null,this.downPointer={},this._latestPointer={pointer:null,event:null,eventTarget:null},this.prevEvent=null,this.pointerIsDown=!1,this.pointerWasMoved=!1,this._interacting=!1,this._ending=!1,this._stopped=!0,this._proxy=void 0,this.simulation=null,this.doMove=Kt((function(t){this.move(t)}),"The interaction.doMove() method has been renamed to interaction.move()"),this.coords={start:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},prev:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},cur:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},delta:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},velocity:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0}},this._id=Oe++,this._scopeFire=r,this.pointerType=n;var s=this;this._proxy={};var a=function(t){Object.defineProperty(i._proxy,t,{get:function(){return s[t]}})};for(var c in Ce)a(c);var l=function(t){Object.defineProperty(i._proxy,t,{value:function(){return s[t].apply(s,arguments)}})};for(var d in Ae)l(d);this._scopeFire("interactions:new",{interaction:this})}return s(t,[{key:"pointerMoveTolerance",get:function(){return 1}},{key:"pointerDown",value:function(t,e,i){var n=this.updatePointer(t,e,i,!0),o=this.pointers[n];this._scopeFire("interactions:down",{pointer:t,event:e,eventTarget:i,pointerIndex:n,pointerInfo:o,type:"down",interaction:this})}},{key:"start",value:function(t,e,i){return!(this.interacting()||!this.pointerIsDown||this.pointers.length<("gesture"===t.name?2:1)||!e.options[t.name].enabled)&&(Yt(this.prepared,t),this.interactable=e,this.element=i,this.rect=e.getRect(i),this.edges=this.prepared.edges?H({},this.prepared.edges):{left:!0,right:!0,top:!0,bottom:!0},this._stopped=!1,this._interacting=this._doPhase({interaction:this,event:this.downEvent,phase:"start"})&&!this._stopped,this._interacting)}},{key:"pointerMove",value:function(t,e,i){this.simulation||this.modification&&this.modification.endResult||this.updatePointer(t,e,i,!1);var n,o,r=this.coords.cur.page.x===this.coords.prev.page.x&&this.coords.cur.page.y===this.coords.prev.page.y&&this.coords.cur.client.x===this.coords.prev.client.x&&this.coords.cur.client.y===this.coords.prev.client.y;this.pointerIsDown&&!this.pointerWasMoved&&(n=this.coords.cur.client.x-this.coords.start.client.x,o=this.coords.cur.client.y-this.coords.start.client.y,this.pointerWasMoved=Q(n,o)>this.pointerMoveTolerance);var s,a,c,l=this.getPointerIndex(t),d={pointer:t,pointerIndex:l,pointerInfo:this.pointers[l],event:e,type:"move",eventTarget:i,dx:n,dy:o,duplicate:r,interaction:this};r||(s=this.coords.velocity,a=this.coords.delta,c=Math.max(a.timeStamp/1e3,.001),s.page.x=a.page.x/c,s.page.y=a.page.y/c,s.client.x=a.client.x/c,s.client.y=a.client.y/c,s.timeStamp=c),this._scopeFire("interactions:move",d),r||this.simulation||(this.interacting()&&(d.type=null,this.move(d)),this.pointerWasMoved&&it(this.coords.prev,this.coords.cur))}},{key:"move",value:function(t){t&&t.event||nt(this.coords.delta),(t=H({pointer:this._latestPointer.pointer,event:this._latestPointer.event,eventTarget:this._latestPointer.eventTarget,interaction:this},t||{})).phase="move",this._doPhase(t)}},{key:"pointerUp",value:function(t,e,i,n){var o=this.getPointerIndex(t);-1===o&&(o=this.updatePointer(t,e,i,!1));var r=/cancel$/i.test(e.type)?"cancel":"up";this._scopeFire("interactions:".concat(r),{pointer:t,pointerIndex:o,pointerInfo:this.pointers[o],event:e,eventTarget:i,type:r,curEventTarget:n,interaction:this}),this.simulation||this.end(e),this.removePointer(t,e)}},{key:"documentBlur",value:function(t){this.end(t),this._scopeFire("interactions:blur",{event:t,type:"blur",interaction:this})}},{key:"end",value:function(t){var e;this._ending=!0,t=t||this._latestPointer.event,this.interacting()&&(e=this._doPhase({event:t,interaction:this,phase:"end"})),this._ending=!1,!0===e&&this.stop()}},{key:"currentAction",value:function(){return this._interacting?this.prepared.name:null}},{key:"interacting",value:function(){return this._interacting}},{key:"stop",value:function(){this._scopeFire("interactions:stop",{interaction:this}),this.interactable=this.element=null,this._interacting=!1,this._stopped=!0,this.prepared.name=this.prevEvent=null}},{key:"getPointerIndex",value:function(t){var e=at(t);return"mouse"===this.pointerType||"pen"===this.pointerType?this.pointers.length-1:bt(this.pointers,(function(t){return t.id===e}))}},{key:"getPointerInfo",value:function(t){return this.pointers[this.getPointerIndex(t)]}},{key:"updatePointer",value:function(t,e,i,n){var o,r,s,a=at(t),c=this.getPointerIndex(t),l=this.pointers[c];return n=!1!==n&&(n||/(down|start)$/i.test(e.type)),l?l.pointer=t:(l=new Se(a,t,e,null,null),c=this.pointers.length,this.pointers.push(l)),ct(this.coords.cur,this.pointers.map((function(t){return t.pointer})),this._now()),o=this.coords.delta,r=this.coords.prev,s=this.coords.cur,o.page.x=s.page.x-r.page.x,o.page.y=s.page.y-r.page.y,o.client.x=s.client.x-r.client.x,o.client.y=s.client.y-r.client.y,o.timeStamp=s.timeStamp-r.timeStamp,n&&(this.pointerIsDown=!0,l.downTime=this.coords.cur.timeStamp,l.downTarget=i,et(this.downPointer,t),this.interacting()||(it(this.coords.start,this.coords.cur),it(this.coords.prev,this.coords.cur),this.downEvent=e,this.pointerWasMoved=!1)),this._updateLatestPointer(t,e,i),this._scopeFire("interactions:update-pointer",{pointer:t,event:e,eventTarget:i,down:n,pointerInfo:l,pointerIndex:c,interaction:this}),c}},{key:"removePointer",value:function(t,e){var i=this.getPointerIndex(t);if(-1!==i){var n=this.pointers[i];this._scopeFire("interactions:remove-pointer",{pointer:t,event:e,eventTarget:null,pointerIndex:i,pointerInfo:n,interaction:this}),this.pointers.splice(i,1),this.pointerIsDown=!1}}},{key:"_updateLatestPointer",value:function(t,e,i){this._latestPointer.pointer=t,this._latestPointer.event=e,this._latestPointer.eventTarget=i}},{key:"destroy",value:function(){this._latestPointer.pointer=null,this._latestPointer.event=null,this._latestPointer.eventTarget=null}},{key:"_createPreparedEvent",value:function(t,e,i,n){return new Ee(this,t,this.prepared.name,e,this.element,i,n)}},{key:"_fireEvent",value:function(t){var e;null==(e=this.interactable)||e.fire(t),(!this.prevEvent||t.timeStamp>=this.prevEvent.timeStamp)&&(this.prevEvent=t)}},{key:"_doPhase",value:function(t){var e=t.event,i=t.phase,n=t.preEnd,o=t.type,r=this.rect;if(r&&"move"===i&&(X(this.edges,r,this.coords.delta[this.interactable.options.deltaSource]),r.width=r.right-r.left,r.height=r.bottom-r.top),!1===this._scopeFire("interactions:before-action-".concat(i),t))return!1;var s=t.iEvent=this._createPreparedEvent(e,i,n,o);return this._scopeFire("interactions:action-".concat(i),t),"start"===i&&(this.prevEvent=s),this._fireEvent(s),this._scopeFire("interactions:after-action-".concat(i),t),!0}},{key:"_now",value:function(){return Date.now()}}]),t}();function Te(t){Me(t.interaction)}function Me(t){if(!function(t){return!(!t.offset.pending.x&&!t.offset.pending.y)}(t))return!1;var e=t.offset.pending;return Ie(t.coords.cur,e),Ie(t.coords.delta,e),X(t.edges,t.rect,e),e.x=0,e.y=0,!0}function ze(t){var e=t.x,i=t.y;this.offset.pending.x+=e,this.offset.pending.y+=i,this.offset.total.x+=e,this.offset.total.y+=i}function Ie(t,e){var i=t.page,n=t.client,o=e.x,r=e.y;i.x+=o,i.y+=r,n.x+=o,n.y+=r}Ae.offsetBy="";var Re={id:"offset",before:["modifiers","pointer-events","actions","inertia"],install:function(t){t.Interaction.prototype.offsetBy=ze},listeners:{"interactions:new":function(t){t.interaction.offset={total:{x:0,y:0},pending:{x:0,y:0}}},"interactions:update-pointer":function(t){return function(t){t.pointerIsDown&&(Ie(t.coords.cur,t.offset.total),t.offset.pending.x=0,t.offset.pending.y=0)}(t.interaction)},"interactions:before-action-start":Te,"interactions:before-action-move":Te,"interactions:before-action-end":function(t){var e=t.interaction;if(Me(e))return e.move({offset:!0}),e.end(),!1},"interactions:stop":function(t){var e=t.interaction;e.offset.total.x=0,e.offset.total.y=0,e.offset.pending.x=0,e.offset.pending.y=0}}},De=Re,je=function(){function t(e){o(this,t),this.active=!1,this.isModified=!1,this.smoothEnd=!1,this.allowResume=!1,this.modification=void 0,this.modifierCount=0,this.modifierArg=void 0,this.startCoords=void 0,this.t0=0,this.v0=0,this.te=0,this.targetOffset=void 0,this.modifiedOffset=void 0,this.currentOffset=void 0,this.lambda_v0=0,this.one_ve_v0=0,this.timeout=void 0,this.interaction=void 0,this.interaction=e}return s(t,[{key:"start",value:function(t){var e=this.interaction,i=Le(e);if(!i||!i.enabled)return!1;var n=e.coords.velocity.client,o=Q(n.x,n.y),r=this.modification||(this.modification=new ye(e));if(r.copyFrom(e.modification),this.t0=e._now(),this.allowResume=i.allowResume,this.v0=o,this.currentOffset={x:0,y:0},this.startCoords=e.coords.cur.page,this.modifierArg=r.fillArg({pageCoords:this.startCoords,preEnd:!0,phase:"inertiastart"}),this.t0-e.coords.cur.timeStamp<50&&o>i.minSpeed&&o>i.endSpeed)this.startInertia();else{if(r.result=r.setAll(this.modifierArg),!r.result.changed)return!1;this.startSmoothEnd()}return e.modification.result.rect=null,e.offsetBy(this.targetOffset),e._doPhase({interaction:e,event:t,phase:"inertiastart"}),e.offsetBy({x:-this.targetOffset.x,y:-this.targetOffset.y}),e.modification.result.rect=null,this.active=!0,e.simulation=this,!0}},{key:"startInertia",value:function(){var t=this,e=this.interaction.coords.velocity.client,i=Le(this.interaction),n=i.resistance,o=-Math.log(i.endSpeed/this.v0)/n;this.targetOffset={x:(e.x-o)/n,y:(e.y-o)/n},this.te=o,this.lambda_v0=n/this.v0,this.one_ve_v0=1-i.endSpeed/this.v0;var r=this.modification,s=this.modifierArg;s.pageCoords={x:this.startCoords.x+this.targetOffset.x,y:this.startCoords.y+this.targetOffset.y},r.result=r.setAll(s),r.result.changed&&(this.isModified=!0,this.modifiedOffset={x:this.targetOffset.x+r.result.delta.x,y:this.targetOffset.y+r.result.delta.y}),this.onNextFrame((function(){return t.inertiaTick()}))}},{key:"startSmoothEnd",value:function(){var t=this;this.smoothEnd=!0,this.isModified=!0,this.targetOffset={x:this.modification.result.delta.x,y:this.modification.result.delta.y},this.onNextFrame((function(){return t.smoothEndTick()}))}},{key:"onNextFrame",value:function(t){var e=this;this.timeout=Ft.request((function(){e.active&&t()}))}},{key:"inertiaTick",value:function(){var t,e,i,n,o,r,s,a=this,c=this.interaction,l=Le(c).resistance,d=(c._now()-this.t0)/1e3;if(d<this.te){var h,u=1-(Math.exp(-l*d)-this.lambda_v0)/this.one_ve_v0;this.isModified?(t=0,e=0,i=this.targetOffset.x,n=this.targetOffset.y,o=this.modifiedOffset.x,r=this.modifiedOffset.y,h={x:Ne(s=u,t,i,o),y:Ne(s,e,n,r)}):h={x:this.targetOffset.x*u,y:this.targetOffset.y*u};var p={x:h.x-this.currentOffset.x,y:h.y-this.currentOffset.y};this.currentOffset.x+=p.x,this.currentOffset.y+=p.y,c.offsetBy(p),c.move(),this.onNextFrame((function(){return a.inertiaTick()}))}else c.offsetBy({x:this.modifiedOffset.x-this.currentOffset.x,y:this.modifiedOffset.y-this.currentOffset.y}),this.end()}},{key:"smoothEndTick",value:function(){var t=this,e=this.interaction,i=e._now()-this.t0,n=Le(e).smoothEndDuration;if(i<n){var o={x:Fe(i,0,this.targetOffset.x,n),y:Fe(i,0,this.targetOffset.y,n)},r={x:o.x-this.currentOffset.x,y:o.y-this.currentOffset.y};this.currentOffset.x+=r.x,this.currentOffset.y+=r.y,e.offsetBy(r),e.move({skipModifiers:this.modifierCount}),this.onNextFrame((function(){return t.smoothEndTick()}))}else e.offsetBy({x:this.targetOffset.x-this.currentOffset.x,y:this.targetOffset.y-this.currentOffset.y}),this.end()}},{key:"resume",value:function(t){var e=t.pointer,i=t.event,n=t.eventTarget,o=this.interaction;o.offsetBy({x:-this.currentOffset.x,y:-this.currentOffset.y}),o.updatePointer(e,i,n,!0),o._doPhase({interaction:o,event:i,phase:"resume"}),it(o.coords.prev,o.coords.cur),this.stop()}},{key:"end",value:function(){this.interaction.move(),this.interaction.end(),this.stop()}},{key:"stop",value:function(){this.active=this.smoothEnd=!1,this.interaction.simulation=null,Ft.cancel(this.timeout)}}]),t}();function Le(t){var e=t.interactable,i=t.prepared;return e&&e.options&&i.name&&e.options[i.name].inertia}var Be={id:"inertia",before:["modifiers","actions"],install:function(t){var e=t.defaults;t.usePlugin(De),t.usePlugin($e),t.actions.phases.inertiastart=!0,t.actions.phases.resume=!0,e.perAction.inertia={enabled:!1,resistance:10,minSpeed:100,endSpeed:10,allowResume:!0,smoothEndDuration:300}},listeners:{"interactions:new":function(t){var e=t.interaction;e.inertia=new je(e)},"interactions:before-action-end":function(t){var e=t.interaction,i=t.event;return(!e._interacting||e.simulation||!e.inertia.start(i))&&null},"interactions:down":function(t){var e=t.interaction,i=t.eventTarget,n=e.inertia;if(n.active)for(var o=i;w.element(o);){if(o===e.element){n.resume(t);break}o=I(o)}},"interactions:stop":function(t){var e=t.interaction.inertia;e.active&&e.stop()},"interactions:before-action-resume":function(t){var e=t.interaction.modification;e.stop(t),e.start(t,t.interaction.coords.cur.page),e.applyToInteraction(t)},"interactions:before-action-inertiastart":function(t){return t.interaction.modification.setAndApply(t)},"interactions:action-resume":xe,"interactions:action-inertiastart":xe,"interactions:after-action-inertiastart":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:after-action-resume":function(t){return t.interaction.modification.restoreInteractionCoords(t)}}};function Ne(t,e,i,n){var o=1-t;return o*o*e+2*o*t*i+t*t*n}function Fe(t,e,i,n){return-i*(t/=n)*(t-2)+e}var Ue=Be;function Ve(t,e){for(var i=0;i<e.length;i++){var n=e[i];if(t.immediatePropagationStopped)break;n(t)}}var He=function(){function t(e){o(this,t),this.options=void 0,this.types={},this.propagationStopped=!1,this.immediatePropagationStopped=!1,this.global=void 0,this.options=H({},e||{})}return s(t,[{key:"fire",value:function(t){var e,i=this.global;(e=this.types[t.type])&&Ve(t,e),!t.propagationStopped&&i&&(e=i[t.type])&&Ve(t,e)}},{key:"on",value:function(t,e){var i=Z(t,e);for(t in i)this.types[t]=mt(this.types[t]||[],i[t])}},{key:"off",value:function(t,e){var i=Z(t,e);for(t in i){var n=this.types[t];if(n&&n.length)for(var o=0,r=i[t];o<r.length;o++){var s=r[o],a=n.indexOf(s);-1!==a&&n.splice(a,1)}}}},{key:"getRect",value:function(t){return null}}]),t}(),qe=function(){function t(e){o(this,t),this.currentTarget=void 0,this.originalEvent=void 0,this.type=void 0,this.originalEvent=e,et(this,e)}return s(t,[{key:"preventOriginalDefault",value:function(){this.originalEvent.preventDefault()}},{key:"stopPropagation",value:function(){this.originalEvent.stopPropagation()}},{key:"stopImmediatePropagation",value:function(){this.originalEvent.stopImmediatePropagation()}}]),t}();function We(t){return w.object(t)?{capture:!!t.capture,passive:!!t.passive}:{capture:!!t,passive:!1}}function Ke(t,e){return t===e||("boolean"==typeof t?!!e.capture===t&&0==!!e.passive:!!t.capture==!!e.capture&&!!t.passive==!!e.passive)}var Ye={id:"events",install:function(t){var e,i=[],n={},o=[],r={add:s,remove:a,addDelegate:function(t,e,i,r,a){var d=We(a);if(!n[i]){n[i]=[];for(var h=0;h<o.length;h++){var u=o[h];s(u,i,c),s(u,i,l,!0)}}var p=n[i],f=_t(p,(function(i){return i.selector===t&&i.context===e}));f||(f={selector:t,context:e,listeners:[]},p.push(f)),f.listeners.push({func:r,options:d})},removeDelegate:function(t,e,i,o,r){var s,d=We(r),h=n[i],u=!1;if(h)for(s=h.length-1;s>=0;s--){var p=h[s];if(p.selector===t&&p.context===e){for(var f=p.listeners,v=f.length-1;v>=0;v--){var g=f[v];if(g.func===o&&Ke(g.options,d)){f.splice(v,1),f.length||(h.splice(s,1),a(e,i,c),a(e,i,l,!0)),u=!0;break}}if(u)break}}},delegateListener:c,delegateUseCapture:l,delegatedEvents:n,documents:o,targets:i,supportsOptions:!1,supportsPassive:!1};function s(t,e,n,o){if(t.addEventListener){var s=We(o),a=_t(i,(function(e){return e.eventTarget===t}));a||(a={eventTarget:t,events:{}},i.push(a)),a.events[e]||(a.events[e]=[]),_t(a.events[e],(function(t){return t.func===n&&Ke(t.options,s)}))||(t.addEventListener(e,n,r.supportsOptions?s:s.capture),a.events[e].push({func:n,options:s}))}}function a(t,e,n,o){if(t.addEventListener&&t.removeEventListener){var s=bt(i,(function(e){return e.eventTarget===t})),c=i[s];if(c&&c.events)if("all"!==e){var l=!1,d=c.events[e];if(d){if("all"===n){for(var h=d.length-1;h>=0;h--){var u=d[h];a(t,e,u.func,u.options)}return}for(var p=We(o),f=0;f<d.length;f++){var v=d[f];if(v.func===n&&Ke(v.options,p)){t.removeEventListener(e,n,r.supportsOptions?p:p.capture),d.splice(f,1),0===d.length&&(delete c.events[e],l=!0);break}}}l&&!Object.keys(c.events).length&&i.splice(s,1)}else for(e in c.events)c.events.hasOwnProperty(e)&&a(t,e,"all")}}function c(t,e){for(var i=We(e),o=new qe(t),r=n[t.type],s=vt(t)[0],a=s;w.element(a);){for(var c=0;c<r.length;c++){var l=r[c],d=l.selector,h=l.context;if(R(a,d)&&M(h,s)&&M(h,a)){var u=l.listeners;o.currentTarget=a;for(var p=0;p<u.length;p++){var f=u[p];Ke(f.options,i)&&f.func(o)}}}a=I(a)}}function l(t){return c(t,!0)}return null==(e=t.document)||e.createElement("div").addEventListener("test",null,{get capture(){return r.supportsOptions=!0},get passive(){return r.supportsPassive=!0}}),t.events=r,r}},Xe={methodOrder:["simulationResume","mouseOrPen","hasPointer","idle"],search:function(t){for(var e=0,i=Xe.methodOrder;e<i.length;e++){var n=i[e],o=Xe[n](t);if(o)return o}return null},simulationResume:function(t){var e=t.pointerType,i=t.eventType,n=t.eventTarget,o=t.scope;if(!/down|start/i.test(i))return null;for(var r=0,s=o.interactions.list;r<s.length;r++){var a=s[r],c=n;if(a.simulation&&a.simulation.allowResume&&a.pointerType===e)for(;c;){if(c===a.element)return a;c=I(c)}}return null},mouseOrPen:function(t){var e,i=t.pointerId,n=t.pointerType,o=t.eventType,r=t.scope;if("mouse"!==n&&"pen"!==n)return null;for(var s=0,a=r.interactions.list;s<a.length;s++){var c=a[s];if(c.pointerType===n){if(c.simulation&&!Ge(c,i))continue;if(c.interacting())return c;e||(e=c)}}if(e)return e;for(var l=0,d=r.interactions.list;l<d.length;l++){var h=d[l];if(!(h.pointerType!==n||/down/i.test(o)&&h.simulation))return h}return null},hasPointer:function(t){for(var e=t.pointerId,i=0,n=t.scope.interactions.list;i<n.length;i++){var o=n[i];if(Ge(o,e))return o}return null},idle:function(t){for(var e=t.pointerType,i=0,n=t.scope.interactions.list;i<n.length;i++){var o=n[i];if(1===o.pointers.length){var r=o.interactable;if(r&&(!r.options.gesture||!r.options.gesture.enabled))continue}else if(o.pointers.length>=2)continue;if(!o.interacting()&&e===o.pointerType)return o}return null}};function Ge(t,e){return t.pointers.some((function(t){return t.id===e}))}var Ze=Xe,Je=["pointerDown","pointerMove","pointerUp","updatePointer","removePointer","windowBlur"];function Qe(t,e){return function(i){var n=e.interactions.list,o=ft(i),r=vt(i),s=r[0],a=r[1],c=[];if(/^touch/.test(i.type)){e.prevTouchTime=e.now();for(var l=0,d=i.changedTouches;l<d.length;l++){var h=d[l],u={pointer:h,pointerId:at(h),pointerType:o,eventType:i.type,eventTarget:s,curEventTarget:a,scope:e},p=ti(u);c.push([u.pointer,u.eventTarget,u.curEventTarget,p])}}else{var f=!1;if(!T.supportsPointerEvent&&/mouse/.test(i.type)){for(var v=0;v<n.length&&!f;v++)f="mouse"!==n[v].pointerType&&n[v].pointerIsDown;f=f||e.now()-e.prevTouchTime<500||0===i.timeStamp}if(!f){var g={pointer:i,pointerId:at(i),pointerType:o,eventType:i.type,curEventTarget:a,eventTarget:s,scope:e},m=ti(g);c.push([g.pointer,g.eventTarget,g.curEventTarget,m])}}for(var y=0;y<c.length;y++){var b=c[y],_=b[0],x=b[1],w=b[2];b[3][t](_,i,x,w)}}}function ti(t){var e=t.pointerType,i=t.scope,n={interaction:Ze.search(t),searchDetails:t};return i.fire("interactions:find",n),n.interaction||i.interactions.new({pointerType:e})}function ei(t,e){var i=t.doc,n=t.scope,o=t.options,r=n.interactions.docEvents,s=n.events,a=s[e];for(var c in n.browser.isIOS&&!o.events&&(o.events={passive:!1}),s.delegatedEvents)a(i,c,s.delegateListener),a(i,c,s.delegateUseCapture,!0);for(var l=o&&o.events,d=0;d<r.length;d++){var h=r[d];a(i,h.type,h.listener,l)}}var ii={id:"core/interactions",install:function(t){for(var e={},i=0;i<Je.length;i++){var n=Je[i];e[n]=Qe(n,t)}var r,a=T.pEventTypes;function l(){for(var e=0,i=t.interactions.list;e<i.length;e++){var n=i[e];if(n.pointerIsDown&&"touch"===n.pointerType&&!n._interacting)for(var o=function(){var e=s[r];t.documents.some((function(t){return M(t.doc,e.downTarget)}))||n.removePointer(e.pointer,e.event)},r=0,s=n.pointers;r<s.length;r++)o()}}(r=O.PointerEvent?[{type:a.down,listener:l},{type:a.down,listener:e.pointerDown},{type:a.move,listener:e.pointerMove},{type:a.up,listener:e.pointerUp},{type:a.cancel,listener:e.pointerUp}]:[{type:"mousedown",listener:e.pointerDown},{type:"mousemove",listener:e.pointerMove},{type:"mouseup",listener:e.pointerUp},{type:"touchstart",listener:l},{type:"touchstart",listener:e.pointerDown},{type:"touchmove",listener:e.pointerMove},{type:"touchend",listener:e.pointerUp},{type:"touchcancel",listener:e.pointerUp}]).push({type:"blur",listener:function(e){for(var i=0,n=t.interactions.list;i<n.length;i++)n[i].documentBlur(e)}}),t.prevTouchTime=0,t.Interaction=function(e){c(n,e);var i=u(n);function n(){return o(this,n),i.apply(this,arguments)}return s(n,[{key:"pointerMoveTolerance",get:function(){return t.interactions.pointerMoveTolerance},set:function(e){t.interactions.pointerMoveTolerance=e}},{key:"_now",value:function(){return t.now()}}]),n}(Pe),t.interactions={list:[],new:function(e){e.scopeFire=function(e,i){return t.fire(e,i)};var i=new t.Interaction(e);return t.interactions.list.push(i),i},listeners:e,docEvents:r,pointerMoveTolerance:1},t.usePlugin(ve)},listeners:{"scope:add-document":function(t){return ei(t,"add")},"scope:remove-document":function(t){return ei(t,"remove")},"interactable:unset":function(t,e){for(var i=t.interactable,n=e.interactions.list.length-1;n>=0;n--){var o=e.interactions.list[n];o.interactable===i&&(o.stop(),e.fire("interactions:destroy",{interaction:o}),o.destroy(),e.interactions.list.length>2&&e.interactions.list.splice(n,1))}}},onDocSignal:ei,doOnInteractions:Qe,methodNames:Je},ni=ii,oi=function(t){return t[t.On=0]="On",t[t.Off=1]="Off",t}(oi||{}),ri=function(){function t(e,i,n,r){o(this,t),this.target=void 0,this.options=void 0,this._actions=void 0,this.events=new He,this._context=void 0,this._win=void 0,this._doc=void 0,this._scopeEvents=void 0,this._actions=i.actions,this.target=e,this._context=i.context||n,this._win=b(V(e)?this._context:e),this._doc=this._win.document,this._scopeEvents=r,this.set(i)}return s(t,[{key:"_defaults",get:function(){return{base:{},perAction:{},actions:{}}}},{key:"setOnEvents",value:function(t,e){return w.func(e.onstart)&&this.on("".concat(t,"start"),e.onstart),w.func(e.onmove)&&this.on("".concat(t,"move"),e.onmove),w.func(e.onend)&&this.on("".concat(t,"end"),e.onend),w.func(e.oninertiastart)&&this.on("".concat(t,"inertiastart"),e.oninertiastart),this}},{key:"updatePerActionListeners",value:function(t,e,i){var n,o=this,r=null==(n=this._actions.map[t])?void 0:n.filterEventType,s=function(t){return(null==r||r(t))&&ge(t,o._actions)};(w.array(e)||w.object(e))&&this._onOff(oi.Off,t,e,void 0,s),(w.array(i)||w.object(i))&&this._onOff(oi.On,t,i,void 0,s)}},{key:"setPerAction",value:function(t,e){var i=this._defaults;for(var n in e){var o=n,r=this.options[t],s=e[o];"listeners"===o&&this.updatePerActionListeners(t,r.listeners,s),w.array(s)?r[o]=yt(s):w.plainObject(s)?(r[o]=H(r[o]||{},me(s)),w.object(i.perAction[o])&&"enabled"in i.perAction[o]&&(r[o].enabled=!1!==s.enabled)):w.bool(s)&&w.object(i.perAction[o])?r[o].enabled=s:r[o]=s}}},{key:"getRect",value:function(t){return t=t||(w.element(this.target)?this.target:null),w.string(this.target)&&(t=t||this._context.querySelector(this.target)),F(t)}},{key:"rectChecker",value:function(t){var e=this;return w.func(t)?(this.getRect=function(i){var n=H({},t.apply(e,i));return"width"in n||(n.width=n.right-n.left,n.height=n.bottom-n.top),n},this):null===t?(delete this.getRect,this):this.getRect}},{key:"_backCompatOption",value:function(t,e){if(V(e)||w.object(e)){for(var i in this.options[t]=e,this._actions.map)this.options[i][t]=e;return this}return this.options[t]}},{key:"origin",value:function(t){return this._backCompatOption("origin",t)}},{key:"deltaSource",value:function(t){return"page"===t||"client"===t?(this.options.deltaSource=t,this):this.options.deltaSource}},{key:"getAllElements",value:function(){var t=this.target;return w.string(t)?Array.from(this._context.querySelectorAll(t)):w.func(t)&&t.getAllElements?t.getAllElements():w.element(t)?[t]:[]}},{key:"context",value:function(){return this._context}},{key:"inContext",value:function(t){return this._context===t.ownerDocument||M(this._context,t)}},{key:"testIgnoreAllow",value:function(t,e,i){return!this.testIgnore(t.ignoreFrom,e,i)&&this.testAllow(t.allowFrom,e,i)}},{key:"testAllow",value:function(t,e,i){return!t||!!w.element(i)&&(w.string(t)?L(i,t,e):!!w.element(t)&&M(t,i))}},{key:"testIgnore",value:function(t,e,i){return!(!t||!w.element(i))&&(w.string(t)?L(i,t,e):!!w.element(t)&&M(t,i))}},{key:"fire",value:function(t){return this.events.fire(t),this}},{key:"_onOff",value:function(t,e,i,n,o){w.object(e)&&!w.array(e)&&(n=i,i=null);var r=Z(e,i,o);for(var s in r){"wheel"===s&&(s=T.wheelEvent);for(var a=0,c=r[s];a<c.length;a++){var l=c[a];ge(s,this._actions)?this.events[t===oi.On?"on":"off"](s,l):w.string(this.target)?this._scopeEvents[t===oi.On?"addDelegate":"removeDelegate"](this.target,this._context,s,l,n):this._scopeEvents[t===oi.On?"add":"remove"](this.target,s,l,n)}}return this}},{key:"on",value:function(t,e,i){return this._onOff(oi.On,t,e,i)}},{key:"off",value:function(t,e,i){return this._onOff(oi.Off,t,e,i)}},{key:"set",value:function(t){var e=this._defaults;for(var i in w.object(t)||(t={}),this.options=me(e.base),this._actions.methodDict){var n=i,o=this._actions.methodDict[n];this.options[n]={},this.setPerAction(n,H(H({},e.perAction),e.actions[n])),this[o](t[n])}for(var r in t)"getRect"!==r?w.func(this[r])&&this[r](t[r]):this.rectChecker(t.getRect);return this}},{key:"unset",value:function(){if(w.string(this.target))for(var t in this._scopeEvents.delegatedEvents)for(var e=this._scopeEvents.delegatedEvents[t],i=e.length-1;i>=0;i--){var n=e[i],o=n.selector,r=n.context,s=n.listeners;o===this.target&&r===this._context&&e.splice(i,1);for(var a=s.length-1;a>=0;a--)this._scopeEvents.removeDelegate(this.target,this._context,t,s[a][0],s[a][1])}else this._scopeEvents.remove(this.target,"all")}}]),t}(),si=function(){function t(e){var i=this;o(this,t),this.list=[],this.selectorMap={},this.scope=void 0,this.scope=e,e.addListeners({"interactable:unset":function(t){var e=t.interactable,n=e.target,o=w.string(n)?i.selectorMap[n]:n[i.scope.id],r=bt(o,(function(t){return t===e}));o.splice(r,1)}})}return s(t,[{key:"new",value:function(t,e){e=H(e||{},{actions:this.scope.actions});var i=new this.scope.Interactable(t,e,this.scope.document,this.scope.events);return this.scope.addDocument(i._doc),this.list.push(i),w.string(t)?(this.selectorMap[t]||(this.selectorMap[t]=[]),this.selectorMap[t].push(i)):(i.target[this.scope.id]||Object.defineProperty(t,this.scope.id,{value:[],configurable:!0}),t[this.scope.id].push(i)),this.scope.fire("interactable:new",{target:t,options:e,interactable:i,win:this.scope._win}),i}},{key:"getExisting",value:function(t,e){var i=e&&e.context||this.scope.document,n=w.string(t),o=n?this.selectorMap[t]:t[this.scope.id];if(o)return _t(o,(function(e){return e._context===i&&(n||e.inContext(t))}))}},{key:"forEachMatch",value:function(t,e){for(var i=0,n=this.list;i<n.length;i++){var o=n[i],r=void 0;if((w.string(o.target)?w.element(t)&&R(t,o.target):t===o.target)&&o.inContext(t)&&(r=e(o)),void 0!==r)return r}}}]),t}(),ai=function(){function t(){var e=this;o(this,t),this.id="__interact_scope_".concat(Math.floor(100*Math.random())),this.isInitialized=!1,this.listenerMaps=[],this.browser=T,this.defaults=me(ke),this.Eventable=He,this.actions={map:{},phases:{start:!0,move:!0,end:!0},methodDict:{},phaselessTypes:{}},this.interactStatic=function(t){var e=function e(i,n){var o=t.interactables.getExisting(i,n);return o||((o=t.interactables.new(i,n)).events.global=e.globalEvents),o};return e.getPointerAverage=dt,e.getTouchBBox=ht,e.getTouchDistance=ut,e.getTouchAngle=pt,e.getElementRect=F,e.getElementClientRect=N,e.matchesSelector=R,e.closest=z,e.globalEvents={},e.version="1.10.27",e.scope=t,e.use=function(t,e){return this.scope.usePlugin(t,e),this},e.isSet=function(t,e){return!!this.scope.interactables.get(t,e&&e.context)},e.on=Kt((function(t,e,i){if(w.string(t)&&-1!==t.search(" ")&&(t=t.trim().split(/ +/)),w.array(t)){for(var n=0,o=t;n<o.length;n++){var r=o[n];this.on(r,e,i)}return this}if(w.object(t)){for(var s in t)this.on(s,t[s],e);return this}return ge(t,this.scope.actions)?this.globalEvents[t]?this.globalEvents[t].push(e):this.globalEvents[t]=[e]:this.scope.events.add(this.scope.document,t,e,{options:i}),this}),"The interact.on() method is being deprecated"),e.off=Kt((function(t,e,i){if(w.string(t)&&-1!==t.search(" ")&&(t=t.trim().split(/ +/)),w.array(t)){for(var n=0,o=t;n<o.length;n++){var r=o[n];this.off(r,e,i)}return this}if(w.object(t)){for(var s in t)this.off(s,t[s],e);return this}var a;return ge(t,this.scope.actions)?t in this.globalEvents&&-1!==(a=this.globalEvents[t].indexOf(e))&&this.globalEvents[t].splice(a,1):this.scope.events.remove(this.scope.document,t,e,i),this}),"The interact.off() method is being deprecated"),e.debug=function(){return this.scope},e.supportsTouch=function(){return T.supportsTouch},e.supportsPointerEvent=function(){return T.supportsPointerEvent},e.stop=function(){for(var t=0,e=this.scope.interactions.list;t<e.length;t++)e[t].stop();return this},e.pointerMoveTolerance=function(t){return w.number(t)?(this.scope.interactions.pointerMoveTolerance=t,this):this.scope.interactions.pointerMoveTolerance},e.addDocument=function(t,e){this.scope.addDocument(t,e)},e.removeDocument=function(t){this.scope.removeDocument(t)},e}(this),this.InteractEvent=Ee,this.Interactable=void 0,this.interactables=new si(this),this._win=void 0,this.document=void 0,this.window=void 0,this.documents=[],this._plugins={list:[],map:{}},this.onWindowUnload=function(t){return e.removeDocument(t.target)};var i=this;this.Interactable=function(t){c(n,t);var e=u(n);function n(){return o(this,n),e.apply(this,arguments)}return s(n,[{key:"_defaults",get:function(){return i.defaults}},{key:"set",value:function(t){return p(l(n.prototype),"set",this).call(this,t),i.fire("interactable:set",{options:t,interactable:this}),this}},{key:"unset",value:function(){p(l(n.prototype),"unset",this).call(this);var t=i.interactables.list.indexOf(this);t<0||(i.interactables.list.splice(t,1),i.fire("interactable:unset",{interactable:this}))}}]),n}(ri)}return s(t,[{key:"addListeners",value:function(t,e){this.listenerMaps.push({id:e,map:t})}},{key:"fire",value:function(t,e){for(var i=0,n=this.listenerMaps;i<n.length;i++){var o=n[i].map[t];if(o&&!1===o(e,this,t))return!1}}},{key:"init",value:function(t){return this.isInitialized?this:function(t,e){return t.isInitialized=!0,w.window(e)&&y(e),O.init(e),T.init(e),Ft.init(e),t.window=e,t.document=e.document,t.usePlugin(ni),t.usePlugin(Ye),t}(this,t)}},{key:"pluginIsInstalled",value:function(t){var e=t.id;return e?!!this._plugins.map[e]:-1!==this._plugins.list.indexOf(t)}},{key:"usePlugin",value:function(t,e){if(!this.isInitialized)return this;if(this.pluginIsInstalled(t))return this;if(t.id&&(this._plugins.map[t.id]=t),this._plugins.list.push(t),t.install&&t.install(this,e),t.listeners&&t.before){for(var i=0,n=this.listenerMaps.length,o=t.before.reduce((function(t,e){return t[e]=!0,t[ci(e)]=!0,t}),{});i<n;i++){var r=this.listenerMaps[i].id;if(r&&(o[r]||o[ci(r)]))break}this.listenerMaps.splice(i,0,{id:t.id,map:t.listeners})}else t.listeners&&this.listenerMaps.push({id:t.id,map:t.listeners});return this}},{key:"addDocument",value:function(t,e){if(-1!==this.getDocIndex(t))return!1;var i=b(t);e=e?H({},e):{},this.documents.push({doc:t,options:e}),this.events.documents.push(t),t!==this.document&&this.events.add(i,"unload",this.onWindowUnload),this.fire("scope:add-document",{doc:t,window:i,scope:this,options:e})}},{key:"removeDocument",value:function(t){var e=this.getDocIndex(t),i=b(t),n=this.documents[e].options;this.events.remove(i,"unload",this.onWindowUnload),this.documents.splice(e,1),this.events.documents.splice(e,1),this.fire("scope:remove-document",{doc:t,window:i,scope:this,options:n})}},{key:"getDocIndex",value:function(t){for(var e=0;e<this.documents.length;e++)if(this.documents[e].doc===t)return e;return-1}},{key:"getDocOptions",value:function(t){var e=this.getDocIndex(t);return-1===e?null:this.documents[e].options}},{key:"now",value:function(){return(this.window.Date||Date).now()}}]),t}();function ci(t){return t&&t.replace(/\/.*$/,"")}var li=new ai,di=li.interactStatic,hi="undefined"!=typeof globalThis?globalThis:window;li.init(hi);var ui=Object.freeze({__proto__:null,edgeTarget:function(){},elements:function(){},grid:function(t){var e=[["x","y"],["left","top"],["right","bottom"],["width","height"]].filter((function(e){var i=e[0],n=e[1];return i in t||n in t})),i=function(i,n){for(var o=t.range,r=t.limits,s=void 0===r?{left:-1/0,right:1/0,top:-1/0,bottom:1/0}:r,a=t.offset,c=void 0===a?{x:0,y:0}:a,l={range:o,grid:t,x:null,y:null},d=0;d<e.length;d++){var h=e[d],u=h[0],p=h[1],f=Math.round((i-c.x)/t[u]),v=Math.round((n-c.y)/t[p]);l[u]=Math.max(s.left,Math.min(s.right,f*t[u]+c.x)),l[p]=Math.max(s.top,Math.min(s.bottom,v*t[p]+c.y))}return l};return i.grid=t,i.coordFields=e,i}}),pi={id:"snappers",install:function(t){var e=t.interactStatic;e.snappers=H(e.snappers||{},ui),e.createSnapGrid=e.snappers.grid}},fi=pi,vi={start:function(t){var e=t.state,n=t.rect,o=t.edges,r=t.pageCoords,s=e.options,a=s.ratio,c=s.enabled,l=e.options,d=l.equalDelta,h=l.modifiers;"preserve"===a&&(a=n.width/n.height),e.startCoords=H({},r),e.startRect=H({},n),e.ratio=a,e.equalDelta=d;var u=e.linkedEdges={top:o.top||o.left&&!o.bottom,left:o.left||o.top&&!o.right,bottom:o.bottom||o.right&&!o.top,right:o.right||o.bottom&&!o.left};if(e.xIsPrimaryAxis=!(!o.left&&!o.right),e.equalDelta){var p=(u.left?1:-1)*(u.top?1:-1);e.edgeSign={x:p,y:p}}else e.edgeSign={x:u.left?-1:1,y:u.top?-1:1};if(!1!==c&&H(o,u),null!=h&&h.length){var f=new ye(t.interaction);f.copyFrom(t.interaction.modification),f.prepareStates(h),e.subModification=f,f.startAll(i({},t))}},set:function(t){var e=t.state,n=t.rect,o=t.coords,r=e.linkedEdges,s=H({},o),a=e.equalDelta?gi:mi;if(H(t.edges,r),a(e,e.xIsPrimaryAxis,o,n),!e.subModification)return null;var c=H({},n);X(r,c,{x:o.x-s.x,y:o.y-s.y});var l=e.subModification.setAll(i(i({},t),{},{rect:c,edges:r,pageCoords:o,prevCoords:o,prevRect:c})),d=l.delta;return l.changed&&(a(e,Math.abs(d.x)>Math.abs(d.y),l.coords,l.rect),H(o,l.coords)),l.eventProps},defaults:{ratio:"preserve",equalDelta:!1,modifiers:[],enabled:!1}};function gi(t,e,i){var n=t.startCoords,o=t.edgeSign;e?i.y=n.y+(i.x-n.x)*o.y:i.x=n.x+(i.y-n.y)*o.x}function mi(t,e,i,n){var o=t.startRect,r=t.startCoords,s=t.ratio,a=t.edgeSign;if(e){var c=n.width/s;i.y=r.y+(c-o.height)*a.y}else{var l=n.height*s;i.x=r.x+(l-o.width)*a.x}}var yi=_e(vi,"aspectRatio"),bi=function(){};bi._defaults={};var _i=bi;function xi(t,e,i){return w.func(t)?W(t,e.interactable,e.element,[i.x,i.y,e]):W(t,e.interactable,e.element)}var wi={start:function(t){var e=t.rect,i=t.startOffset,n=t.state,o=t.interaction,r=t.pageCoords,s=n.options,a=s.elementRect,c=H({left:0,top:0,right:0,bottom:0},s.offset||{});if(e&&a){var l=xi(s.restriction,o,r);if(l){var d=l.right-l.left-e.width,h=l.bottom-l.top-e.height;d<0&&(c.left+=d,c.right+=d),h<0&&(c.top+=h,c.bottom+=h)}c.left+=i.left-e.width*a.left,c.top+=i.top-e.height*a.top,c.right+=i.right-e.width*(1-a.right),c.bottom+=i.bottom-e.height*(1-a.bottom)}n.offset=c},set:function(t){var e=t.coords,i=t.interaction,n=t.state,o=n.options,r=n.offset,s=xi(o.restriction,i,e);if(s){var a=function(t){return!t||"left"in t&&"top"in t||((t=H({},t)).left=t.x||0,t.top=t.y||0,t.right=t.right||t.left+t.width,t.bottom=t.bottom||t.top+t.height),t}(s);e.x=Math.max(Math.min(a.right-r.right,e.x),a.left+r.left),e.y=Math.max(Math.min(a.bottom-r.bottom,e.y),a.top+r.top)}},defaults:{restriction:null,elementRect:null,offset:null,endOnly:!1,enabled:!1}},$i=_e(wi,"restrict"),ki={top:1/0,left:1/0,bottom:-1/0,right:-1/0},Ei={top:-1/0,left:-1/0,bottom:1/0,right:1/0};function Si(t,e){for(var i=0,n=["top","left","bottom","right"];i<n.length;i++){var o=n[i];o in t||(t[o]=e[o])}return t}var Ci={noInner:ki,noOuter:Ei,start:function(t){var e,i=t.interaction,n=t.startOffset,o=t.state,r=o.options;r&&(e=K(xi(r.offset,i,i.coords.start.page))),e=e||{x:0,y:0},o.offset={top:e.y+n.top,left:e.x+n.left,bottom:e.y-n.bottom,right:e.x-n.right}},set:function(t){var e=t.coords,i=t.edges,n=t.interaction,o=t.state,r=o.offset,s=o.options;if(i){var a=H({},e),c=xi(s.inner,n,a)||{},l=xi(s.outer,n,a)||{};Si(c,ki),Si(l,Ei),i.top?e.y=Math.min(Math.max(l.top+r.top,a.y),c.top+r.top):i.bottom&&(e.y=Math.max(Math.min(l.bottom+r.bottom,a.y),c.bottom+r.bottom)),i.left?e.x=Math.min(Math.max(l.left+r.left,a.x),c.left+r.left):i.right&&(e.x=Math.max(Math.min(l.right+r.right,a.x),c.right+r.right))}},defaults:{inner:null,outer:null,offset:null,endOnly:!1,enabled:!1}},Ai=_e(Ci,"restrictEdges"),Oi=H({get elementRect(){return{top:0,left:0,bottom:1,right:1}},set elementRect(t){}},wi.defaults),Pi=_e({start:wi.start,set:wi.set,defaults:Oi},"restrictRect"),Ti={width:-1/0,height:-1/0},Mi={width:1/0,height:1/0},zi=_e({start:function(t){return Ci.start(t)},set:function(t){var e=t.interaction,i=t.state,n=t.rect,o=t.edges,r=i.options;if(o){var s=Y(xi(r.min,e,t.coords))||Ti,a=Y(xi(r.max,e,t.coords))||Mi;i.options={endOnly:r.endOnly,inner:H({},Ci.noInner),outer:H({},Ci.noOuter)},o.top?(i.options.inner.top=n.bottom-s.height,i.options.outer.top=n.bottom-a.height):o.bottom&&(i.options.inner.bottom=n.top+s.height,i.options.outer.bottom=n.top+a.height),o.left?(i.options.inner.left=n.right-s.width,i.options.outer.left=n.right-a.width):o.right&&(i.options.inner.right=n.left+s.width,i.options.outer.right=n.left+a.width),Ci.set(t),i.options=r}},defaults:{min:null,max:null,endOnly:!1,enabled:!1}},"restrictSize"),Ii={start:function(t){var e,i=t.interaction,n=t.interactable,o=t.element,r=t.rect,s=t.state,a=t.startOffset,c=s.options,l=c.offsetWithOrigin?function(t){var e=t.interaction.element;return K(W(t.state.options.origin,null,null,[e]))||G(t.interactable,e,t.interaction.prepared.name)}(t):{x:0,y:0};if("startCoords"===c.offset)e={x:i.coords.start.page.x,y:i.coords.start.page.y};else{var d=W(c.offset,n,o,[i]);(e=K(d)||{x:0,y:0}).x+=l.x,e.y+=l.y}var h=c.relativePoints;s.offsets=r&&h&&h.length?h.map((function(t,i){return{index:i,relativePoint:t,x:a.left-r.width*t.x+e.x,y:a.top-r.height*t.y+e.y}})):[{index:0,relativePoint:null,x:e.x,y:e.y}]},set:function(t){var e=t.interaction,i=t.coords,n=t.state,o=n.options,r=n.offsets,s=G(e.interactable,e.element,e.prepared.name),a=H({},i),c=[];o.offsetWithOrigin||(a.x-=s.x,a.y-=s.y);for(var l=0,d=r;l<d.length;l++)for(var h=d[l],u=a.x-h.x,p=a.y-h.y,f=0,v=o.targets.length;f<v;f++){var g=o.targets[f],m=void 0;(m=w.func(g)?g(u,p,e._proxy,h,f):g)&&c.push({x:(w.number(m.x)?m.x:u)+h.x,y:(w.number(m.y)?m.y:p)+h.y,range:w.number(m.range)?m.range:o.range,source:g,index:f,offset:h})}for(var y={target:null,inRange:!1,distance:0,range:0,delta:{x:0,y:0}},b=0;b<c.length;b++){var _=c[b],x=_.range,$=_.x-a.x,k=_.y-a.y,E=Q($,k),S=E<=x;x===1/0&&y.inRange&&y.range!==1/0&&(S=!1),y.target&&!(S?y.inRange&&x!==1/0?E/x<y.distance/y.range:x===1/0&&y.range!==1/0||E<y.distance:!y.inRange&&E<y.distance)||(y.target=_,y.distance=E,y.range=x,y.inRange=S,y.delta.x=$,y.delta.y=k)}return y.inRange&&(i.x=y.target.x,i.y=y.target.y),n.closest=y,y},defaults:{range:1/0,targets:null,offset:null,offsetWithOrigin:!0,origin:null,relativePoints:null,endOnly:!1,enabled:!1}},Ri=_e(Ii,"snap"),Di={start:function(t){var e=t.state,i=t.edges,n=e.options;if(!i)return null;t.state={options:{targets:null,relativePoints:[{x:i.left?0:1,y:i.top?0:1}],offset:n.offset||"self",origin:{x:0,y:0},range:n.range}},e.targetFields=e.targetFields||[["width","height"],["x","y"]],Ii.start(t),e.offsets=t.state.offsets,t.state=e},set:function(t){var e=t.interaction,i=t.state,n=t.coords,o=i.options,r=i.offsets,s={x:n.x-r[0].x,y:n.y-r[0].y};i.options=H({},o),i.options.targets=[];for(var a=0,c=o.targets||[];a<c.length;a++){var l=c[a],d=void 0;if(d=w.func(l)?l(s.x,s.y,e):l){for(var h=0,u=i.targetFields;h<u.length;h++){var p=u[h],f=p[0],v=p[1];if(f in d||v in d){d.x=d[f],d.y=d[v];break}}i.options.targets.push(d)}}var g=Ii.set(t);return i.options=o,g},defaults:{range:1/0,targets:null,offset:null,endOnly:!1,enabled:!1}},ji=_e(Di,"snapSize"),Li={aspectRatio:yi,restrictEdges:Ai,restrict:$i,restrictRect:Pi,restrictSize:zi,snapEdges:_e({start:function(t){var e=t.edges;return e?(t.state.targetFields=t.state.targetFields||[[e.left?"left":"right",e.top?"top":"bottom"]],Di.start(t)):null},set:Di.set,defaults:H(me(Di.defaults),{targets:void 0,range:void 0,offset:{x:0,y:0}})},"snapEdges"),snap:Ri,snapSize:ji,spring:_i,avoid:_i,transform:_i,rubberband:_i},Bi={id:"modifiers",install:function(t){var e=t.interactStatic;for(var i in t.usePlugin($e),t.usePlugin(fi),e.modifiers=Li,Li){var n=Li[i],o=n._defaults,r=n._methods;o._methods=r,t.defaults.perAction[i]=o}}},Ni=Bi,Fi=function(t){c(i,t);var e=u(i);function i(t,n,r,s,a,c){var l;if(o(this,i),et(h(l=e.call(this,a)),r),r!==n&&et(h(l),n),l.timeStamp=c,l.originalEvent=r,l.type=t,l.pointerId=at(n),l.pointerType=ft(n),l.target=s,l.currentTarget=null,"tap"===t){var d=a.getPointerIndex(n);l.dt=l.timeStamp-a.pointers[d].downTime;var u=l.timeStamp-a.tapTime;l.double=!!a.prevTap&&"doubletap"!==a.prevTap.type&&a.prevTap.target===l.target&&u<500}else"doubletap"===t&&(l.dt=n.timeStamp-a.tapTime,l.double=!0);return l}return s(i,[{key:"_subtractOrigin",value:function(t){var e=t.x,i=t.y;return this.pageX-=e,this.pageY-=i,this.clientX-=e,this.clientY-=i,this}},{key:"_addOrigin",value:function(t){var e=t.x,i=t.y;return this.pageX+=e,this.pageY+=i,this.clientX+=e,this.clientY+=i,this}},{key:"preventDefault",value:function(){this.originalEvent.preventDefault()}}]),i}(gt),Ui={id:"pointer-events/base",before:["inertia","modifiers","auto-start","actions"],install:function(t){t.pointerEvents=Ui,t.defaults.actions.pointerEvents=Ui.defaults,H(t.actions.phaselessTypes,Ui.types)},listeners:{"interactions:new":function(t){var e=t.interaction;e.prevTap=null,e.tapTime=0},"interactions:update-pointer":function(t){var e=t.down,i=t.pointerInfo;!e&&i.hold||(i.hold={duration:1/0,timeout:null})},"interactions:move":function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;t.duplicate||i.pointerIsDown&&!i.pointerWasMoved||(i.pointerIsDown&&qi(t),Vi({interaction:i,pointer:n,event:o,eventTarget:r,type:"move"},e))},"interactions:down":function(t,e){!function(t,e){for(var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.pointerIndex,a=i.pointers[s].hold,c=U(r),l={interaction:i,pointer:n,event:o,eventTarget:r,type:"hold",targets:[],path:c,node:null},d=0;d<c.length;d++){var h=c[d];l.node=h,e.fire("pointerEvents:collect-targets",l)}if(l.targets.length){for(var u=1/0,p=0,f=l.targets;p<f.length;p++){var v=f[p].eventable.options.holdDuration;v<u&&(u=v)}a.duration=u,a.timeout=setTimeout((function(){Vi({interaction:i,eventTarget:r,pointer:n,event:o,type:"hold"},e)}),u)}}(t,e),Vi(t,e)},"interactions:up":function(t,e){qi(t),Vi(t,e),function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;i.pointerWasMoved||Vi({interaction:i,eventTarget:r,pointer:n,event:o,type:"tap"},e)}(t,e)},"interactions:cancel":function(t,e){qi(t),Vi(t,e)}},PointerEvent:Fi,fire:Vi,collectEventTargets:Hi,defaults:{holdDuration:600,ignoreFrom:null,allowFrom:null,origin:{x:0,y:0}},types:{down:!0,move:!0,up:!0,cancel:!0,tap:!0,doubletap:!0,hold:!0}};function Vi(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.type,a=t.targets,c=void 0===a?Hi(t,e):a,l=new Fi(s,n,o,r,i,e.now());e.fire("pointerEvents:new",{pointerEvent:l});for(var d={interaction:i,pointer:n,event:o,eventTarget:r,targets:c,type:s,pointerEvent:l},h=0;h<c.length;h++){var u=c[h];for(var p in u.props||{})l[p]=u.props[p];var f=G(u.eventable,u.node);if(l._subtractOrigin(f),l.eventable=u.eventable,l.currentTarget=u.node,u.eventable.fire(l),l._addOrigin(f),l.immediatePropagationStopped||l.propagationStopped&&h+1<c.length&&c[h+1].node!==l.currentTarget)break}if(e.fire("pointerEvents:fired",d),"tap"===s){var v=l.double?Vi({interaction:i,pointer:n,event:o,eventTarget:r,type:"doubletap"},e):l;i.prevTap=v,i.tapTime=v.timeStamp}return l}function Hi(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.type,a=i.getPointerIndex(n),c=i.pointers[a];if("tap"===s&&(i.pointerWasMoved||!c||c.downTarget!==r))return[];for(var l=U(r),d={interaction:i,pointer:n,event:o,eventTarget:r,type:s,path:l,targets:[],node:null},h=0;h<l.length;h++){var u=l[h];d.node=u,e.fire("pointerEvents:collect-targets",d)}return"hold"===s&&(d.targets=d.targets.filter((function(t){var e,n;return t.eventable.options.holdDuration===(null==(e=i.pointers[a])||null==(n=e.hold)?void 0:n.duration)}))),d.targets}function qi(t){var e=t.interaction,i=t.pointerIndex,n=e.pointers[i].hold;n&&n.timeout&&(clearTimeout(n.timeout),n.timeout=null)}var Wi=Object.freeze({__proto__:null,default:Ui});function Ki(t){var e=t.interaction;e.holdIntervalHandle&&(clearInterval(e.holdIntervalHandle),e.holdIntervalHandle=null)}var Yi={id:"pointer-events/holdRepeat",install:function(t){t.usePlugin(Ui);var e=t.pointerEvents;e.defaults.holdRepeatInterval=0,e.types.holdrepeat=t.actions.phaselessTypes.holdrepeat=!0},listeners:["move","up","cancel","endall"].reduce((function(t,e){return t["pointerEvents:".concat(e)]=Ki,t}),{"pointerEvents:new":function(t){var e=t.pointerEvent;"hold"===e.type&&(e.count=(e.count||0)+1)},"pointerEvents:fired":function(t,e){var i=t.interaction,n=t.pointerEvent,o=t.eventTarget,r=t.targets;if("hold"===n.type&&r.length){var s=r[0].eventable.options.holdRepeatInterval;s<=0||(i.holdIntervalHandle=setTimeout((function(){e.pointerEvents.fire({interaction:i,eventTarget:o,type:"hold",pointer:n,event:n},e)}),s))}}})},Xi=Yi,Gi={id:"pointer-events/interactableTargets",install:function(t){var e=t.Interactable;e.prototype.pointerEvents=function(t){return H(this.events.options,t),this};var i=e.prototype._backCompatOption;e.prototype._backCompatOption=function(t,e){var n=i.call(this,t,e);return n===this&&(this.events.options[t]=e),n}},listeners:{"pointerEvents:collect-targets":function(t,e){var i=t.targets,n=t.node,o=t.type,r=t.eventTarget;e.interactables.forEachMatch(n,(function(t){var e=t.events,s=e.options;e.types[o]&&e.types[o].length&&t.testIgnoreAllow(s,n,r)&&i.push({node:n,eventable:e,props:{interactable:t}})}))},"interactable:new":function(t){var e=t.interactable;e.events.getRect=function(t){return e.getRect(t)}},"interactable:set":function(t,e){var i=t.interactable,n=t.options;H(i.events.options,e.pointerEvents.defaults),H(i.events.options,n.pointerEvents||{})}}},Zi=Gi,Ji={id:"pointer-events",install:function(t){t.usePlugin(Wi),t.usePlugin(Xi),t.usePlugin(Zi)}},Qi=Ji,tn={id:"reflow",install:function(t){var e=t.Interactable;t.actions.phases.reflow=!0,e.prototype.reflow=function(e){return function(t,e,i){for(var n=t.getAllElements(),o=i.window.Promise,r=o?[]:null,s=function(){var s=n[a],c=t.getRect(s);if(!c)return 1;var l,d=_t(i.interactions.list,(function(i){return i.interacting()&&i.interactable===t&&i.element===s&&i.prepared.name===e.name}));if(d)d.move(),r&&(l=d._reflowPromise||new o((function(t){d._reflowResolve=t})));else{var h=Y(c),u=function(t){return{coords:t,get page(){return this.coords.page},get client(){return this.coords.client},get timeStamp(){return this.coords.timeStamp},get pageX(){return this.coords.page.x},get pageY(){return this.coords.page.y},get clientX(){return this.coords.client.x},get clientY(){return this.coords.client.y},get pointerId(){return this.coords.pointerId},get target(){return this.coords.target},get type(){return this.coords.type},get pointerType(){return this.coords.pointerType},get buttons(){return this.coords.buttons},preventDefault:function(){}}}({page:{x:h.x,y:h.y},client:{x:h.x,y:h.y},timeStamp:i.now()});l=function(t,e,i,n,o){var r=t.interactions.new({pointerType:"reflow"}),s={interaction:r,event:o,pointer:o,eventTarget:i,phase:"reflow"};r.interactable=e,r.element=i,r.prevEvent=o,r.updatePointer(o,o,i,!0),nt(r.coords.delta),Yt(r.prepared,n),r._doPhase(s);var a=t.window.Promise,c=a?new a((function(t){r._reflowResolve=t})):void 0;return r._reflowPromise=c,r.start(n,e,i),r._interacting?(r.move(s),r.end(o)):(r.stop(),r._reflowResolve()),r.removePointer(o,o),c}(i,t,s,e,u)}r&&r.push(l)},a=0;a<n.length&&!s();a++);return r&&o.all(r).then((function(){return t}))}(this,e,t)}},listeners:{"interactions:stop":function(t,e){var i=t.interaction;"reflow"===i.pointerType&&(i._reflowResolve&&i._reflowResolve(),function(t,e){t.splice(t.indexOf(e),1)}(e.interactions.list,i))}}},en=tn;if(di.use(ve),di.use(De),di.use(Qi),di.use(Ue),di.use(Ni),di.use(ue),di.use(Bt),di.use(Wt),di.use(en),di.default=di,"object"===n(t)&&t)try{t.exports=di}catch(e){}return di.default=di,di}()),Ri.exports;var t}var ji=zi(Di());let Li=class extends at{constructor(){super(...arguments),this.progress=0,this.reverse=!1,this.min=0,this.max=100,this.showStipes=!1,this.tiltProgress=0,this.height=0,this.startY=0,this.currentProgress=0,this.active=!1,this.moved=!1}async updated(t){t.has("progress")&&(this.currentProgress=this.progress,await this.requestUpdate()),t.has("tiltProgress")&&this.targetRef.style.setProperty("--jalousie-stripe-percentage",`${this.tiltProgress}%`)}initComponent(){if(!this.targetRef)return;this.height=this.targetRef.offsetHeight;const t=ji(this.targetRef);t.draggable({listeners:{onstart:this.onDragStart.bind(this),move:this.onDragMove.bind(this),onend:this.onDragEnd.bind(this)}}),t.on("dragmove",this.onDragMove.bind(this)),t.on("dragend",this.onDragEnd.bind(this)),t.on("dragstart",this.onDragStart.bind(this)),this.targetRef.addEventListener("click",(t=>{this.moved&&(t.preventDefault(),t.stopImmediatePropagation(),this.moved=!1)}),!0)}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}calculateValue(t){const e=t.pageY-this.startY;Math.abs(e)>5&&(this.moved=!0);const i=(this.reverse?e:-e)/this.height*(this.max-this.min),n=this.progress+i;return Math.min(Math.max(n,this.min),this.max)}onDragStart(t){this.startY=t.page.y,this.active=!0,this.moved=!1}async onDragMove(t){this.currentProgress=this.calculateValue(t),await this.requestUpdate()}async onDragEnd(t){t.stopPropagation(),t.preventDefault(),this.currentProgress=this.calculateValue(t),this.dispatchEvent(new CustomEvent("update",{detail:this.currentProgress})),this.active=!0,await this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.targetRef&&ji(this.targetRef).unset()}render(){const t=this.reverse?`bottom: ${100-this.currentProgress}%;`:`top: ${100-this.currentProgress}%;`;return V`
      <div class="progress-overlay ${this.reverse?"progress-overlay--reverse":""}">
        <div
          class="progress-overlay__bar ${this.active?"progress-overlay__bar--active":""} ${this.showStipes&&this.tiltProgress<100?"progress-overlay__bar--tilt":""}"
          .style="${t}"
        ></div>
      </div>
    `}};Li.styles=a`
    .progress-overlay {
      position: absolute;
      inset: 0;
      height: 100%;
      width: 100%;
      touch-action: none;
    }

    .progress-overlay__bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(0deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 100%);
    }

    .progress-overlay__bar--tilt::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(0deg,
        #FFFFFF22 calc(var(--jalousie-stripe-percentage) / 2),
          transparent calc(var(--jalousie-stripe-percentage) / 2),
          transparent 50%,
        #FFFFFF22 50%,
        #FFFFFF22 calc(50% + calc(var(--jalousie-stripe-percentage) / 2)),
          transparent calc(50% + calc(var(--jalousie-stripe-percentage) / 2)),
          transparent 100%
      );
      background-size: 100px 100px; 
    }


    .progress-overlay__bar--active::after {
      opacity: 1;
    }

    .progress-overlay__bar::after {
      content: "";
      position: absolute;
      width: 30px;
      height: 4px;
      background: #18181b;
      border-radius: 2px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      opacity: 0.3;
      transition: all 0.25s ease-out;
    }

    .progress-overlay--reverse .progress-overlay__bar {
      top: 0;
      bottom: unset;
      background: linear-gradient(0deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%);
    }

    .progress-overlay--reverse .progress-overlay__bar::after {
      bottom: 0;
      transform: translateX(-50%) translateY(-10px);
    }
  `,t([ut({type:Number})],Li.prototype,"progress",void 0),t([ut({type:Boolean})],Li.prototype,"reverse",void 0),t([ut({type:Number})],Li.prototype,"min",void 0),t([ut({type:Number})],Li.prototype,"max",void 0),t([ut({type:Boolean})],Li.prototype,"showStipes",void 0),t([ut({type:Number})],Li.prototype,"tiltProgress",void 0),t([vt(".progress-overlay")],Li.prototype,"targetRef",void 0),Li=t([lt("hd-progress-overlay")],Li);let Bi=class extends at{constructor(){super(...arguments),this.model=!1,this.size="default",this.colored=!1}_toggle(){this.model=!this.model,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}render(){return V`
      <button
        type="button"
        class="toggle
          ${this.model?"toggle--active":""}
          ${this.colored?"toggle--colored":""}"
        role="switch"
        aria-checked="${this.model}"
        @click=${this._toggle}
      >
        <span aria-hidden="true" class="toggle__pin"></span>
      </button>
    `}};Bi.styles=a`
    .toggle {
      display: inline-flex;
      position: relative;
      border-radius: 9999px;
      border-color: transparent;
      transition: all ease-in-out 200ms;
      cursor: pointer;
      background-color: rgba(0, 0, 0, 0.5);
      height: 40px;
      width: 80px;
      border: none;
      outline: none;
      padding: 0;
    }
    .toggle__pin {
      display: inline-block;
      border-radius: 9999px;
      background-color: #ffffff;
      transition: all ease-in-out 200ms;
      pointer-events: none;
      width: 40px;
      height: 40px;
      position: absolute;
      left: 0;
      top: 0;
    }
    .toggle.toggle--active .toggle__pin {
      transform: translateX(40px);
    }
    .toggle.toggle--active.toggle--colored {
      background-color: #ffd300;
    }
  `,t([ut({type:Boolean,reflect:!0})],Bi.prototype,"model",void 0),t([ut({type:String})],Bi.prototype,"size",void 0),t([ut({type:Boolean})],Bi.prototype,"colored",void 0),Bi=t([lt("hd-toggle-switch")],Bi);const Ni={light:["mdi:lightbulb","mdi:lightbulb-off"],switch:["mdi:toggle-switch-variant","mdi:toggle-switch-variant-off"],input_boolean:["mdi:check-circle-outline","mdi:close-circle-outline"],fan:["mdi:fan","mdi:fan-off"],cover:["mdi:window-open","mdi:window-closed"]},Fi={outlet:["mdi:power-plug","mdi:power-plug-off"]},Ui={awning:["mdi:awning-outline","mdi:storefront-outline"],blind:["mdi:blinds-horizontal","mdi:blinds-horizontal-closed"],curtain:["mdi:curtains","mdi:curtains-closed"],damper:["mdi:circle","mdi:circle-slice-8"],door:["mdi:door-open","mdi:door-closed"],garage:["mdi:garage-open","mdi:garage"],gate:["mdi:gate-open","mdi:gate"],shade:["mdi:roller-shade","mdi:roller-shade-closed"],shutter:["mdi:window-shutter-open","mdi:window-shutter"],window:["mdi:window-open","mdi:window-closed"]};function Vi(t,e,i){if(i)return i;const n=e?.attributes.icon;if("string"==typeof n&&n)return n;const o=gt(t),r=e?.attributes.device_class,s=r&&("cover"===o?Ui:"switch"===o?Fi:{})[r]||Ni[o];return s?function(t,e){return"cover"===t?"open"===e||"opening"===e||"closing"===e:"on"===e}(o,e?.state)?s[0]:s[1]:"mdi:bookmark"}class Hi extends at{setConfig(t){if(!t.entity)throw new Error("Entity must be specified");this.config=t}get entity(){return this.stateObj??void 0}get displayName(){return this.config.name||this.entity?.attributes.friendly_name||this.hass?.entities?.[this.config.entity]?.name||this.config.entity}get icon(){return this.config.icon||Vi(this.config.entity,this.stateObj,this.hass?.entities?.[this.config.entity]?.icon)}get unavailable(){return void 0===this.stateObj||this.stateObj?.state===li}get stateText(){return null===this.stateObj?"":this.stateObj?this.hass.formatEntityState(this.stateObj):Ft(this.hass)("state.unavailable")}}t([ut({attribute:!1})],Hi.prototype,"hass",void 0),t([ut({attribute:!1})],Hi.prototype,"config",void 0),t([pt(),Fe({entityIdPath:["config","entity"]})],Hi.prototype,"stateObj",void 0);let qi=class extends Hi{constructor(){super(...arguments),this.supportsBrightness=!1,this.supportsColorTemp=!1,this.brightness=0,this.colorTempKelvin=0}get _brightnessPercentage(){return this.brightness/255*100}initComponent(){var t;this.entity&&this.baseActionCardRef&&(this.supportsBrightness=(t=this.entity,t.attributes.supported_color_modes?.some((t=>Oi.includes(t)))||!1),this.supportsColorTemp=((t,e)=>t.attributes.supported_color_modes?.includes(e)||!1)(this.entity,"color_temp"),this.brightness=this.entity.attributes.brightness||0,this.colorTempKelvin=this.entity.attributes.color_temp_kelvin||0)}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}updated(t){t.has("stateObj")&&(this.brightness=this.entity?.attributes?.brightness||0,this.colorTempKelvin=this.entity?.attributes?.color_temp_kelvin||0)}handleDimmableClick(){this.supportsColorTemp?this.openModal():this.handleClick()}handleCardClick(){this.supportsBrightness||this.handleClick()}handleClick(){const t=this.config.entity.split(".")[0];this.hass.callService(t,"on"===this.entity?.state?"turn_off":"turn_on",{entity_id:this.config.entity})}handleProgressOverlayChange(t){null!==t.detail&&this.updateBrightness(t.detail)}updateBrightness(t){const e=this.config.entity.split(".")[0];this.hass.callService(e,"turn_on",{entity_id:this.config.entity,brightness_pct:t})}openModal(){this.modalRef?.showModal()}render(){if(!this.hass||!this.config)return V``;const t=this.displayName,e=this.icon,i="on"===this.entity?.state;return V`
      <hd-base-action-card
        class="light-card"
        @click="${this.handleCardClick}"
        .active=${i}
        .unavailable=${this.unavailable}
        .icon=${e}
        .label=${t}
        .subline=${this.stateText}
        .chevron=${this.supportsColorTemp}
      >
        ${this.config?.quick_action?V` <hd-toggle-switch slot="action" .model="${i}" @change="${this.handleClick}" size="large" /> `:""}
        ${this.supportsBrightness?V` 
            <hd-progress-overlay 
              slot="overlay" 
              .progress="${this._brightnessPercentage}" 
              @update="${this.handleProgressOverlayChange}" 
              @click="${this.handleDimmableClick}"
            /> `:""}
      </hd-base-action-card>

      <hd-modal .title=${t} .hass=${this.hass}>
        ${this.supportsColorTemp?V`
              <hd-light-card-color-temp-controls
                .entity=${this.entity}
                .hass=${this.hass}
                .icon=${e}
              />
            `:""}
      </hd-modal>
    `}disconnectedCallback(){super.disconnectedCallback()}};qi.styles=a`
    .light-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `,t([vt("hd-base-action-card")],qi.prototype,"baseActionCardRef",void 0),t([vt("hd-modal")],qi.prototype,"modalRef",void 0),t([pt()],qi.prototype,"supportsBrightness",void 0),t([pt()],qi.prototype,"supportsColorTemp",void 0),t([pt()],qi.prototype,"brightness",void 0),t([pt()],qi.prototype,"colorTempKelvin",void 0),qi=t([lt("hd-light-card")],qi);const Wi=a`
  .horizontal-list {
    display: flex;
    flex-direction: row;
    gap: 40px;
  }

  .horizontal-list__item {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
`;let Ki=class extends at{onChange(t){const e=t.detail;this.hass.callService("cover","set_cover_position",{entity_id:this.entity?.entity_id,position:100-e})}onTiltChange(t){const e=t.detail;this.hass.callService("cover","set_cover_tilt_position",{entity_id:this.entity?.entity_id,tilt_position:100-e})}onOpen(t){t.stopPropagation(),this.hass.callService("cover","open_cover",{entity_id:this.entity.entity_id})}onClose(t){t.stopPropagation(),this.hass.callService("cover","close_cover",{entity_id:this.entity.entity_id})}onStop(t){t.stopPropagation(),this.hass.callService("cover","stop_cover",{entity_id:this.entity.entity_id})}render(){const t=Ft(this.hass),e=100-(this.entity?.attributes?.current_position||0),i=100-(this.entity?.attributes?.current_tilt_position||0);return V`
      <div class="vertical-list">
        <div class="horizontal-list">
          <div class="horizontal-list__item">
              <div class="light-color-temp-controls__label">${t("card.cover.position")}</div>
              <div class="light-color-temp-controls__value">
                <hd-slider-input
                    orientation="vertical"
                    class="light-color-temp-control"
                    .value=${e}
                    .disabled=${!ui(this.entity)}
                    .inactive=${!hi(this.entity)}
                    .min=${0}
                    .max=${100}
                    @drag-end=${this.onChange}
                    .size=${200}
                />
              </div>
          </div>
          <div class="horizontal-list__item">
              <div class="light-color-temp-controls__label">${t("card.cover.tilt_position")}</div>
              <div class="light-color-temp-controls__value">
                <hd-slider-input
                    orientation="vertical"
                    class="light-color-temp-control"
                    .value=${i}
                    .disabled=${!ui(this.entity)}
                    .inactive=${!hi(this.entity)}
                    .min=${0}
                    .max=${100}
                    @drag-end=${this.onTiltChange}
                    .size=${200}
                />
              </div>
          </div>
        </div>
        <div class="horizontal-list">
          <div class="horozonzal-list__item">
            <button class="round-button" @click=${this.onOpen}>
                <ha-icon icon="mdi:arrow-up"></ha-icon>
            </button>
            <button class="round-button" @click=${this.onStop}>
                <ha-icon icon="mdi:pause"></ha-icon>
            </button>
            <button class="round-button" @click=${this.onClose}>
                <ha-icon icon="mdi:arrow-down"></ha-icon>
            </button>
          </div>
        </div>
      </div>
    `}static get styles(){return[Dt,Wi,a``]}};t([ut({attribute:!1})],Ki.prototype,"hass",void 0),t([ut({attribute:!1})],Ki.prototype,"entity",void 0),Ki=t([lt("hd-cover-card-tilt-controls")],Ki);let Yi=class extends Hi{constructor(){super(...arguments),this.position=0,this.tiltPosition=0}initComponent(){this.entity&&this.baseActionCardRef&&(this.position=100-this.entity?.attributes?.current_position||0,this.tiltPosition=this.entity?.attributes?.current_tilt_position||0)}get supportsTilt(){return!!this.entity&&(Ci(this.entity,16)||Ci(this.entity,32)||Ci(this.entity,64))}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}updated(t){if(t.has("stateObj")){const t=this.entity?.attributes?.current_position||0;this.position=100-t,this.tiltPosition=this.entity?.attributes?.current_tilt_position||0}}handleProgressOverlayChange(t){null!==t.detail&&this.updatePosition(100-t.detail)}updatePosition(t){const e=this.config.entity.split(".")[0];this.hass.callService(e,"set_cover_position",{entity_id:this.entity?.entity_id,position:t})}handleDimmableClick(){this.supportsTilt&&this.openModal()}openModal(){this.modalRef?.showModal()}render(){if(!this.hass||!this.config)return V``;const t=Ft(this.hass),e=this.displayName,i=this.icon,n=this.config?.min_position||5,o=this.position>n;return V`
      <hd-base-action-card
        class="cover-card"
        .active=${o&&!this.unavailable}
        .unavailable=${this.unavailable}
        .icon=${i}
        .label=${e}
        .subline=${this.unavailable?this.stateText:o?t("card.cover.closed",{position:this.position}):t("card.cover.open")}
        .chevron=${this.supportsTilt}
      >
        <hd-progress-overlay 
          slot="overlay" 
          .progress="${this.position}" 
          @update="${this.handleProgressOverlayChange}" 
          @click="${this.handleDimmableClick}"
          .reverse=${!0}
          .min=${n}
          .showStipes="${this.supportsTilt}"
          .tiltProgress="${this.tiltPosition}"
        /> 
      </hd-base-action-card>

      <hd-modal .title=${e} .hass=${this.hass}>
        ${this.supportsTilt?V` 
            <hd-cover-card-tilt-controls 
              .entity=${this.entity}
              .hass=${this.hass}
              .icon=${i}
            /> `:""}
      </hd-modal>
    `}disconnectedCallback(){super.disconnectedCallback()}};function Xi(t){switch(t.id){case"lights":return"mdi:lightbulb-group";case"openings":return"mdi:door-open";case"climate":return t.heating?"mdi:radiator":"mdi:thermometer";case"covers":return"mdi:window-shutter-open"}}function Gi(t,e,i){const n=(i,n)=>e(`chip.${t.id}.${i}_${1===n?"one":"other"}`,{count:n});switch(t.id){case"lights":case"openings":return t.count?n("count",t.count):e(`chip.${t.id}.none`);case"climate":return t.heating?n("heating",t.heating):t.temperatures?function({min:t,max:e,unit:i},n){const o=new Intl.NumberFormat(n,{maximumFractionDigits:1}),r=o.format(t)===o.format(e)?o.format(t):`${o.format(t)}–${o.format(e)}`;return i?`${r} ${i}`:r}(t.temperatures,i):e("chip.climate.none");case"covers":return t.open?e("chip.covers.count",{open:t.open,total:t.total}):e("chip.covers.none")}}Yi.styles=a`
    .cover-card {
      --base-action-card-active-background: #85B639;
      --base-action-card-active-color: #17161c;
    }
  `,t([vt("hd-base-action-card")],Yi.prototype,"baseActionCardRef",void 0),t([vt("hd-modal")],Yi.prototype,"modalRef",void 0),t([pt()],Yi.prototype,"position",void 0),t([pt()],Yi.prototype,"tiltPosition",void 0),Yi=t([lt("hd-cover-card")],Yi);const Zi={door:"mdi:door-open",window:"mdi:window-open-variant",garage_door:"mdi:garage-open",opening:"mdi:square-outline"};let Ji=class extends at{constructor(){super(...arguments),this.editMode=!1,this._cardConfigs=new Map}willUpdate(t){if(super.willUpdate(t),!this.hass||!this._states)return this._chips=void 0,void(this._chipsKey=void 0);const e=$i({areas:this.hass.areas,devices:this.hass.devices,entities:this.hass.entities,states:this._states},this.config?.chips),i=JSON.stringify(e);i!==this._chipsKey&&(this._chips=e,this._chipsKey=i)}updated(t){super.updated(t),this._open&&!this.visibleChips.some((t=>t.id===this._open))&&this._modal?.hideModal(),t.has("editMode")&&this.editMode&&this._modal?.hideModal()}get visibleChips(){const t=this._chips?.shown??[];return this.editMode?t:t.filter((t=>t.reports))}_openChip(t){this.editMode||(this._open=t.id,this._modal?.showModal())}_move(t,e){var i,n,o;e&&this._chips&&It(this,(i=this._chips.order,n=t.id,o=e.id,t=>{const e=Ze(i,n,o);if(e===i)return t;const r=t.chips??{};return ai(t,{...r,order:Je(e,r.order)})}))}_turnLightsOff(t){const e=t.entities.map((t=>t.entity));e.length&&this.hass?.callService("light","turn_off",{entity_id:e}),this._modal?.hideModal()}cardConfig(t){let e=this._cardConfigs.get(t);return e||(e={entity:t},this._cardConfigs.set(t,e)),e}renderChip(t,e,i,n){const o=(t,e,i,n,o=!1)=>V`<button
        class="handle ${t}"
        title=${i}
        aria-label=${i}
        ?disabled=${o}
        @click=${n}
      >
        <ha-icon icon=${e}></ha-icon>
      </button>`,r=i[e-1],s=i[e+1];return V`<div class="chip" data-chip=${t.id}>
      <hd-base-button-card
        .icon=${Xi(t)}
        .label=${Gi(t,n,this.hass?.locale?.language)}
        title=${n(`chip.${t.id}.name`)}
        @click=${()=>this._openChip(t)}
      ></hd-base-button-card>
      ${this.editMode?V`<div class="chip-handles">
            ${o("handle--hide","mdi:close",n("edit.hide"),(()=>{return It(this,(e=t.id,t=>{const i=t.chips??{};return i.hidden?.includes(e)?t:ai(t,{...i,hidden:[...i.hidden??[],e]})}));var e}))}
            ${o("handle--left","mdi:chevron-left",n("edit.move_left"),(()=>this._move(t,r)),!r)}
            ${o("handle--right","mdi:chevron-right",n("edit.move_right"),(()=>this._move(t,s)),!s)}
          </div>`:q}
    </div>`}renderEntity({entity:t,label:e}){const i=gt(t);if("light"===i)return V`<hd-light-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-light-card>`;if("cover"===i)return V`<hd-cover-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-cover-card>`;const n=this._states?.get(t);if(!n||!this.hass)return V``;let o=this.hass.formatEntityState(n);"climate"===i&&null!=n.attributes.current_temperature&&(o+=` · ${this.hass.formatEntityAttributeValue(n,"current_temperature")}`);const r=this.hass.entities[t]?.icon||("binary_sensor"===i?Zi[n.attributes.device_class??""]??"mdi:door-open":"climate"===i?"mdi:thermostat":"mdi:thermometer");return V`<hd-base-action-card
      .active=${"binary_sensor"===i||"climate"===i&&hi(n)}
      .icon=${r}
      .label=${e??n.attributes.friendly_name??t}
      .subline=${o}
    ></hd-base-action-card>`}renderModal(t){const e=this._chips?.shown.find((t=>t.id===this._open));return V`<hd-modal
      .hass=${this.hass}
      title=${e?t(`chip.${e.id}.title`):""}
      @modal-closed=${()=>this._open=void 0}
    >
      ${e?V`<div class="entities">
            ${oe(e.entities,(t=>t.entity),(t=>this.renderEntity(t)))}
          </div>`:q}
      ${"lights"===e?.id?V`<div slot="actions">
            <hd-base-button-card
              icon="mdi:light-switch-off"
              label=${t("chip.lights.all_off")}
              @click=${()=>this._turnLightsOff(e)}
            ></hd-base-button-card>
          </div>`:q}
    </hd-modal>`}render(){const t=Ft(this.hass),e=this.visibleChips;return V`
      ${oe(e,(t=>t.id),((i,n)=>this.renderChip(i,n,e,t)))}
      ${this.renderModal(t)}
    `}};function Qi(t,e){const i=[],n=(t,e,n,o)=>{for(let r=t;r<t+o;r++)for(let t=e;t<e+n;t++)if(i[r]?.[t])return!1;return!0};let o=0,r=0,s=0;for(const a of t){const t=ni(a),c=Math.min(t.columns,e);let l=o,d=r;for(;d+c>e||!n(l,d,c,t.rows);)d++,d+c>e&&(l++,d=0);for(let e=l;e<l+t.rows;e++){i[e]??=[];for(let t=d;t<d+c;t++)i[e][t]=!0}o=l,r=d+c,s=Math.max(s,l+t.rows)}return s}function tn(t,e){if(!t.length)return 0;const i=t.map((t=>ni(t))),n=i.reduce(((t,e)=>t+e.columns*e.rows),0);let o=Math.max(Math.ceil(n/e),...i.map((t=>t.columns)));for(;Qi(t,o)>e;)o++;return o}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Ji.styles=a`
    :host {
      display: flex;
      align-items: center;
      gap: 20px;
      min-width: 0;
    }

    .chip {
      position: relative;
    }

    :host([edit-mode]) .chip {
      animation: wiggle 0.35s infinite alternate ease-in-out;
    }

    :host([edit-mode]) .chip:nth-child(even) {
      animation-delay: -0.17s;
    }

    @keyframes wiggle {
      from {
        transform: rotate(-0.6deg);
      }
      to {
        transform: rotate(0.6deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host([edit-mode]) .chip {
        animation: none;
      }
    }

    /* In the Bearbeitungsmodus the handles take the taps. */
    .chip-handles {
      position: absolute;
      inset: 0;
      z-index: 1;
    }

    .handle {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background-color: #17161c;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
      cursor: pointer;
    }

    .handle ha-icon {
      --mdc-icon-size: 16px;
      width: 16px;
      height: 16px;
      color: #ffffff;
    }

    .handle:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .handle--hide {
      top: -8px;
      right: -8px;
    }

    .handle--left {
      bottom: -8px;
      left: -8px;
    }

    .handle--right {
      bottom: -8px;
      right: 24px;
    }

    .entities {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 160px;
      width: 100%;
      gap: 20px;
    }
  `,t([ut({attribute:!1})],Ji.prototype,"hass",void 0),t([ut({attribute:!1})],Ji.prototype,"config",void 0),t([ut({type:Boolean,reflect:!0,attribute:"edit-mode"})],Ji.prototype,"editMode",void 0),t([Ue({shouldUpdate:(t,e)=>e.replace||[...e.changed.keys()].some((t=>ki.includes(gt(t))))})],Ji.prototype,"_states",void 0),t([pt()],Ji.prototype,"_open",void 0),t([vt("hd-modal")],Ji.prototype,"_modal",void 0),Ji=t([lt("hd-status-chips")],Ji);const en=t=>t??q,nn=(t,e,i=customElements)=>{i.get(t)||i.define(t,e)};let on;const rn=()=>{if(on)return on;if("CustomElementRegistryPolyfill"in globalThis)on="polyfill";else try{new CustomElementRegistry,on="native"}catch{on="none"}return on},sn=t=>{if(!Array.isArray(t))throw new TypeError("@home-assistant/components: pass the elements to register, e.g. [hacCard]");const e=("none"===rn()?void 0:new CustomElementRegistry)??customElements,i=t=>{for(const{tagName:n,element:o,dependencies:r}of t)nn(n,o,e),i(r??[])};return i(t),e},an=(t,e)=>e===customElements?t:((t,e)=>"polyfill"===rn()?{...t,registry:e}:{...t,customElementRegistry:e})(t,e),cn=new WeakMap,ln=(t,e)=>{let i;const n=()=>(i??=sn(e),i);return class extends t{attachShadow(t){const e=super.attachShadow(an(t,n()));return cn.set(e,n()),e}createRenderRoot(){const t=super.createRenderRoot(),e=n();return e!==customElements&&t instanceof ShadowRoot&&(this.renderOptions.creationScope=((t,e)=>"polyfill"===rn()?t:{importNode:(t,i)=>document.importNode(t,{selfOnly:!i,customElementRegistry:e})})(t,e)),t}}},dn=(t,e)=>{let i=e;for(;i;){if(i===t)return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1},hn=(t=document)=>{let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e},un=(t,e)=>{const i=null===e?null:String(e);"ariaExpanded"in t?t.ariaExpanded=i:null===i?t.removeAttribute("aria-expanded"):t.setAttribute("aria-expanded",i)},pn=(t,e,i,n)=>(t.addEventListener(e,i,n),()=>t.removeEventListener(e,i,n)),fn=["top","right","bottom","left"],vn=Math.min,gn=Math.max,mn=Math.round,yn=Math.floor,bn=t=>({x:t,y:t}),_n={left:"right",right:"left",bottom:"top",top:"bottom"};function xn(t,e,i){return gn(t,vn(e,i))}function wn(t,e){return"function"==typeof t?t(e):t}function $n(t){return t.split("-")[0]}function kn(t){return t.split("-")[1]}function En(t){return"x"===t?"y":"x"}function Sn(t){return"y"===t?"height":"width"}function Cn(t){const e=t[0];return"t"===e||"b"===e?"y":"x"}function An(t){return En(Cn(t))}function On(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}function Pn(t,e,i,n){const o=kn(t);let r=function(t,e,i){return"y"===Cn(t)?e!==!!i?["left","right"]:["right","left"]:e?["top","bottom"]:["bottom","top"]}(t,"start"===i,n);return o&&(r=r.map((t=>t+"-"+o)),e&&(r=r.concat(r.map(On)))),r}function Tn(t){const e=$n(t);return _n[e]+t.slice(e.length)}function Mn(t){const{x:e,y:i,width:n,height:o}=t;return{width:n,height:o,top:i,left:e,right:e+n,bottom:i+o,x:e,y:i}}function zn(t,e,i){let{reference:n,floating:o}=t;const r=Cn(e),s=An(e),a=Sn(r),c=Sn(s),l=$n(e),d=kn(e),h=n[c]/2-o[c]/2;return{[r]:"top"===l||"left"===l?n[r]-o[a]:n[r]+n[a],[s]:n[s]+n[c]/2-o[c]/2+(d?h*("end"===d?1:-1)*(i&&"y"===r?-1:1):0)}}async function In(t,e){var i;void 0===e&&(e={});const{x:n,y:o,platform:r,rects:s,elements:a,strategy:c}=t,{boundary:l="clippingAncestors",rootBoundary:d="viewport",elementContext:h="floating",altBoundary:u=!1,padding:p=0}=wn(e,t),f=function(t){return"number"!=typeof t?function(t){var e,i,n,o;return{top:null!=(e=t.top)?e:0,right:null!=(i=t.right)?i:0,bottom:null!=(n=t.bottom)?n:0,left:null!=(o=t.left)?o:0}}(t):{top:t,right:t,bottom:t,left:t}}(p),v=a[u?"floating"===h?"reference":"floating":h],g=Mn(await r.getClippingRect({element:null==(i=await(null==r.isElement?void 0:r.isElement(v)))||i?v:v.contextElement||await(null==r.getDocumentElement?void 0:r.getDocumentElement(a.floating)),boundary:l,rootBoundary:d,strategy:c})),m="floating"===h?{x:n,y:o,width:s.floating.width,height:s.floating.height}:s.reference,y=await(null==r.getOffsetParent?void 0:r.getOffsetParent(a.floating)),b=Mn(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:m,offsetParent:y,strategy:c}):m),_=m.width?b.width/m.width:0,x=m.height?b.height/m.height:0,w=await(null==r.isElement?void 0:r.isElement(y))&&await(null==r.getScale?void 0:r.getScale(y))||{x:_||x||1,y:x||_||1};return{top:(g.top-b.top+f.top)/w.y,bottom:(b.bottom-g.bottom+f.bottom)/w.y,left:(g.left-b.left+f.left)/w.x,right:(b.right-g.right+f.right)/w.x}}function Rn(t){return fn.some((e=>t[e]>=0))}const Dn=new Set(["left","top"]);function jn(){return"undefined"!=typeof window}function Ln(t){return Fn(t)?(t.nodeName||"").toLowerCase():"#document"}function Bn(t){var e;return(null==t||null==(e=t.ownerDocument)?void 0:e.defaultView)||window}function Nn(t){var e;return null==(e=(Fn(t)?t.ownerDocument:t.document)||window.document)?void 0:e.documentElement}function Fn(t){return!!jn()&&(t instanceof Node||t instanceof Bn(t).Node)}function Un(t){return!!jn()&&(t instanceof Element||t instanceof Bn(t).Element)}function Vn(t){return!!jn()&&(t instanceof HTMLElement||t instanceof Bn(t).HTMLElement)}function Hn(t){return!(!jn()||"undefined"==typeof ShadowRoot)&&(t instanceof ShadowRoot||t instanceof Bn(t).ShadowRoot)}function qn(t){const{overflow:e,overflowX:i,overflowY:n,display:o}=io(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+i)&&"inline"!==o&&"contents"!==o}function Wn(t){return/^(table|td|th)$/.test(Ln(t))}const Kn=[":popover-open",":modal"];function Yn(t){if("function"!=typeof t.matches)return!1;for(let e=0;e<Kn.length;)try{if(t.matches(Kn[e]))return!0;e++}catch(t){Kn.splice(e,1)}return!1}const Xn=/transform|translate|scale|rotate|perspective|filter/,Gn=/paint|layout|strict|content/,Zn=t=>!!t&&"none"!==t;let Jn;function Qn(t){const e=Un(t)?io(t):t;return Zn(e.transform)||Zn(e.translate)||Zn(e.scale)||Zn(e.rotate)||Zn(e.perspective)||!to()&&(Zn(e.backdropFilter)||Zn(e.filter))||Xn.test(e.willChange||"")||Gn.test(e.contain||"")}function to(){return null==Jn&&(Jn="undefined"!=typeof CSS&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Jn}function eo(t){return/^(html|body|#document)$/.test(Ln(t))}function io(t){return Bn(t).getComputedStyle(t)}function no(t){return Un(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function oo(t){if("html"===Ln(t))return t;const e=t.assignedSlot||t.parentNode||Hn(t)&&t.host||Nn(t);return Hn(e)?e.host:e}function ro(t){const e=oo(t);return eo(e)?(t.ownerDocument||t).body||Nn(t):Vn(e)&&qn(e)?e:ro(e)}function so(t,e,i){var n;void 0===e&&(e=[]),void 0===i&&(i=!0);const o=ro(t),r=o===(null==(n=t.ownerDocument)?void 0:n.body)||o===Nn(t),s=Bn(o);if(r){const t=ao(s);return e.concat(s,s.visualViewport||[],o&&qn(o)?o:[],t&&i?so(t):[])}return e.concat(o,so(o,[],i))}function ao(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function co(t){const e=io(t);let i=parseFloat(e.width)||0,n=parseFloat(e.height)||0;const o=Vn(t),r=o?t.offsetWidth:i,s=o?t.offsetHeight:n,a=mn(i)!==r||mn(n)!==s;return a&&(i=r,n=s),{width:i,height:n,$:a}}function lo(t){return Un(t)?t:t.contextElement}function ho(t){const e=lo(t);if(!Vn(e))return bn(1);const i=e.getBoundingClientRect(),{width:n,height:o,$:r}=co(e),s=(r?mn(i.width):i.width)/n,a=(r?mn(i.height):i.height)/o;return{x:s&&Number.isFinite(s)?s:1,y:a&&Number.isFinite(a)?a:1}}const uo=bn(0);function po(t){const e=Bn(t);return to()&&e.visualViewport?{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}:uo}function fo(t,e,i,n){void 0===e&&(e=!1),void 0===i&&(i=!1);const o=t.getBoundingClientRect(),r=lo(t),s=!e||n&&!Un(n)?bn(1):ho(n||t),a=function(t,e,i){return void 0===e&&(e=!1),!!i&&e&&i===Bn(t)}(r,i,n)?po(r):bn(0);let c=(o.left+a.x)/s.x,l=(o.top+a.y)/s.y,d=o.width/s.x,h=o.height/s.y;if(r&&n){const t=Bn(r),e=Un(n)?Bn(n):n;let i=t,o=ao(i);for(;o&&e!==i;){const t=ho(o),e=o.getBoundingClientRect(),n=io(o),r=e.left+(o.clientLeft+parseFloat(n.paddingLeft))*t.x,s=e.top+(o.clientTop+parseFloat(n.paddingTop))*t.y;c*=t.x,l*=t.y,d*=t.x,h*=t.y,c+=r,l+=s,i=Bn(o),o=ao(i)}}return Mn({width:d,height:h,x:c,y:l})}function vo(t){return t.currentCSSZoom||1}function go(t,e){return void 0===e&&(e=t.getBoundingClientRect()),e.left+t.scrollLeft}function mo(t,e){const i=t.getBoundingClientRect();return{x:i.left+e.scrollLeft-go(t,i),y:i.top+e.scrollTop}}const yo=25;function bo(t,e,i){let n;if("viewport"===e||"layoutViewport"===e)n=function(t,e,i){void 0===i&&(i="viewport");const n="layoutViewport"===i,o=Bn(t),r=Nn(t),s=o.visualViewport;let a=r.clientWidth,c=r.clientHeight,l=0,d=0;if(s){const t=!to()||"fixed"===e;n?t||(l=-s.offsetLeft,d=-s.offsetTop):(a=s.width,c=s.height,t&&(l=s.offsetLeft,d=s.offsetTop))}const h=r.getBoundingClientRect(),u=go(r,h),p="BackCompat"===o.document.compatMode?a-r.clientWidth:r.clientWidth-r.offsetWidth*vo(r);if(u<=0&&p>0&&p/vo(r.ownerDocument.body||r)<=yo){const t=io(r).scrollbarGutter;t&&"auto"!==t&&(a-=p)}return{width:a,height:c,x:l,y:d}}(t,i,e);else if("document"===e)n=function(t){const e=no(t),i=t.ownerDocument.body||t,n=gn(t.scrollWidth,t.clientWidth,i.scrollWidth,i.clientWidth),o=gn(t.scrollHeight,t.clientHeight,i.scrollHeight,i.clientHeight);let r=-e.scrollLeft+go(t);const s=-e.scrollTop;return"rtl"===io(i).direction&&(r+=gn(t.clientWidth,i.clientWidth)-n),{width:n,height:o,x:r,y:s}}(Nn(t));else if(Un(e))n=function(t,e){const i=fo(t,!0,"fixed"===e),n=i.top+t.clientTop,o=i.left+t.clientLeft,r=ho(t);return{width:t.clientWidth*r.x,height:t.clientHeight*r.y,x:o*r.x,y:n*r.y}}(e,i);else{const i=po(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return Mn(n)}function _o(t,e,i,n){const o=Vn(e),r=Nn(e),s="fixed"===i,a=fo(t,!0,s,e);let c={scrollLeft:0,scrollTop:0},l=0,d=0;if((o||!s)&&(("body"!==Ln(e)||qn(r))&&(c=no(e)),o)){const t=fo(e,!0,s,e);l=t.x+e.clientLeft,d=t.y+e.clientTop}o||(l=go(r));const h=o||s?bn(0):mo(r,c),u=Un(e)?1:vo(n);return{x:(a.left+c.scrollLeft-l-h.x)/u,y:(a.top+c.scrollTop-d-h.y)/u,width:a.width/u,height:a.height/u}}function xo(t){return"static"===io(t).position}function wo(t,e){if(!Vn(t)||"fixed"===io(t).position)return null;if(e)return e(t);let i=t.offsetParent;return Nn(t)===i&&(i=i.ownerDocument.body),i}function $o(t,e){const i=Bn(t);if(Yn(t))return i;if(!Vn(t)){let e=oo(t);for(;e&&!eo(e);){if(Un(e)&&!xo(e))return e;e=oo(e)}return i}let n=wo(t,e);for(;n&&Wn(n)&&xo(n);)n=wo(n,e);return n&&eo(n)&&xo(n)&&!Qn(n)?i:n||function(t){let e=oo(t);for(;Vn(e)&&!eo(e);){if(Qn(e))return e;if(Yn(e))return null;e=oo(e)}return null}(t)||i}const ko={convertOffsetParentRelativeRectToViewportRelativeRect:function(t){let{elements:e,rect:i,offsetParent:n,strategy:o}=t;const r="fixed"===o,s=Nn(n);if(n===s)return i;let a={scrollLeft:0,scrollTop:0},c=bn(1),l=0,d=0;const h=Vn(n);if((h||!r)&&(("body"!==Ln(n)||qn(s))&&(a=no(n)),h)){const t=fo(n);c=ho(n),l=t.x+n.clientLeft*c.x,d=t.y+n.clientTop*c.y}const u=h||r?bn(0):mo(s,a);return!Un(n)&&e&&(c=bn(vo(e.floating))),{width:i.width*c.x,height:i.height*c.y,x:i.x*c.x-a.scrollLeft*(h?c.x:1)+l+u.x,y:i.y*c.y-a.scrollTop*(h?c.y:1)+d+u.y}},getDocumentElement:Nn,getClippingRect:function(t){let{element:e,boundary:i,rootBoundary:n,strategy:o}=t;const r=[..."clippingAncestors"===i?Yn(e)?[]:function(t,e){const i=e.get(t);if(i)return i;let n=so(t,[],!1).filter((t=>Un(t)&&!eo(t))),o=null;const r="fixed"===io(t).position;let s=r?oo(t):t;for(;Un(s)&&!eo(s);){const t=io(s),e=Qn(s),i=o?o.position:r?"fixed":"";if(e||"fixed"!==i&&("absolute"!==i||"static"!==t.position)?o=t:n=n.filter((t=>t!==s)),Yn(s)){const t=so(s,[],!1);n=n.filter((e=>!t.includes(e)));break}s=oo(s)}return e.set(t,n),n}(e,this._c):[].concat(i),n],s=bo(e,r[0],o);let a=s.top,c=s.right,l=s.bottom,d=s.left;for(let t=1;t<r.length;t++){const i=bo(e,r[t],o);a=gn(i.top,a),c=vn(i.right,c),l=vn(i.bottom,l),d=gn(i.left,d)}return{width:c-d,height:l-a,x:d,y:a}},getOffsetParent:$o,getElementRects:async function(t){const e=this.getOffsetParent||$o,i=this.getDimensions,n=await i(t.floating);return{reference:_o(t.reference,await e(t.floating),t.strategy,t.floating),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(t){return t.getClientRects?Array.from(t.getClientRects()):[]},getDimensions:function(t){const{width:e,height:i}=co(t);return{width:e,height:i}},getScale:ho,isElement:Un,isRTL:function(t){return"rtl"===io(t).direction}};function Eo(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function So(t,e,i,n){void 0===n&&(n={});const{ancestorScroll:o=!0,ancestorResize:r=!0,elementResize:s="function"==typeof ResizeObserver,layoutShift:a="function"==typeof IntersectionObserver,animationFrame:c=!1}=n,l=lo(t),d=o||r?[...l?so(l):[],...e?so(e):[]]:[];d.forEach((t=>{o&&t.addEventListener("scroll",i),r&&t.addEventListener("resize",i)}));const h=l&&a?function(t,e,i){let n,o=null;const r=Nn(t);function s(){var t;clearTimeout(n),null==(t=o)||t.disconnect(),o=null}function a(i,c){void 0===i&&(i=!1),void 0===c&&(c=1),s();const l=t.getBoundingClientRect(),{left:d,top:h,width:u,height:p}=l;if(i||e(),!u||!p)return;const f={rootMargin:-yn(h)+"px "+-yn(r.clientWidth-(d+u))+"px "+-yn(r.clientHeight-(h+p))+"px "+-yn(d)+"px",threshold:xn(0,c,1)||1};let v=!0;function g(e){const i=e[0].intersectionRatio;if(!Eo(l,t.getBoundingClientRect()))return a();if(i!==c){if(!v)return a();i?a(!1,i):n=setTimeout((()=>{a(!1,1e-7)}),1e3)}v=!1}try{o=new IntersectionObserver(g,{...f,root:r.ownerDocument})}catch(t){o=new IntersectionObserver(g,f)}o.observe(t)}const c=Bn(t),l=()=>a(i);return c.addEventListener("resize",l),a(!0),()=>{c.removeEventListener("resize",l),s()}}(l,i,r):null;let u,p=-1,f=null,v=-1,g=-1,m=!1;s&&(f=new ResizeObserver((t=>{let n=!1,o=!1;t.forEach((t=>{let{target:i,contentRect:r}=t;if(i!==e)return n=!0,void(o=!0);m&&(m=!1,n=!0);const{width:s,height:a}=r;s===v&&a===g||(n=!0),v=s,g=a})),n&&(f&&e&&(f.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame((()=>{var t;null==(t=f)||t.observe(e)})),m=o),i())})),l&&!c&&f.observe(l),e&&f.observe(e));let y=null,b=!1;return c&&function e(){const n=fo(t);y&&!Eo(y,n)&&i();y=n,b||(u=requestAnimationFrame(e))}(),i(),()=>{var t;d.forEach((t=>{o&&t.removeEventListener("scroll",i),r&&t.removeEventListener("resize",i)})),null==h||h(),null==(t=f)||t.disconnect(),f=null,c&&(b=!0,cancelAnimationFrame(u))}}const Co=function(t){return void 0===t&&(t=0),{name:"offset",options:t,async fn(e){var i,n;const{x:o,y:r,placement:s,middlewareData:a}=e,c=await async function(t,e){const{placement:i,platform:n,elements:o}=t,r=await(null==n.isRTL?void 0:n.isRTL(o.floating)),s=$n(i),a=kn(i),c="y"===Cn(i),l=Dn.has(s)?-1:1,d=r&&c?-1:1,h=wn(e,t);let u,p,f=0;return"number"==typeof h?u=h:(u=h.mainAxis||0,f=h.crossAxis||0,p=h.alignmentAxis),a&&"number"==typeof p&&(f="end"===a?-1*p:p),c?{x:f*d,y:u*l}:{x:u*l,y:f*d}}(e,t);return s===(null==(i=a.offset)?void 0:i.placement)&&null!=(n=a.arrow)&&n.alignmentOffset?{}:{x:o+c.x,y:r+c.y,data:{...c,placement:s}}}}},Ao=function(t){return void 0===t&&(t={}),{name:"shift",options:t,async fn(e){const{x:i,y:n,placement:o,platform:r}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:c={fn:t=>{let{x:e,y:i}=t;return{x:e,y:i}}},...l}=wn(t,e),d=await r.detectOverflow(e,l),h=Cn(o),u=En(h);let p=e[u],f=e[h];const v=(t,e)=>xn(e+d["y"===t?"top":"left"],e,e-d["y"===t?"bottom":"right"]);s&&(p=v(u,p)),a&&(f=v(h,f));const g=c.fn({...e,[u]:p,[h]:f});return{...g,data:{x:g.x-i,y:g.y-n,enabled:{[u]:s,[h]:a}}}}}},Oo=function(t){return void 0===t&&(t={}),{name:"flip",options:t,async fn(e){var i,n;const{placement:o,middlewareData:r,rects:s,initialPlacement:a,platform:c,elements:l}=e,{mainAxis:d=!0,crossAxis:h=!0,fallbackPlacements:u,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:v=!0,...g}=wn(t,e);if(null!=(i=r.arrow)&&i.alignmentOffset)return{};const m=$n(o),y=Cn(a),b=$n(a)===a,_=await(null==c.isRTL?void 0:c.isRTL(l.floating)),x=u||(b||!v?[Tn(a)]:function(t){const e=Tn(t);return[On(t),e,On(e)]}(a)),w="none"!==f;!u&&w&&x.push(...Pn(a,v,f,_));const $=[a,...x],k=await c.detectOverflow(e,g),E=[];let S=(null==(n=r.flip)?void 0:n.overflows)||[];if(d&&E.push(k[m]),h){const t=function(t,e,i){void 0===i&&(i=!1);const n=kn(t),o=An(t),r=Sn(o);let s="x"===o?n===(i?"end":"start")?"right":"left":"start"===n?"bottom":"top";return e.reference[r]>e.floating[r]&&(s=Tn(s)),[s,Tn(s)]}(o,s,_);E.push(k[t[0]],k[t[1]])}if(S=[...S,{placement:o,overflows:E}],!E.every((t=>t<=0))){var C,A;const t=((null==(C=r.flip)?void 0:C.index)||0)+1,e=$[t];if(e){if(!("alignment"===h&&y!==Cn(e))||S.every((t=>Cn(t.placement)!==y||t.overflows[0]>0)))return{data:{index:t,overflows:S},reset:{placement:e}}}let i=null==(A=S.filter((t=>t.overflows[0]<=0)).sort(((t,e)=>t.overflows[1]-e.overflows[1]))[0])?void 0:A.placement;var O;if(!i)if("bestFit"===p)i=null==(O=S.filter((t=>{const e=Cn(t.placement);return!w||e===y||"y"===e})).map((t=>[t.placement,t.overflows.reduce(((t,e)=>t+(e>0?e:0)),0)])).sort(((t,e)=>t[1]-e[1]))[0])?void 0:O[0];else"initialPlacement"===p&&(i=a);if(o!==i)return{reset:{placement:i}}}return{}}}},Po=function(t){return void 0===t&&(t={}),{name:"size",options:t,async fn(e){const{placement:i,rects:n,platform:o,elements:r}=e,{apply:s=(()=>{}),...a}=wn(t,e),c=await o.detectOverflow(e,a),l=$n(i),d=kn(i),h="y"===Cn(i),{width:u,height:p}=n.floating;let f,v;h?(f=l,v=d===(await(null==o.isRTL?void 0:o.isRTL(r.floating))?"start":"end")?"left":"right"):(v=l,f="end"===d?"top":"bottom");const g=p-c.top-c.bottom,m=u-c.left-c.right,y=vn(p-c[f],g),b=vn(u-c[v],m),_=e.middlewareData.shift,x=!_;let w=y,$=b;null!=_&&_.enabled.x&&($=m),null!=_&&_.enabled.y&&(w=g),x&&!d&&(h?$=u-2*gn(c.left,c.right):w=p-2*gn(c.top,c.bottom)),await s({...e,availableWidth:$,availableHeight:w});const k=await o.getDimensions(r.floating);return u!==k.width||p!==k.height?{reset:{rects:!0}}:{}}}},To=function(t){return void 0===t&&(t={}),{name:"hide",options:t,async fn(e){const{rects:i,platform:n}=e,{strategy:o="referenceHidden",...r}=wn(t,e),s="escaped"===o,a=function(t,e){return{top:t.top-e.height,right:t.right-e.width,bottom:t.bottom-e.height,left:t.left-e.width}}(await n.detectOverflow(e,{...r,...s?{altBoundary:!0}:{elementContext:"reference"}}),s?i.floating:i.reference);return{data:{[o+"Offsets"]:a,[o]:Rn(a)}}}}},Mo=function(t){return void 0===t&&(t={}),{options:t,fn(e){const{placement:i,rects:n,middlewareData:o}=e,{offset:r=0,mainAxis:s=!0,crossAxis:a=!0}=wn(t,e),c=Cn(i),l=En(c);let d=e[l],h=e[c];const u=wn(r,e),{mainAxis:p=0,crossAxis:f=0}="number"==typeof u?{mainAxis:u}:u;if(s){const t="y"===l?"height":"width",e=n.reference[l]-n.floating[t]+p,i=n.reference[l]+n.reference[t]-p;d<e?d=e:d>i&&(d=i)}if(a){var v;const t="y"===l?"width":"height",e=Dn.has($n(i)),r=(null==(v=o.offset)?void 0:v[c])||0,s=n.reference[c]-n.floating[t]+(e?r:f),a=n.reference[c]+n.reference[t]+(e?-f:r);h<s?h=s:h>a&&(h=a)}return{[l]:d,[c]:h}}}},zo=(t,e,i)=>{const n=new Map,o=null!=i?i:{},r={...ko,...o.platform,_c:n};return(async(t,e,i)=>{const{placement:n="bottom",strategy:o="absolute",middleware:r=[],platform:s}=i,a=s.detectOverflow?s:{...s,detectOverflow:In},c=await(null==s.isRTL?void 0:s.isRTL(e));let l=await s.getElementRects({reference:t,floating:e,strategy:o}),{x:d,y:h}=zn(l,n,c),u=n,p=0;const f={};for(let i=0;i<r.length;i++){const v=r[i];if(!v)continue;const{name:g,fn:m}=v,{x:y,y:b,data:_,reset:x}=await m({x:d,y:h,initialPlacement:n,placement:u,strategy:o,middlewareData:f,rects:l,platform:a,elements:{reference:t,floating:e}});d=null!=y?y:d,h=null!=b?b:h,f[g]={...f[g],..._},x&&p<50&&(p++,"object"==typeof x&&(x.placement&&(u=x.placement),x.rects&&(l=!0===x.rects?await s.getElementRects({reference:t,floating:e,strategy:o}):x.rects),({x:d,y:h}=zn(l,u,c))),i=-1)}return{x:d,y:h,placement:u,strategy:o,middlewareData:f}})(t,e,{...o,platform:r})};function Io(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}const Ro="u">typeof HTMLElement&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover"),Do="u"<typeof window?{}:window,jo=Symbol.for("hac-open-popups");Do[jo]??=[];const Lo=Do[jo],Bo=["top","right","bottom","left"];class No extends at{show(){this.open=!0}hide(){this.open=!1}connectedCallback(){super.connectedCallback();const t=this.getRootNode();this._detachRoot=[pn(t,"click",this._refreshAnchor,!0),pn(t,"pointerover",this._refreshAnchor,!0),pn(t,"focusin",this._refreshAnchor,!0),pn(this,"pointerdown",this._markInsidePress,!0)],this.hasUpdated&&this._resolveAnchor()}disconnectedCallback(){super.disconnectedCallback(),this._detachRoot.forEach((t=>t())),this._detachRoot=[],this._setAnchor(null),this._teardownOpen()}updated(t){super.updated(t),(t.has("for")||this.for&&!this.anchor?.isConnected)&&this._resolveAnchor(),t.has("disabled")&&this.disabled&&this.open&&(this.open=!1),t.has("open")&&this._syncOpen(),this._shown&&(t.has("placement")||t.has("distance")||t.has("skidding"))&&this._reposition()}anchorChanged(t,e){}close(t){this.open&&(this._hideReason=t,this.open=!1)}handleEscape(){this.close("escape-key")}renderBody(){return V`<slot></slot>`}render(){return V`<div
      part="body"
      class="body"
      popover=${Ro?"manual":q}
      ?hidden=${!this.open}
    >
      ${this.renderBody()}
    </div>`}_resolveAnchor(){const t=this.getRootNode(),e=this.for&&(t instanceof Document||t instanceof ShadowRoot)?t.getElementById(this.for):null;e!==this.anchor&&this._setAnchor(e)}_setAnchor(t){const e=this.anchor;this._detachAnchor.forEach((t=>t())),this.anchor=t,this._detachAnchor=t?[...this.attachAnchor(t),pn(t,"pointerdown",this._markInsidePress,!0)]:[],this.anchorChanged(t,e),!t&&this.open&&(this.open=!1),t&&this._shown&&this._startAutoUpdate()}_syncOpen(){const t=this._hideReason??"programmatic";if(this._hideReason=void 0,this.open===this._shown)return;if(this.open){if(this.anchor?.isConnected||this._resolveAnchor(),this.disabled||!this.anchor)return void(this.open=!1);return this._fire("show",!0)?void(this.open=!1):(this._showBody(),void this._fire("after-show"))}const e={reason:t};this._fire("hide",!0,e)?this.open=!0:(this._teardownOpen(),this._fire("after-hide",!1,e))}_showBody(){const t=this.body;t&&(this._shown=!0,Ro&&!t.matches(":popover-open")&&t.showPopover(),Lo.push(this),this._detachDocument=[pn(window,"keydown",this._handleKeyDown,!0),pn(document,"pointerdown",this._handlePointerDown,!0)],this._startAutoUpdate())}_startAutoUpdate(){this._stopAutoUpdate?.();const t=this.body;this._stopAutoUpdate=this.anchor&&t?So(this.anchor,t,(()=>this._reposition())):void 0}_teardownOpen(){if(!this._shown)return;this._shown=!1,this._detachDocument.forEach((t=>t())),this._detachDocument=[],this._stopAutoUpdate?.(),this._stopAutoUpdate=void 0;const t=Lo.indexOf(this);-1!==t&&Lo.splice(t,1);const e=this.body;Ro&&e?.matches(":popover-open")&&e.hidePopover()}async _reposition(){if(this.anchor&&!this.anchor.isConnected)return void this._refreshAnchor();const t=this.anchor,e=this.body;if(!t||!e||!this._shown)return;const i=(t=>{const e=getComputedStyle(t),i={};for(const t of Bo)i[t]=8+(parseFloat(e.getPropertyValue(`--_safe-area-${t}`))||0);return i})(e),n=await zo(t,e,{strategy:"fixed",placement:this.placement,middleware:[Co({mainAxis:this.distance,crossAxis:this.skidding}),Oo({padding:i}),Ao({padding:i,limiter:Mo()}),Po({padding:i,apply:({availableWidth:t,availableHeight:i})=>{e.style.setProperty("--available-width",`${Math.max(0,t)}px`),e.style.setProperty("--available-height",`${Math.max(0,i)}px`)}}),To()]}),{x:o,y:r,placement:s,middlewareData:a}=n;e.style.left=`${o}px`,e.style.top=`${r}px`,e.style.visibility=a.hide?.referenceHidden?"hidden":"",e.dataset.placement=s}_fire(t,e=!1,i=null){return!this.dispatchEvent(new CustomEvent(`${this.eventPrefix}-${t}`,{bubbles:!0,composed:!0,cancelable:e,detail:i}))}constructor(...t){super(...t),this.open=!1,this.placement="top",this.distance=8,this.skidding=0,this.disabled=!1,this.anchor=null,this._shown=!1,this._detachAnchor=[],this._detachDocument=[],this._detachRoot=[],this._refreshAnchor=()=>{this.for&&!this.anchor?.isConnected&&this._resolveAnchor()},this._handleKeyDown=t=>{"Escape"!==t.key||t.isComposing||Lo[Lo.length-1]!==this||(t.preventDefault(),t.stopPropagation(),this.handleEscape())},this._markInsidePress=t=>{this._insidePress=t},this._handlePointerDown=t=>{const e=t.composedPath();if(e.includes(this)||this.anchor&&e.includes(this.anchor))return;const i=t.target;i&&dn(i,this)?setTimeout((()=>{this._insidePress!==t&&this.close("click-outside")})):this.close("click-outside")}}}function Fo(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}No.styles=a`
    :host {
      display: contents;
      /* Home Assistant's insets include the companion app's */
      --_safe-area-top: var(
        --safe-area-inset-top,
        env(safe-area-inset-top, 0px)
      );
      --_safe-area-right: var(
        --safe-area-inset-right,
        env(safe-area-inset-right, 0px)
      );
      --_safe-area-bottom: var(
        --safe-area-inset-bottom,
        env(safe-area-inset-bottom, 0px)
      );
      --_safe-area-left: var(
        --safe-area-inset-left,
        env(safe-area-inset-left, 0px)
      );
    }

    .body {
      position: fixed;
      inset: auto;
      left: 0;
      top: 0;
      z-index: 1000;
      box-sizing: border-box;
      width: max-content;
      max-width: var(--available-width, 100vw);
      margin: 0;
      border: 0;
      overflow: visible;
    }

    .body[hidden] {
      display: none;
    }
  `,Io([ut()],No.prototype,"for",void 0),Io([ut({type:Boolean,reflect:!0})],No.prototype,"open",void 0),Io([ut({reflect:!0})],No.prototype,"placement",void 0),Io([ut({type:Number})],No.prototype,"distance",void 0),Io([ut({type:Number})],No.prototype,"skidding",void 0),Io([ut({type:Boolean,reflect:!0})],No.prototype,"disabled",void 0),Io([vt(".body",!0)],No.prototype,"body",void 0);const Uo="hac-popover";class Vo extends No{disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}willUpdate(t){super.willUpdate(t),t.has("open")&&this.anchor&&un(this.anchor,this.open)}updated(t){super.updated(t),t.has("open")&&!this.open&&(this._pinned=!1)}anchorChanged(t,e){e&&e!==t&&un(e,null),t&&un(t,this.open)}attachAnchor(t){return[pn(t,"click",this._handleClick),pn(t,"pointerenter",this._handleEnter),pn(t,"pointerleave",this._handleLeave),pn(t,"focusout",this._handleFocusOut),pn(this,"pointerenter",this._handleEnter),pn(this,"pointerleave",this._handleLeave),pn(this,"focusout",this._handleFocusOut)]}async handleEscape(){const t=this._focusInside();this.close("escape-key"),await this.updateComplete,t&&!this.open&&this.anchor?.focus()}_focusInside(){const t=(t=>{let e=t.getRootNode();for(;e instanceof ShadowRoot;){const t=hn(e);if(t)return t;e=e.host.getRootNode()}return hn(document)})(this);return dn(this,t)||!!this.anchor&&dn(this.anchor,t)}_opensOnClick(){return"manual"!==this.trigger}constructor(...t){super(...t),this.trigger="click",this.placement="bottom-start",this.eventPrefix=Uo,this._pinned=!1,this._handleClick=()=>{this._opensOnClick()&&(clearTimeout(this._timer),!this.open||!this._pinned&&"hover"===this.trigger?(this._pinned=!0,this.open=!0):this.close("anchor-click"))},this._handleEnter=t=>{"mouse"===t.pointerType&&"hover"===this.trigger&&(clearTimeout(this._timer),this.open||(this._timer=window.setTimeout((()=>{"hover"===this.trigger&&(this.open=!0)}),150)))},this._handleLeave=t=>{"mouse"!==t.pointerType||"hover"!==this.trigger||this._pinned||(clearTimeout(this._timer),this._timer=window.setTimeout((()=>{"hover"!==this.trigger||this._focusInside()||this.close("mouse-leave")}),150))},this._handleFocusOut=t=>{const e=t.relatedTarget;if(!this.open||!e)return;const i=!!this.anchor&&dn(this.anchor,e),n=dn(this,e);i||n||this.close("focus-out")}}}Vo.styles=[No.styles,a`
      .body {
        max-width: min(
          var(--hac-popover-max-width, 280px),
          var(--available-width, 100vw)
        );
        max-height: min(
          var(--hac-popover-max-height, 360px),
          var(--available-height, 100vh)
        );
        overflow: auto;
        padding: var(--hac-popover-padding, var(--ha-space-4, 16px));
        border: var(
          --hac-popover-border,
          1px solid var(--ha-color-border-neutral-quiet, rgba(0, 0, 0, 0.12))
        );
        border-radius: var(
          --hac-popover-border-radius,
          var(--ha-border-radius-3xl, 24px)
        );
        background-color: var(
          --hac-popover-background-color,
          var(--ha-color-surface-default, #fff)
        );
        color: var(--ha-color-text-primary, #141414);
        box-shadow: var(
          --hac-popover-box-shadow,
          0 8px 28px rgba(0, 0, 0, 0.18)
        );
        font-family: var(--ha-font-family-body, inherit);
        font-size: var(--ha-font-size-m, 14px);
        line-height: 1.45;
        overflow-wrap: anywhere;
        animation: hac-popover-in 160ms ease;
      }

      @keyframes hac-popover-in {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
      }

      /* min() needs Chrome 79; without it the whole max-width is dropped */
      @supports not (max-width: min(1px, 2px)) {
        .body {
          max-width: var(--hac-popover-max-width, 280px);
          max-height: var(--available-height, 100vh);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .body {
          animation: none;
        }
      }
    `],Fo([ut()],Vo.prototype,"trigger",void 0),Fo([ut({reflect:!0})],Vo.prototype,"placement",void 0);const Ho={tagName:Uo,element:Vo},qo=t=>V`<svg
    class="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d=${t}></path>
  </svg>`;function Wo(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}class Ko extends at{get open(){return this._popover?.open??this._openOnRender}set open(t){this._popover?(this._popover.open=t,this._popover.updateComplete.then(this._reflectOpen)):this._openOnRender=t}defaultLabel(){return"More info"}show(){this.open=!0}hide(){this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.hasUpdated&&this.removeAttribute("open")}focus(t){this._button?.focus(t)}render(){return V`
      <button
        id="button"
        part="button"
        type="button"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        ?disabled=${this.disabled}
      >
        <slot name="icon">${qo("M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z")}</slot>
      </button>
      <hac-popover
        part="popover"
        exportparts="body:popover-body"
        for="button"
        .trigger=${this.trigger}
        .placement=${this.placement}
        .disabled=${this.disabled}
        @hac-popover-after-show=${this._reflectOpen}
        @hac-popover-after-hide=${this._reflectOpen}
      >
        <slot></slot>
      </hac-popover>
    `}firstUpdated(t){super.firstUpdated(t),this.open=this._openOnRender}constructor(...t){super(...t),this.trigger="hover",this.placement="bottom-start",this.disabled=!1,this._openOnRender=!1,this._reflectOpen=()=>{this.toggleAttribute("open",this.open)}}}Ko.styles=a`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([hidden]) {
      display: none !important;
    }

    button {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: var(--hac-info-button-size, 28px);
      height: var(--hac-info-button-size, 28px);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(
        --hac-info-button-border-radius,
        var(--ha-border-radius-lg, 12px)
      );
      background: none;
      color: var(
        --hac-info-button-color,
        var(--secondary-text-color, var(--ha-color-text-secondary, #5e5e5e))
      );
      font: inherit;
      cursor: pointer;
    }

    /* A tint of the icon color shows on light and dark backgrounds alike, like
       ha-icon-button. Without color-mix it stays transparent. */
    button[aria-expanded="true"] {
      background-color: var(
        --hac-info-button-hover-background,
        color-mix(in srgb, currentColor 10%, transparent)
      );
      color: var(
        --hac-info-button-hover-color,
        var(--primary-text-color, var(--ha-color-text-primary, #141414))
      );
    }

    @media (hover: hover) {
      button:hover:not(:disabled) {
        background-color: var(
          --hac-info-button-hover-background,
          color-mix(in srgb, currentColor 10%, transparent)
        );
        color: var(
          --hac-info-button-hover-color,
          var(--primary-text-color, var(--ha-color-text-primary, #141414))
        );
      }
    }

    button:focus-visible {
      outline: 2px solid
        var(--primary-color, var(--ha-color-border-primary-loud, #009ac7));
      outline-offset: -2px;
    }

    button:disabled {
      color: var(--ha-color-text-disabled, #8a8a8a);
      cursor: default;
    }

    .icon,
    slot[name="icon"]::slotted(*) {
      flex: none;
      width: var(--hac-info-button-icon-size, 18px);
      height: var(--hac-info-button-icon-size, 18px);
    }

    .icon {
      fill: currentColor;
    }
  `,Wo([ut({attribute:"accessible-label"})],Ko.prototype,"accessibleLabel",void 0),Wo([ut()],Ko.prototype,"trigger",void 0),Wo([ut({reflect:!0})],Ko.prototype,"placement",void 0),Wo([ut({type:Boolean})],Ko.prototype,"open",null),Wo([ut({type:Boolean,reflect:!0})],Ko.prototype,"disabled",void 0),Wo([vt("button",!0)],Ko.prototype,"_button",void 0),Wo([vt("hac-popover")],Ko.prototype,"_popover",void 0);class Yo extends(ln(Ko,[Ho])){}const Xo={tagName:"hac-info-button",element:Yo},Go=Yt(class extends Xt{constructor(t){if(super(t),t.type!==Wt&&t.type!==Ht&&t.type!==Kt)throw Error("The `live` directive is not allowed on child or event bindings");if(!(t=>void 0===t.strings)(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===H||e===q)return e;const i=t.element,n=t.name;if(t.type===Wt){if(e===i[n])return H}else if(t.type===Kt){if(!!e===i.hasAttribute(n))return H}else if(t.type===Ht&&i.getAttribute(n)===e+"")return H;return ee(t),e}}),Zo=new Set(["text","search","tel","url","email","password","date","month","week","time","datetime-local","number"]),Jo=t=>{const e=t.type;return"string"==typeof e&&Zo.has(e)&&(t instanceof HTMLInputElement||t.localName.includes("-"))},Qo=Yt(class extends Xt{constructor(t){if(super(t),t.type!==Ht||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter((e=>t[e])).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter((t=>""!==t))));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const n=!!e[t];n===this.st.has(t)||this.nt?.has(t)||(n?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return H}}),tr=((t=":host")=>{const e=":host"===t,i=s(e?"":`${t} `),n=s(e?":host([hidden])":`${t}[hidden]`),o=e?a`
        ::slotted([slot="start"]),
        ::slotted([slot="end"]) {
          flex: none;
        }
      `:a``;return a`
    ${s(t)} {
      --_background: var(
        --hac-field-background,
        var(--ha-color-form-background, #eeebe8)
      );
      --_border-color: var(
        --hac-field-border-color,
        var(--ha-color-border-neutral-quiet, #e6e6e6)
      );
      --_focus-color: var(
        --hac-field-focus-color,
        var(--primary-color, var(--ha-color-border-primary-loud, #009ac7))
      );
      --_error-color: var(
        --hac-field-error-color,
        var(--error-color, var(--ha-color-on-danger-quiet, #dc3146))
      );
      --_secondary-color: var(
        --secondary-text-color,
        var(--ha-color-text-secondary, #5e5e5e)
      );
      --_text-color: var(
        --primary-text-color,
        var(--ha-color-text-primary, #141414)
      );
      --_min-height: var(--hac-field-min-height, 44px);
      /* Gap from the buttons in the box to its outer edge, border included */
      --_button-inset: var(--ha-space-1, 4px);
      --_button-size: calc(var(--_min-height) - 2 * var(--_button-inset));
      display: block;
      color: var(--_text-color);
      font-family: var(--ha-font-family-body, inherit);
      text-align: start;
    }

    ${n} {
      display: none !important;
    }

    ${i}[hidden] {
      display: none !important;
    }

    ${i}.field {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }

    ${i}.field.disabled {
      opacity: 0.4;
    }

    ${i}.label-row,
    ${i}.support {
      padding-inline: var(--ha-space-4, 16px);
      color: var(--_secondary-color);
      font-size: var(--ha-font-size-s, 12px);
      font-weight: var(--ha-font-weight-normal, 400);
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    ${i}.label-row {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1, 4px);
    }

    ${i}.label {
      font-weight: var(--ha-font-weight-medium, 500);
    }

    /* Keeps the row at the height of its text */
    ${i}.label-row hac-info-button {
      margin-block: -6px;
    }

    ${i}.screen-reader-only {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    ${i}.box {
      display: flex;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      box-sizing: border-box;
      min-height: var(--_min-height);
      padding-inline: var(--ha-space-4, 16px);
      border: 1px solid var(--_border-color);
      border-radius: var(
        --hac-field-border-radius,
        var(--ha-border-radius-xl, 16px)
      );
      background-color: var(--_background);
      cursor: text;
      transition: border-color 150ms ease-in-out;
    }

    ${i}.box.with-end {
      padding-inline-end: calc(var(--_button-inset) - 1px);
    }

    /* Focus and errors keep their color on hover */
    ${i}.field:not(.disabled, .readonly, .invalid) .box:hover:not(:focus-within) {
      border-color: var(--_secondary-color);
    }

    /* An outline, unlike a shadow, also shows in forced colors mode */
    ${i}.box:focus-within {
      border-color: var(--_focus-color);
      outline: 1px solid var(--_focus-color);
    }

    ${i}.field.invalid .box {
      border-color: var(--_error-color);
      outline-color: var(--_error-color);
    }

    ${i}.field.disabled .box {
      cursor: default;
    }

    ${i}.control {
      flex: 1;
      align-self: stretch;
      min-width: 0;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      outline: none;
      background: none;
      color: inherit;
      font: inherit;
      /* 16px keeps iOS from zooming in on focus */
      font-size: var(--ha-font-size-l, 16px);
      line-height: 20px;
    }

    ${o}

    ${i}.icon-button {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_button-size);
      height: var(--_button-size);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--ha-border-radius-lg, 12px);
      background: none;
      color: var(--_secondary-color);
      cursor: pointer;
    }

    @media (hover: hover) {
      ${i}.icon-button:hover {
        background-color: color-mix(in srgb, currentColor 10%, transparent);
        color: var(--_text-color);
      }
    }

    ${i}.icon-button:focus-visible {
      outline: 2px solid var(--_focus-color);
      outline-offset: -2px;
    }

    ${i}.icon {
      display: block;
      width: 22px;
      height: 22px;
      fill: currentColor;
    }

    ${i}.support.error {
      color: var(--_error-color);
    }
  `})();
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function er(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}class ir extends at{connectedCallback(){super.connectedCallback(),this._slotted&&(this._childObserver??=new MutationObserver((t=>{t.some((t=>("childList"===t.type?t.target:t.target.parentNode)===this))&&this.requestUpdate()})),this._childObserver.observe(this,{childList:!0,subtree:!0,attributeFilter:["slot"]}))}disconnectedCallback(){super.disconnectedCallback(),this._childObserver?.disconnect()}defaultTranslations(){return{optional:"Optional",moreInfo:"More info"}}get texts(){const t=this.defaultTranslations();for(const[e,i]of Object.entries(this.translations??{}))i&&(t[e]=i);return t}idFor(t){return t}controlId(){return"control"}isDisabled(){return this.disabled}errorText(){return this.error||void 0}focusControl(){}hasSlotted(t){return this._slotted&&Array.from(this.children).some((e=>e.slot===t))}renderSlot(t,e=q){return this._slotted?V`<slot name=${t}>${e}</slot>`:e}get _slotted(){return this.constructor.slotted}get hasDescription(){return Boolean(this.description)||this.hasSlotted("description")}describedByIds(){const t=[];return this.errorText()?t.push(this.idFor("error")):(this.hint||this.hasSlotted("hint"))&&t.push(this.idFor("hint")),t.push(...this.extraDescribedByIds()),this.hasDescription&&t.push(this.idFor("description")),t}extraDescribedByIds(){return[]}hasEndButtons(){return this.hasSlotted("end")}render(){return V`
      <div
        part="form-control"
        class=${Qo({field:!0,invalid:Boolean(this.errorText()),disabled:this.isDisabled(),readonly:this.readonly})}
      >
        ${this.renderLabelRow()}
        <div
          part="input-wrapper"
          class=${Qo({box:!0,"with-end":this.hasEndButtons()})}
          @pointerdown=${this._handleBoxPointerDown}
        >
          ${this.renderStart()}${this.renderControl()}${this.renderEnd()}
        </div>
        ${this.renderSupport()}
      </div>
    `}renderLabelRow(){const t=Boolean(this.label)||this.hasSlotted("label"),e=t&&!this.hideLabel;return V`
      <div
        part="label-row"
        class=${Qo({"label-row":!0,"screen-reader-only":!e})}
        ?hidden=${!t}
      >
        <label
          id=${this.idFor("label")}
          part="form-control-label"
          class="label"
          for=${this.controlId()}
          >${this.renderSlot("label",this.label)}</label
        >
        ${!e||this.required||this.readonly||this.hideOptional?q:V`<span part="optional" class="optional"
                >${this.texts.optional}</span
              >`}
        ${e&&this.hasDescription?V`<hac-info-button
                part="description-button"
                accessible-label=${this.label?`${this.texts.moreInfo}, ${this.label}`:this.texts.moreInfo}
                >${this._renderDescription()}</hac-info-button
              >`:q}
      </div>
      ${!e&&this.hasDescription?V`<div hidden>${this._renderDescription()}</div>`:q}
    `}renderStart(){return this.renderSlot("start")}renderControl(){return q}renderEnd(){return this.renderSlot("end")}renderSupport(){const t=this.errorText();return V`<div
        part="error"
        id=${this.idFor("error")}
        class=${Qo({support:!0,error:!0,"screen-reader-only":!t})}
        aria-live="polite"
      >
        ${t}
      </div>
      ${t||!this.hint&&!this.hasSlotted("hint")?q:V`<div part="hint" id=${this.idFor("hint")} class="support">
              ${this.renderSlot("hint",this.hint)}
            </div>`}`}_renderDescription(){return V`<div id=${this.idFor("description")}>
      ${this.renderSlot("description",this.description)}
    </div>`}_handleBoxPointerDown(t){if(this.isDisabled())return;const e=t.composedPath();e.slice(0,e.indexOf(t.currentTarget)).some((t=>t instanceof Element&&t.matches("a[href], button, input, select, textarea, [tabindex]")))||(t.preventDefault(),this.focusControl())}constructor(...t){super(...t),this.hideLabel=!1,this.required=!1,this.disabled=!1,this.readonly=!1,this.hideOptional=!1}}function nr(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}ir.slotted=!0,ir.styles=tr,er([ut()],ir.prototype,"label",void 0),er([ut({type:Boolean,reflect:!0,attribute:"hide-label"})],ir.prototype,"hideLabel",void 0),er([ut({attribute:"accessible-label"})],ir.prototype,"accessibleLabel",void 0),er([ut()],ir.prototype,"description",void 0),er([ut()],ir.prototype,"hint",void 0),er([ut()],ir.prototype,"error",void 0),er([ut({type:Boolean,reflect:!0})],ir.prototype,"required",void 0),er([ut({type:Boolean,reflect:!0})],ir.prototype,"disabled",void 0),er([ut({type:Boolean,reflect:!0})],ir.prototype,"readonly",void 0),er([ut({type:Boolean,attribute:"hide-optional"})],ir.prototype,"hideOptional",void 0),er([ut({attribute:!1})],ir.prototype,"translations",void 0);const or=["valueMissing","typeMismatch","patternMismatch","tooLong","tooShort","rangeUnderflow","rangeOverflow","stepMismatch","badInput"];class rr extends ir{get value(){return this._value??this.defaultValue}set value(t){this._value=t??"",this._valueSet=!0,this.requestUpdate()}get form(){return this._internals?.form??this.control?.form??null}get validity(){return this._internals?.validity??this.control?.validity}get validationMessage(){return this.error||this._customValidity||this._constraintMessage()}focus(t){this.control?.focus(t)}blur(){this.control?.blur()}select(){this.renderPending(),this.control?.select()}setSelectionRange(t,e,i){this.renderPending(),this.control?.setSelectionRange(t,e,i)}setRangeText(t,e,i,n){this.renderPending();const o=this.control;o&&(void 0===e||void 0===i?o.setRangeText(t):o.setRangeText(t,e,i,n),this.value=o.value)}setCustomValidity(t){this._customValidity=t,this.syncValidity()}checkValidity(){this.syncFromNativeControl(),this.renderPending();const t=this.control;if(this.syncValidity(),!this._internals)return!(!t||t.willValidate)||!(this.error||this._customValidity||this._failedConstraint);this._checking=!0;try{return this._internals.checkValidity()}finally{this._checking=!1}}reportValidity(){const t=this.checkValidity();return t||(this._showError(),this.focus()),t}formResetCallback(){this._value=void 0,this.dirty=!1,this._userInvalid=!1,this.control&&(this.control.value=this.defaultValue),this.requestUpdate("value")}formStateRestoreCallback(t){this.value=t}formDisabledCallback(t){this._formDisabled=t,this.isUpdatePending&&this.updateComplete.then((()=>this.requestUpdate()))}isDisabled(){return this.disabled||this._formDisabled}errorText(){return this.error?this.error:!this._userInvalid||this.isDisabled()||this.readonly?void 0:this._customValidity||this._constraintMessage()||void 0}focusControl(){this.control?.focus()}formState(t){return t}firstUpdated(t){super.firstUpdated(t),this.autofocus&&this.control?.focus()}willUpdate(t){super.willUpdate(t),this.hasUpdated&&!t.has("value")&&this._adoptNativeValue()&&(this._adoptedBeforeRender=!0)}updated(t){super.updated(t),this._valueSet=!1;const e=this.control;e&&e.value!==this.value&&(this._value=e.value,this.requestUpdate("value")),this._renderedValue=e?.value??this.value,this.syncValidity(),this._adoptedBeforeRender&&(this._adoptedBeforeRender=!1,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}syncValidity(){const t=this.control;if(!t)return;const e=this.error||this._customValidity,i=this._internals;i||t.setCustomValidity(e);const n=or.find((e=>t.validity[e]));if(n!==this._failedConstraint&&(this._failedConstraint=n),!n||i||!e){const e=n?t.validationMessage:"";e!==this._nativeMessage&&(this._nativeMessage=e)}if(!i)return;i.setFormValue(t.value,this.formState(t.value));const o={};for(const e of or)t.validity[e]&&(o[e]=!0);e&&(o.customError=!0),e||n?i.setValidity(o,e||this._constraintMessage()||" ",t):i.setValidity({}),this._setState("user-invalid",Boolean(this.errorText())),this._setState("blank",!t.value)}handleInput(t){this._value=t.target.value,this._renderedValue=this._value,this.dirty=!0,this.requestUpdate("value"),this.syncValidity()}handleChange(){this.syncFromNativeControl(),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}handleBlur(){this.dirty&&(this._userInvalid=!0)}handleAnimationStart(t){"hac-autofill"===t.animationName&&this.syncFromNativeControl()}renderPending(){this.hasUpdated&&this.isUpdatePending&&this.performUpdate()}_adoptNativeValue(){const t=this.control;return!(!t||this._valueSet||this.value!==this._renderedValue||t.value===this._renderedValue)&&(this._value=t.value,this._renderedValue=t.value,this.requestUpdate("value"),!0)}_constraintMessage(){const t=this._failedConstraint;return t?this.texts[t]||this._nativeMessage:""}_setState(t,e){try{e?this._internals?.states.add(t):this._internals?.states.delete(t)}catch{}}_showError(){this._userInvalid=!0,this.hasUpdated&&this.performUpdate()}constructor(){super(),this.defaultValue="",this.autocapitalize="",this.autofocus=!1,this.spellcheck=!0,this.dirty=!1,this._userInvalid=!1,this._nativeMessage="",this._customValidity="",this._formDisabled=!1,this._valueSet=!1,this._adoptedBeforeRender=!1,this._checking=!1,this.syncFromNativeControl=()=>{this._adoptNativeValue()&&(this._adoptedBeforeRender=!0,this.renderPending())},this._handleInvalid=t=>{this._checking||t.target!==this&&t.target!==this.control||this._showError()},this.constructor.formAssociated&&"u">typeof ElementInternals&&"setFormValue"in ElementInternals.prototype&&"[object ElementInternals]"===Object.prototype.toString.call(ElementInternals.prototype)&&(this._internals=this.attachInternals()),this.addEventListener("invalid",this._handleInvalid,!0),this.addEventListener("focusin",this.syncFromNativeControl)}}function sr(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}rr.formAssociated=!0,rr.styles=[ir.styles,a`
      .control::placeholder {
        color: var(--_secondary-color);
        opacity: 1;
      }

      /* Autofill can fill in the value without an input event. The browser marks
         the field with :-webkit-autofill then, and the animation on it fires
         animationstart, which handleAnimationStart takes as the signal. The
         keyframes change nothing visible, but need a property to run. */
      .control:-webkit-autofill {
        animation: hac-autofill 1ms;
      }

      @keyframes hac-autofill {
        from {
          opacity: 1;
        }
        to {
          opacity: 1;
        }
      }
    `],nr([ut({attribute:!1})],rr.prototype,"value",null),nr([ut({attribute:"value"})],rr.prototype,"defaultValue",void 0),nr([ut()],rr.prototype,"placeholder",void 0),nr([ut({reflect:!0})],rr.prototype,"name",void 0),nr([ut({type:Number})],rr.prototype,"minlength",void 0),nr([ut({type:Number})],rr.prototype,"maxlength",void 0),nr([ut()],rr.prototype,"autocomplete",void 0),nr([ut()],rr.prototype,"autocapitalize",void 0),nr([ut({type:Boolean})],rr.prototype,"autofocus",void 0),nr([ut()],rr.prototype,"enterkeyhint",void 0),nr([ut()],rr.prototype,"inputmode",void 0),nr([ut({converter:{fromAttribute:t=>null!==t&&"false"!==t}})],rr.prototype,"spellcheck",void 0),nr([vt(".control")],rr.prototype,"control",void 0),nr([pt()],rr.prototype,"_userInvalid",void 0),nr([pt()],rr.prototype,"_failedConstraint",void 0),nr([pt()],rr.prototype,"_nativeMessage",void 0),nr([pt()],rr.prototype,"_customValidity",void 0),nr([pt()],rr.prototype,"_formDisabled",void 0);class ar extends rr{showPicker(){this.control?.showPicker?.()}stepUp(){this.renderPending(),this.control?.stepUp(),this.value=this.control?.value}stepDown(){this.renderPending(),this.control?.stepDown(),this.value=this.control?.value}defaultTranslations(){return{...super.defaultTranslations(),clear:"Clear",showPassword:"Show password"}}controlId(){return this.inputId||"input"}formState(t){return"password"===this.type?null:t}extraDescribedByIds(){const t=[];return this.inputPrefix&&t.push("prefix"),this.inputSuffix&&t.push("suffix"),t}hasEndButtons(){return this._showClear||this._showPasswordToggle||super.hasEndButtons()}renderStart(){return V`${super.renderStart()}${this.inputPrefix?V`<span part="prefix" id="prefix" class="affix"
            >${this.inputPrefix}</span
          >`:q}`}renderControl(){const t=this.describedByIds().join(" "),e=this.placeholder||(this.hideLabel?this.label:void 0),i="password"===this.type;return V`<input
        part="input"
        id=${this.controlId()}
        class="control"
        type=${i&&this.passwordVisible?"text":this.type}
        name=${en(this.name)}
        placeholder=${en(e||void 0)}
        ?disabled=${this.isDisabled()}
        ?readonly=${this.readonly}
        ?required=${this.required}
        pattern=${en(this.pattern)}
        minlength=${en(this.minlength)}
        maxlength=${en(this.maxlength)}
        min=${en(this.min)}
        max=${en(this.max)}
        step=${en(this.step)}
        .defaultValue=${this.defaultValue}
        .value=${Go(this.value)}
        autocomplete=${en(this.autocomplete)}
        autocapitalize=${en(this.autocapitalize||void 0)}
        autocorrect=${this.autocorrect&&!i?"on":"off"}
        enterkeyhint=${en(this.enterkeyhint)}
        inputmode=${en(this.inputmode)}
        spellcheck=${this.spellcheck&&!i?"true":"false"}
        aria-label=${en(this.accessibleLabel||void 0)}
        aria-describedby=${en(t||void 0)}
        aria-invalid=${this.errorText()?"true":"false"}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @blur=${this.handleBlur}
        @keydown=${this._handleKeyDown}
        @animationstart=${this.handleAnimationStart}
      />${this.inputSuffix?V`<span part="suffix" id="suffix" class="affix"
              >${this.inputSuffix}</span
            >`:q}`}renderEnd(){return V`${this._showClear?V`<button
            part="clear-button"
            class="icon-button"
            type="button"
            aria-label=${this.texts.clear}
            @click=${this._handleClear}
          >
            ${qo("M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z")}
          </button>`:q}${this._showPasswordToggle?V`<button
            part="password-toggle-button"
            class="icon-button"
            type="button"
            aria-label=${this.texts.showPassword}
            aria-pressed=${this.passwordVisible?"true":"false"}
            @click=${this._handlePasswordToggle}
          >
            ${qo(this.passwordVisible?"M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z":"M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z")}
          </button>`:q}${super.renderEnd()}`}get _showClear(){return this.withClear&&Boolean(this.value)&&!this.isDisabled()&&!this.readonly}get _showPasswordToggle(){return this.passwordToggle&&"password"===this.type&&!this.isDisabled()}_handleKeyDown(t){"Enter"!==t.key||t.isComposing||229===t.keyCode||t.shiftKey||t.ctrlKey||t.metaKey||t.altKey||(this.syncFromNativeControl(),setTimeout((()=>{const e=this.form;!t.defaultPrevented&&e&&(t=>{const e=Array.from(t.elements),i=Array.from(t.getRootNode().querySelectorAll('input[type="image"]')).filter((e=>e.form===t)),n=[...e.filter((t=>"submit"===t.type)),...i].sort(((t,e)=>t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1))[0];n?n.matches(":disabled")||n.click():1===e.filter(Jo).length&&"requestSubmit"in t&&t.requestSubmit()})(e)})))}_handleClear(){this.value="",this.dirty=!0,this.control&&(this.control.value=""),this.syncValidity(),this.dispatchEvent(new CustomEvent("hac-input-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.control?.focus()}_handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}constructor(...t){super(...t),this.type="text",this.withClear=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.autocorrect=!1}}ar.styles=[rr.styles,a`
      .control::-webkit-search-cancel-button,
      .control::-webkit-search-decoration {
        -webkit-appearance: none;
      }

      /* Edge's own password button, next to ours */
      :host([password-toggle]) .control::-ms-reveal {
        display: none;
      }

      :host([without-spin-buttons]) .control::-webkit-inner-spin-button,
      :host([without-spin-buttons]) .control::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }

      :host([without-spin-buttons]) .control {
        -moz-appearance: textfield;
      }

      .affix {
        flex: none;
        color: var(--_secondary-color);
        font-size: var(--ha-font-size-l, 16px);
        line-height: 20px;
        white-space: nowrap;
      }

      /* The prefix reads as part of the value, like light.kitchen */
      #prefix {
        margin-inline-end: calc(var(--ha-space-2, 8px) * -1);
      }

      #suffix {
        margin-inline-start: calc(var(--ha-space-1, 4px) * -1);
      }
    `],sr([ut({reflect:!0,converter:{fromAttribute:t=>(t||"text").toLowerCase()}})],ar.prototype,"type",void 0),sr([ut({type:Boolean,attribute:"with-clear"})],ar.prototype,"withClear",void 0),sr([ut({type:Boolean,reflect:!0,attribute:"password-toggle"})],ar.prototype,"passwordToggle",void 0),sr([ut({type:Boolean,attribute:"password-visible"})],ar.prototype,"passwordVisible",void 0),sr([ut({type:Boolean,reflect:!0,attribute:"without-spin-buttons"})],ar.prototype,"withoutSpinButtons",void 0),sr([ut({attribute:"input-prefix"})],ar.prototype,"inputPrefix",void 0),sr([ut({attribute:"input-suffix"})],ar.prototype,"inputSuffix",void 0),sr([ut({attribute:"input-id"})],ar.prototype,"inputId",void 0),sr([ut()],ar.prototype,"pattern",void 0),sr([ut()],ar.prototype,"min",void 0),sr([ut()],ar.prototype,"max",void 0),sr([ut()],ar.prototype,"step",void 0),sr([ut({converter:{fromAttribute:t=>null!==t&&"off"!==t}})],ar.prototype,"autocorrect",void 0);class cr extends(ln(ar,[Xo])){}const lr={tagName:"hac-input",element:cr};let dr=class extends(ln(at,[lr])){constructor(){super(...arguments),this.label="",this.value="",this.withClear=!1}_input(t){t.stopPropagation(),this.value=t.target.value,this.dispatchEvent(new CustomEvent("value-changed",{detail:this.value,bubbles:!0,composed:!0}))}render(){return V`<hac-input
      .label=${this.label}
      .value=${this.value}
      placeholder=${en(this.placeholder)}
      hint=${en(this.hint)}
      ?with-clear=${this.withClear}
      hide-optional
      .translations=${this.translations}
      @input=${this._input}
    ></hac-input>`}};dr.styles=a`
    :host {
      display: block;
      --hac-field-background: #17161c;
      --hac-field-border-color: #4a4a57;
      --hac-field-focus-color: #ffd300;
      /* The hub is always dark, whatever HA theme is active. */
      --primary-text-color: #ffffff;
      --secondary-text-color: rgba(255, 255, 255, 0.7);
    }

    hac-input {
      width: 100%;
    }
  `,t([ut({type:String})],dr.prototype,"label",void 0),t([ut({type:String})],dr.prototype,"value",void 0),t([ut({type:String})],dr.prototype,"placeholder",void 0),t([ut({type:String})],dr.prototype,"hint",void 0),t([ut({type:Boolean,attribute:"with-clear"})],dr.prototype,"withClear",void 0),t([ut({attribute:!1})],dr.prototype,"translations",void 0),dr=t([lt("hd-text-field")],dr);const hr=["mdi:lightbulb","mdi:lightbulb-outline","mdi:lightbulb-group","mdi:lightbulb-spot","mdi:spotlight","mdi:spotlight-beam","mdi:ceiling-light","mdi:ceiling-light-multiple","mdi:floor-lamp","mdi:desk-lamp","mdi:lamp","mdi:wall-sconce","mdi:led-strip-variant","mdi:string-lights","mdi:pine-tree","mdi:outdoor-lamp","mdi:coach-lamp","mdi:light-recessed","mdi:power-socket-de","mdi:power-plug","mdi:toggle-switch","mdi:fan","mdi:television","mdi:speaker","mdi:coffee-maker","mdi:washing-machine","mdi:dishwasher","mdi:radiator","mdi:air-humidifier","mdi:window-shutter","mdi:window-shutter-open","mdi:blinds","mdi:blinds-horizontal","mdi:roller-shade","mdi:curtains","mdi:awning-outline","mdi:sofa","mdi:bed","mdi:silverware-fork-knife","mdi:shower","mdi:desk","mdi:teddy-bear","mdi:home","mdi:garage","mdi:flower","mdi:star","mdi:heart","mdi:motion-sensor"];let ur=class extends at{constructor(){super(...arguments),this._name="",this._icon="",this._size=ii}async open(t){this._target=t,this._name=t.placement.name??"",this._icon=t.placement.icon??"",this._size=t.placement.size??ii,await this.updateComplete,this._modal?.showModal()}close(){this._modal?.hideModal()}_save(){this._target&&(this.dispatchEvent(new CustomEvent("card-settings-save",{detail:{entity:this._target.entity,placement:{size:this._size,name:this._name,icon:this._icon}},bubbles:!0,composed:!0})),this.close())}_reset(){this._target&&(this.dispatchEvent(new CustomEvent("card-settings-reset",{detail:this._target.entity,bubbles:!0,composed:!0})),this.close())}get _iconChoices(){const t=this._icon.trim().toLowerCase().replace(/^mdi:/,"");return!t||hr.includes(this._icon.trim())?hr:hr.filter((e=>e.slice(4).includes(t)))}get _hasPlacement(){const t=this._target?.placement;return!!(t?.name||t?.icon||t?.size&&t.size!==ii)}render(){const t=Ft(this.hass),e=this._target,i=this._icon.trim()||e?.defaultIcon||"",n={optional:t("edit.optional"),moreInfo:t("edit.more_info"),clear:t("edit.clear")};return V`<hd-modal .hass=${this.hass} title=${t("edit.card_settings")}>
      ${e?V`<form
            class="settings"
            @submit=${t=>{t.preventDefault(),this._save()}}
          >
            <p class="settings__scope">${t("edit.card_settings_scope")}</p>

            <hd-text-field
              .label=${t("edit.name")}
              .value=${this._name}
              .placeholder=${e.defaultName}
              .translations=${n}
              with-clear
              @value-changed=${t=>this._name=t.detail}
            ></hd-text-field>

            <div class="settings__icon-row">
              <ha-icon class="settings__preview" .icon=${i}></ha-icon>
              <hd-text-field
                .label=${t("edit.icon")}
                .value=${this._icon}
                .placeholder=${e.defaultIcon}
                .hint=${t("edit.icon_hint")}
                .translations=${n}
                with-clear
                @value-changed=${t=>this._icon=t.detail}
              ></hd-text-field>
            </div>
            <div class="settings__icons" role="listbox" aria-label=${t("edit.icon")}>
              ${oe(this._iconChoices,(t=>t),(t=>V`<button
                    type="button"
                    role="option"
                    class="choice ${this._icon.trim()===t?"choice--selected":""}"
                    title=${t}
                    aria-label=${t}
                    aria-selected=${this._icon.trim()===t?"true":"false"}
                    @click=${()=>this._icon=t}
                  >
                    <ha-icon .icon=${t}></ha-icon>
                  </button>`))}
            </div>

            <fieldset class="settings__sizes">
              <legend>${t("edit.size")}</legend>
              ${ei.map((t=>V`<button
                    type="button"
                    class="size ${this._size===t?"size--selected":""}"
                    aria-pressed=${this._size===t?"true":"false"}
                    @click=${()=>this._size=t}
                  >
                    ${t.replace("x","×")}
                  </button>`))}
            </fieldset>
          </form>`:q}
      <div slot="actions">
        <button class="action" ?disabled=${!this._hasPlacement} @click=${this._reset}>
          ${t("edit.reset_card")}
        </button>
        <button class="action action--primary" @click=${this._save}>${t("edit.apply")}</button>
      </div>
    </hd-modal>`}};ur.styles=a`
    .settings {
      width: 100%;
      max-width: 520px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .settings__scope {
      margin: 0;
      opacity: 0.7;
    }

    .settings__icon-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .settings__icon-row hd-text-field {
      flex: 1;
    }

    .settings__preview {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      margin-top: 24px;
      border-radius: 999px;
      background-color: #363640;
      --mdc-icon-size: 28px;
    }

    .settings__icons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
    }

    .choice {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 2px solid transparent;
      border-radius: 14px;
      background-color: #363640;
      color: #ffffff;
      cursor: pointer;
    }

    .choice--selected {
      border-color: #ffd300;
    }

    .settings__sizes {
      display: flex;
      gap: 8px;
      margin: 0;
      padding: 0;
      border: 0;
    }

    .settings__sizes legend {
      margin-bottom: 8px;
      padding: 0;
      font-size: 0.875rem;
    }

    .size,
    .action {
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .size--selected,
    .action--primary {
      background-color: #ffd300;
      color: #17161c;
      font-weight: bold;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }
  `,t([ut({attribute:!1})],ur.prototype,"hass",void 0),t([pt()],ur.prototype,"_target",void 0),t([pt()],ur.prototype,"_name",void 0),t([pt()],ur.prototype,"_icon",void 0),t([pt()],ur.prototype,"_size",void 0),t([vt("hd-modal")],ur.prototype,"_modal",void 0),ur=t([lt("hd-card-settings")],ur);let pr=class extends at{constructor(){super(...arguments),this.iconFor=()=>"",this._groups=[],this._search=""}async open(t){this._groups=t,this._search="",await this.updateComplete,this._modal?.showModal()}close(){this._modal?.hideModal()}_choose(t){this.dispatchEvent(new CustomEvent("add-entity",{detail:t,bubbles:!0,composed:!0})),this.close()}render(){const t=Ft(this.hass),e=function(t,e){const i=e.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);return i.length?t.map((t=>({...t,entities:t.entities.filter((e=>{const n=`${e.name} ${e.entity} ${t.name??""}`.toLocaleLowerCase();return i.every((t=>n.includes(t)))}))}))).filter((t=>t.entities.length>0)):[...t]}(this._groups,this._search);return V`<hd-modal .hass=${this.hass} title=${t("edit.add_title")}>
      <div class="add">
        <hd-text-field
          .label=${t("edit.search")}
          .value=${this._search}
          .translations=${{optional:t("edit.optional"),moreInfo:t("edit.more_info"),clear:t("edit.clear")}}
          with-clear
          @value-changed=${t=>this._search=t.detail}
        ></hd-text-field>
        ${e.length?oe(e,(t=>t.areaId??""),(e=>V`<section class="add__group">
                  <h3 class="add__room">${e.name??t("edit.no_room")}</h3>
                  <div class="add__list">
                    ${oe(e.entities,(t=>t.entity),(t=>V`<hd-base-button-card
                          wide
                          .icon=${this.iconFor(t.entity)}
                          .label=${t.name}
                          .subline=${t.entity}
                          @click=${()=>this._choose(t)}
                        ></hd-base-button-card>`))}
                  </div>
                </section>`)):V`<p class="add__empty">${t("edit.add_none")}</p>`}
      </div>
    </hd-modal>`}};pr.styles=a`
    .add {
      width: 100%;
      max-width: 960px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .add__room {
      margin: 8px 0 12px;
      font-size: 1rem;
      opacity: 0.7;
    }

    .add__list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 12px;
    }

    .add__empty {
      opacity: 0.7;
    }
  `,t([ut({attribute:!1})],pr.prototype,"hass",void 0),t([ut({attribute:!1})],pr.prototype,"iconFor",void 0),t([pt()],pr.prototype,"_groups",void 0),t([pt()],pr.prototype,"_search",void 0),t([vt("hd-modal")],pr.prototype,"_modal",void 0),pr=t([lt("hd-add-entity")],pr);let fr=class extends at{renderValue(t,e,i){return i&&this.hass?V`<span class="value" title=${e}>
      <ha-icon .icon=${t}></ha-icon>${this.hass.formatEntityState(i)}
    </span>`:q}render(){const t=Ft(this.hass);return V`
      ${this.renderValue("mdi:thermometer",t("room_view.temperature"),this._temperature)}
      ${this.renderValue("mdi:water-percent",t("room_view.humidity"),this._humidity)}
    `}};fr.styles=a`
    :host {
      display: flex;
      gap: 16px;
      font-size: 1rem;
      font-weight: normal;
    }

    .value {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      opacity: 0.8;
    }

    ha-icon {
      --mdc-icon-size: 20px;
    }
  `,t([ut({attribute:!1})],fr.prototype,"hass",void 0),t([ut({attribute:!1})],fr.prototype,"temperatureEntity",void 0),t([ut({attribute:!1})],fr.prototype,"humidityEntity",void 0),t([pt(),Fe({entityIdPath:["temperatureEntity"]})],fr.prototype,"_temperature",void 0),t([pt(),Fe({entityIdPath:["humidityEntity"]})],fr.prototype,"_humidity",void 0),fr=t([lt("hd-room-header")],fr);const vr={lights:"mdi:lightbulb-group-outline",covers:"mdi:window-shutter"};let gr=class extends at{constructor(){super(...arguments),this.navigation=[],this.editMode=!1,this._cardConfigs=new Map,this._dragMove=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=t.clientX-e.startX,n=t.clientY-e.startY;if(!e.active){if(Math.hypot(i,n)<6)return;e.active=!0,e.card.classList.add("dragging")}e.card.style.setProperty("--drag-x",`${i}px`),e.card.style.setProperty("--drag-y",`${n}px`);const o=this.shadowRoot?.elementsFromPoint(t.clientX,t.clientY).map((t=>t.closest(".card"))).find((t=>t&&t!==e.card&&t.dataset.section===e.section.id))??void 0;o!==e.target&&(e.target?.classList.remove("drop-target"),o?.classList.add("drop-target"),e.target=o)},this._dragEnd=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;this._drag=void 0;const i=t.currentTarget;i.removeEventListener("pointermove",this._dragMove),i.removeEventListener("pointerup",this._dragEnd),i.removeEventListener("pointercancel",this._dragEnd),i.removeEventListener("lostpointercapture",this._dragEnd),i.hasPointerCapture(t.pointerId)&&i.releasePointerCapture(t.pointerId),e.card.classList.remove("dragging"),e.card.style.removeProperty("--drag-x"),e.card.style.removeProperty("--drag-y"),e.target?.classList.remove("drop-target");const n=e.target?.dataset.entity;var o,r,s,a,c;"pointerup"===t.type&&e.active&&n&&this.areaId&&It(this,(o=this.areaId,r=e.section.id,s=e.section.order,a=e.entity,c=n,t=>{const e=Ze(s,a,c);if(e===s)return t;const i=qe(t,o);return He(t,o,{...i,order:{...i.order,[r]:Je(e,i.order?.[r])}})}))}}willUpdate(t){if(super.willUpdate(t),!this.hass||!this.areaId||!this._states)return this._view=void 0,void(this._viewKey=void 0);const e=Ct(this.registries,this.areaId,this.hass.locale?.language,qe(this.config,this.areaId)),i=JSON.stringify(e);i!==this._viewKey&&(this._view=e,this._viewKey=i)}get registries(){if(this.hass&&this._states)return{areas:this.hass.areas,devices:this.hass.devices,entities:this.hass.entities,states:this._states}}cardConfig(t){let e=this._cardConfigs.get(t.entity);return e&&e.name===t.name&&e.icon===t.icon||(e={entity:t.entity,name:t.name,icon:t.icon},this._cardConfigs.set(t.entity,e)),e}cardName(t){return t.name?t.name:this._states?Et(t.entity,{entities:this.hass?.entities??{},states:this._states}):t.entity}cardIcon(t){return t.icon||this.stateIcon(t.entity)}stateIcon(t){return Vi(t,this._states?.get(t),this.hass?.entities[t]?.icon)}renderCard(t){const e=this.cardConfig(t);switch(t.card){case"light":return V`<hd-light-card .hass=${this.hass} .config=${e}></hd-light-card>`;case"switch":return V`<hd-switch-card .hass=${this.hass} .config=${e}></hd-switch-card>`;case"cover":return V`<hd-cover-card .hass=${this.hass} .config=${e}></hd-cover-card>`}}renderSection(t,e,i){const n={heading:i(`room_view.section.${t.id}`),rows:8,columns:tn([...t.cards.map((t=>t.size)),...this.editMode?["1x1"]:[]],8),cards:[]};return V`
      <hd-container-group .hass=${this.hass} .config=${n}>
        ${this.editMode?this.renderSectionActions(t,e,i):q}
        ${oe(t.cards,(t=>t.entity),(e=>V`<div
              class="card"
              data-section=${t.id}
              data-entity=${e.entity}
              style=${ae(this.cardGridStyle(e))}
            >
              ${this.renderCard(e)}
              ${this.editMode?V`<div
                    class="card-handles"
                    @pointerdown=${i=>this._dragStart(i,t,e.entity)}
                  >
                    <button
                      class="handle handle--hide"
                      title=${i(e.added?"edit.remove":"edit.hide")}
                      aria-label=${i(e.added?"edit.remove":"edit.hide")}
                      @click=${()=>this._hide(e)}
                    >
                      <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                    <button
                      class="handle handle--settings"
                      title=${i("edit.card_settings")}
                      aria-label=${i("edit.card_settings")}
                      @click=${()=>this._openCardSettings(e)}
                    >
                      <ha-icon icon="mdi:cog"></ha-icon>
                    </button>
                    <button
                      class="handle handle--size"
                      title=${i("edit.next_size")}
                      aria-label=${i("edit.next_size")}
                      @click=${()=>this._cycleSize(e.entity)}
                    >
                      <ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon>
                    </button>
                  </div>`:q}
            </div>`))}
        ${this.editMode?this.renderAddTile(i):q}
      </hd-container-group>
    `}renderAddTile(t){const e=t("edit.add");return V`<button class="add-tile" title=${e} aria-label=${e} @click=${this._openAddEntity}>
      <ha-icon icon="mdi:plus"></ha-icon>
    </button>`}_openAddEntity(){const t=this.registries;t&&this._view&&this._addEntity?.open(function(t,e,i){const n=new Set(e.sections.flatMap((t=>t.cards.map((t=>t.entity))))),o=St(t,e.areaId),r=new Intl.Collator(i,{numeric:!0,sensitivity:"base"}),s=new Map;for(const e of Object.values(t.entities)){if(n.has(e.entity_id))continue;const i=$t(e.entity_id,t.states.get(e.entity_id));if(!i)continue;const r=xt(e,t.devices),a=r&&t.areas[r]?r:void 0;s.has(a)||s.set(a,[]),s.get(a).push({entity:e.entity_id,name:Et(e.entity_id,t),section:i.section,automatic:o.has(e.entity_id)})}const a=t=>t===e.areaId?0:t?1:2;return[...s].map((([e,i])=>({...e?{areaId:e,name:t.areas[e].name}:{},entities:i.sort(((t,e)=>r.compare(t.name,e.name)||t.entity.localeCompare(e.entity)))}))).sort(((t,e)=>a(t.areaId)-a(e.areaId)||r.compare(t.name??"",e.name??"")||(t.areaId??"").localeCompare(e.areaId??"")))}(t,this._view,this.hass?.locale?.language))}_add(t){if(!this.areaId)return;const{entity:e,section:i,automatic:n}=t.detail;It(this,(n?Ye:Xe)(this.areaId,e,i))}renderSectionActions(t,e,i){const n=this._view?.sections??[],o=n[e-1],r=n[e+1],s=(t,e,i,n=!1)=>V`<button
        class="handle handle--inline"
        title=${e}
        aria-label=${e}
        ?disabled=${n}
        @click=${i}
      >
        <ha-icon icon=${t}></ha-icon>
      </button>`;return V`<div slot="actions" class="section-actions">
      ${s("mdi:chevron-left",i("edit.move_left"),(()=>this._moveSection(t.id,o?.id)),!o)}
      ${s("mdi:chevron-right",i("edit.move_right"),(()=>this._moveSection(t.id,r?.id)),!r)}
      ${s("mdi:eye-off-outline",i("edit.hide_section"),(()=>this._hideSection(t.id)))}
    </div>`}_moveSection(t,e){this.areaId&&this._view&&e&&It(this,function(t,e,i,n){return o=>{const r=Ze(e,i,n);if(r===e)return o;const s=qe(o,t);return He(o,t,{...s,section_order:Je(r,s.section_order)})}}(this.areaId,this._view.sectionOrder,t,e))}_hideSection(t){this.areaId&&It(this,function(t,e){return i=>{const n=qe(i,t);return n.hidden_sections?.includes(e)?i:He(i,t,{...n,hidden_sections:[...n.hidden_sections??[],e]})}}(this.areaId,t))}_unhideSection(t){this.areaId&&(1===this.hiddenCount&&this._hiddenModal?.hideModal(),It(this,ti(this.areaId,t)))}get hiddenCount(){return(this._view?.hidden.length??0)+(this._view?.hiddenSections.length??0)+this.hiddenChips.length}get hiddenChips(){const t=this.registries;return t&&this.config?.chips?.hidden?.length?$i(t,this.config.chips).hidden:[]}_unhideChip(t){1===this.hiddenCount&&this._hiddenModal?.hideModal(),It(this,function(t){return e=>{const i=e.chips??{};return i.hidden?.includes(t)?ai(e,{...i,hidden:i.hidden.filter((e=>e!==t))}):e}}(t))}_resetOrder(){if(!this.areaId)return;const t=this.areaId;It(this,(e=>(t=>ci(t)?ai(t,{...t.chips,order:void 0}):t)(function(t){return e=>{const i=qe(e,t);return Qe(i)?He(e,t,{...i,section_order:void 0,order:void 0}):e}}(t)(e))))}_dragStart(t,e,i){if(!t.isPrimary||0!==t.button||this._drag)return;if(t.target.closest("button"))return;const n=t.currentTarget,o=n.parentElement;this._drag={pointerId:t.pointerId,section:e,entity:i,card:o,startX:t.clientX,startY:t.clientY,active:!1},n.setPointerCapture(t.pointerId),n.addEventListener("pointermove",this._dragMove),n.addEventListener("pointerup",this._dragEnd),n.addEventListener("pointercancel",this._dragEnd),n.addEventListener("lostpointercapture",this._dragEnd)}cardGridStyle(t){const e=ni(t.size);return{"grid-column":`span ${e.columns}`,"grid-row":`span ${e.rows}`}}_cycleSize(t){var e,i;this.areaId&&It(this,(e=this.areaId,i=t,t=>{const n=qe(t,e).placements?.[i]??{};return si(e,i,{...n,size:oi(n.size)})(t)}))}_openCardSettings(t){this.areaId&&this._cardSettings?.open({entity:t.entity,placement:qe(this.config,this.areaId).placements?.[t.entity]??{},defaultName:this._states?Et(t.entity,{entities:this.hass?.entities??{},states:this._states}):t.entity,defaultIcon:this.stateIcon(t.entity)})}_saveCardSettings(t){this.areaId&&It(this,si(this.areaId,t.detail.entity,t.detail.placement))}_resetCardSettings(t){var e,i;this.areaId&&It(this,(e=this.areaId,i=t.detail,si(e,i,{})))}_hide(t){this.areaId&&It(this,(t.added?Ge:We)(this.areaId,t.entity))}_unhide(t){this.areaId&&(1===this.hiddenCount&&this._hiddenModal?.hideModal(),It(this,Ke(this.areaId,t)))}updated(t){super.updated(t),t.has("editMode")&&!this.editMode&&(this._hiddenModal?.hideModal(),this._cardSettings?.close(),this._addEntity?.close())}renderEditButton(t){if(!this.hass?.user?.is_admin)return q;const e=t(this.editMode?"edit.done":"edit.edit");return V`<button
      slot="sidebar-bottom"
      class="round-button ${this.editMode?"active":""}"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.editMode?"true":"false"}
      @click=${()=>Rt(this,!this.editMode)}
    >
      <ha-icon icon="mdi:pencil"></ha-icon>
    </button>`}renderEditBar(t){if(!this.editMode)return q;const e=this.hiddenCount,i=!!this.areaId&&(Qe(qe(this.config,this.areaId))||ci(this.config));return V`<div slot="edit-bar" class="edit-bar" role="toolbar" aria-label=${t("edit.title")}>
      <span class="edit-bar__title">${t("edit.title")}</span>
      ${e?V`<button class="edit-bar__button" @click=${()=>this._hiddenModal?.showModal()}>
            ${t(1===e?"edit.hidden_count_one":"edit.hidden_count_other",{count:e})}
          </button>`:q}
      <button class="edit-bar__button" ?disabled=${!i} @click=${this._resetOrder}>
        ${t("edit.reset_order")}
      </button>
      <button class="edit-bar__button" @click=${()=>Rt(this,!1)}>${t("edit.done")}</button>
    </div>`}renderHiddenModal(t){const e=this._view?.hidden??[],i=this._view?.hiddenSections??[];return V`<hd-modal id="hiddenModal" .hass=${this.hass} title=${t("edit.hidden_title")}>
      <div class="hidden-list">
        ${oe(i,(t=>t),(e=>V`<hd-base-button-card
              wide
              .icon=${vr[e]}
              .label=${t(`room_view.section.${e}`)}
              .subline=${t("edit.unhide")}
              @click=${()=>this._unhideSection(e)}
            ></hd-base-button-card>`))}
        ${oe(e,(t=>t.entity),(e=>V`<hd-base-button-card
              wide
              .icon=${this.cardIcon(e)}
              .label=${this.cardName(e)}
              .subline=${t("edit.unhide")}
              @click=${()=>this._unhide(e.entity)}
            ></hd-base-button-card>`))}
        ${oe(this.hiddenChips,(t=>t.id),(e=>V`<hd-base-button-card
              wide
              .icon=${Xi(e)}
              .label=${t(`chip.${e.id}.name`)}
              .subline=${t("edit.unhide")}
              @click=${()=>this._unhideChip(e.id)}
            ></hd-base-button-card>`))}
      </div>
    </hd-modal>`}render(){const t=Ft(this.hass),e=this._view;return V`
      <hd-layout .hass=${this.hass} .heading=${e?.name??""}>
        <hd-quick-navigation
          slot="quick-navigation"
          .navigation=${this.navigation}
          .activeAreaId=${this.areaId}
        ></hd-quick-navigation>
        ${this.renderEditButton(t)} ${this.renderEditBar(t)}
        <hd-navigation-menu slot="navigation" .hass=${this.hass} .navigation=${this.navigation}></hd-navigation-menu>
        ${e?V`<hd-room-header
              slot="header"
              .hass=${this.hass}
              .temperatureEntity=${e.temperatureEntity}
              .humidityEntity=${e.humidityEntity}
            ></hd-room-header>`:q}
        ${e&&e.sections.length?oe(e.sections,(t=>t.id),((e,i)=>this.renderSection(e,i,t))):e&&this.editMode?V`<div class="empty-add">${this.renderAddTile(t)}</div>`:this._states?V`<p class="empty">${t(this.areaId?"room_view.empty":"room_view.no_rooms")}</p>`:q}
        <hd-status-chips
          slot="chips"
          .hass=${this.hass}
          .config=${this.config}
          .editMode=${this.editMode}
        ></hd-status-chips>
      </hd-layout>
      ${this.renderHiddenModal(t)}
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${this._saveCardSettings}
        @card-settings-reset=${this._resetCardSettings}
      ></hd-card-settings>
      <hd-add-entity
        .hass=${this.hass}
        .iconFor=${t=>this.stateIcon(t)}
        @add-entity=${this._add}
      ></hd-add-entity>
    `}};gr.styles=[Dt,a`
      :host {
        display: block;
        height: 100%;
      }

      .card {
        position: relative;
        grid-column: span 1;
        grid-row: span 1;
      }

      .round-button.active {
        background-color: #ffd300;
      }

      .round-button.active ha-icon {
        color: #17161c;
      }

      /* Bearbeitungsmodus: cards wiggle, and their handles take the taps. */
      :host([edit-mode]) .card {
        animation: wiggle 0.35s infinite alternate ease-in-out;
      }

      :host([edit-mode]) .card:nth-child(even) {
        animation-delay: -0.17s;
      }

      @keyframes wiggle {
        from {
          transform: rotate(-0.6deg);
        }
        to {
          transform: rotate(0.6deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([edit-mode]) .card {
          animation: none;
        }
      }

      .card-handles {
        position: absolute;
        inset: 0;
        z-index: 1;
      }

      .handle {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background-color: #17161c;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
        cursor: pointer;
      }

      .handle ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
        color: #ffffff;
      }

      .handle--hide {
        top: -8px;
        right: -8px;
      }

      .handle--settings {
        bottom: -8px;
        left: -8px;
      }

      .handle--size {
        bottom: -8px;
        right: -8px;
      }

      .handle--inline {
        position: static;
      }

      .handle:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .section-actions {
        display: flex;
        gap: 8px;
      }

      /* Dragging: the handles take the touch, so the page does not scroll under the finger. */
      .card-handles {
        touch-action: none;
        cursor: grab;
      }

      :host([edit-mode]) .card.dragging {
        z-index: 3;
        animation: none;
        transform: translate(var(--drag-x, 0), var(--drag-y, 0)) scale(1.05);
        cursor: grabbing;
        filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
      }

      .card.drop-target {
        outline: 2px dashed #ffd300;
        outline-offset: 4px;
        border-radius: 28px;
      }

      .edit-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 6px 6px 18px;
        border-radius: 999px;
        background-color: #ffd300;
        color: #17161c;
        font-weight: bold;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
      }

      .edit-bar__button:disabled {
        opacity: 0.5;
        cursor: default;
      }

      .edit-bar__button {
        padding: 8px 16px;
        border: 0;
        border-radius: 999px;
        background-color: #17161c;
        color: #ffffff;
        font: inherit;
        cursor: pointer;
      }

      .hidden-list {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 12px;
      }

      .add-tile {
        display: flex;
        align-items: center;
        justify-content: center;
        grid-column: span 1;
        grid-row: span 1;
        padding: 0;
        border: 2px dashed #4a4a57;
        border-radius: 28px;
        background-color: transparent;
        color: #ffffff;
        cursor: pointer;
      }

      .add-tile:hover,
      .add-tile:focus-visible {
        border-color: #ffd300;
      }

      .add-tile ha-icon {
        --mdc-icon-size: 28px;
      }

      .empty-add .add-tile {
        width: 96px;
        height: 96px;
      }

      .empty {
        opacity: 0.7;
      }
    `],t([ut({attribute:!1})],gr.prototype,"hass",void 0),t([ut({attribute:!1})],gr.prototype,"areaId",void 0),t([ut({attribute:!1})],gr.prototype,"navigation",void 0),t([ut({attribute:!1})],gr.prototype,"config",void 0),t([ut({type:Boolean,reflect:!0,attribute:"edit-mode"})],gr.prototype,"editMode",void 0),t([vt("#hiddenModal")],gr.prototype,"_hiddenModal",void 0),t([vt("hd-card-settings")],gr.prototype,"_cardSettings",void 0),t([vt("hd-add-entity")],gr.prototype,"_addEntity",void 0),t([Ue({shouldUpdate:(t,e)=>e.replace||[...e.changed].some((([e,i])=>function(t,e){return t&&e?At.some((i=>JSON.stringify(t.attributes[i])!==JSON.stringify(e.attributes[i]))):t!==e}(i,t?.get(e))))})],gr.prototype,"_states",void 0),gr=t([lt("hd-room-view")],gr);let mr=class extends at{constructor(){super(...arguments),this.navigation=[]}render(){return this.navigation.map(((t,e)=>V`
        ${e>0?V`<hr class="divider" />`:q}
        ${t.rooms.map((t=>V`
            <button
              class="round-button ${t.areaId===this.activeAreaId?"active":""}"
              title=${t.name}
              aria-label=${t.name}
              aria-current=${t.areaId===this.activeAreaId?"page":"false"}
              @click=${()=>Pt(this,t.areaId)}
            >
              <ha-icon .icon=${t.icon}></ha-icon>
            </button>
          `))}
      `))}};mr.styles=[Dt,a`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .round-button {
        flex: none;
      }

      .round-button.active {
        background-color: #ffd300;
      }

      .round-button.active ha-icon {
        color: #17161c;
      }

      .divider {
        width: 24px;
        margin: 0;
        border: 0;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
      }
    `],t([ut({attribute:!1})],mr.prototype,"navigation",void 0),t([ut({attribute:!1})],mr.prototype,"activeAreaId",void 0),mr=t([lt("hd-quick-navigation")],mr);let yr=class extends at{constructor(){super(...arguments),this.navigation=[]}render(){const t=Ft(this.hass),e=this.hass?function(t,e){const i=e=>{const i=t.entities[e];if(i&&"light"===gt(e)&&wt(i))return xt(i,t.devices)},n={};for(const[t,o]of Object.entries(e)){const e=i(t);if(!e)continue;const r=o.attributes.entity_id;Array.isArray(r)&&r.some((n=>n!==t&&i(n)===e))||(n[e]=(n[e]??0)+1)}return n}(this.hass,this._lightsOn??{}):{},i=this.navigation.length>=2;return this.navigation.map((n=>V`
        <section>
          ${i?V`<h3>${n.name??t("navigation.other_rooms")}</h3>`:q}
          <div class="grid">
            ${n.rooms.map((i=>{const n=e[i.areaId]??0,o=0===n?t("navigation.lights_none"):t(1===n?"chip.lights.count_one":"chip.lights.count_other",{count:n});return V`
                <hd-base-button-card
                  wide
                  .icon=${i.icon}
                  .label=${i.name}
                  .subline=${o}
                  @click=${()=>Pt(this,i.areaId)}
                ></hd-base-button-card>
              `}))}
          </div>
        </section>
      `))}};var br;function _r(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}yr.styles=a`
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
    }

    h3 {
      margin: 0 0 12px;
      font-size: 1rem;
      font-weight: 600;
      opacity: 0.7;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
    }

    @media (min-width: 768px) {
      .grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
    }
  `,t([ut({attribute:!1})],yr.prototype,"hass",void 0),t([ut({attribute:!1})],yr.prototype,"navigation",void 0),t([pt(),(br={filter:(t,e)=>t.startsWith("light.")&&"on"===e.state},Ne({key:t=>br.when&&!br.when(t)?void 0:(br.watch??[]).map((e=>t[e])),sameKey:ce,sameValue:le,keepValueWithoutKey:!0,subscribe:(t,e,i)=>Re(t,{filter:(e,i)=>br.filter(e,i,t),callback:i})}))],yr.prototype,"_lightsOn",void 0),yr=t([lt("hd-navigation-menu")],yr);class xr extends at{defaultLabel(){return"Loading"}static get observedAttributes(){return[...super.observedAttributes,"aria-hidden"]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),"aria-hidden"===t&&this.requestUpdate()}render(){return V`
      <svg
        part="spinner"
        role="progressbar"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        aria-hidden=${this.getAttribute("aria-hidden")??q}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}}xr.styles=a`
    :host {
      --indicator-color: var(
        --ha-spinner-indicator-color,
        var(--primary-color, var(--ha-color-fill-primary-loud-resting, #009ac7))
      );
      --track-color: var(
        --ha-spinner-divider-color,
        var(--divider-color, var(--ha-color-border-neutral-quiet, #e6e6e6))
      );
      --track-width: 4px;
      --speed: 3.5s;
      --_size: var(
        --hac-spinner-size,
        var(--_preset-size, var(--ha-spinner-size, 48px))
      );
      box-sizing: border-box;
      flex: none;
      display: inline-flex;
      width: var(--_size);
      height: var(--_size);
    }

    :host([hidden]) {
      display: none !important;
    }

    :host([size="tiny"]) {
      --_preset-size: 16px;
    }

    :host([size="small"]) {
      --_preset-size: 28px;
    }

    :host([size="medium"]) {
      --_preset-size: 48px;
    }

    :host([size="large"]) {
      --_preset-size: 68px;
    }

    svg {
      width: 100%;
      height: 100%;
      aspect-ratio: 1;
      animation: spin var(--speed) linear infinite;
    }

    .track,
    .indicator {
      --_width: var(--hac-spinner-track-width, var(--track-width));
      --_radius: calc(var(--_size) / 2 - var(--_width) / 2);
      --_circumference: calc(var(--_radius) * 2 * 3.141592654);
      cx: calc(var(--_size) / 2);
      cy: calc(var(--_size) / 2);
      r: var(--_radius);
      fill: none;
      stroke-width: var(--_width);
    }

    .track {
      stroke: var(--hac-spinner-track-color, var(--track-color));
    }

    .indicator {
      stroke: var(--hac-spinner-indicator-color, var(--indicator-color));
      stroke-linecap: round;
      stroke-dasharray:
        calc(0.597 * var(--_circumference)), calc(0.796 * var(--_circumference));
      stroke-dashoffset: calc(-0.04 * var(--_circumference));
      animation: dash 1.5s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      svg,
      .indicator {
        animation: none;
      }
    }

    /* Keep the track and the arc apart in forced colors mode */
    @media (forced-colors: active) {
      svg {
        forced-color-adjust: none;
      }
      .track {
        stroke: GrayText;
      }
      .indicator {
        stroke: CanvasText;
      }
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    @keyframes dash {
      0% {
        stroke-dasharray:
          calc(0.008 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray:
          calc(0.716 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: calc(-0.278 * var(--_circumference));
      }
      100% {
        stroke-dasharray:
          calc(0.716 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: calc(-0.987 * var(--_circumference));
      }
    }
  `,_r([ut({reflect:!0})],xr.prototype,"size",void 0),_r([ut({attribute:"accessible-label"})],xr.prototype,"accessibleLabel",void 0);const wr={tagName:"hac-spinner",element:xr};let $r=class extends(ln(at,[wr])){constructor(){super(...arguments),this.size="medium"}render(){return V`<hac-spinner .size=${this.size}></hac-spinner>`}};$r.styles=a`
    :host {
      display: inline-flex;
    }
  `,t([ut({type:String})],$r.prototype,"size",void 0),$r=t([lt("hd-spinner")],$r);let kr=class extends at{setConfig(t){if(!t)throw new Error("No config provided");this.config=t}_handleClick(){const t=this.config.tap_action;if(t)switch(t.action){case"navigate":if(t.navigation_path){history.pushState(null,"",t.navigation_path);const e=new Event("location-changed",{bubbles:!0,composed:!0});window.dispatchEvent(e)}break;case"toggle":this.hass&&(t.entity||this.config.entity)&&this.hass.callService("homeassistant","toggle",{entity_id:t.entity??this.config.entity});break;case"call-service":if(this.hass&&t.service){const[e,i]=t.service.split(".");this.hass.callService(e,i,t.service_data||{})}break;default:console.warn("Unsupported tap_action",t)}}render(){return V`
      <div class="button-card" @click=${this._handleClick}>
        <div class="button-card__img">
          ${this.config.icon?V`<ha-icon .icon=${this.config.icon}></ha-icon>`:""}
        </div>
        ${this.config.name?V`<div class="button-card__name">${this.config.name}</div>`:""}
      </div>
    `}};kr.styles=a`
    :host {
      display: block;
    }

    .button-card {
      background-color: #363640;
      border-radius: 999px;
      border: none;
      padding: 0px 32px 0px 4px;
      display: grid;
      grid-template-areas:
        "i n s"
        "i n s"
        "i n l";
      grid-template-rows: 54px 1fr min-content min-content;
      grid-template-columns: 48px 1fr min-content;
      align-items: center;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    @media (min-width: var(--viewport-md)) {
      .button-card {
        grid-template-rows: 64px 1fr min-content min-content;
        grid-template-columns: 48px 1fr min-content;
      }
    }

    .button-card:hover {
      background-color: #4a4a57;
    }

    .button-card__img {
      grid-area: i;
      width: 40px;
      height: 40px;
      border-radius: 999px;
      background-color: #ffd300;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    @media (min-width: var(--viewport-md)) {
      .button-card__img {
        width: 48px;
        height: 48px;
      }
    }

    .button-card ha-icon {
      font-size: 24px;
      color: #17161c;
    }

    .button-card__name {
      grid-area: n;
      place-self: unset;
      font-size: 16px;
      color: #ffffff;
      padding-left: 8px;
    }
  `,t([ut({attribute:!1})],kr.prototype,"hass",void 0),t([ut({type:Object})],kr.prototype,"config",void 0),kr=t([lt("hd-button-card")],kr);let Er=class extends at{constructor(){super(...arguments),this.cards=[]}async setConfig(t){this.config=t}updated(t){if(!t.has("config"))return;const e=this.renderRoot.querySelector(".container-group__inner");if(!e)return;const i=e.offsetHeight,n=this.config?.rows||4,o=(i-44-(n-1)*(parseFloat(getComputedStyle(e).rowGap)||0))/n;e.style.setProperty("--grid-size",`${o}px`),e.style.setProperty("--grid-rows",`${n}`),e.style.setProperty("--grid-columns",`${this.config?.columns||4}`)}render(){return V`
      <div class="container-group">
        <div class="container-group__track">
          <div class="container-group__headline">
            <h3 class="text-size-lg">${this.config?.heading||""}</h3>
            <div class="container-group__actions">
              <slot name="actions"></slot>
            </div>
          </div>
        </div>
        <div class="container-group__inner">
          <slot>
            ${this.cards?.map(((t,e)=>V`
                <div
                  style="
                            grid-column: span ${this.config.cards?.[e]?.column_span||1};
                            grid-row: span ${this.config.cards?.[e]?.row_span||1};
                        "
                >
                  ${t}
                </div>
              `))}
          </slot>
        </div>
      </div>
    `}static get styles(){return[a`
        .container-group {
          display: flex;
          flex-direction: column;
          position: relative;
          color: var(--color-white, #fff);
          height: 100%;
          border-radius: 28px;
        }
        .container-group__actions {
          display: inline-flex;
          gap: 10px;
          margin-left: 20px;
        }
        .container-group__track {
          display: flex;
          align-items: center;
          position: relative;
          min-height: 52px;
        }
        .container-group__headline {
          left: 0;
          position: sticky;
          display: inline-flex;
          align-items: center;
          z-index: 1;
        }
        .container-group__inner {
          display: grid;
          grid-template-columns: repeat(var(--grid-columns), var(--grid-size));
          grid-template-rows: repeat(var(--grid-rows), var(--grid-size));
          height: 100%;
          gap: 12px;
        }

        @media (min-width: var(--viewport-md)) {
          .container-group__inner {
            gap: 20px;
          }
        }
      `]}};t([ut({attribute:!1})],Er.prototype,"hass",void 0),t([ut({type:Object})],Er.prototype,"config",void 0),t([ut({type:Array,attribute:!1})],Er.prototype,"cards",void 0),Er=t([lt("hd-container-group")],Er);let Sr=class extends at{setConfig(t){if(!t)throw new Error("No config provided");this.config=t}_handleClick(){const t=this.config.tap_action;if(t)switch(t.action){case"navigate":if(t.navigation_path){history.pushState(null,"",t.navigation_path);const e=new Event("location-changed",{bubbles:!0,composed:!0});window.dispatchEvent(e)}break;case"toggle":this.hass&&(t.entity||this.config.entity)&&this.hass.callService("homeassistant","toggle",{entity_id:t.entity??this.config.entity});break;case"call-service":if(this.hass&&t.service){const[e,i]=t.service.split(".");this.hass.callService(e,i,t.service_data||{})}break;default:console.warn("Unsupported tap_action",t)}}render(){return V`
      <button class="round-button" @click=${this._handleClick}>
        ${this.config.icon?V`<ha-icon .icon=${this.config.icon}></ha-icon>`:""}
      </button>
    `}static get styles(){return[Dt,a``]}};t([ut({attribute:!1})],Sr.prototype,"hass",void 0),t([ut({type:Object})],Sr.prototype,"config",void 0),Sr=t([lt("hd-round-button")],Sr);let Cr=class extends Hi{handleClick(){const t=this.config.entity.split(".")[0];this.hass.callService(t,"on"===this.entity?.state?"turn_off":"turn_on",{entity_id:this.config.entity})}render(){if(!this.hass||!this.config)return V``;const t="on"===this.entity?.state,e=(t?this.config.textOn:this.config.textOff)||this.stateText;return V`
      <hd-base-action-card
        class="switch-card"
        @click="${this.handleClick}"
        .active=${t}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${this.displayName}
        .subline=${e}
      >
      </hd-base-action-card>
    `}disconnectedCallback(){super.disconnectedCallback()}};Cr.styles=a`
    .switch-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `,Cr=t([lt("hd-switch-card")],Cr);let Ar=class extends at{constructor(){super(),this.narrow=!1,this._iconsReady=!!customElements.get("ha-icon"),this._editMode=!1,this._navigation=[],this.addEventListener(Ot,(t=>this._navigate(t.detail))),this.addEventListener(Mt,(t=>{this._isAdmin&&this._configSync?.update(t.detail)})),this.addEventListener(zt,(t=>{this._editMode=t.detail&&this._isAdmin}))}get _isAdmin(){return!!this.hass?.user?.is_admin}connectedCallback(){super.connectedCallback(),this.hass&&this._connectConfig(),this._iconsReady||customElements.whenDefined("ha-icon").then((()=>{this._iconsReady=!0}))}disconnectedCallback(){super.disconnectedCallback(),this._configSync?.disconnect()}_connectConfig(){var t;this._configSync??=new Tt((t=this.hass,{subscribe:e=>t.connection.subscribeMessage((t=>e(t.config)),{type:"hub_dashboard/config/subscribe"}),save:(e,i)=>t.callWS({type:"hub_dashboard/config/save",revision:e,config:i})}),(t=>{this._config=t})),this._configSync.connect()}willUpdate(t){super.willUpdate(t),t.has("hass")&&this.hass&&this.isConnected&&this._connectConfig(),this._editMode&&!this._isAdmin&&(this._editMode=!1);const e=[this.hass?.areas,this.hass?.floors,this.hass?.locale?.language];this._navigationSource&&!e.some(((t,e)=>t!==this._navigationSource[e]))||(this._navigationSource=e,this._navigation=function(t,e,i){const n=new Map;for(const t of Object.values(e))n.set(t.floor_id,{floorId:t.floor_id,name:t.name,rooms:[]});n.set(null,{floorId:null,rooms:[]});for(const e of Object.values(t)){const t=e.floor_id&&n.has(e.floor_id)?e.floor_id:null;n.get(t).rooms.push({areaId:e.area_id,name:e.name,icon:e.icon||"mdi:home-outline"})}const o=new Intl.Collator(i,{numeric:!0,sensitivity:"base"});return[...n.values()].filter((t=>t.rooms.length>0)).map((t=>({...t,rooms:t.rooms.sort(((t,e)=>o.compare(t.name,e.name)||t.areaId.localeCompare(e.areaId)))})))}(this.hass?.areas??{},this.hass?.floors??{},this.hass?.locale?.language))}_navigate({areaId:t}){const e=function(t,e){return`${t.replace(/\/$/,"")}/${encodeURIComponent(e)}`}(this.route?.prefix??`/${this.hass?.panelUrl??"hub-dashboard"}`,t);e!==window.location.pathname&&(history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}render(){if(!this._iconsReady)return V`<div class="loading"><hd-spinner size="large"></hd-spinner></div>`;const t=function(t,e){const i=t?.split("/").filter(Boolean)[0],n=i?decodeURIComponent(i):void 0,o=e.some((t=>t.rooms.some((t=>t.areaId===n))));return o?n:function(t){return t[0]?.rooms[0]?.areaId}(e)}(this.route?.path,this._navigation);return V`<hd-room-view
      .hass=${this.hass}
      .areaId=${t}
      .navigation=${this._navigation}
      .config=${this._config}
      .editMode=${this._editMode}
    ></hd-room-view>`}};Ar.styles=a`
    :host {
      display: block;
      /* ha-panel-custom has no height of its own. */
      height: 100vh;
      height: 100dvh;
      background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
  `,t([ut({attribute:!1})],Ar.prototype,"hass",void 0),t([ut({type:Boolean,reflect:!0})],Ar.prototype,"narrow",void 0),t([ut({attribute:!1})],Ar.prototype,"route",void 0),t([ut({attribute:!1})],Ar.prototype,"panel",void 0),t([pt()],Ar.prototype,"_iconsReady",void 0),t([pt()],Ar.prototype,"_config",void 0),t([pt()],Ar.prototype,"_editMode",void 0),Ar=t([lt("hd-panel")],Ar),console.info("%c Hub Dashboard panel - 0.0.2","color:rgb(0, 99, 198); font-weight: 700;");export{Ar as HdPanel};
