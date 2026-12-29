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
 */,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:f}=Object,g=globalThis,m=g.trustedTypes,v=m?m.emptyScript:"",y=g.reactiveElementPolyfillSupport,b=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?v:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&d(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const r=n?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=f(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(c(t))}else void 0!==t&&e.push(c(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=n;const r=o.fromAttribute(e,t.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const r=this.constructor;if(!1===n&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??x)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,y?.({ReactiveElement:$}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,S=k.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+P,z=`<${T}>`,A=document,O=()=>A.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,I=Array.isArray,D="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,L=/>/g,N=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,B=/"/g,U=/^(?:script|style|textarea|title)$/i,V=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),q=V(1),H=V(2),W=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),G=new WeakMap,Y=A.createTreeWalker(A,129);function X(t,e){if(!I(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}class J{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0;const s=t.length-1,a=this.parts,[c,l]=((t,e)=>{const i=t.length-1,n=[];let o,r=2===e?"<svg>":3===e?"<math>":"",s=R;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(s.lastIndex=d,c=s.exec(i),null!==c);)d=s.lastIndex,s===R?"!--"===c[1]?s=j:void 0!==c[1]?s=L:void 0!==c[2]?(U.test(c[2])&&(o=RegExp("</"+c[2],"g")),s=N):void 0!==c[3]&&(s=N):s===N?">"===c[0]?(s=o??R,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,a=c[1],s=void 0===c[3]?N:'"'===c[3]?B:F):s===B||s===F?s=N:s===j||s===L?s=R:(s=N,o=void 0);const h=s===N&&t[e+1].startsWith("/>")?" ":"";r+=s===R?i+z:l>=0?(n.push(a),i.slice(0,l)+C+i.slice(l)+P+h):i+P+(-2===l?e:h)}return[X(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]})(t,e);if(this.el=J.createElement(c,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=Y.nextNode())&&a.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(C)){const e=l[r++],i=n.getAttribute(t).split(P),s=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?it:"?"===s[1]?nt:"@"===s[1]?ot:et}),n.removeAttribute(t)}else t.startsWith(P)&&(a.push({type:6,index:o}),n.removeAttribute(t));if(U.test(n.tagName)){const t=n.textContent.split(P),e=t.length-1;if(e>0){n.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],O()),Y.nextNode(),a.push({type:2,index:++o});n.append(t[e],O())}}}else if(8===n.nodeType)if(n.data===T)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(P,t+1));)a.push({type:7,index:o}),t+=P.length-1}o++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,n){if(e===W)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const r=M(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,n)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??A).importNode(e,!0);Y.currentNode=n;let o=Y.nextNode(),r=0,s=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new tt(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new rt(o,this,t)),this._$AV.push(e),a=i[++s]}r!==a?.index&&(o=Y.nextNode(),r++)}return Y.currentNode=A,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),M(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>I(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Q(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new J(t)),e}k(t){I(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new tt(this.O(O()),this.O(O()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,n){const o=this.strings;let r=!1;if(void 0===o)t=Z(this,t,e,0),r=!M(t)||t!==this._$AH&&t!==W,r&&(this._$AH=t);else{const n=t;let s,a;for(t=o[0],s=0;s<o.length-1;s++)a=Z(this,n[i+s],e,s),a===W&&(a=this._$AH[s]),r||=!M(a)||a!==this._$AH[s],a===K?t=K:t!==K&&(t+=(a??"")+o[s+1]),this._$AH[s]=a}r&&!n&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class nt extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class ot extends et{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??K)===W)return;const i=this._$AH,n=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==K&&(i===K||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const st={I:tt},at=k.litHtmlPolyfillSupport;at?.(J,tt),(k.litHtmlVersions??=[]).push("3.3.3");const ct=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let lt=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new tt(e.insertBefore(O(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};lt._$litElement$=!0,lt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:lt});const dt=ct.litElementPolyfillSupport;dt?.({LitElement:lt}),(ct.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ht=t=>(e,i)=>{void 0!==i?i.addInitializer((()=>{customElements.define(t,e)})):customElements.define(t,e)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,pt={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:x},ut=(t=pt,e,i)=>{const{kind:n,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function ft(t){return(e,i)=>"object"==typeof i?ut(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}function gt(t){return ft({...t,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const mt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;function vt(t,e){return(i,n,o)=>{const r=e=>e.renderRoot?.querySelector(t)??null;if(e){const{get:t,set:e}="object"==typeof n?i:o??(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return mt(i,n,{get(){let i=t.call(this);return void 0===i&&(i=r(this),(null!==i||this.hasUpdated)&&e.call(this,i)),i}})}return mt(i,n,{get(){return r(this)}})}}var yt="0.0.2";const bt=(t,e)=>_t(t.attributes,e),_t=(t,e)=>0!=(t.supported_features&e),xt=t=>t.substr(0,t.indexOf(".")),wt="unavailable",$t=[wt,"unknown","off"];function kt(t){const e=xt(t.entity_id),i=t.state;if(["button","input_button","scene"].includes(e))return i!==wt;if($t.includes(i))return!1;switch(e){case"cover":case"valve":return!["closed","closing"].includes(i);case"device_tracker":case"person":return"not_home"!==i;case"media_player":return"standby"!==i;case"vacuum":return!["idle","docked","paused"].includes(i);case"plant":return"problem"===i;default:return!0}}function St(t){return t.state!==wt}const Et=["hs","xy","rgb","rgbw","rgbww","color_temp","brightness","white"];const Ct=new Set(["grid","solar","battery","home"]);const Pt={mW:.001,W:1,kW:1e3,MW:1e6,GW:1e9};function Tt(t,e){const i=t=>{const i=t.map((t=>function(t){if(!t)return;const e=Number(t.state);if(""===t.state||!Number.isFinite(e))return;const i=t.attributes.unit_of_measurement;return e*("string"==typeof i?Pt[i]??1:1)}(e[t]))).filter((t=>void 0!==t));return i.length?i.reduce(((t,e)=>t+e),0):void 0},n={};for(const e of["grid","solar","battery"]){const o=i(t[e]);void 0!==o&&(n[e]=o)}const o=i(t.home)??(void 0===n.grid?void 0:n.grid+(n.solar??0)+(n.battery??0));return void 0!==o&&(n.home=Math.max(0,o)),n}function zt(t){return void 0===t||Math.abs(t)<1?"none":t>0?"to-home":"from-home"}const At={de:{state:{on:"An",off:"Aus",activated:"Aktiviert",unavailable:"Nicht verfügbar"},layout:{default_title:"Dashboard",menu:"Menü",close:"Schließen"},card:{light:{brightness:"Helligkeit",color_temp:"Farbtemperatur"},cover:{position:"Position",tilt_position:"Lamellen",open:"Offen",closed:"Geschlossen - {position}%"},climate:{target:"Soll {temperature}",current:"Ist {temperature}",target_temperature:"Solltemperatur",decrease:"Kälter",increase:"Wärmer",mode:"Betriebsart"},media:{previous:"Zurück",next:"Weiter",play:"Abspielen",pause:"Pause",volume:"Lautstärke",source:"Quelle"},lock:{state:{locked:"Verriegelt",unlocked:"Entriegelt",jammed:"Klemmt",locking:"Wird verriegelt",unlocking:"Wird entriegelt",open:"Geöffnet",opening:"Wird geöffnet"},lock:"Verriegeln",unlock:"Entriegeln",open:"Öffnen",cancel:"Abbrechen",confirm_unlock:"{name} entriegeln?",confirm_open:"{name} öffnen?"},weather:{wind:"Wind",humidity:"Luftfeuchte",hours:"Nächste 12 Stunden",days:"Nächste 5 Tage",today:"Heute"}},chip:{lights:{name:"Licht",title:"Eingeschaltete Lichter",count_one:"1 Licht an",count_other:"{count} Lichter an",none:"Keine Lichter an",all_off:"Alle aus"},openings:{name:"Offen",title:"Offene Fenster und Türen",count_one:"1 offen",count_other:"{count} offen",none:"Alles zu"},climate:{name:"Klima",title:"Klima",heating_one:"1 heizt",heating_other:"{count} heizen",none:"Keine Temperatur"},covers:{name:"Rollos",title:"Offene Rollos",count:"{open} von {total} offen",none:"Alle Rollos zu"},locks:{name:"Schloss",title:"Entriegelte Schlösser",count_one:"1 entriegelt",count_other:"{count} entriegelt",none:"Alle verriegelt"},media:{name:"Medien",title:"Was läuft",count_one:"1 spielt",count_other:"{count} spielen",none:"Nichts läuft"},weather:{name:"Wetter",title:"Wetter"}},navigation:{other_rooms:"Weitere Räume",lights_none:"Keine Lichter an",hidden:"Ausgeblendet",topic_pages:"Themenseiten",start_page:"Startseite"},room_view:{section:{scenes:"Szenen",lights:"Licht & Schalter",covers:"Rollos",climate:"Klima",media:"Medien",locks:"Schloss"},temperature:"Temperatur",humidity:"Luftfeuchte",no_rooms:"Es gibt noch keine Räume. Lege in Home Assistant Bereiche an.",empty:"In diesem Raum gibt es nichts anzuzeigen."},topic:{empty:"Diese Themenseite ist noch leer.",new_page:"Themenseite",page_settings:"Themenseite bearbeiten",as_start_page:"Als Startseite",icon_hint:"Ein MDI-Icon, z. B. mdi:fan. Leer lassen für das Standard-Icon.",section:"Section",new_section:"Neue Section",section_settings:"Section bearbeiten",create:"Anlegen",delete:"Löschen",delete_confirm:"Wirklich löschen",confirm_delete_page:"„{name}“ mit allen Sections und Cards löschen?",confirm_delete_section:"Section „{name}“ mit ihren Cards löschen?"},edit:{title:"Bearbeiten",edit:"Bearbeiten",done:"Fertig",hide:"Ausblenden",unhide:"Einblenden",hidden_title:"Ausgeblendet",hidden_count_one:"1 ausgeblendet",hidden_count_other:"{count} ausgeblendet",move_left:"Nach links",move_right:"Nach rechts",hide_section:"Section ausblenden",reset_order:"Standard-Reihenfolge",next_size:"Größe ändern: ziehen oder tippen",card_settings:"Card-Einstellungen",card_settings_scope:"Gilt nur für diese Seite.",name:"Name",icon:"Icon",icon_hint:"Ein MDI-Icon, z. B. mdi:lamp. Leer lassen für das Standard-Icon.",size:"Größe",reset_card:"Zurücksetzen",apply:"Übernehmen",optional:"Optional",more_info:"Mehr Informationen",clear:"Leeren",add:"Hinzufügen",add_title:"Entität hinzufügen",add_none:"Nichts gefunden.",search:"Suchen",no_room:"Ohne Raum",remove:"Entfernen",move_previous:"Nach vorne",move_next:"Nach hinten"},energy:{title:"Energie",now:"Jetzt",today:"Heute",grid:"Netz",solar:"PV",battery:"Batterie",home:"Haus",grid_import:"Bezug",grid_export:"Einspeisung",battery_charging:"Lädt",battery_discharging:"Entlädt",today_fromGrid:"Bezug",today_toGrid:"Einspeisung",today_solar:"PV-Ertrag",today_consumption:"Verbrauch"},settings:{title:"Einstellungen",chips:"Status-Chips",chips_hint:"Welche Chips im Footer stehen und in welcher Reihenfolge. Ein Chip erscheint nur, wenn es passende Entitäten gibt.",menu:"Navigationsmenü",menu_hint:"Welche Räume das Menü zeigt und in welcher Reihenfolge. Die Etagen lassen sich ebenfalls sortieren.",floor_up:"Etage nach oben",floor_down:"Etage nach unten",quick:"Schnellnavigation",quick_hint:"Die Leiste links, unabhängig vom Menü. Die Startseite steht immer oben.",always_first:"Startseite · immer oben",topic_pages:"Themenseiten",topic_pages_hint:"Reihenfolge im Navigationsmenü. Die Energie-Seite lässt sich ausblenden.",new_page:"Themenseite anlegen",config_hint:"Als Datei sichern, aus einer Datei wiederherstellen oder alle Anpassungen verwerfen.",export:"Exportieren",import:"Importieren",reset:"Zurücksetzen",cancel:"Abbrechen",confirm_import:"Die ganze Konfiguration durch die Datei ersetzen? Sie enthält {summary}.",confirm_reset:"Alle Anpassungen verwerfen und zum automatisch erzeugten Dashboard zurückkehren?",version:"Version {version}",summary_pages_one:"1 Themenseite",summary_pages_other:"{count} Themenseiten",summary_rooms_one:"Anpassungen in 1 Raum",summary_rooms_other:"Anpassungen in {count} Räumen",import_error:{invalid_format:"Die Datei ist keine Konfiguration von Hub Dashboard.",unsupported_version:"Die Datei stammt aus einer neueren oder unbekannten Version von Hub Dashboard.",other:"Der Import ist fehlgeschlagen."},export_error:"Der Export ist fehlgeschlagen.",reset_error:"Das Zurücksetzen ist fehlgeschlagen.",subtitle:"Was das ganze Dashboard betrifft, für alle, die es nutzen. Cards ordnest du im Bearbeitungsmodus.",group_dashboard:"Dieses Dashboard",group_system:"System",system:"System",count:"{shown} von {total}",back:"Zurück"}},en:{state:{on:"On",off:"Off",activated:"Activated",unavailable:"Unavailable"},layout:{default_title:"Dashboard",menu:"Menu",close:"Close"},card:{light:{brightness:"Brightness",color_temp:"Color temperature"},cover:{position:"Position",tilt_position:"Tilt position",open:"Open",closed:"Closed - {position}%"},climate:{target:"Target {temperature}",current:"Now {temperature}",target_temperature:"Target temperature",decrease:"Lower",increase:"Raise",mode:"Mode"},media:{previous:"Previous",next:"Next",play:"Play",pause:"Pause",volume:"Volume",source:"Source"},lock:{state:{locked:"Locked",unlocked:"Unlocked",jammed:"Jammed",locking:"Locking",unlocking:"Unlocking",open:"Open",opening:"Opening"},lock:"Lock",unlock:"Unlock",open:"Open",cancel:"Cancel",confirm_unlock:"Unlock {name}?",confirm_open:"Open {name}?"},weather:{wind:"Wind",humidity:"Humidity",hours:"Next 12 hours",days:"Next 5 days",today:"Today"}},chip:{lights:{name:"Lights",title:"Lights on",count_one:"1 light on",count_other:"{count} lights on",none:"No lights on",all_off:"All off"},openings:{name:"Open",title:"Open windows and doors",count_one:"1 open",count_other:"{count} open",none:"All closed"},climate:{name:"Climate",title:"Climate",heating_one:"1 heating",heating_other:"{count} heating",none:"No temperature"},covers:{name:"Covers",title:"Open covers",count:"{open} of {total} open",none:"All covers closed"},locks:{name:"Locks",title:"Unlocked locks",count_one:"1 unlocked",count_other:"{count} unlocked",none:"All locked"},media:{name:"Media",title:"Now playing",count_one:"1 playing",count_other:"{count} playing",none:"Nothing playing"},weather:{name:"Weather",title:"Weather"}},navigation:{other_rooms:"Other rooms",lights_none:"No lights on",hidden:"Hidden",topic_pages:"Topic pages",start_page:"Start page"},room_view:{section:{scenes:"Scenes",lights:"Lights & switches",covers:"Shades",climate:"Climate",media:"Media",locks:"Locks"},temperature:"Temperature",humidity:"Humidity",no_rooms:"There are no rooms yet. Create areas in Home Assistant.",empty:"There is nothing to show in this room."},topic:{empty:"This topic page is still empty.",new_page:"Topic page",page_settings:"Edit topic page",as_start_page:"As start page",icon_hint:"An MDI icon, e.g. mdi:fan. Leave empty for the default icon.",section:"Section",new_section:"New section",section_settings:"Edit section",create:"Create",delete:"Delete",delete_confirm:"Delete for good",confirm_delete_page:"Delete “{name}” with all its sections and cards?",confirm_delete_section:"Delete the section “{name}” with its cards?"},edit:{title:"Editing",edit:"Edit",done:"Done",hide:"Hide",unhide:"Show again",hidden_title:"Hidden",hidden_count_one:"1 hidden",hidden_count_other:"{count} hidden",move_left:"Move left",move_right:"Move right",hide_section:"Hide section",reset_order:"Default order",next_size:"Resize: drag or tap",card_settings:"Card settings",card_settings_scope:"Applies to this page only.",name:"Name",icon:"Icon",icon_hint:"An MDI icon, such as mdi:lamp. Leave empty for the default icon.",size:"Size",reset_card:"Reset",apply:"Apply",optional:"Optional",more_info:"More information",clear:"Clear",add:"Add",add_title:"Add entity",add_none:"Nothing found.",search:"Search",no_room:"No room",remove:"Remove",move_previous:"Move earlier",move_next:"Move later"},energy:{title:"Energy",now:"Now",today:"Today",grid:"Grid",solar:"Solar",battery:"Battery",home:"Home",grid_import:"Importing",grid_export:"Exporting",battery_charging:"Charging",battery_discharging:"Discharging",today_fromGrid:"Imported",today_toGrid:"Exported",today_solar:"Solar yield",today_consumption:"Consumption"},settings:{title:"Settings",chips:"Status chips",chips_hint:"Which chips the footer shows, and in which order. A chip only appears when there are matching entities.",menu:"Navigation menu",menu_hint:"Which rooms the menu shows, and in which order. The floors can be sorted too.",floor_up:"Move floor up",floor_down:"Move floor down",quick:"Quick navigation",quick_hint:"The bar on the left, set up apart from the menu. The start page always comes first.",always_first:"Start page · always first",topic_pages:"Topic pages",topic_pages_hint:"Order in the navigation menu. The energy page can be hidden.",new_page:"Create topic page",config_hint:"Save it as a file, restore it from a file, or discard every change.",export:"Export",import:"Import",reset:"Reset",cancel:"Cancel",confirm_import:"Replace the whole configuration with the file? It holds {summary}.",confirm_reset:"Discard every change and go back to the automatically built dashboard?",version:"Version {version}",summary_pages_one:"1 topic page",summary_pages_other:"{count} topic pages",summary_rooms_one:"changes in 1 room",summary_rooms_other:"changes in {count} rooms",import_error:{invalid_format:"The file is not a Hub Dashboard configuration.",unsupported_version:"The file comes from a newer or unknown version of Hub Dashboard.",other:"The import failed."},export_error:"The export failed.",reset_error:"The reset failed.",subtitle:"What holds for the whole dashboard, for everyone who uses it. Cards are arranged in edit mode.",group_dashboard:"This dashboard",group_system:"System",system:"System",count:"{shown} of {total}",back:"Back"}}},Ot="en";function Mt(t,e){let i=t;for(const t of e.split(".")){if("object"!=typeof i)return;i=i[t]}return"string"==typeof i?i:void 0}function It(t){return function(t){const e=[t,t?.split("-")[0],Ot].filter((t=>!!t));return(t,i)=>{let n=t;for(const i of e){const e=Mt(At[i],t);if(void 0!==e){n=e;break}}return i?n.replace(/\{(\w+)\}/g,((t,e)=>e in i?String(i[e]):t)):n}}(t?.locale?.language)}const Dt="energy";function Rt(t){return Object.fromEntries(Object.entries(t).filter((([,t])=>!(void 0===t||Array.isArray(t)&&0===t.length||function(t){return"object"==typeof t&&null!==t&&!Array.isArray(t)}(t)&&!Object.keys(t).length))))}function jt(t,e,i){const n={...t.room_views,[e]:Rt(i)};return Object.keys(n[e]).length||delete n[e],Rt({...t,room_views:n})}function Lt(t,e){return t?.room_views?.[e]??{}}function Nt(t,e){return i=>{const n=Lt(i,t);return n.hidden?.includes(e)?i:jt(i,t,{...n,hidden:[...n.hidden??[],e]})}}function Ft(t,e){return i=>{const n=Lt(i,t);return n.hidden?.includes(e)?jt(i,t,{...n,hidden:n.hidden.filter((t=>t!==e))}):i}}function Bt(t,e,i){return n=>Kt(t,i)(Ft(t,e)(n))}function Ut(t,e,i){return n=>{const o=Bt(t,e,i)(n),r=Lt(o,t);return r.added?.[e]===i?o:jt(o,t,{...r,added:{...r.added,[e]:i}})}}function Vt(t,e){return i=>{const n=Lt(i,t);if(!n.added||!(e in n.added))return i;const{[e]:o,...r}=n.added;return jt(i,t,{...n,added:r})}}function qt(t,e,i){const n=t.indexOf(e),o=t.indexOf(i);if(n<0||o<0||n===o)return t;const r=t.filter((t=>t!==e));return r.splice(o,0,e),r}function Ht(t,e=[]){return[...t,...e.filter((e=>!t.includes(e)))]}function Wt(t){return!!t.section_order?.length||Object.values(t.order??{}).some((t=>t.length>0))}function Kt(t,e){return i=>{const n=Lt(i,t);return n.hidden_sections?.includes(e)?jt(i,t,{...n,hidden_sections:n.hidden_sections.filter((t=>t!==e))}):i}}const Gt="2x2";function Yt(t=Gt){const[e,i]=t.split("x").map(Number);return{columns:e,rows:i}}function Xt(t=Gt,e){return e[(e.indexOf(t)+1)%e.length]}function Jt(t){const e=t.name?.trim(),i=t.icon?.trim();return Rt({size:t.size&&t.size!==Gt?t.size:void 0,name:e||void 0,icon:i||void 0})}function Zt(t,e,i){return n=>{const o=Lt(n,t),r=Jt(i),s=o.placements?.[e]??{};if(JSON.stringify(r)===JSON.stringify(Jt(s)))return n;const a={...o.placements,[e]:r};return Object.keys(r).length||delete a[e],jt(n,t,{...o,placements:a})}}function Qt(t,e,i){return n=>{const o=Lt(n,t).placements?.[e]??{};return Zt(t,e,{...o,size:i})(n)}}function te(t,e){return Rt({...t,chips:Rt(e)})}function ee(t){return!!t?.chips?.order?.length}function ie(t,e){const i=Rt(e.room_order??{});return Rt({...t,navigation:Rt({...e,room_order:i})})}function ne(t){return"room"===t.type?`room:${t.areaId}`:`page:${t.pageId}`}function oe(t){return!!t?.navigation?.quick_order?.length}const re="topic:";function se(t){const e=t?.start_page;return e?.startsWith(re)?e.slice(re.length):void 0}function ae(t=[]){const e=new Set(t);for(;;){const t=[...crypto.getRandomValues(new Uint8Array(4))].map((t=>t.toString(16).padStart(2,"0"))).join("");if(!e.has(t))return t}}function ce(t,e){return t?.topic_pages?.find((t=>t.id===e))}function le(t,e){return Rt({...t,topic_pages:e})}function de(t,e,i){const n=ce(t,e);if(!n)return t;const o=i(n);return o===n?t:le(t,t.topic_pages.map((t=>t.id===e?Rt(o):t)))}function he({title:t,icon:e}){return Rt({title:t.trim(),icon:e?.trim()||void 0})}function pe(t,e){return i=>ce(i,t)?i:le(i,[...i.topic_pages??[],{id:t,...he(e)}])}function ue(t,e){return i=>de(i,t,(t=>{const{title:i,icon:n}=he(e);return t.title===i&&(t.icon??void 0)===n?t:{...t,title:i,icon:n}}))}function fe(t){return e=>se(e)!==t||!t&&e.start_page?t&&!ce(e,t)?e:Rt({...e,start_page:t?`${re}${t}`:void 0}):e}function ge(t,e,i){return de(t,e,(t=>{const e=t.sections??[],n=i(e);return n===e?t:{...t,sections:n}}))}function me(t,e,i,n){return ge(t,e,(t=>{const e=t.find((t=>t.id===i));if(!e)return t;const o=e.items??[],r=n(o);return r===o?t:t.map((t=>t.id===i?Rt({...t,items:r}):t))}))}function ve(t,e,i){return ce(t,e)?.sections?.find((t=>t.items?.some((t=>t.entity===i))))}function ye(t,e,i){const n=t&&ve(t,e,i)?.items?.find((t=>t.entity===i));if(!n)return{};const{entity:o,...r}=n;return r}function be(t,e,i){return n=>{const o=ve(n,t,e);if(!o)return n;const r=Jt(i);return JSON.stringify(r)===JSON.stringify(Jt(ye(n,t,e)))?n:me(n,t,o.id,(t=>t.map((t=>t.entity===e?{entity:e,...r}:t))))}}function _e(t,e,i){return n=>be(t,e,{...ye(n,t,e),size:i})(n)}const xe=["1x1","2x1","2x2"],we=["1x1","2x1","2x2","4x2","2x4","4x4"];function $e(t){return"weather"===t?we:xe}function ke(t,e){return e&&$e(t).includes(e)?e:void 0}const Se=["scenes","lights","covers","climate","media","locks"],Ee={scene:{section:"scenes",card:"scene"},light:{section:"lights",card:"light"},switch:{section:"lights",card:"switch"},input_boolean:{section:"lights",card:"switch"},fan:{section:"lights",card:"switch"},cover:{section:"covers",card:"cover"},climate:{section:"climate",card:"climate"},media_player:{section:"media",card:"media"},lock:{section:"locks",card:"lock"}};function Ce(t,e){return"media_player"===xt(t)&&(!e||"unavailable"===e.state)}const Pe=["damper","door","garage","gate","window"];function Te(t,e=[]){const i=new Map(e.map(((t,e)=>[t,e]))),n=t.filter((t=>i.has(t))).sort(((t,e)=>i.get(t)-i.get(e)));return[...n,...t.filter((t=>!i.has(t)))]}function ze(t,e){return t.area_id?t.area_id:t.device_id?e[t.device_id]?.area_id??void 0:void 0}function Ae(t){return!t.hidden&&!t.entity_category}function Oe(t,e){const i=xt(t),n=Ee[i];if(n&&("cover"!==i||!Pe.includes(e?.attributes.device_class??"")))return n}function Me(t){const e=t?.attributes.entity_id;return Array.isArray(e)?e:void 0}function Ie(t,e){return e.states.get(t)?.attributes.friendly_name||e.entities[t]?.name||t}function De(t,e){const i=new Map;for(const n of Object.values(t.entities)){if(!Ae(n))continue;if(ze(n,t.devices)!==e)continue;const o=Oe(n.entity_id,t.states.get(n.entity_id));o&&i.set(n.entity_id,o)}for(const e of[...i.keys()]){const n=Me(t.states.get(e));n?.some((t=>t!==e&&i.has(t)))&&i.delete(e)}return i}function Re(t,e,i,n={}){const o=t.areas[e];if(!o)return;const r=De(t,e);for(const[e,i]of function(t,e){const i=new Map;for(const n of Object.keys(e.added??{})){if(!t.entities[n])continue;const e=Oe(n,t.states.get(n));e&&i.set(n,e)}return i}(t,n))r.has(e)||r.set(e,{...i,added:!0});for(const e of[...r.keys()])Ce(e,t.states.get(e))&&r.delete(e);const s=new Intl.Collator(i,{numeric:!0,sensitivity:"base"}),a=Se.map((e=>{const i=function(t,e,i){const n=[...t].sort(((t,i)=>e.compare(t.sortName,i.sortName)||t.entity.localeCompare(i.entity))),o=Te(n.map((t=>t.entity)),i);return o.map((t=>{const{sortName:e,...i}=n.find((e=>e.entity===t));return i}))}([...r].filter((([,t])=>t.section===e)).map((([e,i])=>{const{size:o,...r}=function(t,e){const{size:i,name:n,icon:o}=t.placements?.[e]??{};return{...i?{size:i}:{},...n?{name:n}:{},...o?{icon:o}:{}}}(n,e),s=ke(i.card,o);return{entity:e,card:i.card,...s?{size:s}:{},...r,...i.added?{added:!0}:{},sortName:r.name??Ie(e,t)}})),s,n.order?.[e]);return{id:e,cards:i,order:i.map((t=>t.entity))}})),c=Te(Se,n.section_order),l=new Set(n.hidden_sections??[]),d=new Set(n.hidden??[]),h=t=>d.has(t.entity),p=c.map((t=>a.find((e=>e.id===t)))).filter((t=>t.cards.length>0)),u=p.filter((t=>!l.has(t.id))),f=u.map((t=>({...t,cards:t.cards.filter((t=>!h(t)))}))).filter((t=>t.cards.length>0)),g=u.flatMap((t=>t.cards.filter(h)));return{areaId:e,name:o.name,icon:o.icon??void 0,temperatureEntity:o.temperature_entity_id??void 0,humidityEntity:o.humidity_entity_id??void 0,sections:f,sectionOrder:c,hiddenSections:p.filter((t=>l.has(t.id))).map((t=>t.id)),hidden:g}}const je=["friendly_name","device_class","entity_id"];function Le(t,e){return t&&e?Ce(e.entity_id,t)!==Ce(e.entity_id,e)||je.some((i=>JSON.stringify(t.attributes[i])!==JSON.stringify(e.attributes[i]))):t!==e}const Ne="mdi:view-dashboard-outline";function Fe(t,e){return"weather"===xt(t)?"weather":Oe(t,e)?.card}const Be="_none";function Ue(t){return t.floorId??Be}function Ve(t){return t.id===Dt}function qe(t){return t.filter((t=>!t.hidden))}function He(t,e,i={}){const n=new Set(i.quick_hidden),o=t.flatMap((t=>t.rooms.map((t=>{const e=ne({type:"room",areaId:t.areaId});return{key:e,type:"room",areaId:t.areaId,name:t.name,icon:t.icon,hidden:n.has(e)}})))),r=qe(e).map((t=>{const e=ne({type:"page",pageId:t.id});return{key:e,type:"page",page:t,name:t.title,icon:t.icon,hidden:n.has(e)}})),s=r.findIndex((t=>"page"===t.type&&t.page.start)),a=s<0?void 0:{...r.splice(s,1)[0],hidden:!1},c=[...o,...r],l=new Map(c.map((t=>[t.key,t])));return{start:a,entries:Te(c.map((t=>t.key)),i.quick_order).map((t=>l.get(t)))}}function We(t){return Ve(t)?{type:"energy"}:{type:"topic",pageId:t.id}}const Ke="topic";function Ge(t,e,i=[]){const n=(t??"").split("/").filter(Boolean).map(decodeURIComponent);return 2===n.length&&n[0]===Ke&&i.some((t=>t.id===n[1]))?We({id:n[1]}):1===n.length&&e.some((t=>t.rooms.some((t=>t.areaId===n[0]))))?{type:"room",areaId:n[0]}:function(t,e=[]){const i=e.find((t=>t.start));if(i)return{type:"topic",pageId:i.id};const n=function(t){const e=t.flatMap((t=>t.rooms));return(e.find((t=>!t.hidden))??e[0])?.areaId}(t);return n?{type:"room",areaId:n}:void 0}(e,i)}const Ye="hd-navigate";function Xe(t,e){t.dispatchEvent(new CustomEvent(Ye,{detail:e,bubbles:!0,composed:!0}))}class Je{constructor(t,e){this._connection=t,this._onChange=e,this._revision=0,this._unsaved=!1,this._saving=!1,this._queue=Promise.resolve()}get config(){return this._shown}get settled(){return this._queue}connect(){this._unsubscribe||(this._unsubscribe=this._connection.subscribe((t=>this._receive(t))),this._unsubscribe.catch((t=>{console.error("Hub Dashboard: cannot load the configuration",t),this._unsubscribe=void 0})))}disconnect(){this._unsubscribe?.then((t=>t())).catch((()=>{})),this._unsubscribe=void 0}update(t){if(!this._shown)return;const e=t(this._shown);e!==this._shown&&(this._show(e),this._unsaved=!0,this._queue=this._queue.then((()=>this._save())))}_receive(t){this._received=t,this._unsaved||this._saving||this._adoptReceived()}_adoptReceived(){!this._received||this._received.revision<this._revision||(this._revision=this._received.revision,this._show(this._received))}async _save(){if(this._unsaved){this._unsaved=!1,this._saving=!0;try{const{revision:t}=await this._connection.save(this._revision,this._shown);this._revision=t}catch(t){return console.warn("Hub Dashboard: the change was not saved, showing the saved configuration again",t),this._unsaved=!1,this._revision=this._received?.revision??this._revision,this._saving=!1,void(this._received&&this._show(this._received))}this._saving=!1,this._unsaved||this._adoptReceived()}}_show(t){t!==this._shown&&(this._shown=t,this._onChange(t))}}const Ze="hd-config-update",Qe="hd-edit-mode";function ti(t,e){t.dispatchEvent(new CustomEvent(Ze,{detail:e,bubbles:!0,composed:!0}))}function ei(t,e){t.dispatchEvent(new CustomEvent(Qe,{detail:e,bubbles:!0,composed:!0}))}const ii=a`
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
`,ni=a`
  :root {
    --viewport-sm: 480px;   /* Smartphones */
    --viewport-md: 768px;   /* Tablets */
    --viewport-lg: 1024px;  /* Desktops */
    --viewport-xl: 1280px;  /* Large Desktops */
  }
`,oi=a`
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
`,ri=a`
  .add-tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    grid-column: span 1;
    grid-row: span 1;
    padding: 0;
    border: 2px dashed #4a4a57;
    border-radius: 28px;
    background-color: transparent;
    color: #ffffff;
    font: inherit;
    cursor: pointer;
  }

  .add-tile:hover,
  .add-tile:focus-visible {
    border-color: #ffd300;
  }

  .add-tile ha-icon {
    --mdc-icon-size: 28px;
  }
`;let si=class extends lt{constructor(){super(...arguments),this.title="",this.dialog=null}firstUpdated(){this.dialog=this.renderRoot.querySelector("dialog"),this.dialog?.addEventListener("close",(()=>{this.dispatchEvent(new CustomEvent("modal-closed"))}))}showModal(){this.dialog?.showModal(),this.dispatchEvent(new CustomEvent("modal-opened"))}hideModal(){this.dialog?.close()}render(){const t=It(this.hass);return q`
      <dialog>
        <div class="modal__inner">
          ${this.title?q`<h2 class="modal__title">${this.title}</h2>`:null}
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
    `}static get styles(){return[ii,a`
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
      `]}};t([ft({type:String})],si.prototype,"title",void 0),t([ft({attribute:!1})],si.prototype,"hass",void 0),t([gt()],si.prototype,"dialog",void 0),si=t([ht("hd-modal")],si);let ai=class extends lt{constructor(){super(),this.heading="",this.leftShadow=!1,this.rightShadow=!1,this.addEventListener(Ye,(()=>this._modal?.hideModal()))}firstUpdated(){this.scrollContainer.addEventListener("scroll",(()=>this.handleScroll())),this._resizeObserver=new ResizeObserver((()=>this.handleResize())),this._resizeObserver.observe(this),this.handleResize()}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}openNavigation(){this._modal?.showModal?.()}handleResize(){const t=this.layoutEl?.getBoundingClientRect()?.x??0;this.scrollContainer?.style.setProperty("--sidebar-width",`${t}px`),this.handleScroll()}handleScroll(){const t=this.scrollContainer;if(!t)return;const e=t.scrollLeft,i=t.scrollWidth-t.clientWidth;this.leftShadow=e>0,this.rightShadow=e<i}render(){const t=It(this.hass);return q`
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
            <div class="header-end">
              <slot name="header"></slot>
              <slot name="header-end"></slot>
            </div>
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
    `}static get styles(){return[ii,ni,a`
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

        .header-end {
          display: flex;
          align-items: center;
          gap: 12px;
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
      `]}};t([ft({attribute:!1})],ai.prototype,"hass",void 0),t([ft({type:String})],ai.prototype,"heading",void 0),t([gt()],ai.prototype,"leftShadow",void 0),t([gt()],ai.prototype,"rightShadow",void 0),t([vt("#navigationModal")],ai.prototype,"_modal",void 0),t([vt(".scroll")],ai.prototype,"scrollContainer",void 0),t([vt(".hd-layout")],ai.prototype,"layoutEl",void 0),ai=t([ht("hd-layout")],ai);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ci=1,li=2,di=3,hi=4,pi=t=>(...e)=>({_$litDirective$:t,values:e});let ui=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:fi}=st,gi=()=>document.createComment(""),mi=(t,e,i)=>{const n=t._$AA.parentNode,o=void 0===e?t._$AB:e._$AA;if(void 0===i){const e=n.insertBefore(gi(),o),r=n.insertBefore(gi(),o);i=new fi(e,r,t,t.options)}else{const e=i._$AB.nextSibling,r=i._$AM,s=r!==t;if(s){let e;i._$AQ?.(t),i._$AM=t,void 0!==i._$AP&&(e=t._$AU)!==r._$AU&&i._$AP(e)}if(e!==o||s){let t=i._$AA;for(;t!==e;){const e=t.nextSibling;n.insertBefore(t,o),t=e}}}return i},vi=(t,e,i=t)=>(t._$AI(e,i),t),yi={},bi=(t,e=yi)=>t._$AH=e,_i=t=>{t._$AR(),t._$AA.remove()},xi=(t,e,i)=>{const n=new Map;for(let o=e;o<=i;o++)n.set(t[o],o);return n},wi=pi(class extends ui{constructor(t){if(super(t),t.type!==li)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let n;void 0===i?i=e:void 0!==e&&(n=e);const o=[],r=[];let s=0;for(const e of t)o[s]=n?n(e,s):s,r[s]=i(e,s),s++;return{values:r,keys:o}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,n]){const o=(t=>t._$AH)(t),{values:r,keys:s}=this.dt(e,i,n);if(!Array.isArray(o))return this.ut=s,r;const a=this.ut??=[],c=[];let l,d,h=0,p=o.length-1,u=0,f=r.length-1;for(;h<=p&&u<=f;)if(null===o[h])h++;else if(null===o[p])p--;else if(a[h]===s[u])c[u]=vi(o[h],r[u]),h++,u++;else if(a[p]===s[f])c[f]=vi(o[p],r[f]),p--,f--;else if(a[h]===s[f])c[f]=vi(o[h],r[f]),mi(t,c[f+1],o[h]),h++,f--;else if(a[p]===s[u])c[u]=vi(o[p],r[u]),mi(t,o[h],o[p]),p--,u++;else if(void 0===l&&(l=xi(s,u,f),d=xi(a,h,p)),l.has(a[h]))if(l.has(a[p])){const e=d.get(s[u]),i=void 0!==e?o[e]:null;if(null===i){const e=mi(t,o[h]);vi(e,r[u]),c[u]=e}else c[u]=vi(i,r[u]),mi(t,o[h],i),o[e]=null;u++}else _i(o[p]),p--;else _i(o[h]),h++;for(;u<=f;){const e=mi(t,c[f+1]);vi(e,r[u]),c[u++]=e}for(;h<=p;){const t=o[h++];null!==t&&_i(t)}return this.ut=s,bi(t,c),W}}),$i=(t,e)=>t.length===e.length&&t.every(((t,i)=>Object.is(t,e[i]))),ki=(t,e)=>{if(!t||!e)return t===e;const i=Object.keys(t);return i.length===Object.keys(e).length&&i.every((i=>t[i]===e[i]))},Si=(t,e)=>t&&Object.prototype.hasOwnProperty.call(t,e)?t[e]:void 0,Ei=t=>(...e)=>{try{t(...e)}catch(t){setTimeout((()=>{throw t}))}},Ci=(t,e,i)=>{let n,o=!1;return t((t=>{const r=e(t);o&&Object.is(r,n)||(o=!0,n=r,i(r))}))},Pi="entityStatesHub",Ti="states";
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function zi(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class Ai extends Event{constructor(t,e,i,n){super("context-request",{bubbles:!0,composed:!0}),zi(this,"context",void 0),zi(this,"contextTarget",void 0),zi(this,"callback",void 0),zi(this,"subscribe",void 0),this.context=t,this.contextTarget=e,this.callback=i,this.subscribe=n}}const Oi=(t,e,i)=>{let n,o=!0;return t.dispatchEvent(new Ai(e,t,((t,e)=>{o?(n&&n!==e&&n(),n=e,i(t)):e?.()}),!0)),()=>{o=!1,n?.(),n=void 0}},Mi=Object.freeze({replace:!0,changed:new Map}),Ii=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),Di=new WeakMap,Ri=(t,e)=>{let i=Di.get(t);i||(i=new WeakMap,Di.set(t,i));let n=i.get(e);return n||(n=((t,e)=>{const i=new Map;for(const n of Object.keys(e)){const o=Ii(t,n)?t[n]:void 0;o!==e[n]&&i.set(n,o)}for(const n of Object.keys(t))Ii(e,n)||i.set(n,t[n]);return i})(t,e),i.set(e,n)),n},ji=t=>{const e=t;return"boolean"==typeof e?.ready&&"function"==typeof e.get&&"function"==typeof e.subscribe&&"function"==typeof e.subscribeEntities&&"function"==typeof e.states?.values},Li=t=>{const e=((t,e)=>{let i={found:!1};return t.dispatchEvent(new Ai(e,t,(t=>{i={found:!0,value:t}}),!1)),i})(t,Pi);return e.found&&(void 0===e.value||null===e.value||ji(e.value))},Ni=(t,e,i)=>{let n,o=0;const r=Oi(t,Pi,(t=>{const r=++o;if(n?.(),n=void 0,!ji(t))return void i();const s=e(t);r===o?n=s:s()}));return()=>{o++,n?.(),n=void 0,r()}},Fi=(t,e,i)=>Ni(t,(t=>{let n=!0;const o=e=>t.get(e),r=()=>{n&&i(t.ready?o:null)},s=[t.subscribeEntities(e,r)];if(!t.ready&&0===e.length){const e=t.subscribe((()=>{t.ready&&(e(),r())}));s.push(e)}return r(),()=>{n=!1,s.forEach((t=>t()))}}),(()=>i(null)));function Bi(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function Ui(t){return t&&"u">typeof Symbol&&t.constructor===Symbol?"symbol":typeof t}let Vi;const qi=(t,e)=>{let i=!1;const n=Oi(t,Ti,(t=>{i=!0,e(t??null)}));return i||e(null),n};var Hi,Wi;Hi=Symbol.iterator,Wi=function(t,e){if("object"!==Ui(t)||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var n=i.call(t,e);if("object"!==Ui(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(Hi,"string"),Vi="symbol"===Ui(Wi)?Wi:String(Wi);let Ki=Vi;class Gi{get size(){return this._size??=Object.keys(this._states).length,this._size}get(t){return Si(this._states,t)}has(t){return Object.prototype.hasOwnProperty.call(this._states,t)}keys(){return Object.keys(this._states).values()}values(){return Object.values(this._states).values()}entries(){return Object.entries(this._states).values()}forEach(t,e){for(const[i,n]of Object.entries(this._states))t.call(e,n,i,this)}[Ki](){return this.entries()}constructor(t){Bi(this,"_states",void 0),Bi(this,"_size",void 0),this._states=t}}const Yi=(t,{entityId:e,callback:i})=>{const n=Ei(i);return Li(t)?Ci((i=>((t,e,i)=>Fi(t,[e],(t=>i(t?t(e):null))))(t,e,i)),(t=>t),n):Ci((e=>qi(t,e)),(t=>t?Si(t,e):null),n)},Xi=(t,{callback:e})=>{const i=Ei(e);if(Li(t))return((t,e)=>Ni(t,(t=>{let i=!0;const n=n=>{i&&e(t.ready?t.states:null,n)},o=t.subscribe(((t,e)=>n(e)));return n(Mi),()=>{i=!1,o()}}),(()=>e(null,Mi))))(t,i);let n=null;return Ci((e=>qi(t,e)),(t=>t),(t=>{const e=n&&t?((t,e)=>{let i;return{replace:!1,get changed(){return i??=Ri(t,e),i}}})(n,t):Mi;n=t,i((t=>t?new Gi(t):null)(t),e)}))},Ji=(t,e,i)=>{const n=[...new Set(e)],o=Ei(i);let r=!1,s=null;const a=t=>{const e=t?((t,e)=>{const i={};for(const n of t){const t=e(n);t&&(i[n]=t)}return i})(n,t):null;r&&ki(s,e)||(r=!0,s=e&&{...e},o(e))};return Li(t)?Fi(t,n,a):qi(t,(t=>a(t?e=>Si(t,e):null)))},Zi=(t,{filter:e,callback:i})=>{const n=Ei(i);let o=!1,r=!1,s=null;return Xi(t,{callback:(t,i)=>{let a=null;if(t){const n=r;r=!1,a=((t,e,i,n)=>{if(!t||!i){const i={};for(const[t,o]of e)n(t,o)&&(i[t]=o);return t&&ki(t,i)?t:i}let o;for(const r of i){const i=e.get(r),s=void 0!==i&&n(r,i)?i:void 0;Si(o??t,r)!==s&&(o??={...t},void 0===s?delete o[r]:o[r]=s)}return o??t})(s,t,i.replace||!n?void 0:i.changed.keys(),e),r=!0}o&&a===s||(o=!0,s=a&&{...a},n(a))}})};function Qi(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class tn{setKey(t){this._isSameKey(t)||(this._key=t,this._connected&&this._subscribe())}connect(){this._connected||(this._connected=!0,this._subscribe())}disconnect(){this._connected=!1,this._generation++,this._unsubscribe?.(),this._unsubscribe=void 0}_subscribe(){this._unsubscribe?.(),this._unsubscribe=void 0;const t=++this._generation,e=this._key;if(void 0===e)return void(void 0===this._value||this._options.keepValueWithoutKey||this._set(void 0));const i=this._options.subscribe(this._host,e,(e=>{t===this._generation&&this._set(e)}));t===this._generation?this._unsubscribe=i:i()}_isSameKey(t){return void 0===t||void 0===this._key?t===this._key:(this._options.sameKey??Object.is)(t,this._key)}_set(t){void 0!==t&&void 0!==this._value&&this._options.sameValue?.(this._value,t)||(this._value=t,this._callback(t))}constructor(t,e,i){Qi(this,"_host",void 0),Qi(this,"_options",void 0),Qi(this,"_callback",void 0),Qi(this,"_connected",void 0),Qi(this,"_key",void 0),Qi(this,"_value",void 0),Qi(this,"_unsubscribe",void 0),Qi(this,"_generation",void 0),this._host=t,this._options=e,this._callback=i,this._connected=!1,this._generation=0}}function en(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}class nn{hostConnected(){this._subscription.setKey(this._options.key()),this._subscription.connect()}hostUpdate(){this._subscription.setKey(this._options.key())}hostDisconnected(){this._subscription.disconnect()}constructor(t,e){en(this,"_options",void 0),en(this,"_subscription",void 0),this._options=e,this._subscription=new tn(t,e,e.assign),t.addController(this)}}const on=(t,e)=>{let i=t;for(const t of e){if(null==i)return;i=i[t]}return i},rn=t=>(e,i)=>{const n=(e,i,n)=>{let o;return new nn(e,{...t,key:()=>t.key(e),assign:r=>{const s=o;o=r,n(r),t.afterAssign?.(e,i,r,s)}})};if("object"!=typeof i)e.constructor.addInitializer((t=>{n(t,i,(e=>{t[i]=e}))}));else{const t=i;t.addInitializer((function(){const e=this;n(e,t.name,(i=>t.access.set(e,i)))}))}},sn=t=>rn({key:e=>((t,e)=>{const i=on(t,e);return"string"==typeof i?i:void 0})(e,t.entityIdPath),subscribe:(t,e,i)=>Yi(t,{entityId:e,callback:i})}),an=(t={})=>{const e=new WeakMap;return rn({key:()=>!0,subscribe:(t,i,n)=>Xi(t,{callback:(i,o)=>{e.set(t,o);try{n(i)}finally{e.delete(t)}}}),afterAssign:(i,n,o,r)=>{const s=e.get(i)??Mi;(t.shouldUpdate?.(o??null,s)??1)&&i.requestUpdate(n,r,{hasChanged:()=>!0})}})},cn={light:["mdi:lightbulb","mdi:lightbulb-off"],switch:["mdi:toggle-switch-variant","mdi:toggle-switch-variant-off"],input_boolean:["mdi:check-circle-outline","mdi:close-circle-outline"],fan:["mdi:fan","mdi:fan-off"],cover:["mdi:window-open","mdi:window-closed"],scene:["mdi:palette","mdi:palette"],climate:["mdi:thermostat","mdi:thermostat"],media_player:["mdi:cast-connected","mdi:cast-off"]},ln={outlet:["mdi:power-plug","mdi:power-plug-off"]},dn={awning:["mdi:awning-outline","mdi:storefront-outline"],blind:["mdi:blinds-horizontal","mdi:blinds-horizontal-closed"],curtain:["mdi:curtains","mdi:curtains-closed"],damper:["mdi:circle","mdi:circle-slice-8"],door:["mdi:door-open","mdi:door-closed"],garage:["mdi:garage-open","mdi:garage"],gate:["mdi:gate-open","mdi:gate"],shade:["mdi:roller-shade","mdi:roller-shade-closed"],shutter:["mdi:window-shutter-open","mdi:window-shutter"],window:["mdi:window-open","mdi:window-closed"]},hn={tv:["mdi:television","mdi:television-off"],speaker:["mdi:speaker","mdi:speaker-off"],receiver:["mdi:audio-video","mdi:audio-video-off"]},pn=["off","standby","unavailable","unknown"],un={locked:"mdi:lock",unlocked:"mdi:lock-open-variant",open:"mdi:lock-open-variant",jammed:"mdi:lock-alert",locking:"mdi:lock-clock",unlocking:"mdi:lock-clock",opening:"mdi:lock-clock"},fn={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"};function gn(t){return fn[t??""]??"mdi:weather-cloudy-alert"}function mn(t,e,i){if(i)return i;const n=e?.attributes.icon;if("string"==typeof n&&n)return n;const o=xt(t);if("lock"===o)return un[e?.state??""]??"mdi:lock";if("weather"===o)return gn(e?.state);const r=e?.attributes.device_class,s=r&&({cover:dn,switch:ln,media_player:hn}[o]??{})[r]||cn[o];return s?function(t,e){return"cover"===t?"open"===e||"opening"===e||"closing"===e:"media_player"===t?!!e&&!pn.includes(e):"on"===e}(o,e?.state)?s[0]:s[1]:"mdi:bookmark"}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vn=t=>t??K,yn=(t,e,i=customElements)=>{i.get(t)||i.define(t,e)};let bn;const _n=()=>{if(bn)return bn;if("CustomElementRegistryPolyfill"in globalThis)bn="polyfill";else try{new CustomElementRegistry,bn="native"}catch{bn="none"}return bn},xn=t=>{if(!Array.isArray(t))throw new TypeError("@home-assistant/components: pass the elements to register, e.g. [hacCard]");const e=("none"===_n()?void 0:new CustomElementRegistry)??customElements,i=t=>{for(const{tagName:n,element:o,dependencies:r}of t)yn(n,o,e),i(r??[])};return i(t),e},wn=(t,e)=>e===customElements?t:((t,e)=>"polyfill"===_n()?{...t,registry:e}:{...t,customElementRegistry:e})(t,e),$n=new WeakMap,kn=(t,e)=>{let i;const n=()=>(i??=xn(e),i);return class extends t{attachShadow(t){const e=super.attachShadow(wn(t,n()));return $n.set(e,n()),e}createRenderRoot(){const t=super.createRenderRoot(),e=n();return e!==customElements&&t instanceof ShadowRoot&&(this.renderOptions.creationScope=((t,e)=>"polyfill"===_n()?t:{importNode:(t,i)=>document.importNode(t,{selfOnly:!i,customElementRegistry:e})})(t,e)),t}}},Sn=(t,e)=>{let i=e;for(;i;){if(i===t)return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1},En=(t=document)=>{let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e},Cn=(t,e)=>{const i=null===e?null:String(e);"ariaExpanded"in t?t.ariaExpanded=i:null===i?t.removeAttribute("aria-expanded"):t.setAttribute("aria-expanded",i)},Pn=(t,e,i,n)=>(t.addEventListener(e,i,n),()=>t.removeEventListener(e,i,n)),Tn=["top","right","bottom","left"],zn=Math.min,An=Math.max,On=Math.round,Mn=Math.floor,In=t=>({x:t,y:t}),Dn={left:"right",right:"left",bottom:"top",top:"bottom"};function Rn(t,e,i){return An(t,zn(e,i))}function jn(t,e){return"function"==typeof t?t(e):t}function Ln(t){return t.split("-")[0]}function Nn(t){return t.split("-")[1]}function Fn(t){return"x"===t?"y":"x"}function Bn(t){return"y"===t?"height":"width"}function Un(t){const e=t[0];return"t"===e||"b"===e?"y":"x"}function Vn(t){return Fn(Un(t))}function qn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}function Hn(t,e,i,n){const o=Nn(t);let r=function(t,e,i){return"y"===Un(t)?e!==!!i?["left","right"]:["right","left"]:e?["top","bottom"]:["bottom","top"]}(t,"start"===i,n);return o&&(r=r.map((t=>t+"-"+o)),e&&(r=r.concat(r.map(qn)))),r}function Wn(t){const e=Ln(t);return Dn[e]+t.slice(e.length)}function Kn(t){const{x:e,y:i,width:n,height:o}=t;return{width:n,height:o,top:i,left:e,right:e+n,bottom:i+o,x:e,y:i}}function Gn(t,e,i){let{reference:n,floating:o}=t;const r=Un(e),s=Vn(e),a=Bn(r),c=Bn(s),l=Ln(e),d=Nn(e),h=n[c]/2-o[c]/2;return{[r]:"top"===l||"left"===l?n[r]-o[a]:n[r]+n[a],[s]:n[s]+n[c]/2-o[c]/2+(d?h*("end"===d?1:-1)*(i&&"y"===r?-1:1):0)}}async function Yn(t,e){var i;void 0===e&&(e={});const{x:n,y:o,platform:r,rects:s,elements:a,strategy:c}=t,{boundary:l="clippingAncestors",rootBoundary:d="viewport",elementContext:h="floating",altBoundary:p=!1,padding:u=0}=jn(e,t),f=function(t){return"number"!=typeof t?function(t){var e,i,n,o;return{top:null!=(e=t.top)?e:0,right:null!=(i=t.right)?i:0,bottom:null!=(n=t.bottom)?n:0,left:null!=(o=t.left)?o:0}}(t):{top:t,right:t,bottom:t,left:t}}(u),g=a[p?"floating"===h?"reference":"floating":h],m=Kn(await r.getClippingRect({element:null==(i=await(null==r.isElement?void 0:r.isElement(g)))||i?g:g.contextElement||await(null==r.getDocumentElement?void 0:r.getDocumentElement(a.floating)),boundary:l,rootBoundary:d,strategy:c})),v="floating"===h?{x:n,y:o,width:s.floating.width,height:s.floating.height}:s.reference,y=await(null==r.getOffsetParent?void 0:r.getOffsetParent(a.floating)),b=Kn(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:y,strategy:c}):v),_=v.width?b.width/v.width:0,x=v.height?b.height/v.height:0,w=await(null==r.isElement?void 0:r.isElement(y))&&await(null==r.getScale?void 0:r.getScale(y))||{x:_||x||1,y:x||_||1};return{top:(m.top-b.top+f.top)/w.y,bottom:(b.bottom-m.bottom+f.bottom)/w.y,left:(m.left-b.left+f.left)/w.x,right:(b.right-m.right+f.right)/w.x}}function Xn(t){return Tn.some((e=>t[e]>=0))}const Jn=new Set(["left","top"]);function Zn(){return"undefined"!=typeof window}function Qn(t){return io(t)?(t.nodeName||"").toLowerCase():"#document"}function to(t){var e;return(null==t||null==(e=t.ownerDocument)?void 0:e.defaultView)||window}function eo(t){var e;return null==(e=(io(t)?t.ownerDocument:t.document)||window.document)?void 0:e.documentElement}function io(t){return!!Zn()&&(t instanceof Node||t instanceof to(t).Node)}function no(t){return!!Zn()&&(t instanceof Element||t instanceof to(t).Element)}function oo(t){return!!Zn()&&(t instanceof HTMLElement||t instanceof to(t).HTMLElement)}function ro(t){return!(!Zn()||"undefined"==typeof ShadowRoot)&&(t instanceof ShadowRoot||t instanceof to(t).ShadowRoot)}function so(t){const{overflow:e,overflowX:i,overflowY:n,display:o}=yo(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+i)&&"inline"!==o&&"contents"!==o}function ao(t){return/^(table|td|th)$/.test(Qn(t))}const co=[":popover-open",":modal"];function lo(t){if("function"!=typeof t.matches)return!1;for(let e=0;e<co.length;)try{if(t.matches(co[e]))return!0;e++}catch(t){co.splice(e,1)}return!1}const ho=/transform|translate|scale|rotate|perspective|filter/,po=/paint|layout|strict|content/,uo=t=>!!t&&"none"!==t;let fo;function go(t){const e=no(t)?yo(t):t;return uo(e.transform)||uo(e.translate)||uo(e.scale)||uo(e.rotate)||uo(e.perspective)||!mo()&&(uo(e.backdropFilter)||uo(e.filter))||ho.test(e.willChange||"")||po.test(e.contain||"")}function mo(){return null==fo&&(fo="undefined"!=typeof CSS&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),fo}function vo(t){return/^(html|body|#document)$/.test(Qn(t))}function yo(t){return to(t).getComputedStyle(t)}function bo(t){return no(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function _o(t){if("html"===Qn(t))return t;const e=t.assignedSlot||t.parentNode||ro(t)&&t.host||eo(t);return ro(e)?e.host:e}function xo(t){const e=_o(t);return vo(e)?(t.ownerDocument||t).body||eo(t):oo(e)&&so(e)?e:xo(e)}function wo(t,e,i){var n;void 0===e&&(e=[]),void 0===i&&(i=!0);const o=xo(t),r=o===(null==(n=t.ownerDocument)?void 0:n.body)||o===eo(t),s=to(o);if(r){const t=$o(s);return e.concat(s,s.visualViewport||[],o&&so(o)?o:[],t&&i?wo(t):[])}return e.concat(o,wo(o,[],i))}function $o(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function ko(t){const e=yo(t);let i=parseFloat(e.width)||0,n=parseFloat(e.height)||0;const o=oo(t),r=o?t.offsetWidth:i,s=o?t.offsetHeight:n,a=On(i)!==r||On(n)!==s;return a&&(i=r,n=s),{width:i,height:n,$:a}}function So(t){return no(t)?t:t.contextElement}function Eo(t){const e=So(t);if(!oo(e))return In(1);const i=e.getBoundingClientRect(),{width:n,height:o,$:r}=ko(e),s=(r?On(i.width):i.width)/n,a=(r?On(i.height):i.height)/o;return{x:s&&Number.isFinite(s)?s:1,y:a&&Number.isFinite(a)?a:1}}const Co=In(0);function Po(t){const e=to(t);return mo()&&e.visualViewport?{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}:Co}function To(t,e,i,n){void 0===e&&(e=!1),void 0===i&&(i=!1);const o=t.getBoundingClientRect(),r=So(t),s=!e||n&&!no(n)?In(1):Eo(n||t),a=function(t,e,i){return void 0===e&&(e=!1),!!i&&e&&i===to(t)}(r,i,n)?Po(r):In(0);let c=(o.left+a.x)/s.x,l=(o.top+a.y)/s.y,d=o.width/s.x,h=o.height/s.y;if(r&&n){const t=to(r),e=no(n)?to(n):n;let i=t,o=$o(i);for(;o&&e!==i;){const t=Eo(o),e=o.getBoundingClientRect(),n=yo(o),r=e.left+(o.clientLeft+parseFloat(n.paddingLeft))*t.x,s=e.top+(o.clientTop+parseFloat(n.paddingTop))*t.y;c*=t.x,l*=t.y,d*=t.x,h*=t.y,c+=r,l+=s,i=to(o),o=$o(i)}}return Kn({width:d,height:h,x:c,y:l})}function zo(t){return t.currentCSSZoom||1}function Ao(t,e){return void 0===e&&(e=t.getBoundingClientRect()),e.left+t.scrollLeft}function Oo(t,e){const i=t.getBoundingClientRect();return{x:i.left+e.scrollLeft-Ao(t,i),y:i.top+e.scrollTop}}const Mo=25;function Io(t,e,i){let n;if("viewport"===e||"layoutViewport"===e)n=function(t,e,i){void 0===i&&(i="viewport");const n="layoutViewport"===i,o=to(t),r=eo(t),s=o.visualViewport;let a=r.clientWidth,c=r.clientHeight,l=0,d=0;if(s){const t=!mo()||"fixed"===e;n?t||(l=-s.offsetLeft,d=-s.offsetTop):(a=s.width,c=s.height,t&&(l=s.offsetLeft,d=s.offsetTop))}const h=r.getBoundingClientRect(),p=Ao(r,h),u="BackCompat"===o.document.compatMode?a-r.clientWidth:r.clientWidth-r.offsetWidth*zo(r);if(p<=0&&u>0&&u/zo(r.ownerDocument.body||r)<=Mo){const t=yo(r).scrollbarGutter;t&&"auto"!==t&&(a-=u)}return{width:a,height:c,x:l,y:d}}(t,i,e);else if("document"===e)n=function(t){const e=bo(t),i=t.ownerDocument.body||t,n=An(t.scrollWidth,t.clientWidth,i.scrollWidth,i.clientWidth),o=An(t.scrollHeight,t.clientHeight,i.scrollHeight,i.clientHeight);let r=-e.scrollLeft+Ao(t);const s=-e.scrollTop;return"rtl"===yo(i).direction&&(r+=An(t.clientWidth,i.clientWidth)-n),{width:n,height:o,x:r,y:s}}(eo(t));else if(no(e))n=function(t,e){const i=To(t,!0,"fixed"===e),n=i.top+t.clientTop,o=i.left+t.clientLeft,r=Eo(t);return{width:t.clientWidth*r.x,height:t.clientHeight*r.y,x:o*r.x,y:n*r.y}}(e,i);else{const i=Po(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return Kn(n)}function Do(t,e,i,n){const o=oo(e),r=eo(e),s="fixed"===i,a=To(t,!0,s,e);let c={scrollLeft:0,scrollTop:0},l=0,d=0;if((o||!s)&&(("body"!==Qn(e)||so(r))&&(c=bo(e)),o)){const t=To(e,!0,s,e);l=t.x+e.clientLeft,d=t.y+e.clientTop}o||(l=Ao(r));const h=o||s?In(0):Oo(r,c),p=no(e)?1:zo(n);return{x:(a.left+c.scrollLeft-l-h.x)/p,y:(a.top+c.scrollTop-d-h.y)/p,width:a.width/p,height:a.height/p}}function Ro(t){return"static"===yo(t).position}function jo(t,e){if(!oo(t)||"fixed"===yo(t).position)return null;if(e)return e(t);let i=t.offsetParent;return eo(t)===i&&(i=i.ownerDocument.body),i}function Lo(t,e){const i=to(t);if(lo(t))return i;if(!oo(t)){let e=_o(t);for(;e&&!vo(e);){if(no(e)&&!Ro(e))return e;e=_o(e)}return i}let n=jo(t,e);for(;n&&ao(n)&&Ro(n);)n=jo(n,e);return n&&vo(n)&&Ro(n)&&!go(n)?i:n||function(t){let e=_o(t);for(;oo(e)&&!vo(e);){if(go(e))return e;if(lo(e))return null;e=_o(e)}return null}(t)||i}const No={convertOffsetParentRelativeRectToViewportRelativeRect:function(t){let{elements:e,rect:i,offsetParent:n,strategy:o}=t;const r="fixed"===o,s=eo(n);if(n===s)return i;let a={scrollLeft:0,scrollTop:0},c=In(1),l=0,d=0;const h=oo(n);if((h||!r)&&(("body"!==Qn(n)||so(s))&&(a=bo(n)),h)){const t=To(n);c=Eo(n),l=t.x+n.clientLeft*c.x,d=t.y+n.clientTop*c.y}const p=h||r?In(0):Oo(s,a);return!no(n)&&e&&(c=In(zo(e.floating))),{width:i.width*c.x,height:i.height*c.y,x:i.x*c.x-a.scrollLeft*(h?c.x:1)+l+p.x,y:i.y*c.y-a.scrollTop*(h?c.y:1)+d+p.y}},getDocumentElement:eo,getClippingRect:function(t){let{element:e,boundary:i,rootBoundary:n,strategy:o}=t;const r=[..."clippingAncestors"===i?lo(e)?[]:function(t,e){const i=e.get(t);if(i)return i;let n=wo(t,[],!1).filter((t=>no(t)&&!vo(t))),o=null;const r="fixed"===yo(t).position;let s=r?_o(t):t;for(;no(s)&&!vo(s);){const t=yo(s),e=go(s),i=o?o.position:r?"fixed":"";if(e||"fixed"!==i&&("absolute"!==i||"static"!==t.position)?o=t:n=n.filter((t=>t!==s)),lo(s)){const t=wo(s,[],!1);n=n.filter((e=>!t.includes(e)));break}s=_o(s)}return e.set(t,n),n}(e,this._c):[].concat(i),n],s=Io(e,r[0],o);let a=s.top,c=s.right,l=s.bottom,d=s.left;for(let t=1;t<r.length;t++){const i=Io(e,r[t],o);a=An(i.top,a),c=zn(i.right,c),l=zn(i.bottom,l),d=An(i.left,d)}return{width:c-d,height:l-a,x:d,y:a}},getOffsetParent:Lo,getElementRects:async function(t){const e=this.getOffsetParent||Lo,i=this.getDimensions,n=await i(t.floating);return{reference:Do(t.reference,await e(t.floating),t.strategy,t.floating),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(t){return t.getClientRects?Array.from(t.getClientRects()):[]},getDimensions:function(t){const{width:e,height:i}=ko(t);return{width:e,height:i}},getScale:Eo,isElement:no,isRTL:function(t){return"rtl"===yo(t).direction}};function Fo(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Bo(t,e,i,n){void 0===n&&(n={});const{ancestorScroll:o=!0,ancestorResize:r=!0,elementResize:s="function"==typeof ResizeObserver,layoutShift:a="function"==typeof IntersectionObserver,animationFrame:c=!1}=n,l=So(t),d=o||r?[...l?wo(l):[],...e?wo(e):[]]:[];d.forEach((t=>{o&&t.addEventListener("scroll",i),r&&t.addEventListener("resize",i)}));const h=l&&a?function(t,e,i){let n,o=null;const r=eo(t);function s(){var t;clearTimeout(n),null==(t=o)||t.disconnect(),o=null}function a(i,c){void 0===i&&(i=!1),void 0===c&&(c=1),s();const l=t.getBoundingClientRect(),{left:d,top:h,width:p,height:u}=l;if(i||e(),!p||!u)return;const f={rootMargin:-Mn(h)+"px "+-Mn(r.clientWidth-(d+p))+"px "+-Mn(r.clientHeight-(h+u))+"px "+-Mn(d)+"px",threshold:Rn(0,c,1)||1};let g=!0;function m(e){const i=e[0].intersectionRatio;if(!Fo(l,t.getBoundingClientRect()))return a();if(i!==c){if(!g)return a();i?a(!1,i):n=setTimeout((()=>{a(!1,1e-7)}),1e3)}g=!1}try{o=new IntersectionObserver(m,{...f,root:r.ownerDocument})}catch(t){o=new IntersectionObserver(m,f)}o.observe(t)}const c=to(t),l=()=>a(i);return c.addEventListener("resize",l),a(!0),()=>{c.removeEventListener("resize",l),s()}}(l,i,r):null;let p,u=-1,f=null,g=-1,m=-1,v=!1;s&&(f=new ResizeObserver((t=>{let n=!1,o=!1;t.forEach((t=>{let{target:i,contentRect:r}=t;if(i!==e)return n=!0,void(o=!0);v&&(v=!1,n=!0);const{width:s,height:a}=r;s===g&&a===m||(n=!0),g=s,m=a})),n&&(f&&e&&(f.unobserve(e),cancelAnimationFrame(u),u=requestAnimationFrame((()=>{var t;null==(t=f)||t.observe(e)})),v=o),i())})),l&&!c&&f.observe(l),e&&f.observe(e));let y=null,b=!1;return c&&function e(){const n=To(t);y&&!Fo(y,n)&&i();y=n,b||(p=requestAnimationFrame(e))}(),i(),()=>{var t;d.forEach((t=>{o&&t.removeEventListener("scroll",i),r&&t.removeEventListener("resize",i)})),null==h||h(),null==(t=f)||t.disconnect(),f=null,c&&(b=!0,cancelAnimationFrame(p))}}const Uo=function(t){return void 0===t&&(t=0),{name:"offset",options:t,async fn(e){var i,n;const{x:o,y:r,placement:s,middlewareData:a}=e,c=await async function(t,e){const{placement:i,platform:n,elements:o}=t,r=await(null==n.isRTL?void 0:n.isRTL(o.floating)),s=Ln(i),a=Nn(i),c="y"===Un(i),l=Jn.has(s)?-1:1,d=r&&c?-1:1,h=jn(e,t);let p,u,f=0;return"number"==typeof h?p=h:(p=h.mainAxis||0,f=h.crossAxis||0,u=h.alignmentAxis),a&&"number"==typeof u&&(f="end"===a?-1*u:u),c?{x:f*d,y:p*l}:{x:p*l,y:f*d}}(e,t);return s===(null==(i=a.offset)?void 0:i.placement)&&null!=(n=a.arrow)&&n.alignmentOffset?{}:{x:o+c.x,y:r+c.y,data:{...c,placement:s}}}}},Vo=function(t){return void 0===t&&(t={}),{name:"shift",options:t,async fn(e){const{x:i,y:n,placement:o,platform:r}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:c={fn:t=>{let{x:e,y:i}=t;return{x:e,y:i}}},...l}=jn(t,e),d=await r.detectOverflow(e,l),h=Un(o),p=Fn(h);let u=e[p],f=e[h];const g=(t,e)=>Rn(e+d["y"===t?"top":"left"],e,e-d["y"===t?"bottom":"right"]);s&&(u=g(p,u)),a&&(f=g(h,f));const m=c.fn({...e,[p]:u,[h]:f});return{...m,data:{x:m.x-i,y:m.y-n,enabled:{[p]:s,[h]:a}}}}}},qo=function(t){return void 0===t&&(t={}),{name:"flip",options:t,async fn(e){var i,n;const{placement:o,middlewareData:r,rects:s,initialPlacement:a,platform:c,elements:l}=e,{mainAxis:d=!0,crossAxis:h=!0,fallbackPlacements:p,fallbackStrategy:u="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:g=!0,...m}=jn(t,e);if(null!=(i=r.arrow)&&i.alignmentOffset)return{};const v=Ln(o),y=Un(a),b=Ln(a)===a,_=await(null==c.isRTL?void 0:c.isRTL(l.floating)),x=p||(b||!g?[Wn(a)]:function(t){const e=Wn(t);return[qn(t),e,qn(e)]}(a)),w="none"!==f;!p&&w&&x.push(...Hn(a,g,f,_));const $=[a,...x],k=await c.detectOverflow(e,m),S=[];let E=(null==(n=r.flip)?void 0:n.overflows)||[];if(d&&S.push(k[v]),h){const t=function(t,e,i){void 0===i&&(i=!1);const n=Nn(t),o=Vn(t),r=Bn(o);let s="x"===o?n===(i?"end":"start")?"right":"left":"start"===n?"bottom":"top";return e.reference[r]>e.floating[r]&&(s=Wn(s)),[s,Wn(s)]}(o,s,_);S.push(k[t[0]],k[t[1]])}if(E=[...E,{placement:o,overflows:S}],!S.every((t=>t<=0))){var C,P;const t=((null==(C=r.flip)?void 0:C.index)||0)+1,e=$[t];if(e){if(!("alignment"===h&&y!==Un(e))||E.every((t=>Un(t.placement)!==y||t.overflows[0]>0)))return{data:{index:t,overflows:E},reset:{placement:e}}}let i=null==(P=E.filter((t=>t.overflows[0]<=0)).sort(((t,e)=>t.overflows[1]-e.overflows[1]))[0])?void 0:P.placement;var T;if(!i)if("bestFit"===u)i=null==(T=E.filter((t=>{const e=Un(t.placement);return!w||e===y||"y"===e})).map((t=>[t.placement,t.overflows.reduce(((t,e)=>t+(e>0?e:0)),0)])).sort(((t,e)=>t[1]-e[1]))[0])?void 0:T[0];else"initialPlacement"===u&&(i=a);if(o!==i)return{reset:{placement:i}}}return{}}}},Ho=function(t){return void 0===t&&(t={}),{name:"size",options:t,async fn(e){const{placement:i,rects:n,platform:o,elements:r}=e,{apply:s=(()=>{}),...a}=jn(t,e),c=await o.detectOverflow(e,a),l=Ln(i),d=Nn(i),h="y"===Un(i),{width:p,height:u}=n.floating;let f,g;h?(f=l,g=d===(await(null==o.isRTL?void 0:o.isRTL(r.floating))?"start":"end")?"left":"right"):(g=l,f="end"===d?"top":"bottom");const m=u-c.top-c.bottom,v=p-c.left-c.right,y=zn(u-c[f],m),b=zn(p-c[g],v),_=e.middlewareData.shift,x=!_;let w=y,$=b;null!=_&&_.enabled.x&&($=v),null!=_&&_.enabled.y&&(w=m),x&&!d&&(h?$=p-2*An(c.left,c.right):w=u-2*An(c.top,c.bottom)),await s({...e,availableWidth:$,availableHeight:w});const k=await o.getDimensions(r.floating);return p!==k.width||u!==k.height?{reset:{rects:!0}}:{}}}},Wo=function(t){return void 0===t&&(t={}),{name:"hide",options:t,async fn(e){const{rects:i,platform:n}=e,{strategy:o="referenceHidden",...r}=jn(t,e),s="escaped"===o,a=function(t,e){return{top:t.top-e.height,right:t.right-e.width,bottom:t.bottom-e.height,left:t.left-e.width}}(await n.detectOverflow(e,{...r,...s?{altBoundary:!0}:{elementContext:"reference"}}),s?i.floating:i.reference);return{data:{[o+"Offsets"]:a,[o]:Xn(a)}}}}},Ko=function(t){return void 0===t&&(t={}),{options:t,fn(e){const{placement:i,rects:n,middlewareData:o}=e,{offset:r=0,mainAxis:s=!0,crossAxis:a=!0}=jn(t,e),c=Un(i),l=Fn(c);let d=e[l],h=e[c];const p=jn(r,e),{mainAxis:u=0,crossAxis:f=0}="number"==typeof p?{mainAxis:p}:p;if(s){const t="y"===l?"height":"width",e=n.reference[l]-n.floating[t]+u,i=n.reference[l]+n.reference[t]-u;d<e?d=e:d>i&&(d=i)}if(a){var g;const t="y"===l?"width":"height",e=Jn.has(Ln(i)),r=(null==(g=o.offset)?void 0:g[c])||0,s=n.reference[c]-n.floating[t]+(e?r:f),a=n.reference[c]+n.reference[t]+(e?-f:r);h<s?h=s:h>a&&(h=a)}return{[l]:d,[c]:h}}}},Go=(t,e,i)=>{const n=new Map,o=null!=i?i:{},r={...No,...o.platform,_c:n};return(async(t,e,i)=>{const{placement:n="bottom",strategy:o="absolute",middleware:r=[],platform:s}=i,a=s.detectOverflow?s:{...s,detectOverflow:Yn},c=await(null==s.isRTL?void 0:s.isRTL(e));let l=await s.getElementRects({reference:t,floating:e,strategy:o}),{x:d,y:h}=Gn(l,n,c),p=n,u=0;const f={};for(let i=0;i<r.length;i++){const g=r[i];if(!g)continue;const{name:m,fn:v}=g,{x:y,y:b,data:_,reset:x}=await v({x:d,y:h,initialPlacement:n,placement:p,strategy:o,middlewareData:f,rects:l,platform:a,elements:{reference:t,floating:e}});d=null!=y?y:d,h=null!=b?b:h,f[m]={...f[m],..._},x&&u<50&&(u++,"object"==typeof x&&(x.placement&&(p=x.placement),x.rects&&(l=!0===x.rects?await s.getElementRects({reference:t,floating:e,strategy:o}):x.rects),({x:d,y:h}=Gn(l,p,c))),i=-1)}return{x:d,y:h,placement:p,strategy:o,middlewareData:f}})(t,e,{...o,platform:r})};function Yo(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}const Xo="u">typeof HTMLElement&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover"),Jo="u"<typeof window?{}:window,Zo=Symbol.for("hac-open-popups");Jo[Zo]??=[];const Qo=Jo[Zo],tr=["top","right","bottom","left"];class er extends lt{show(){this.open=!0}hide(){this.open=!1}connectedCallback(){super.connectedCallback();const t=this.getRootNode();this._detachRoot=[Pn(t,"click",this._refreshAnchor,!0),Pn(t,"pointerover",this._refreshAnchor,!0),Pn(t,"focusin",this._refreshAnchor,!0),Pn(this,"pointerdown",this._markInsidePress,!0)],this.hasUpdated&&this._resolveAnchor()}disconnectedCallback(){super.disconnectedCallback(),this._detachRoot.forEach((t=>t())),this._detachRoot=[],this._setAnchor(null),this._teardownOpen()}updated(t){super.updated(t),(t.has("for")||this.for&&!this.anchor?.isConnected)&&this._resolveAnchor(),t.has("disabled")&&this.disabled&&this.open&&(this.open=!1),t.has("open")&&this._syncOpen(),this._shown&&(t.has("placement")||t.has("distance")||t.has("skidding"))&&this._reposition()}anchorChanged(t,e){}close(t){this.open&&(this._hideReason=t,this.open=!1)}handleEscape(){this.close("escape-key")}renderBody(){return q`<slot></slot>`}render(){return q`<div
      part="body"
      class="body"
      popover=${Xo?"manual":K}
      ?hidden=${!this.open}
    >
      ${this.renderBody()}
    </div>`}_resolveAnchor(){const t=this.getRootNode(),e=this.for&&(t instanceof Document||t instanceof ShadowRoot)?t.getElementById(this.for):null;e!==this.anchor&&this._setAnchor(e)}_setAnchor(t){const e=this.anchor;this._detachAnchor.forEach((t=>t())),this.anchor=t,this._detachAnchor=t?[...this.attachAnchor(t),Pn(t,"pointerdown",this._markInsidePress,!0)]:[],this.anchorChanged(t,e),!t&&this.open&&(this.open=!1),t&&this._shown&&this._startAutoUpdate()}_syncOpen(){const t=this._hideReason??"programmatic";if(this._hideReason=void 0,this.open===this._shown)return;if(this.open){if(this.anchor?.isConnected||this._resolveAnchor(),this.disabled||!this.anchor)return void(this.open=!1);return this._fire("show",!0)?void(this.open=!1):(this._showBody(),void this._fire("after-show"))}const e={reason:t};this._fire("hide",!0,e)?this.open=!0:(this._teardownOpen(),this._fire("after-hide",!1,e))}_showBody(){const t=this.body;t&&(this._shown=!0,Xo&&!t.matches(":popover-open")&&t.showPopover(),Qo.push(this),this._detachDocument=[Pn(window,"keydown",this._handleKeyDown,!0),Pn(document,"pointerdown",this._handlePointerDown,!0)],this._startAutoUpdate())}_startAutoUpdate(){this._stopAutoUpdate?.();const t=this.body;this._stopAutoUpdate=this.anchor&&t?Bo(this.anchor,t,(()=>this._reposition())):void 0}_teardownOpen(){if(!this._shown)return;this._shown=!1,this._detachDocument.forEach((t=>t())),this._detachDocument=[],this._stopAutoUpdate?.(),this._stopAutoUpdate=void 0;const t=Qo.indexOf(this);-1!==t&&Qo.splice(t,1);const e=this.body;Xo&&e?.matches(":popover-open")&&e.hidePopover()}async _reposition(){if(this.anchor&&!this.anchor.isConnected)return void this._refreshAnchor();const t=this.anchor,e=this.body;if(!t||!e||!this._shown)return;const i=(t=>{const e=getComputedStyle(t),i={};for(const t of tr)i[t]=8+(parseFloat(e.getPropertyValue(`--_safe-area-${t}`))||0);return i})(e),n=await Go(t,e,{strategy:"fixed",placement:this.placement,middleware:[Uo({mainAxis:this.distance,crossAxis:this.skidding}),qo({padding:i}),Vo({padding:i,limiter:Ko()}),Ho({padding:i,apply:({availableWidth:t,availableHeight:i})=>{e.style.setProperty("--available-width",`${Math.max(0,t)}px`),e.style.setProperty("--available-height",`${Math.max(0,i)}px`)}}),Wo()]}),{x:o,y:r,placement:s,middlewareData:a}=n;e.style.left=`${o}px`,e.style.top=`${r}px`,e.style.visibility=a.hide?.referenceHidden?"hidden":"",e.dataset.placement=s}_fire(t,e=!1,i=null){return!this.dispatchEvent(new CustomEvent(`${this.eventPrefix}-${t}`,{bubbles:!0,composed:!0,cancelable:e,detail:i}))}constructor(...t){super(...t),this.open=!1,this.placement="top",this.distance=8,this.skidding=0,this.disabled=!1,this.anchor=null,this._shown=!1,this._detachAnchor=[],this._detachDocument=[],this._detachRoot=[],this._refreshAnchor=()=>{this.for&&!this.anchor?.isConnected&&this._resolveAnchor()},this._handleKeyDown=t=>{"Escape"!==t.key||t.isComposing||Qo[Qo.length-1]!==this||(t.preventDefault(),t.stopPropagation(),this.handleEscape())},this._markInsidePress=t=>{this._insidePress=t},this._handlePointerDown=t=>{const e=t.composedPath();if(e.includes(this)||this.anchor&&e.includes(this.anchor))return;const i=t.target;i&&Sn(i,this)?setTimeout((()=>{this._insidePress!==t&&this.close("click-outside")})):this.close("click-outside")}}}function ir(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}er.styles=a`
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
  `,Yo([ft()],er.prototype,"for",void 0),Yo([ft({type:Boolean,reflect:!0})],er.prototype,"open",void 0),Yo([ft({reflect:!0})],er.prototype,"placement",void 0),Yo([ft({type:Number})],er.prototype,"distance",void 0),Yo([ft({type:Number})],er.prototype,"skidding",void 0),Yo([ft({type:Boolean,reflect:!0})],er.prototype,"disabled",void 0),Yo([vt(".body",!0)],er.prototype,"body",void 0);const nr="hac-popover";class or extends er{disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}willUpdate(t){super.willUpdate(t),t.has("open")&&this.anchor&&Cn(this.anchor,this.open)}updated(t){super.updated(t),t.has("open")&&!this.open&&(this._pinned=!1)}anchorChanged(t,e){e&&e!==t&&Cn(e,null),t&&Cn(t,this.open)}attachAnchor(t){return[Pn(t,"click",this._handleClick),Pn(t,"pointerenter",this._handleEnter),Pn(t,"pointerleave",this._handleLeave),Pn(t,"focusout",this._handleFocusOut),Pn(this,"pointerenter",this._handleEnter),Pn(this,"pointerleave",this._handleLeave),Pn(this,"focusout",this._handleFocusOut)]}async handleEscape(){const t=this._focusInside();this.close("escape-key"),await this.updateComplete,t&&!this.open&&this.anchor?.focus()}_focusInside(){const t=(t=>{let e=t.getRootNode();for(;e instanceof ShadowRoot;){const t=En(e);if(t)return t;e=e.host.getRootNode()}return En(document)})(this);return Sn(this,t)||!!this.anchor&&Sn(this.anchor,t)}_opensOnClick(){return"manual"!==this.trigger}constructor(...t){super(...t),this.trigger="click",this.placement="bottom-start",this.eventPrefix=nr,this._pinned=!1,this._handleClick=()=>{this._opensOnClick()&&(clearTimeout(this._timer),!this.open||!this._pinned&&"hover"===this.trigger?(this._pinned=!0,this.open=!0):this.close("anchor-click"))},this._handleEnter=t=>{"mouse"===t.pointerType&&"hover"===this.trigger&&(clearTimeout(this._timer),this.open||(this._timer=window.setTimeout((()=>{"hover"===this.trigger&&(this.open=!0)}),150)))},this._handleLeave=t=>{"mouse"!==t.pointerType||"hover"!==this.trigger||this._pinned||(clearTimeout(this._timer),this._timer=window.setTimeout((()=>{"hover"!==this.trigger||this._focusInside()||this.close("mouse-leave")}),150))},this._handleFocusOut=t=>{const e=t.relatedTarget;if(!this.open||!e)return;const i=!!this.anchor&&Sn(this.anchor,e),n=Sn(this,e);i||n||this.close("focus-out")}}}or.styles=[er.styles,a`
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
    `],ir([ft()],or.prototype,"trigger",void 0),ir([ft({reflect:!0})],or.prototype,"placement",void 0);const rr={tagName:nr,element:or},sr=t=>q`<svg
    class="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d=${t}></path>
  </svg>`;function ar(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}class cr extends lt{get open(){return this._popover?.open??this._openOnRender}set open(t){this._popover?(this._popover.open=t,this._popover.updateComplete.then(this._reflectOpen)):this._openOnRender=t}defaultLabel(){return"More info"}show(){this.open=!0}hide(){this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.hasUpdated&&this.removeAttribute("open")}focus(t){this._button?.focus(t)}render(){return q`
      <button
        id="button"
        part="button"
        type="button"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        ?disabled=${this.disabled}
      >
        <slot name="icon">${sr("M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z")}</slot>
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
    `}firstUpdated(t){super.firstUpdated(t),this.open=this._openOnRender}constructor(...t){super(...t),this.trigger="hover",this.placement="bottom-start",this.disabled=!1,this._openOnRender=!1,this._reflectOpen=()=>{this.toggleAttribute("open",this.open)}}}cr.styles=a`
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
  `,ar([ft({attribute:"accessible-label"})],cr.prototype,"accessibleLabel",void 0),ar([ft()],cr.prototype,"trigger",void 0),ar([ft({reflect:!0})],cr.prototype,"placement",void 0),ar([ft({type:Boolean})],cr.prototype,"open",null),ar([ft({type:Boolean,reflect:!0})],cr.prototype,"disabled",void 0),ar([vt("button",!0)],cr.prototype,"_button",void 0),ar([vt("hac-popover")],cr.prototype,"_popover",void 0);class lr extends(kn(cr,[rr])){}const dr={tagName:"hac-info-button",element:lr},hr=pi(class extends ui{constructor(t){if(super(t),t.type!==di&&t.type!==ci&&t.type!==hi)throw Error("The `live` directive is not allowed on child or event bindings");if(!(t=>void 0===t.strings)(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===W||e===K)return e;const i=t.element,n=t.name;if(t.type===di){if(e===i[n])return W}else if(t.type===hi){if(!!e===i.hasAttribute(n))return W}else if(t.type===ci&&i.getAttribute(n)===e+"")return W;return bi(t),e}}),pr=new Set(["text","search","tel","url","email","password","date","month","week","time","datetime-local","number"]),ur=t=>{const e=t.type;return"string"==typeof e&&pr.has(e)&&(t instanceof HTMLInputElement||t.localName.includes("-"))},fr=pi(class extends ui{constructor(t){if(super(t),t.type!==ci||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter((e=>t[e])).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter((t=>""!==t))));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const n=!!e[t];n===this.st.has(t)||this.nt?.has(t)||(n?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return W}}),gr=((t=":host")=>{const e=":host"===t,i=s(e?"":`${t} `),n=s(e?":host([hidden])":`${t}[hidden]`),o=e?a`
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
 */function mr(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}class vr extends lt{connectedCallback(){super.connectedCallback(),this._slotted&&(this._childObserver??=new MutationObserver((t=>{t.some((t=>("childList"===t.type?t.target:t.target.parentNode)===this))&&this.requestUpdate()})),this._childObserver.observe(this,{childList:!0,subtree:!0,attributeFilter:["slot"]}))}disconnectedCallback(){super.disconnectedCallback(),this._childObserver?.disconnect()}defaultTranslations(){return{optional:"Optional",moreInfo:"More info"}}get texts(){const t=this.defaultTranslations();for(const[e,i]of Object.entries(this.translations??{}))i&&(t[e]=i);return t}idFor(t){return t}controlId(){return"control"}isDisabled(){return this.disabled}errorText(){return this.error||void 0}focusControl(){}hasSlotted(t){return this._slotted&&Array.from(this.children).some((e=>e.slot===t))}renderSlot(t,e=K){return this._slotted?q`<slot name=${t}>${e}</slot>`:e}get _slotted(){return this.constructor.slotted}get hasDescription(){return Boolean(this.description)||this.hasSlotted("description")}describedByIds(){const t=[];return this.errorText()?t.push(this.idFor("error")):(this.hint||this.hasSlotted("hint"))&&t.push(this.idFor("hint")),t.push(...this.extraDescribedByIds()),this.hasDescription&&t.push(this.idFor("description")),t}extraDescribedByIds(){return[]}hasEndButtons(){return this.hasSlotted("end")}render(){return q`
      <div
        part="form-control"
        class=${fr({field:!0,invalid:Boolean(this.errorText()),disabled:this.isDisabled(),readonly:this.readonly})}
      >
        ${this.renderLabelRow()}
        <div
          part="input-wrapper"
          class=${fr({box:!0,"with-end":this.hasEndButtons()})}
          @pointerdown=${this._handleBoxPointerDown}
        >
          ${this.renderStart()}${this.renderControl()}${this.renderEnd()}
        </div>
        ${this.renderSupport()}
      </div>
    `}renderLabelRow(){const t=Boolean(this.label)||this.hasSlotted("label"),e=t&&!this.hideLabel;return q`
      <div
        part="label-row"
        class=${fr({"label-row":!0,"screen-reader-only":!e})}
        ?hidden=${!t}
      >
        <label
          id=${this.idFor("label")}
          part="form-control-label"
          class="label"
          for=${this.controlId()}
          >${this.renderSlot("label",this.label)}</label
        >
        ${!e||this.required||this.readonly||this.hideOptional?K:q`<span part="optional" class="optional"
                >${this.texts.optional}</span
              >`}
        ${e&&this.hasDescription?q`<hac-info-button
                part="description-button"
                accessible-label=${this.label?`${this.texts.moreInfo}, ${this.label}`:this.texts.moreInfo}
                >${this._renderDescription()}</hac-info-button
              >`:K}
      </div>
      ${!e&&this.hasDescription?q`<div hidden>${this._renderDescription()}</div>`:K}
    `}renderStart(){return this.renderSlot("start")}renderControl(){return K}renderEnd(){return this.renderSlot("end")}renderSupport(){const t=this.errorText();return q`<div
        part="error"
        id=${this.idFor("error")}
        class=${fr({support:!0,error:!0,"screen-reader-only":!t})}
        aria-live="polite"
      >
        ${t}
      </div>
      ${t||!this.hint&&!this.hasSlotted("hint")?K:q`<div part="hint" id=${this.idFor("hint")} class="support">
              ${this.renderSlot("hint",this.hint)}
            </div>`}`}_renderDescription(){return q`<div id=${this.idFor("description")}>
      ${this.renderSlot("description",this.description)}
    </div>`}_handleBoxPointerDown(t){if(this.isDisabled())return;const e=t.composedPath();e.slice(0,e.indexOf(t.currentTarget)).some((t=>t instanceof Element&&t.matches("a[href], button, input, select, textarea, [tabindex]")))||(t.preventDefault(),this.focusControl())}constructor(...t){super(...t),this.hideLabel=!1,this.required=!1,this.disabled=!1,this.readonly=!1,this.hideOptional=!1}}function yr(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}vr.slotted=!0,vr.styles=gr,mr([ft()],vr.prototype,"label",void 0),mr([ft({type:Boolean,reflect:!0,attribute:"hide-label"})],vr.prototype,"hideLabel",void 0),mr([ft({attribute:"accessible-label"})],vr.prototype,"accessibleLabel",void 0),mr([ft()],vr.prototype,"description",void 0),mr([ft()],vr.prototype,"hint",void 0),mr([ft()],vr.prototype,"error",void 0),mr([ft({type:Boolean,reflect:!0})],vr.prototype,"required",void 0),mr([ft({type:Boolean,reflect:!0})],vr.prototype,"disabled",void 0),mr([ft({type:Boolean,reflect:!0})],vr.prototype,"readonly",void 0),mr([ft({type:Boolean,attribute:"hide-optional"})],vr.prototype,"hideOptional",void 0),mr([ft({attribute:!1})],vr.prototype,"translations",void 0);const br=["valueMissing","typeMismatch","patternMismatch","tooLong","tooShort","rangeUnderflow","rangeOverflow","stepMismatch","badInput"];class _r extends vr{get value(){return this._value??this.defaultValue}set value(t){this._value=t??"",this._valueSet=!0,this.requestUpdate()}get form(){return this._internals?.form??this.control?.form??null}get validity(){return this._internals?.validity??this.control?.validity}get validationMessage(){return this.error||this._customValidity||this._constraintMessage()}focus(t){this.control?.focus(t)}blur(){this.control?.blur()}select(){this.renderPending(),this.control?.select()}setSelectionRange(t,e,i){this.renderPending(),this.control?.setSelectionRange(t,e,i)}setRangeText(t,e,i,n){this.renderPending();const o=this.control;o&&(void 0===e||void 0===i?o.setRangeText(t):o.setRangeText(t,e,i,n),this.value=o.value)}setCustomValidity(t){this._customValidity=t,this.syncValidity()}checkValidity(){this.syncFromNativeControl(),this.renderPending();const t=this.control;if(this.syncValidity(),!this._internals)return!(!t||t.willValidate)||!(this.error||this._customValidity||this._failedConstraint);this._checking=!0;try{return this._internals.checkValidity()}finally{this._checking=!1}}reportValidity(){const t=this.checkValidity();return t||(this._showError(),this.focus()),t}formResetCallback(){this._value=void 0,this.dirty=!1,this._userInvalid=!1,this.control&&(this.control.value=this.defaultValue),this.requestUpdate("value")}formStateRestoreCallback(t){this.value=t}formDisabledCallback(t){this._formDisabled=t,this.isUpdatePending&&this.updateComplete.then((()=>this.requestUpdate()))}isDisabled(){return this.disabled||this._formDisabled}errorText(){return this.error?this.error:!this._userInvalid||this.isDisabled()||this.readonly?void 0:this._customValidity||this._constraintMessage()||void 0}focusControl(){this.control?.focus()}formState(t){return t}firstUpdated(t){super.firstUpdated(t),this.autofocus&&this.control?.focus()}willUpdate(t){super.willUpdate(t),this.hasUpdated&&!t.has("value")&&this._adoptNativeValue()&&(this._adoptedBeforeRender=!0)}updated(t){super.updated(t),this._valueSet=!1;const e=this.control;e&&e.value!==this.value&&(this._value=e.value,this.requestUpdate("value")),this._renderedValue=e?.value??this.value,this.syncValidity(),this._adoptedBeforeRender&&(this._adoptedBeforeRender=!1,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}syncValidity(){const t=this.control;if(!t)return;const e=this.error||this._customValidity,i=this._internals;i||t.setCustomValidity(e);const n=br.find((e=>t.validity[e]));if(n!==this._failedConstraint&&(this._failedConstraint=n),!n||i||!e){const e=n?t.validationMessage:"";e!==this._nativeMessage&&(this._nativeMessage=e)}if(!i)return;i.setFormValue(t.value,this.formState(t.value));const o={};for(const e of br)t.validity[e]&&(o[e]=!0);e&&(o.customError=!0),e||n?i.setValidity(o,e||this._constraintMessage()||" ",t):i.setValidity({}),this._setState("user-invalid",Boolean(this.errorText())),this._setState("blank",!t.value)}handleInput(t){this._value=t.target.value,this._renderedValue=this._value,this.dirty=!0,this.requestUpdate("value"),this.syncValidity()}handleChange(){this.syncFromNativeControl(),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}handleBlur(){this.dirty&&(this._userInvalid=!0)}handleAnimationStart(t){"hac-autofill"===t.animationName&&this.syncFromNativeControl()}renderPending(){this.hasUpdated&&this.isUpdatePending&&this.performUpdate()}_adoptNativeValue(){const t=this.control;return!(!t||this._valueSet||this.value!==this._renderedValue||t.value===this._renderedValue)&&(this._value=t.value,this._renderedValue=t.value,this.requestUpdate("value"),!0)}_constraintMessage(){const t=this._failedConstraint;return t?this.texts[t]||this._nativeMessage:""}_setState(t,e){try{e?this._internals?.states.add(t):this._internals?.states.delete(t)}catch{}}_showError(){this._userInvalid=!0,this.hasUpdated&&this.performUpdate()}constructor(){super(),this.defaultValue="",this.autocapitalize="",this.autofocus=!1,this.spellcheck=!0,this.dirty=!1,this._userInvalid=!1,this._nativeMessage="",this._customValidity="",this._formDisabled=!1,this._valueSet=!1,this._adoptedBeforeRender=!1,this._checking=!1,this.syncFromNativeControl=()=>{this._adoptNativeValue()&&(this._adoptedBeforeRender=!0,this.renderPending())},this._handleInvalid=t=>{this._checking||t.target!==this&&t.target!==this.control||this._showError()},this.constructor.formAssociated&&"u">typeof ElementInternals&&"setFormValue"in ElementInternals.prototype&&"[object ElementInternals]"===Object.prototype.toString.call(ElementInternals.prototype)&&(this._internals=this.attachInternals()),this.addEventListener("invalid",this._handleInvalid,!0),this.addEventListener("focusin",this.syncFromNativeControl)}}function xr(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}_r.formAssociated=!0,_r.styles=[vr.styles,a`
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
    `],yr([ft({attribute:!1})],_r.prototype,"value",null),yr([ft({attribute:"value"})],_r.prototype,"defaultValue",void 0),yr([ft()],_r.prototype,"placeholder",void 0),yr([ft({reflect:!0})],_r.prototype,"name",void 0),yr([ft({type:Number})],_r.prototype,"minlength",void 0),yr([ft({type:Number})],_r.prototype,"maxlength",void 0),yr([ft()],_r.prototype,"autocomplete",void 0),yr([ft()],_r.prototype,"autocapitalize",void 0),yr([ft({type:Boolean})],_r.prototype,"autofocus",void 0),yr([ft()],_r.prototype,"enterkeyhint",void 0),yr([ft()],_r.prototype,"inputmode",void 0),yr([ft({converter:{fromAttribute:t=>null!==t&&"false"!==t}})],_r.prototype,"spellcheck",void 0),yr([vt(".control")],_r.prototype,"control",void 0),yr([gt()],_r.prototype,"_userInvalid",void 0),yr([gt()],_r.prototype,"_failedConstraint",void 0),yr([gt()],_r.prototype,"_nativeMessage",void 0),yr([gt()],_r.prototype,"_customValidity",void 0),yr([gt()],_r.prototype,"_formDisabled",void 0);class wr extends _r{showPicker(){this.control?.showPicker?.()}stepUp(){this.renderPending(),this.control?.stepUp(),this.value=this.control?.value}stepDown(){this.renderPending(),this.control?.stepDown(),this.value=this.control?.value}defaultTranslations(){return{...super.defaultTranslations(),clear:"Clear",showPassword:"Show password"}}controlId(){return this.inputId||"input"}formState(t){return"password"===this.type?null:t}extraDescribedByIds(){const t=[];return this.inputPrefix&&t.push("prefix"),this.inputSuffix&&t.push("suffix"),t}hasEndButtons(){return this._showClear||this._showPasswordToggle||super.hasEndButtons()}renderStart(){return q`${super.renderStart()}${this.inputPrefix?q`<span part="prefix" id="prefix" class="affix"
            >${this.inputPrefix}</span
          >`:K}`}renderControl(){const t=this.describedByIds().join(" "),e=this.placeholder||(this.hideLabel?this.label:void 0),i="password"===this.type;return q`<input
        part="input"
        id=${this.controlId()}
        class="control"
        type=${i&&this.passwordVisible?"text":this.type}
        name=${vn(this.name)}
        placeholder=${vn(e||void 0)}
        ?disabled=${this.isDisabled()}
        ?readonly=${this.readonly}
        ?required=${this.required}
        pattern=${vn(this.pattern)}
        minlength=${vn(this.minlength)}
        maxlength=${vn(this.maxlength)}
        min=${vn(this.min)}
        max=${vn(this.max)}
        step=${vn(this.step)}
        .defaultValue=${this.defaultValue}
        .value=${hr(this.value)}
        autocomplete=${vn(this.autocomplete)}
        autocapitalize=${vn(this.autocapitalize||void 0)}
        autocorrect=${this.autocorrect&&!i?"on":"off"}
        enterkeyhint=${vn(this.enterkeyhint)}
        inputmode=${vn(this.inputmode)}
        spellcheck=${this.spellcheck&&!i?"true":"false"}
        aria-label=${vn(this.accessibleLabel||void 0)}
        aria-describedby=${vn(t||void 0)}
        aria-invalid=${this.errorText()?"true":"false"}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @blur=${this.handleBlur}
        @keydown=${this._handleKeyDown}
        @animationstart=${this.handleAnimationStart}
      />${this.inputSuffix?q`<span part="suffix" id="suffix" class="affix"
              >${this.inputSuffix}</span
            >`:K}`}renderEnd(){return q`${this._showClear?q`<button
            part="clear-button"
            class="icon-button"
            type="button"
            aria-label=${this.texts.clear}
            @click=${this._handleClear}
          >
            ${sr("M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z")}
          </button>`:K}${this._showPasswordToggle?q`<button
            part="password-toggle-button"
            class="icon-button"
            type="button"
            aria-label=${this.texts.showPassword}
            aria-pressed=${this.passwordVisible?"true":"false"}
            @click=${this._handlePasswordToggle}
          >
            ${sr(this.passwordVisible?"M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z":"M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z")}
          </button>`:K}${super.renderEnd()}`}get _showClear(){return this.withClear&&Boolean(this.value)&&!this.isDisabled()&&!this.readonly}get _showPasswordToggle(){return this.passwordToggle&&"password"===this.type&&!this.isDisabled()}_handleKeyDown(t){"Enter"!==t.key||t.isComposing||229===t.keyCode||t.shiftKey||t.ctrlKey||t.metaKey||t.altKey||(this.syncFromNativeControl(),setTimeout((()=>{const e=this.form;!t.defaultPrevented&&e&&(t=>{const e=Array.from(t.elements),i=Array.from(t.getRootNode().querySelectorAll('input[type="image"]')).filter((e=>e.form===t)),n=[...e.filter((t=>"submit"===t.type)),...i].sort(((t,e)=>t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1))[0];n?n.matches(":disabled")||n.click():1===e.filter(ur).length&&"requestSubmit"in t&&t.requestSubmit()})(e)})))}_handleClear(){this.value="",this.dirty=!0,this.control&&(this.control.value=""),this.syncValidity(),this.dispatchEvent(new CustomEvent("hac-input-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.control?.focus()}_handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}constructor(...t){super(...t),this.type="text",this.withClear=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.autocorrect=!1}}wr.styles=[_r.styles,a`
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
    `],xr([ft({reflect:!0,converter:{fromAttribute:t=>(t||"text").toLowerCase()}})],wr.prototype,"type",void 0),xr([ft({type:Boolean,attribute:"with-clear"})],wr.prototype,"withClear",void 0),xr([ft({type:Boolean,reflect:!0,attribute:"password-toggle"})],wr.prototype,"passwordToggle",void 0),xr([ft({type:Boolean,attribute:"password-visible"})],wr.prototype,"passwordVisible",void 0),xr([ft({type:Boolean,reflect:!0,attribute:"without-spin-buttons"})],wr.prototype,"withoutSpinButtons",void 0),xr([ft({attribute:"input-prefix"})],wr.prototype,"inputPrefix",void 0),xr([ft({attribute:"input-suffix"})],wr.prototype,"inputSuffix",void 0),xr([ft({attribute:"input-id"})],wr.prototype,"inputId",void 0),xr([ft()],wr.prototype,"pattern",void 0),xr([ft()],wr.prototype,"min",void 0),xr([ft()],wr.prototype,"max",void 0),xr([ft()],wr.prototype,"step",void 0),xr([ft({converter:{fromAttribute:t=>null!==t&&"off"!==t}})],wr.prototype,"autocorrect",void 0);class $r extends(kn(wr,[dr])){}const kr={tagName:"hac-input",element:$r};let Sr=class extends(kn(lt,[kr])){constructor(){super(...arguments),this.label="",this.value="",this.withClear=!1}_input(t){t.stopPropagation(),this.value=t.target.value,this.dispatchEvent(new CustomEvent("value-changed",{detail:this.value,bubbles:!0,composed:!0}))}render(){return q`<hac-input
      .label=${this.label}
      .value=${this.value}
      placeholder=${vn(this.placeholder)}
      hint=${vn(this.hint)}
      ?with-clear=${this.withClear}
      hide-optional
      .translations=${this.translations}
      @input=${this._input}
    ></hac-input>`}};Sr.styles=a`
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
  `,t([ft({type:String})],Sr.prototype,"label",void 0),t([ft({type:String})],Sr.prototype,"value",void 0),t([ft({type:String})],Sr.prototype,"placeholder",void 0),t([ft({type:String})],Sr.prototype,"hint",void 0),t([ft({type:Boolean,attribute:"with-clear"})],Sr.prototype,"withClear",void 0),t([ft({attribute:!1})],Sr.prototype,"translations",void 0),Sr=t([ht("hd-text-field")],Sr);let Er=class extends lt{constructor(){super(...arguments),this.label="",this.value="",this.placeholder="",this.choices=[]}get _choices(){const t=this.value.trim().toLowerCase().replace(/^mdi:/,"");return!t||this.choices.includes(this.value.trim())?this.choices:this.choices.filter((e=>e.slice(4).includes(t)))}_set(t){this.value=t,this.dispatchEvent(new CustomEvent("value-changed",{detail:t,bubbles:!0,composed:!0}))}render(){const t=this.value.trim();return q`<div class="row">
        <ha-icon class="preview" .icon=${t||this.placeholder}></ha-icon>
        <hd-text-field
          .label=${this.label}
          .value=${this.value}
          .placeholder=${this.placeholder}
          .hint=${this.hint}
          .translations=${this.translations}
          with-clear
          @value-changed=${t=>{t.stopPropagation(),this._set(t.detail)}}
        ></hd-text-field>
      </div>
      <div class="choices" role="listbox" aria-label=${this.label}>
        ${wi(this._choices,(t=>t),(e=>q`<button
              type="button"
              role="option"
              class="choice ${t===e?"choice--selected":""}"
              title=${e}
              aria-label=${e}
              aria-selected=${t===e?"true":"false"}
              @click=${()=>this._set(e)}
            >
              <ha-icon .icon=${e}></ha-icon>
            </button>`))}
      </div>`}};Er.styles=a`
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .row hd-text-field {
      flex: 1;
    }

    .preview {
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

    .choices {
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
  `,t([ft()],Er.prototype,"label",void 0),t([ft()],Er.prototype,"hint",void 0),t([ft()],Er.prototype,"value",void 0),t([ft()],Er.prototype,"placeholder",void 0),t([ft({attribute:!1})],Er.prototype,"choices",void 0),t([ft({attribute:!1})],Er.prototype,"translations",void 0),Er=t([ht("hd-icon-picker")],Er);const Cr=["mdi:lightbulb","mdi:lightbulb-outline","mdi:lightbulb-group","mdi:lightbulb-spot","mdi:spotlight","mdi:spotlight-beam","mdi:ceiling-light","mdi:ceiling-light-multiple","mdi:floor-lamp","mdi:desk-lamp","mdi:lamp","mdi:wall-sconce","mdi:led-strip-variant","mdi:string-lights","mdi:pine-tree","mdi:outdoor-lamp","mdi:coach-lamp","mdi:light-recessed","mdi:power-socket-de","mdi:power-plug","mdi:toggle-switch","mdi:fan","mdi:television","mdi:speaker","mdi:coffee-maker","mdi:washing-machine","mdi:dishwasher","mdi:radiator","mdi:air-humidifier","mdi:window-shutter","mdi:window-shutter-open","mdi:blinds","mdi:blinds-horizontal","mdi:roller-shade","mdi:curtains","mdi:awning-outline","mdi:sofa","mdi:bed","mdi:silverware-fork-knife","mdi:shower","mdi:desk","mdi:teddy-bear","mdi:home","mdi:garage","mdi:flower","mdi:star","mdi:heart","mdi:motion-sensor"];let Pr=class extends lt{constructor(){super(...arguments),this._name="",this._icon="",this._size=Gt}async open(t){this._target=t,this._name=t.placement.name??"",this._icon=t.placement.icon??"",this._size=t.placement.size??Gt,await this.updateComplete,this._modal?.showModal()}close(){this._modal?.hideModal()}_save(){this._target&&(this.dispatchEvent(new CustomEvent("card-settings-save",{detail:{entity:this._target.entity,placement:{size:this._size,name:this._name,icon:this._icon}},bubbles:!0,composed:!0})),this.close())}_reset(){this._target&&(this.dispatchEvent(new CustomEvent("card-settings-reset",{detail:this._target.entity,bubbles:!0,composed:!0})),this.close())}get _hasPlacement(){const t=this._target?.placement;return!!(t?.name||t?.icon||t?.size&&t.size!==Gt)}render(){const t=It(this.hass),e=this._target,i={optional:t("edit.optional"),moreInfo:t("edit.more_info"),clear:t("edit.clear")};return q`<hd-modal .hass=${this.hass} title=${t("edit.card_settings")}>
      ${e?q`<form
            class="settings"
            @submit=${t=>{t.preventDefault(),this._save()}}
          >
            <p class="settings__scope">${t("edit.card_settings_scope")}</p>

            <hd-text-field
              .label=${t("edit.name")}
              .value=${this._name}
              .placeholder=${e.defaultName}
              .translations=${i}
              with-clear
              @value-changed=${t=>this._name=t.detail}
            ></hd-text-field>

            <hd-icon-picker
              .label=${t("edit.icon")}
              .hint=${t("edit.icon_hint")}
              .value=${this._icon}
              .placeholder=${e.defaultIcon}
              .choices=${Cr}
              .translations=${i}
              @value-changed=${t=>this._icon=t.detail}
            ></hd-icon-picker>

            <fieldset class="settings__sizes">
              <legend>${t("edit.size")}</legend>
              ${e.sizes.map((t=>q`<button
                    type="button"
                    class="size ${this._size===t?"size--selected":""}"
                    aria-pressed=${this._size===t?"true":"false"}
                    @click=${()=>this._size=t}
                  >
                    ${t.replace("x","×")}
                  </button>`))}
            </fieldset>
          </form>`:K}
      <div slot="actions">
        <button class="action" ?disabled=${!this._hasPlacement} @click=${this._reset}>
          ${t("edit.reset_card")}
        </button>
        <button class="action action--primary" @click=${this._save}>${t("edit.apply")}</button>
      </div>
    </hd-modal>`}};function Tr(t,e,i,n){const o=new Intl.Collator(i,{numeric:!0,sensitivity:"base"}),r=new Map;for(const i of e){const e=t.entities[i.entity],n=e?ze(e,t.devices):void 0,o=n&&t.areas[n]?n:void 0;r.has(o)||r.set(o,[]),r.get(o).push(i)}const s=t=>t&&t===n?0:t?1:2;return[...r].map((([e,i])=>({...e?{areaId:e,name:t.areas[e].name}:{},entities:i.sort(((t,e)=>o.compare(t.name,e.name)||t.entity.localeCompare(e.entity)))}))).sort(((t,e)=>s(t.areaId)-s(e.areaId)||o.compare(t.name??"",e.name??"")||(t.areaId??"").localeCompare(e.areaId??"")))}Pr.styles=a`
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

    .settings__sizes {
      display: flex;
      flex-wrap: wrap;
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
  `,t([ft({attribute:!1})],Pr.prototype,"hass",void 0),t([gt()],Pr.prototype,"_target",void 0),t([gt()],Pr.prototype,"_name",void 0),t([gt()],Pr.prototype,"_icon",void 0),t([gt()],Pr.prototype,"_size",void 0),t([vt("hd-modal")],Pr.prototype,"_modal",void 0),Pr=t([ht("hd-card-settings")],Pr);let zr=class extends lt{constructor(){super(...arguments),this.label="",this.subline="",this.icon="",this.chevron=!1,this.wide=!1,this.nowrap=!1}render(){return q`
      <button class="hd-base-button-card">
        <div class="hd-base-button-card__icon">
          <ha-icon .icon="${this.icon}"></ha-icon>
        </div>
        <div class="hd-base-button-card__inner">
          <slot>
            <div class="text-size-base">${this.label}</div>
            ${this.subline?q`<div class="hd-base-button-card__subline text-size-sm">${this.subline}</div>`:""}
          </slot>
        </div>
        ${this.chevron?q`
              <div class="button-card__chevron">
                <ha-icon icon="mdi:chevron-right"></ha-icon>
              </div>
            `:""}
        <md-ripple></md-ripple>
      </button>
    `}};zr.styles=a`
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
    :host([nowrap]) .hd-base-button-card__inner > * {
      max-width: var(--hd-base-button-card-max-text-width, 240px);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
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
  `,t([ft({type:String})],zr.prototype,"label",void 0),t([ft({type:String})],zr.prototype,"subline",void 0),t([ft({type:String})],zr.prototype,"icon",void 0),t([ft({type:Boolean})],zr.prototype,"chevron",void 0),t([ft({type:Boolean,reflect:!0})],zr.prototype,"wide",void 0),t([ft({type:Boolean,reflect:!0})],zr.prototype,"nowrap",void 0),zr=t([ht("hd-base-button-card")],zr);let Ar=class extends lt{constructor(){super(...arguments),this.iconFor=()=>"",this._groups=[],this._search=""}async open(t){this._groups=t,this._search="",await this.updateComplete,this._modal?.showModal()}close(){this._modal?.hideModal()}_choose(t){this.dispatchEvent(new CustomEvent("add-entity",{detail:t,bubbles:!0,composed:!0})),this.close()}render(){const t=It(this.hass),e=function(t,e){const i=e.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);return i.length?t.map((t=>({...t,entities:t.entities.filter((e=>{const n=`${e.name} ${e.entity} ${t.name??""}`.toLocaleLowerCase();return i.every((t=>n.includes(t)))}))}))).filter((t=>t.entities.length>0)):[...t]}(this._groups,this._search);return q`<hd-modal .hass=${this.hass} title=${t("edit.add_title")}>
      <div class="add">
        <hd-text-field
          .label=${t("edit.search")}
          .value=${this._search}
          .translations=${{optional:t("edit.optional"),moreInfo:t("edit.more_info"),clear:t("edit.clear")}}
          with-clear
          @value-changed=${t=>this._search=t.detail}
        ></hd-text-field>
        ${e.length?wi(e,(t=>t.areaId??""),(e=>q`<section class="add__group">
                  <h3 class="add__room">${e.name??t("edit.no_room")}</h3>
                  <div class="add__list">
                    ${wi(e.entities,(t=>t.entity),(t=>q`<hd-base-button-card
                          wide
                          .icon=${this.iconFor(t.entity)}
                          .label=${t.name}
                          .subline=${t.entity}
                          @click=${()=>this._choose(t)}
                        ></hd-base-button-card>`))}
                  </div>
                </section>`)):q`<p class="add__empty">${t("edit.add_none")}</p>`}
      </div>
    </hd-modal>`}};Ar.styles=a`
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
  `,t([ft({attribute:!1})],Ar.prototype,"hass",void 0),t([ft({attribute:!1})],Ar.prototype,"iconFor",void 0),t([gt()],Ar.prototype,"_groups",void 0),t([gt()],Ar.prototype,"_search",void 0),t([vt("hd-modal")],Ar.prototype,"_modal",void 0),Ar=t([ht("hd-add-entity")],Ar);
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Or="important",Mr=" !"+Or,Ir=pi(class extends ui{constructor(t){if(super(t),t.type!==ci||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce(((e,i)=>{const n=t[i];return null==n?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`}),"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const n=e[t];if(null!=n){this.ft.add(t);const e="string"==typeof n&&n.endsWith(Mr);t.includes("-")||e?i.setProperty(t,e?n.slice(0,-11):n,e?Or:""):i[t]=n}}return W}});function Dr(t,e){const i=[],n=(t,e,n,o)=>{for(let r=t;r<t+o;r++)for(let t=e;t<e+n;t++)if(i[r]?.[t])return!1;return!0};let o=0,r=0,s=0;for(const a of t){const t=Yt(a),c=Math.min(t.columns,e);let l=o,d=r;for(;d+c>e||!n(l,d,c,t.rows);)d++,d+c>e&&(l++,d=0);for(let e=l;e<l+t.rows;e++){i[e]??=[];for(let t=d;t<d+c;t++)i[e][t]=!0}o=l,r=d+c,s=Math.max(s,l+t.rows)}return s}function Rr(t,e){if(!t.length)return 0;const i=t.map((t=>Yt(t))),n=i.reduce(((t,e)=>t+e.columns*e.rows),0);let o=Math.max(Math.ceil(n/e),...i.map((t=>t.columns)));for(;Dr(t,o)>e;)o++;return o}let jr=class extends lt{constructor(){super(...arguments),this.cards=[]}async setConfig(t){this.config=t}updated(t){if(!t.has("config"))return;const e=this.renderRoot.querySelector(".container-group__inner");if(!e)return;const i=e.offsetHeight,n=this.config?.rows||4,o=(i-44-(n-1)*(parseFloat(getComputedStyle(e).rowGap)||0))/n;e.style.setProperty("--grid-size",`${o}px`),e.style.setProperty("--grid-rows",`${n}`),e.style.setProperty("--grid-columns",`${this.config?.columns||4}`)}render(){return q`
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
            ${this.cards?.map(((t,e)=>q`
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
          /* A card dragged larger than the grid gets cells of the same size. */
          grid-auto-columns: var(--grid-size);
          height: 100%;
          gap: 12px;
        }

        @media (min-width: var(--viewport-md)) {
          .container-group__inner {
            gap: 20px;
          }
        }
      `]}};t([ft({attribute:!1})],jr.prototype,"hass",void 0),t([ft({type:Object})],jr.prototype,"config",void 0),t([ft({type:Array,attribute:!1})],jr.prototype,"cards",void 0),jr=t([ht("hd-container-group")],jr);let Lr=class extends lt{constructor(){super(...arguments),this.heading="",this.cards=[],this.editMode=!1,this._resized=!1,this._cardConfigs=new Map,this._resizeMove=t=>{const e=this._resize;if(!e||t.pointerId!==e.pointerId)return;const i=t.clientX-e.startX,n=t.clientY-e.startY;if(!e.active){if(Math.hypot(i,n)<6)return;e.active=!0,e.element.classList.add("resizing")}const o=function(t,e,i){const n=t=>{const n=Yt(t);return(n.columns-e)**2+(n.rows-i)**2},o=t=>Yt(t).columns*Yt(t).rows;return[...t].sort(((t,e)=>n(t)-n(e)||o(t)-o(e)))[0]}($e(e.card.card),(e.width+i+e.gap)/e.pitchX,(e.height+n+e.gap)/e.pitchY);o!==e.size&&(e.size=o,this._showSpan(e.element,o))},this._resizeEnd=t=>{const e=this._resize;if(!e||t.pointerId!==e.pointerId)return;this._resize=void 0;const i=t.currentTarget;i.removeEventListener("pointermove",this._resizeMove),i.removeEventListener("pointerup",this._resizeEnd),i.removeEventListener("pointercancel",this._resizeEnd),i.removeEventListener("lostpointercapture",this._resizeEnd),i.hasPointerCapture(t.pointerId)&&i.releasePointerCapture(t.pointerId),e.active&&(e.element.classList.remove("resizing"),this._resized=!0,this._showSpan(e.element,e.card.size),"pointerup"===t.type&&e.size!==(e.card.size??Gt)&&this._fire("card-resize",{card:e.card,size:e.size}))},this._dragMove=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=t.clientX-e.startX,n=t.clientY-e.startY;if(!e.active){if(Math.hypot(i,n)<6)return;e.active=!0,e.card.classList.add("dragging")}e.card.style.setProperty("--drag-x",`${i}px`),e.card.style.setProperty("--drag-y",`${n}px`);const o=this.shadowRoot?.elementsFromPoint(t.clientX,t.clientY).map((t=>t.closest(".card"))).find((t=>t&&t!==e.card))??void 0;o!==e.target&&(e.target?.classList.remove("drop-target"),o?.classList.add("drop-target"),e.target=o)},this._dragEnd=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;this._drag=void 0;const i=t.currentTarget;i.removeEventListener("pointermove",this._dragMove),i.removeEventListener("pointerup",this._dragEnd),i.removeEventListener("pointercancel",this._dragEnd),i.removeEventListener("lostpointercapture",this._dragEnd),i.hasPointerCapture(t.pointerId)&&i.releasePointerCapture(t.pointerId),e.card.classList.remove("dragging"),e.card.style.removeProperty("--drag-x"),e.card.style.removeProperty("--drag-y"),e.target?.classList.remove("drop-target");const n=e.target?.dataset.entity;"pointerup"===t.type&&e.active&&n&&this._fire("card-move",{entity:e.entity,target:n})}}cardConfig(t){let e=this._cardConfigs.get(t.entity);const i=t.size??Gt;return e&&e.name===t.name&&e.icon===t.icon&&e.size===i||(e={entity:t.entity,name:t.name,icon:t.icon,size:i},this._cardConfigs.set(t.entity,e)),e}renderCard(t){const e=this.cardConfig(t);switch(t.card){case"scene":return q`<hd-scene-card .hass=${this.hass} .config=${e}></hd-scene-card>`;case"light":return q`<hd-light-card .hass=${this.hass} .config=${e}></hd-light-card>`;case"switch":return q`<hd-switch-card .hass=${this.hass} .config=${e}></hd-switch-card>`;case"cover":return q`<hd-cover-card .hass=${this.hass} .config=${e}></hd-cover-card>`;case"climate":return q`<hd-climate-card .hass=${this.hass} .config=${e}></hd-climate-card>`;case"media":return q`<hd-media-card .hass=${this.hass} .config=${e}></hd-media-card>`;case"lock":return q`<hd-lock-card .hass=${this.hass} .config=${e}></hd-lock-card>`;case"weather":return q`<hd-weather-card .hass=${this.hass} .config=${e}></hd-weather-card>`}}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}renderHandles(t,e){const i=(t,e,i,n)=>q`<button class="handle ${t}" title=${i} aria-label=${i} @click=${n}>
        <ha-icon icon=${e}></ha-icon>
      </button>`;return q`<div class="card-handles" @pointerdown=${e=>this._dragStart(e,t.entity)}>
      ${i("handle--hide","mdi:close",e(t.added?"edit.remove":"edit.hide"),(()=>this._fire("card-remove",t)))}
      ${i("handle--settings","mdi:cog",e("edit.card_settings"),(()=>this._fire("card-settings",t)))}
      <button
        class="handle handle--size"
        title=${e("edit.next_size")}
        aria-label=${e("edit.next_size")}
        @pointerdown=${e=>this._resizeStart(e,t)}
        @click=${()=>{this._resized?this._resized=!1:this._fire("card-size",t)}}
      >
        <ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon>
      </button>
    </div>`}render(){const t=It(this.hass),e={heading:this.heading,rows:8,columns:Rr([...this.cards.map((t=>t.size)),...this.editMode?["1x1"]:[]],8),cards:[]},i=t("edit.add");return q`<hd-container-group .hass=${this.hass} .config=${e}>
      <slot name="actions" slot="actions"></slot>
      ${wi(this.cards,(t=>t.entity),(e=>q`<div class="card" data-entity=${e.entity} style=${Ir(this.cardGridStyle(e))}>
            ${this.renderCard(e)} ${this.editMode?this.renderHandles(e,t):K}
          </div>`))}
      ${this.editMode?q`<button class="add-tile" title=${i} aria-label=${i} @click=${()=>this._fire("card-add")}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>`:K}
    </hd-container-group>`}cardGridStyle(t){const e=Yt(t.size);return{"grid-column":`span ${e.columns}`,"grid-row":`span ${e.rows}`}}get _gridGap(){const t=this.renderRoot.querySelector("hd-container-group")?.shadowRoot?.querySelector(".container-group__inner");return t&&parseFloat(getComputedStyle(t).columnGap)||0}_showSpan(t,e){const i=Yt(e);t.style.gridColumn=`span ${i.columns}`,t.style.gridRow=`span ${i.rows}`}_resizeStart(t,e){if(!t.isPrimary||0!==t.button||this._resize)return;const i=t.currentTarget,n=i.closest(".card");if(!n)return;const o=n.getBoundingClientRect(),r=Yt(e.size),s=this._gridGap;this._resized=!1,this._resize={pointerId:t.pointerId,card:e,element:n,startX:t.clientX,startY:t.clientY,width:o.width,height:o.height,pitchX:(o.width+s)/r.columns,pitchY:(o.height+s)/r.rows,gap:s,active:!1,size:e.size??Gt},i.setPointerCapture(t.pointerId),i.addEventListener("pointermove",this._resizeMove),i.addEventListener("pointerup",this._resizeEnd),i.addEventListener("pointercancel",this._resizeEnd),i.addEventListener("lostpointercapture",this._resizeEnd)}_dragStart(t,e){if(!t.isPrimary||0!==t.button||this._drag)return;if(t.target.closest("button"))return;const i=t.currentTarget,n=i.parentElement;this._drag={pointerId:t.pointerId,entity:e,card:n,startX:t.clientX,startY:t.clientY,active:!1},i.setPointerCapture(t.pointerId),i.addEventListener("pointermove",this._dragMove),i.addEventListener("pointerup",this._dragEnd),i.addEventListener("pointercancel",this._dragEnd),i.addEventListener("lostpointercapture",this._dragEnd)}};Lr.styles=[oi,ri,a`
      :host {
        display: block;
        height: 100%;
      }

      .card {
        position: relative;
        grid-column: span 1;
        grid-row: span 1;
      }

      /* The Wetter-Card has no height of its own; here it takes its cell. */
      .card > hd-weather-card {
        height: 100%;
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

      /* Dragging: the handles take the touch, so the page does not scroll under the finger. */
      .card-handles {
        position: absolute;
        inset: 0;
        z-index: 1;
        touch-action: none;
        cursor: grab;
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

      .handle--size {
        cursor: nwse-resize;
      }

      :host([edit-mode]) .card.resizing {
        z-index: 3;
        animation: none;
        outline: 2px dashed #ffd300;
        outline-offset: 4px;
        border-radius: 28px;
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
    `],t([ft({attribute:!1})],Lr.prototype,"hass",void 0),t([ft()],Lr.prototype,"heading",void 0),t([ft({attribute:!1})],Lr.prototype,"cards",void 0),t([ft({type:Boolean,reflect:!0,attribute:"edit-mode"})],Lr.prototype,"editMode",void 0),Lr=t([ht("hd-card-section")],Lr);let Nr=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this._entries=[]}willUpdate(t){super.willUpdate(t),(t.has("navigation")||t.has("topicPages")||t.has("config"))&&(this._entries=function({start:t,entries:e}){return[...t?[t]:[],...e.filter((t=>!t.hidden))]}(He(this.navigation,this.topicPages,this.config?.navigation)))}renderButton(t){const e="room"===t.type?{type:"room",areaId:t.areaId}:We(t.page),i=function(t,e){if(!t||!e||t.type!==e.type)return!1;switch(t.type){case"room":return t.areaId===e.areaId;case"topic":return t.pageId===e.pageId;case"energy":return!0}}(e,this.page);return q`<button
      class="round-button ${i?"active":""}"
      title=${t.name}
      aria-label=${t.name}
      aria-current=${i?"page":"false"}
      @click=${()=>Xe(this,e)}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
    </button>`}render(){const[t,...e]=this._entries;if(!t)return K;const i="page"===t.type&&t.page.start;return q`${this.renderButton(t)}${i&&e.length?q`<hr class="divider" />`:K}${e.map((t=>this.renderButton(t)))}`}};Nr.styles=[ii,a`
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
    `],t([ft({attribute:!1})],Nr.prototype,"navigation",void 0),t([ft({attribute:!1})],Nr.prototype,"topicPages",void 0),t([ft({attribute:!1})],Nr.prototype,"config",void 0),t([ft({attribute:!1})],Nr.prototype,"page",void 0),Nr=t([ht("hd-quick-navigation")],Nr);let Fr=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this._shown=[]}willUpdate(t){super.willUpdate(t),t.has("navigation")&&(this._shown=function(t){return t.map((t=>({...t,rooms:t.rooms.filter((t=>!t.hidden))}))).filter((t=>t.rooms.length>0))}(this.navigation))}renderTopicPages(t){const e=qe(this.topicPages);return e.length?q`<section class="topic-pages">
      <h3>${t("navigation.topic_pages")}</h3>
      <div class="grid">
        ${wi(e,(t=>t.id),(e=>q`<hd-base-button-card
              wide
              data-page=${e.id}
              .icon=${e.icon}
              .label=${e.title}
              .subline=${e.start?t("navigation.start_page"):""}
              @click=${()=>Xe(this,We(e))}
            ></hd-base-button-card>`))}
      </div>
    </section>`:K}render(){const t=It(this.hass),e=this.hass?function(t,e){const i=e=>{const i=t.entities[e];if(i&&"light"===xt(e)&&Ae(i))return ze(i,t.devices)},n={};for(const[t,o]of Object.entries(e)){const e=i(t);if(!e)continue;const r=o.attributes.entity_id;Array.isArray(r)&&r.some((n=>n!==t&&i(n)===e))||(n[e]=(n[e]??0)+1)}return n}(this.hass,this._lightsOn??{}):{},i=this._shown.length>=2;return q`${this._shown.map((n=>q`
        <section>
          ${i?q`<h3>${n.name??t("navigation.other_rooms")}</h3>`:K}
          <div class="grid">
            ${wi(n.rooms,(t=>t.areaId),(i=>{const n=e[i.areaId]??0,o=0===n?t("navigation.lights_none"):t(1===n?"chip.lights.count_one":"chip.lights.count_other",{count:n});return q`<hd-base-button-card
                  wide
                  data-area=${i.areaId}
                  .icon=${i.icon}
                  .label=${i.name}
                  .subline=${o}
                  @click=${()=>Xe(this,{type:"room",areaId:i.areaId})}
                ></hd-base-button-card>`}))}
          </div>
        </section>
      `))}
    ${this.renderTopicPages(t)}`}};var Br;Fr.styles=a`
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
  `,t([ft({attribute:!1})],Fr.prototype,"hass",void 0),t([ft({attribute:!1})],Fr.prototype,"navigation",void 0),t([ft({attribute:!1})],Fr.prototype,"topicPages",void 0),t([gt(),(Br={filter:(t,e)=>t.startsWith("light.")&&"on"===e.state},rn({key:t=>Br.when&&!Br.when(t)?void 0:(Br.watch??[]).map((e=>t[e])),sameKey:$i,sameValue:ki,keepValueWithoutKey:!0,subscribe:(t,e,i)=>Zi(t,{filter:(e,i)=>Br.filter(e,i,t),callback:i})}))],Fr.prototype,"_lightsOn",void 0),Fr=t([ht("hd-navigation-menu")],Fr);const Ur=["lights","openings","climate","covers","locks","media","weather"],Vr=["door","window","opening","garage_door"];function qr(t){const e=new Set(t.map((t=>t.entity_id)));return t.filter((t=>{const i=t.attributes.entity_id;return!Array.isArray(i)||!i.some((i=>i!==t.entity_id&&e.has(i)))}))}function Hr(t,e){return t.filter((t=>xt(t.entity_id)===e))}const Wr=t=>({entity:t.entity_id});function Kr(t){const e=qr(Hr(t,"light"));if(!e.length)return;const i=e.filter((t=>"on"===t.state));return{id:"lights",count:i.length,reports:i.length>0,entities:i.map(Wr)}}function Gr(t){const e=qr(Hr(t,"binary_sensor").filter((t=>Vr.includes(t.attributes.device_class??""))));if(!e.length)return;const i=e.filter((t=>"on"===t.state));return{id:"openings",count:i.length,reports:i.length>0,entities:i.map(Wr)}}function Yr(t,e){if(!t)return;const i=e?t.attributes[e]:t.state;if(null==i||""===i)return;const n=Number(i);return Number.isFinite(n)?n:void 0}function Xr(t,e){const i=qr(Hr(e,"climate")),n=function(t,e){const i=Object.values(t.areas).map((e=>({area:e,stateObj:t.states.get(e.temperature_entity_id??"")}))).filter((({stateObj:t})=>void 0!==Yr(t)));if(i.length){const t=i[0].stateObj.attributes.unit_of_measurement??"",e=i.filter((({stateObj:e})=>(e.attributes.unit_of_measurement??"")===t));return{entities:e.map((({area:t,stateObj:e})=>({entity:e.entity_id,label:t.name}))),values:e.map((({stateObj:t})=>Yr(t))),unit:t}}const n=e.filter((t=>void 0!==Yr(t,"current_temperature")));return{entities:n.map(Wr),values:n.map((t=>Yr(t,"current_temperature"))),unit:""}}(t,i);if(!i.length&&!n.values.length)return;const o=i.filter((t=>"heating"===t.attributes.hvac_action));return{id:"climate",heating:o.length,...n.values.length?{temperatures:{min:Math.min(...n.values),max:Math.max(...n.values),unit:n.unit}}:{},reports:!0,entities:o.length?o.map(Wr):n.entities}}function Jr(t){const e=qr(Hr(t,"cover").filter((t=>"cover"===Oe(t.entity_id,t)?.card)));if(!e.length)return;const i=e.filter((t=>kt(t)));return{id:"covers",open:i.length,total:e.length,reports:i.length>0,entities:i.map(Wr)}}const Zr=["unlocked","unlocking","open","opening","jammed"];function Qr(t){const e=qr(Hr(t,"lock"));if(!e.length)return;const i=e.filter((t=>Zr.includes(t.state)));return{id:"locks",count:i.length,reports:i.length>0,entities:i.map(Wr)}}function ts(t){const{media_title:e,app_name:i,friendly_name:n}=t.attributes;return e||i||n||t.entity_id}function es(t){const e=qr(Hr(t,"media_player"));if(!e.length)return;const i=e.filter((t=>"playing"===t.state));return{id:"media",count:i.length,...1===i.length?{nowPlaying:ts(i[0])}:{},reports:i.length>0,entities:i.map(Wr)}}const is=["unavailable","unknown"];function ns(t){const e=Hr(t,"weather").sort(((t,e)=>t.entity_id.localeCompare(e.entity_id))),i=e.find((t=>!is.includes(t.state)))??e[0];if(!i)return;const n=is.includes(i.state)?void 0:Yr(i,"temperature");return{id:"weather",entity:i.entity_id,condition:i.state,...void 0!==n?{temperature:{value:n,unit:i.attributes.temperature_unit??""}}:{},reports:!0,entities:[Wr(i)]}}function os(t=[]){const e=t.filter((t=>Ur.includes(t)));return[...new Set([...e,...Ur])]}function rs(t,e={}){const i=function(t){return[...t.states.values()].filter((e=>{const i=t.entities[e.entity_id];return!i||Ae(i)}))}(t),n={lights:Kr(i),openings:Gr(i),climate:Xr(t,i),covers:Jr(i),locks:Qr(i),media:es(i),weather:ns(i)},o=os(e.order),r=o.map((t=>n[t])).filter((t=>!!t)),s=new Set(e.hidden??[]);return{shown:r.filter((t=>!s.has(t.id))),hidden:r.filter((t=>s.has(t.id))),order:o}}function ss({min:t,max:e,unit:i},n){const o=new Intl.NumberFormat(n,{maximumFractionDigits:1}),r=o.format(t)===o.format(e)?o.format(t):`${o.format(t)}–${o.format(e)}`;return i?`${r} ${i}`:r}const as=["light","binary_sensor","climate","cover","lock","media_player","sensor","weather"];let cs=class extends lt{constructor(){super(...arguments),this.label="",this.subline="",this.text="",this.active=!1,this.unavailable=!1,this.icon="emoji_objects",this.chevron=!1,this.chevronLabel="",this.image="",this.locked=!1,this.editMode=!1,this._hasExtra=!1}handleChevronClick(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("chevron-click"))}handleClick(t){this.actionRef&&this.actionRef.contains(t.target)||this.baseActionCardRef&&this.labelRef&&this.dispatchEvent(new CustomEvent("click",{detail:t}))}render(){return q`
      <div
        class="base-action-card
          ${this.active&&!this.editMode?"base-action-card--active":""}
          ${this.chevron?"base-action-card--chevron":""}
          ${this.editMode?"base-action-card--edit-mode":""}
          ${this.unavailable&&!this.editMode?"base-action-card--unavailable":""}
          ${this.image&&!this.editMode?"base-action-card--image":""}
          ${this._hasExtra?"base-action-card--extra":""}"
        title=${this.label}
        @click=${this.handleClick}
      >
        ${this.image&&!this.editMode?q`<img class="base-action-card__image" src=${this.image} alt="" draggable="false" />`:null}
        ${this.locked?q`<div class="base-action-card__locked"><ha-icon icon="mdi:lock"></ha-icon></div>`:null}

        <div class="base-action-card__inner">
          <div class="base-action-card__content">
            <slot name="overlay"></slot>
            <slot name="icon">
              ${this.icon?q`<ha-icon class="base-action-card__icon" .icon=${this.icon}></ha-icon>`:null}
            </slot>
            <div class="base-action-card__labels">
              <h3 class="base-action-card__headline">${this.label}</h3>
              <span class="base-action-card__subline">${this.subline}</span>
              ${this.text?q`<span class="base-action-card__text text-size-sm">${this.text}</span>`:null}
            </div>
            <slot name="media"></slot>
            ${this.editMode?null:q`
                  <div class="base-action-card__actions">
                    <slot name="action"></slot>
                  </div>
                `}
          </div>
          <div class="base-action-card__extra">
            <slot
              name="extra"
              @slotchange=${t=>this._hasExtra=t.target.assignedElements().length>0}
            ></slot>
          </div>
          ${this.chevron||this.editMode?q`
                <svg class="base-action-card__chevron" viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8,0 C8.55228475,0 9,0.44771525 9,1 L9,8 C9,8.55228475 8.55228475,9 8,9 L1,9 C0.44771525,9 0,8.55228475 0,8 C0,7.44771525 0.44771525,7 1,7 L7,7 L7,1 C7,0.487164161 7.38604019,0.0644928393 7.88337887,0.00672773133 L8,0 Z"
                    fill="currentColor"
                    fill-rule="nonzero"
                  ></path>
                </svg>
              `:null}
          ${this.chevron&&this.chevronLabel&&!this.editMode?q`<button
                class="base-action-card__chevron-button"
                title=${this.chevronLabel}
                aria-label=${this.chevronLabel}
                @click=${this.handleChevronClick}
              ></button>`:null}
        </div>
      </div>
    `}};cs.styles=a`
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
    /* With an image the card keeps light text on a dark veil; active shows as a ring. */
    .base-action-card__image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }
    /* Comes after the image, so it lies over it. */
    .base-action-card--image::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: linear-gradient(0deg, rgba(23, 22, 28, 0.85) 0%, rgba(23, 22, 28, 0.45) 100%);
      pointer-events: none;
    }
    .base-action-card--image.base-action-card--active {
      color: var(--base-action-card-color, #fff);
    }
    .base-action-card--image.base-action-card--active::after {
      box-shadow: inset 0 0 0 3px var(--base-action-card-active-background, #ffd300);
    }
    .base-action-card--image.base-action-card--active .base-action-card__subline,
    .base-action-card--image.base-action-card--active .base-action-card__text {
      color: inherit;
    }
    .base-action-card--image .base-action-card__text {
      color: rgba(255, 255, 255, 0.7);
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
      /* A card with something around its labels, such as the ring of the Klima-Card, keeps them narrower. */
      max-width: var(--base-action-card-labels-max-width, none);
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

    .base-action-card__chevron-button {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 48px;
      height: 48px;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
      z-index: 4;
    }

    .base-action-card__extra {
      display: none;
    }

    /* With extra content the labels go to the top and the extra content fills the rest. */
    .base-action-card--extra .base-action-card__inner {
      justify-content: flex-start;
      align-items: stretch;
      gap: 12px;
    }

    .base-action-card--extra .base-action-card__extra {
      display: block;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: none;
    }

    /* A wide, low card (4×2) has the extra content beside the labels. */
    @container (min-width: 280px) and (max-height: 200px) {
      .base-action-card--extra .base-action-card__inner {
        flex-direction: row;
        align-items: center;
      }
      .base-action-card--extra .base-action-card__content {
        flex: none;
        width: 35%;
      }
    }

    /* A large card (4×4) has the icon beside the labels, as at 2×1, so the extra content gets the height. */
    @container (min-width: 280px) and (min-height: 280px) {
      .base-action-card--extra .base-action-card__content {
        flex-direction: row;
        gap: 12px;
        text-align: left;
      }
      .base-action-card--extra .base-action-card__icon {
        flex: none;
      }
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
  `,t([ft({type:String})],cs.prototype,"label",void 0),t([ft({type:String})],cs.prototype,"subline",void 0),t([ft({type:String})],cs.prototype,"text",void 0),t([ft({type:Boolean})],cs.prototype,"active",void 0),t([ft({type:Boolean})],cs.prototype,"unavailable",void 0),t([ft({type:String})],cs.prototype,"icon",void 0),t([ft({type:Boolean})],cs.prototype,"chevron",void 0),t([ft({type:String})],cs.prototype,"chevronLabel",void 0),t([ft({type:String})],cs.prototype,"image",void 0),t([ft({type:Boolean})],cs.prototype,"locked",void 0),t([ft({type:Boolean})],cs.prototype,"editMode",void 0),t([gt()],cs.prototype,"_hasExtra",void 0),t([vt(".base-action-card")],cs.prototype,"baseActionCardRef",void 0),t([vt(".base-action-card__actions")],cs.prototype,"actionRef",void 0),t([vt(".base-action-card__headline")],cs.prototype,"labelRef",void 0),cs=t([ht("hd-base-action-card")],cs);let ls=class extends lt{constructor(){super(...arguments),this.value=0,this.unit="%",this.orientation="horizontal",this.flip=!1,this.min=0,this.max=100,this.size=200,this.height=64,this.step=1,this.tooltip=!1,this.disabled=!1,this.type="dimmable"}_onInput(t){const e=t.target.valueAsNumber;this.value=e,this.dispatchEvent(new CustomEvent("update",{detail:e}))}_onChange(t){const e=t.target.valueAsNumber;this.value=e,this.dispatchEvent(new CustomEvent("drag-end",{detail:e}))}render(){const t=["slider-input__input","vertical"===this.orientation?"slider-input__input--vertical":"",this.type?`slider-input__input--${this.type}`:"",this.flip?"slider-input__input--rtl":""].join(" "),e="vertical"===this.orientation?`height: ${this.size}px;`:`width: ${this.size}px;`;return q`
      <div class="slider-input">
        ${this.tooltip?q`<div class="slider-input__tooltip">${this.value}${this.unit}</div>`:null}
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
    `}};ls.styles=a`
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
  `,t([ft({type:Number})],ls.prototype,"value",void 0),t([ft({type:String})],ls.prototype,"unit",void 0),t([ft({type:String})],ls.prototype,"orientation",void 0),t([ft({type:Boolean})],ls.prototype,"flip",void 0),t([ft({type:Number})],ls.prototype,"min",void 0),t([ft({type:Number})],ls.prototype,"max",void 0),t([ft({type:Number})],ls.prototype,"size",void 0),t([ft({type:Number})],ls.prototype,"height",void 0),t([ft({type:Number})],ls.prototype,"step",void 0),t([ft({type:Boolean})],ls.prototype,"tooltip",void 0),t([ft({type:Boolean})],ls.prototype,"disabled",void 0),t([ft({type:String})],ls.prototype,"type",void 0),ls=t([ht("hd-slider-input")],ls);const ds=a`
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
`;let hs=class extends lt{constructor(){super(...arguments),this.icon="mdi:lightbulb"}onChange(t){const e=t.detail;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,brightness_pct:e/255*100})}colorTemperature(t){this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,color_temp_kelvin:t})}render(){const t=It(this.hass),e=this.entity.attributes.brightness||0;return q`
      <div class="vertical-list">
        <div class="vertical-list__item">
            <div class="light-color-temp-controls__label">${t("card.light.brightness")}</div>
            <div class="light-color-temp-controls__value">
            <hd-slider-input
                class="light-color-temp-control"
                .value=${e}
                .disabled=${!St(this.entity)}
                .inactive=${!kt(this.entity)}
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
    `}static get styles(){return[ii,ds,a``]}};function ps(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}t([ft({attribute:!1})],hs.prototype,"hass",void 0),t([ft({attribute:!1})],hs.prototype,"entity",void 0),t([ft({type:String})],hs.prototype,"icon",void 0),hs=t([ht("hd-light-card-color-temp-controls")],hs);var us,fs={exports:{}};function gs(){return us||(us=1,(t=fs).exports=function(){function e(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),i.push.apply(i,n)}return i}function i(t){for(var i=1;i<arguments.length;i++){var n=null!=arguments[i]?arguments[i]:{};i%2?e(Object(n),!0).forEach((function(e){a(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):e(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function n(t){return n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},n(t)}function o(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function r(t,e){for(var i=0;i<e.length;i++){var n=e[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function s(t,e,i){return e&&r(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function a(t,e,i){return(e=f(e))in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function c(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}function l(t){return l=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},l(t)}function d(t,e){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},d(t,e)}function h(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function p(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var i,n=l(t);if(e){var o=l(this).constructor;i=Reflect.construct(n,arguments,o)}else i=n.apply(this,arguments);return function(t,e){if(e&&("object"==typeof e||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return h(t)}(this,i)}}function u(){return u="undefined"!=typeof Reflect&&Reflect.get?Reflect.get.bind():function(t,e,i){var n=function(t,e){for(;!Object.prototype.hasOwnProperty.call(t,e)&&null!==(t=l(t)););return t}(t,e);if(n){var o=Object.getOwnPropertyDescriptor(n,e);return o.get?o.get.call(arguments.length<3?t:i):o.value}},u.apply(this,arguments)}function f(t){var e=function(t,e){if("object"!=typeof t||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var n=i.call(t,e);if("object"!=typeof n)return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==typeof e?e:e+""}var g=function(t){return!(!t||!t.Window)&&t instanceof t.Window},m=void 0,v=void 0;function y(t){m=t;var e=t.document.createTextNode("");e.ownerDocument!==t.document&&"function"==typeof t.wrap&&t.wrap(e)===e&&(t=t.wrap(t)),v=t}function b(t){return g(t)?t:(t.ownerDocument||t).defaultView||v.window}"undefined"!=typeof window&&window&&y(window);var _=function(t){return!!t&&"object"===n(t)},x=function(t){return"function"==typeof t},w={window:function(t){return t===v||g(t)},docFrag:function(t){return _(t)&&11===t.nodeType},object:_,func:x,number:function(t){return"number"==typeof t},bool:function(t){return"boolean"==typeof t},string:function(t){return"string"==typeof t},element:function(t){if(!t||"object"!==n(t))return!1;var e=b(t)||v;return/object|function/.test("undefined"==typeof Element?"undefined":n(Element))?t instanceof Element||t instanceof e.Element:1===t.nodeType&&"string"==typeof t.nodeName},plainObject:function(t){return _(t)&&!!t.constructor&&/function Object\b/.test(t.constructor.toString())},array:function(t){return _(t)&&void 0!==t.length&&x(t.splice)}};function $(t){var e=t.interaction;if("drag"===e.prepared.name){var i=e.prepared.axis;"x"===i?(e.coords.cur.page.y=e.coords.start.page.y,e.coords.cur.client.y=e.coords.start.client.y,e.coords.velocity.client.y=0,e.coords.velocity.page.y=0):"y"===i&&(e.coords.cur.page.x=e.coords.start.page.x,e.coords.cur.client.x=e.coords.start.client.x,e.coords.velocity.client.x=0,e.coords.velocity.page.x=0)}}function k(t){var e=t.iEvent,i=t.interaction;if("drag"===i.prepared.name){var n=i.prepared.axis;if("x"===n||"y"===n){var o="x"===n?"y":"x";e.page[o]=i.coords.start.page[o],e.client[o]=i.coords.start.client[o],e.delta[o]=0}}}var S={id:"actions/drag",install:function(t){var e=t.actions,i=t.Interactable,n=t.defaults;i.prototype.draggable=S.draggable,e.map.drag=S,e.methodDict.drag="draggable",n.actions.drag=S.defaults},listeners:{"interactions:before-action-move":$,"interactions:action-resume":$,"interactions:action-move":k,"auto-start:check":function(t){var e=t.interaction,i=t.interactable,n=t.buttons,o=i.options.drag;if(o&&o.enabled&&(!e.pointerIsDown||!/mouse|pointer/.test(e.pointerType)||0!=(n&i.options.drag.mouseButtons)))return t.action={name:"drag",axis:"start"===o.lockAxis?o.startAxis:o.lockAxis},!1}},draggable:function(t){return w.object(t)?(this.options.drag.enabled=!1!==t.enabled,this.setPerAction("drag",t),this.setOnEvents("drag",t),/^(xy|x|y|start)$/.test(t.lockAxis)&&(this.options.drag.lockAxis=t.lockAxis),/^(xy|x|y)$/.test(t.startAxis)&&(this.options.drag.startAxis=t.startAxis),this):w.bool(t)?(this.options.drag.enabled=t,this):this.options.drag},beforeMove:$,move:k,defaults:{startAxis:"xy",lockAxis:"xy"},getCursor:function(){return"move"},filterEventType:function(t){return 0===t.search("drag")}},E=S,C={init:function(t){var e=t;C.document=e.document,C.DocumentFragment=e.DocumentFragment||P,C.SVGElement=e.SVGElement||P,C.SVGSVGElement=e.SVGSVGElement||P,C.SVGElementInstance=e.SVGElementInstance||P,C.Element=e.Element||P,C.HTMLElement=e.HTMLElement||C.Element,C.Event=e.Event,C.Touch=e.Touch||P,C.PointerEvent=e.PointerEvent||e.MSPointerEvent},document:null,DocumentFragment:null,SVGElement:null,SVGSVGElement:null,SVGElementInstance:null,Element:null,HTMLElement:null,Event:null,Touch:null,PointerEvent:null};function P(){}var T=C,z={init:function(t){var e=T.Element,i=t.navigator||{};z.supportsTouch="ontouchstart"in t||w.func(t.DocumentTouch)&&T.document instanceof t.DocumentTouch,z.supportsPointerEvent=!1!==i.pointerEnabled&&!!T.PointerEvent,z.isIOS=/iP(hone|od|ad)/.test(i.platform),z.isIOS7=/iP(hone|od|ad)/.test(i.platform)&&/OS 7[^\d]/.test(i.appVersion),z.isIe9=/MSIE 9/.test(i.userAgent),z.isOperaMobile="Opera"===i.appName&&z.supportsTouch&&/Presto/.test(i.userAgent),z.prefixedMatchesSelector="matches"in e.prototype?"matches":"webkitMatchesSelector"in e.prototype?"webkitMatchesSelector":"mozMatchesSelector"in e.prototype?"mozMatchesSelector":"oMatchesSelector"in e.prototype?"oMatchesSelector":"msMatchesSelector",z.pEventTypes=z.supportsPointerEvent?T.PointerEvent===t.MSPointerEvent?{up:"MSPointerUp",down:"MSPointerDown",over:"mouseover",out:"mouseout",move:"MSPointerMove",cancel:"MSPointerCancel"}:{up:"pointerup",down:"pointerdown",over:"pointerover",out:"pointerout",move:"pointermove",cancel:"pointercancel"}:null,z.wheelEvent=T.document&&"onmousewheel"in T.document?"mousewheel":"wheel"},supportsTouch:null,supportsPointerEvent:null,isIOS7:null,isIOS:null,isIe9:null,isOperaMobile:null,prefixedMatchesSelector:null,pEventTypes:null,wheelEvent:null},A=z;function O(t,e){if(t.contains)return t.contains(e);for(;e;){if(e===t)return!0;e=e.parentNode}return!1}function M(t,e){for(;w.element(t);){if(D(t,e))return t;t=I(t)}return null}function I(t){var e=t.parentNode;if(w.docFrag(e)){for(;(e=e.host)&&w.docFrag(e););return e}return e}function D(t,e){return v!==m&&(e=e.replace(/\/deep\//g," ")),t[A.prefixedMatchesSelector](e)}var R=function(t){return t.parentNode||t.host};function j(t,e){for(var i,n=[],o=t;(i=R(o))&&o!==e&&i!==o.ownerDocument;)n.unshift(o),o=i;return n}function L(t,e,i){for(;w.element(t);){if(D(t,e))return!0;if((t=I(t))===i)return D(t,e)}return!1}function N(t){return t.correspondingUseElement||t}function F(t){var e=t instanceof T.SVGElement?t.getBoundingClientRect():t.getClientRects()[0];return e&&{left:e.left,right:e.right,top:e.top,bottom:e.bottom,width:e.width||e.right-e.left,height:e.height||e.bottom-e.top}}function B(t){var e,i=F(t);if(!A.isIOS7&&i){var n={x:(e=(e=b(t))||v).scrollX||e.document.documentElement.scrollLeft,y:e.scrollY||e.document.documentElement.scrollTop};i.left+=n.x,i.right+=n.x,i.top+=n.y,i.bottom+=n.y}return i}function U(t){for(var e=[];t;)e.push(t),t=I(t);return e}function V(t){return!!w.string(t)&&(T.document.querySelector(t),!0)}function q(t,e){for(var i in e)t[i]=e[i];return t}function H(t,e,i){return"parent"===t?I(i):"self"===t?e.getRect(i):M(i,t)}function W(t,e,i,n){var o=t;return w.string(o)?o=H(o,e,i):w.func(o)&&(o=o.apply(void 0,n)),w.element(o)&&(o=B(o)),o}function K(t){return t&&{x:"x"in t?t.x:t.left,y:"y"in t?t.y:t.top}}function G(t){return!t||"x"in t&&"y"in t||((t=q({},t)).x=t.left||0,t.y=t.top||0,t.width=t.width||(t.right||0)-t.x,t.height=t.height||(t.bottom||0)-t.y),t}function Y(t,e,i){t.left&&(e.left+=i.x),t.right&&(e.right+=i.x),t.top&&(e.top+=i.y),t.bottom&&(e.bottom+=i.y),e.width=e.right-e.left,e.height=e.bottom-e.top}function X(t,e,i){var n=i&&t.options[i];return K(W(n&&n.origin||t.options.origin,t,e,[t&&e]))||{x:0,y:0}}function J(t,e){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(t){return!0},n=arguments.length>3?arguments[3]:void 0;if(n=n||{},w.string(t)&&-1!==t.search(" ")&&(t=Z(t)),w.array(t))return t.forEach((function(t){return J(t,e,i,n)})),n;if(w.object(t)&&(e=t,t=""),w.func(e)&&i(t))n[t]=n[t]||[],n[t].push(e);else if(w.array(e))for(var o=0,r=e;o<r.length;o++){var s=r[o];J(t,s,i,n)}else if(w.object(e))for(var a in e)J(Z(a).map((function(e){return"".concat(t).concat(e)})),e[a],i,n);return n}function Z(t){return t.trim().split(/ +/)}var Q=function(t,e){return Math.sqrt(t*t+e*e)},tt=["webkit","moz"];function et(t,e){t.__set||(t.__set={});var i=function(i){if(tt.some((function(t){return 0===i.indexOf(t)})))return 1;"function"!=typeof t[i]&&"__set"!==i&&Object.defineProperty(t,i,{get:function(){return i in t.__set?t.__set[i]:t.__set[i]=e[i]},set:function(e){t.__set[i]=e},configurable:!0})};for(var n in e)i(n);return t}function it(t,e){t.page=t.page||{},t.page.x=e.page.x,t.page.y=e.page.y,t.client=t.client||{},t.client.x=e.client.x,t.client.y=e.client.y,t.timeStamp=e.timeStamp}function nt(t){t.page.x=0,t.page.y=0,t.client.x=0,t.client.y=0}function ot(t){return t instanceof T.Event||t instanceof T.Touch}function rt(t,e,i){return t=t||"page",(i=i||{}).x=e[t+"X"],i.y=e[t+"Y"],i}function st(t,e){return e=e||{x:0,y:0},A.isOperaMobile&&ot(t)?(rt("screen",t,e),e.x+=window.scrollX,e.y+=window.scrollY):rt("page",t,e),e}function at(t){return w.number(t.pointerId)?t.pointerId:t.identifier}function ct(t,e,i){var n=e.length>1?dt(e):e[0];st(n,t.page),function(t,e){e=e||{},A.isOperaMobile&&ot(t)?rt("screen",t,e):rt("client",t,e)}(n,t.client),t.timeStamp=i}function lt(t){var e=[];return w.array(t)?(e[0]=t[0],e[1]=t[1]):"touchend"===t.type?1===t.touches.length?(e[0]=t.touches[0],e[1]=t.changedTouches[0]):0===t.touches.length&&(e[0]=t.changedTouches[0],e[1]=t.changedTouches[1]):(e[0]=t.touches[0],e[1]=t.touches[1]),e}function dt(t){for(var e={pageX:0,pageY:0,clientX:0,clientY:0,screenX:0,screenY:0},i=0;i<t.length;i++){var n=t[i];for(var o in e)e[o]+=n[o]}for(var r in e)e[r]/=t.length;return e}function ht(t){if(!t.length)return null;var e=lt(t),i=Math.min(e[0].pageX,e[1].pageX),n=Math.min(e[0].pageY,e[1].pageY),o=Math.max(e[0].pageX,e[1].pageX),r=Math.max(e[0].pageY,e[1].pageY);return{x:i,y:n,left:i,top:n,right:o,bottom:r,width:o-i,height:r-n}}function pt(t,e){var i=e+"X",n=e+"Y",o=lt(t),r=o[0][i]-o[1][i],s=o[0][n]-o[1][n];return Q(r,s)}function ut(t,e){var i=e+"X",n=e+"Y",o=lt(t),r=o[1][i]-o[0][i],s=o[1][n]-o[0][n];return 180*Math.atan2(s,r)/Math.PI}function ft(t){return w.string(t.pointerType)?t.pointerType:w.number(t.pointerType)?[void 0,void 0,"touch","pen","mouse"][t.pointerType]:/touch/.test(t.type||"")||t instanceof T.Touch?"touch":"mouse"}function gt(t){var e=w.func(t.composedPath)?t.composedPath():t.path;return[N(e?e[0]:t.target),N(t.currentTarget)]}var mt=function(){function t(e){o(this,t),this.immediatePropagationStopped=!1,this.propagationStopped=!1,this._interaction=e}return s(t,[{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}]),t}();Object.defineProperty(mt.prototype,"interaction",{get:function(){return this._interaction._proxy},set:function(){}});var vt=function(t,e){for(var i=0;i<e.length;i++){var n=e[i];t.push(n)}return t},yt=function(t){return vt([],t)},bt=function(t,e){for(var i=0;i<t.length;i++)if(e(t[i],i,t))return i;return-1},_t=function(t,e){return t[bt(t,e)]},xt=function(t){c(i,t);var e=p(i);function i(t,n,r){var s;o(this,i),(s=e.call(this,n._interaction)).dropzone=void 0,s.dragEvent=void 0,s.relatedTarget=void 0,s.draggable=void 0,s.propagationStopped=!1,s.immediatePropagationStopped=!1;var a="dragleave"===r?t.prev:t.cur,c=a.element,l=a.dropzone;return s.type=r,s.target=c,s.currentTarget=c,s.dropzone=l,s.dragEvent=n,s.relatedTarget=n.target,s.draggable=n.interactable,s.timeStamp=n.timeStamp,s}return s(i,[{key:"reject",value:function(){var t=this,e=this._interaction.dropState;if("dropactivate"===this.type||this.dropzone&&e.cur.dropzone===this.dropzone&&e.cur.element===this.target)if(e.prev.dropzone=this.dropzone,e.prev.element=this.target,e.rejected=!0,e.events.enter=null,this.stopImmediatePropagation(),"dropactivate"===this.type){var n=e.activeDrops,o=bt(n,(function(e){var i=e.dropzone,n=e.element;return i===t.dropzone&&n===t.target}));e.activeDrops.splice(o,1);var r=new i(e,this.dragEvent,"dropdeactivate");r.dropzone=this.dropzone,r.target=this.target,this.dropzone.fire(r)}else this.dropzone.fire(new i(e,this.dragEvent,"dragleave"))}},{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}]),i}(mt);function wt(t,e){for(var i=0,n=t.slice();i<n.length;i++){var o=n[i],r=o.dropzone,s=o.element;e.dropzone=r,e.target=s,r.fire(e),e.propagationStopped=e.immediatePropagationStopped=!1}}function $t(t,e){for(var i=function(t,e){for(var i=[],n=0,o=t.interactables.list;n<o.length;n++){var r=o[n];if(r.options.drop.enabled){var s=r.options.drop.accept;if(!(w.element(s)&&s!==e||w.string(s)&&!D(e,s)||w.func(s)&&!s({dropzone:r,draggableElement:e})))for(var a=0,c=r.getAllElements();a<c.length;a++){var l=c[a];l!==e&&i.push({dropzone:r,element:l,rect:r.getRect(l)})}}}return i}(t,e),n=0;n<i.length;n++){var o=i[n];o.rect=o.dropzone.getRect(o.element)}return i}function kt(t,e,i){for(var n=t.dropState,o=t.interactable,r=t.element,s=[],a=0,c=n.activeDrops;a<c.length;a++){var l=c[a],d=l.dropzone,h=l.element,p=l.rect,u=d.dropCheck(e,i,o,r,h,p);s.push(u?h:null)}var f=function(t){for(var e,i,n,o=[],r=0;r<t.length;r++){var s=t[r],a=t[e];if(s&&r!==e)if(a){var c=R(s),l=R(a);if(c!==s.ownerDocument)if(l!==s.ownerDocument)if(c!==l){o=o.length?o:j(a);var d=void 0;if(a instanceof T.HTMLElement&&s instanceof T.SVGElement&&!(s instanceof T.SVGSVGElement)){if(s===l)continue;d=s.ownerSVGElement}else d=s;for(var h=j(d,a.ownerDocument),p=0;h[p]&&h[p]===o[p];)p++;var u=[h[p-1],h[p],o[p]];if(u[0])for(var f=u[0].lastChild;f;){if(f===u[1]){e=r,o=h;break}if(f===u[2])break;f=f.previousSibling}}else n=a,(parseInt(b(i=s).getComputedStyle(i).zIndex,10)||0)>=(parseInt(b(n).getComputedStyle(n).zIndex,10)||0)&&(e=r);else e=r}else e=r}return e}(s);return n.activeDrops[f]||null}function St(t,e,i){var n=t.dropState,o={enter:null,leave:null,activate:null,deactivate:null,move:null,drop:null};return"dragstart"===i.type&&(o.activate=new xt(n,i,"dropactivate"),o.activate.target=null,o.activate.dropzone=null),"dragend"===i.type&&(o.deactivate=new xt(n,i,"dropdeactivate"),o.deactivate.target=null,o.deactivate.dropzone=null),n.rejected||(n.cur.element!==n.prev.element&&(n.prev.dropzone&&(o.leave=new xt(n,i,"dragleave"),i.dragLeave=o.leave.target=n.prev.element,i.prevDropzone=o.leave.dropzone=n.prev.dropzone),n.cur.dropzone&&(o.enter=new xt(n,i,"dragenter"),i.dragEnter=n.cur.element,i.dropzone=n.cur.dropzone)),"dragend"===i.type&&n.cur.dropzone&&(o.drop=new xt(n,i,"drop"),i.dropzone=n.cur.dropzone,i.relatedTarget=n.cur.element),"dragmove"===i.type&&n.cur.dropzone&&(o.move=new xt(n,i,"dropmove"),i.dropzone=n.cur.dropzone)),o}function Et(t,e){var i=t.dropState,n=i.activeDrops,o=i.cur,r=i.prev;e.leave&&r.dropzone.fire(e.leave),e.enter&&o.dropzone.fire(e.enter),e.move&&o.dropzone.fire(e.move),e.drop&&o.dropzone.fire(e.drop),e.deactivate&&wt(n,e.deactivate),i.prev.dropzone=o.dropzone,i.prev.element=o.element}function Ct(t,e){var i=t.interaction,n=t.iEvent,o=t.event;if("dragmove"===n.type||"dragend"===n.type){var r=i.dropState;e.dynamicDrop&&(r.activeDrops=$t(e,i.element));var s=n,a=kt(i,s,o);r.rejected=r.rejected&&!!a&&a.dropzone===r.cur.dropzone&&a.element===r.cur.element,r.cur.dropzone=a&&a.dropzone,r.cur.element=a&&a.element,r.events=St(i,0,s)}}var Pt={id:"actions/drop",install:function(t){var e=t.actions,i=t.interactStatic,n=t.Interactable,o=t.defaults;t.usePlugin(E),n.prototype.dropzone=function(t){return function(t,e){if(w.object(e)){if(t.options.drop.enabled=!1!==e.enabled,e.listeners){var i=J(e.listeners),n=Object.keys(i).reduce((function(t,e){return t[/^(enter|leave)/.test(e)?"drag".concat(e):/^(activate|deactivate|move)/.test(e)?"drop".concat(e):e]=i[e],t}),{}),o=t.options.drop.listeners;o&&t.off(o),t.on(n),t.options.drop.listeners=n}return w.func(e.ondrop)&&t.on("drop",e.ondrop),w.func(e.ondropactivate)&&t.on("dropactivate",e.ondropactivate),w.func(e.ondropdeactivate)&&t.on("dropdeactivate",e.ondropdeactivate),w.func(e.ondragenter)&&t.on("dragenter",e.ondragenter),w.func(e.ondragleave)&&t.on("dragleave",e.ondragleave),w.func(e.ondropmove)&&t.on("dropmove",e.ondropmove),/^(pointer|center)$/.test(e.overlap)?t.options.drop.overlap=e.overlap:w.number(e.overlap)&&(t.options.drop.overlap=Math.max(Math.min(1,e.overlap),0)),"accept"in e&&(t.options.drop.accept=e.accept),"checker"in e&&(t.options.drop.checker=e.checker),t}return w.bool(e)?(t.options.drop.enabled=e,t):t.options.drop}(this,t)},n.prototype.dropCheck=function(t,e,i,n,o,r){return function(t,e,i,n,o,r,s){var a=!1;if(!(s=s||t.getRect(r)))return!!t.options.drop.checker&&t.options.drop.checker(e,i,a,t,r,n,o);var c=t.options.drop.overlap;if("pointer"===c){var l=X(n,o,"drag"),d=st(e);d.x+=l.x,d.y+=l.y;var h=d.x>s.left&&d.x<s.right,p=d.y>s.top&&d.y<s.bottom;a=h&&p}var u=n.getRect(o);if(u&&"center"===c){var f=u.left+u.width/2,g=u.top+u.height/2;a=f>=s.left&&f<=s.right&&g>=s.top&&g<=s.bottom}return u&&w.number(c)&&(a=Math.max(0,Math.min(s.right,u.right)-Math.max(s.left,u.left))*Math.max(0,Math.min(s.bottom,u.bottom)-Math.max(s.top,u.top))/(u.width*u.height)>=c),t.options.drop.checker&&(a=t.options.drop.checker(e,i,a,t,r,n,o)),a}(this,t,e,i,n,o,r)},i.dynamicDrop=function(e){return w.bool(e)?(t.dynamicDrop=e,i):t.dynamicDrop},q(e.phaselessTypes,{dragenter:!0,dragleave:!0,dropactivate:!0,dropdeactivate:!0,dropmove:!0,drop:!0}),e.methodDict.drop="dropzone",t.dynamicDrop=!1,o.actions.drop=Pt.defaults},listeners:{"interactions:before-action-start":function(t){var e=t.interaction;"drag"===e.prepared.name&&(e.dropState={cur:{dropzone:null,element:null},prev:{dropzone:null,element:null},rejected:null,events:null,activeDrops:[]})},"interactions:after-action-start":function(t,e){var i=t.interaction,n=(t.event,t.iEvent);if("drag"===i.prepared.name){var o=i.dropState;o.activeDrops=[],o.events={},o.activeDrops=$t(e,i.element),o.events=St(i,0,n),o.events.activate&&(wt(o.activeDrops,o.events.activate),e.fire("actions/drop:start",{interaction:i,dragEvent:n}))}},"interactions:action-move":Ct,"interactions:after-action-move":function(t,e){var i=t.interaction,n=t.iEvent;if("drag"===i.prepared.name){var o=i.dropState;Et(i,o.events),e.fire("actions/drop:move",{interaction:i,dragEvent:n}),o.events={}}},"interactions:action-end":function(t,e){if("drag"===t.interaction.prepared.name){var i=t.interaction,n=t.iEvent;Ct(t,e),Et(i,i.dropState.events),e.fire("actions/drop:end",{interaction:i,dragEvent:n})}},"interactions:stop":function(t){var e=t.interaction;if("drag"===e.prepared.name){var i=e.dropState;i&&(i.activeDrops=null,i.events=null,i.cur.dropzone=null,i.cur.element=null,i.prev.dropzone=null,i.prev.element=null,i.rejected=!1)}}},getActiveDrops:$t,getDrop:kt,getDropEvents:St,fireDropEvents:Et,filterEventType:function(t){return 0===t.search("drag")||0===t.search("drop")},defaults:{enabled:!1,accept:null,overlap:"pointer"}},Tt=Pt;function zt(t){var e=t.interaction,i=t.iEvent,n=t.phase;if("gesture"===e.prepared.name){var o=e.pointers.map((function(t){return t.pointer})),r="start"===n,s="end"===n,a=e.interactable.options.deltaSource;if(i.touches=[o[0],o[1]],r)i.distance=pt(o,a),i.box=ht(o),i.scale=1,i.ds=0,i.angle=ut(o,a),i.da=0,e.gesture.startDistance=i.distance,e.gesture.startAngle=i.angle;else if(s||e.pointers.length<2){var c=e.prevEvent;i.distance=c.distance,i.box=c.box,i.scale=c.scale,i.ds=0,i.angle=c.angle,i.da=0}else i.distance=pt(o,a),i.box=ht(o),i.scale=i.distance/e.gesture.startDistance,i.angle=ut(o,a),i.ds=i.scale-e.gesture.scale,i.da=i.angle-e.gesture.angle;e.gesture.distance=i.distance,e.gesture.angle=i.angle,w.number(i.scale)&&i.scale!==1/0&&!isNaN(i.scale)&&(e.gesture.scale=i.scale)}}var At={id:"actions/gesture",before:["actions/drag","actions/resize"],install:function(t){var e=t.actions,i=t.Interactable,n=t.defaults;i.prototype.gesturable=function(t){return w.object(t)?(this.options.gesture.enabled=!1!==t.enabled,this.setPerAction("gesture",t),this.setOnEvents("gesture",t),this):w.bool(t)?(this.options.gesture.enabled=t,this):this.options.gesture},e.map.gesture=At,e.methodDict.gesture="gesturable",n.actions.gesture=At.defaults},listeners:{"interactions:action-start":zt,"interactions:action-move":zt,"interactions:action-end":zt,"interactions:new":function(t){t.interaction.gesture={angle:0,distance:0,scale:1,startAngle:0,startDistance:0}},"auto-start:check":function(t){if(!(t.interaction.pointers.length<2)){var e=t.interactable.options.gesture;if(e&&e.enabled)return t.action={name:"gesture"},!1}}},defaults:{},getCursor:function(){return""},filterEventType:function(t){return 0===t.search("gesture")}},Ot=At;function Mt(t,e,i,n,o,r,s){if(!e)return!1;if(!0===e){var a=w.number(r.width)?r.width:r.right-r.left,c=w.number(r.height)?r.height:r.bottom-r.top;if(s=Math.min(s,Math.abs(("left"===t||"right"===t?a:c)/2)),a<0&&("left"===t?t="right":"right"===t&&(t="left")),c<0&&("top"===t?t="bottom":"bottom"===t&&(t="top")),"left"===t){var l=a>=0?r.left:r.right;return i.x<l+s}if("top"===t){var d=c>=0?r.top:r.bottom;return i.y<d+s}if("right"===t)return i.x>(a>=0?r.right:r.left)-s;if("bottom"===t)return i.y>(c>=0?r.bottom:r.top)-s}return!!w.element(n)&&(w.element(e)?e===n:L(n,e,o))}function It(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.resizeAxes){var n=e;i.interactable.options.resize.square?("y"===i.resizeAxes?n.delta.x=n.delta.y:n.delta.y=n.delta.x,n.axes="xy"):(n.axes=i.resizeAxes,"x"===i.resizeAxes?n.delta.y=0:"y"===i.resizeAxes&&(n.delta.x=0))}}var Dt,Rt,jt={id:"actions/resize",before:["actions/drag"],install:function(t){var e=t.actions,i=t.browser,n=t.Interactable,o=t.defaults;jt.cursors=function(t){return t.isIe9?{x:"e-resize",y:"s-resize",xy:"se-resize",top:"n-resize",left:"w-resize",bottom:"s-resize",right:"e-resize",topleft:"se-resize",bottomright:"se-resize",topright:"ne-resize",bottomleft:"ne-resize"}:{x:"ew-resize",y:"ns-resize",xy:"nwse-resize",top:"ns-resize",left:"ew-resize",bottom:"ns-resize",right:"ew-resize",topleft:"nwse-resize",bottomright:"nwse-resize",topright:"nesw-resize",bottomleft:"nesw-resize"}}(i),jt.defaultMargin=i.supportsTouch||i.supportsPointerEvent?20:10,n.prototype.resizable=function(e){return function(t,e,i){return w.object(e)?(t.options.resize.enabled=!1!==e.enabled,t.setPerAction("resize",e),t.setOnEvents("resize",e),w.string(e.axis)&&/^x$|^y$|^xy$/.test(e.axis)?t.options.resize.axis=e.axis:null===e.axis&&(t.options.resize.axis=i.defaults.actions.resize.axis),w.bool(e.preserveAspectRatio)?t.options.resize.preserveAspectRatio=e.preserveAspectRatio:w.bool(e.square)&&(t.options.resize.square=e.square),t):w.bool(e)?(t.options.resize.enabled=e,t):t.options.resize}(this,e,t)},e.map.resize=jt,e.methodDict.resize="resizable",o.actions.resize=jt.defaults},listeners:{"interactions:new":function(t){t.interaction.resizeAxes="xy"},"interactions:action-start":function(t){!function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e,o=i.rect;i._rects={start:q({},o),corrected:q({},o),previous:q({},o),delta:{left:0,right:0,width:0,top:0,bottom:0,height:0}},n.edges=i.prepared.edges,n.rect=i._rects.corrected,n.deltaRect=i._rects.delta}}(t),It(t)},"interactions:action-move":function(t){!function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e,o=i.interactable.options.resize.invert,r="reposition"===o||"negate"===o,s=i.rect,a=i._rects,c=a.start,l=a.corrected,d=a.delta,h=a.previous;if(q(h,l),r){if(q(l,s),"reposition"===o){if(l.top>l.bottom){var p=l.top;l.top=l.bottom,l.bottom=p}if(l.left>l.right){var u=l.left;l.left=l.right,l.right=u}}}else l.top=Math.min(s.top,c.bottom),l.bottom=Math.max(s.bottom,c.top),l.left=Math.min(s.left,c.right),l.right=Math.max(s.right,c.left);for(var f in l.width=l.right-l.left,l.height=l.bottom-l.top,l)d[f]=l[f]-h[f];n.edges=i.prepared.edges,n.rect=l,n.deltaRect=d}}(t),It(t)},"interactions:action-end":function(t){var e=t.iEvent,i=t.interaction;if("resize"===i.prepared.name&&i.prepared.edges){var n=e;n.edges=i.prepared.edges,n.rect=i._rects.corrected,n.deltaRect=i._rects.delta}},"auto-start:check":function(t){var e=t.interaction,i=t.interactable,n=t.element,o=t.rect,r=t.buttons;if(o){var s=q({},e.coords.cur.page),a=i.options.resize;if(a&&a.enabled&&(!e.pointerIsDown||!/mouse|pointer/.test(e.pointerType)||0!=(r&a.mouseButtons))){if(w.object(a.edges)){var c={left:!1,right:!1,top:!1,bottom:!1};for(var l in c)c[l]=Mt(l,a.edges[l],s,e._latestPointer.eventTarget,n,o,a.margin||jt.defaultMargin);c.left=c.left&&!c.right,c.top=c.top&&!c.bottom,(c.left||c.right||c.top||c.bottom)&&(t.action={name:"resize",edges:c})}else{var d="y"!==a.axis&&s.x>o.right-jt.defaultMargin,h="x"!==a.axis&&s.y>o.bottom-jt.defaultMargin;(d||h)&&(t.action={name:"resize",axes:(d?"x":"")+(h?"y":"")})}return!t.action&&void 0}}}},defaults:{square:!1,preserveAspectRatio:!1,axis:"xy",margin:NaN,edges:null,invert:"none"},cursors:null,getCursor:function(t){var e=t.edges,i=t.axis,n=t.name,o=jt.cursors,r=null;if(i)r=o[n+i];else if(e){for(var s="",a=0,c=["top","bottom","left","right"];a<c.length;a++){var l=c[a];e[l]&&(s+=l)}r=o[s]}return r},filterEventType:function(t){return 0===t.search("resize")},defaultMargin:null},Lt=jt,Nt={id:"actions",install:function(t){t.usePlugin(Ot),t.usePlugin(Lt),t.usePlugin(E),t.usePlugin(Tt)}},Ft=0,Bt={request:function(t){return Dt(t)},cancel:function(t){return Rt(t)},init:function(t){if(Dt=t.requestAnimationFrame,Rt=t.cancelAnimationFrame,!Dt)for(var e=["ms","moz","webkit","o"],i=0;i<e.length;i++){var n=e[i];Dt=t["".concat(n,"RequestAnimationFrame")],Rt=t["".concat(n,"CancelAnimationFrame")]||t["".concat(n,"CancelRequestAnimationFrame")]}Dt=Dt&&Dt.bind(t),Rt=Rt&&Rt.bind(t),Dt||(Dt=function(e){var i=Date.now(),n=Math.max(0,16-(i-Ft)),o=t.setTimeout((function(){e(i+n)}),n);return Ft=i+n,o},Rt=function(t){return clearTimeout(t)})}},Ut={defaults:{enabled:!1,margin:60,container:null,speed:300},now:Date.now,interaction:null,i:0,x:0,y:0,isScrolling:!1,prevTime:0,margin:0,speed:0,start:function(t){Ut.isScrolling=!0,Bt.cancel(Ut.i),t.autoScroll=Ut,Ut.interaction=t,Ut.prevTime=Ut.now(),Ut.i=Bt.request(Ut.scroll)},stop:function(){Ut.isScrolling=!1,Ut.interaction&&(Ut.interaction.autoScroll=null),Bt.cancel(Ut.i)},scroll:function(){var t=Ut.interaction,e=t.interactable,i=t.element,n=t.prepared.name,o=e.options[n].autoScroll,r=Vt(o.container,e,i),s=Ut.now(),a=(s-Ut.prevTime)/1e3,c=o.speed*a;if(c>=1){var l={x:Ut.x*c,y:Ut.y*c};if(l.x||l.y){var d=qt(r);w.window(r)?r.scrollBy(l.x,l.y):r&&(r.scrollLeft+=l.x,r.scrollTop+=l.y);var h=qt(r),p={x:h.x-d.x,y:h.y-d.y};(p.x||p.y)&&e.fire({type:"autoscroll",target:i,interactable:e,delta:p,interaction:t,container:r})}Ut.prevTime=s}Ut.isScrolling&&(Bt.cancel(Ut.i),Ut.i=Bt.request(Ut.scroll))},check:function(t,e){var i;return null==(i=t.options[e].autoScroll)?void 0:i.enabled},onInteractionMove:function(t){var e=t.interaction,i=t.pointer;if(e.interacting()&&Ut.check(e.interactable,e.prepared.name))if(e.simulation)Ut.x=Ut.y=0;else{var n,o,r,s,a=e.interactable,c=e.element,l=e.prepared.name,d=a.options[l].autoScroll,h=Vt(d.container,a,c);if(w.window(h))s=i.clientX<Ut.margin,n=i.clientY<Ut.margin,o=i.clientX>h.innerWidth-Ut.margin,r=i.clientY>h.innerHeight-Ut.margin;else{var p=F(h);s=i.clientX<p.left+Ut.margin,n=i.clientY<p.top+Ut.margin,o=i.clientX>p.right-Ut.margin,r=i.clientY>p.bottom-Ut.margin}Ut.x=o?1:s?-1:0,Ut.y=r?1:n?-1:0,Ut.isScrolling||(Ut.margin=d.margin,Ut.speed=d.speed,Ut.start(e))}}};function Vt(t,e,i){return(w.string(t)?H(t,e,i):t)||b(i)}function qt(t){return w.window(t)&&(t=window.document.body),{x:t.scrollLeft,y:t.scrollTop}}var Ht={id:"auto-scroll",install:function(t){var e=t.defaults,i=t.actions;t.autoScroll=Ut,Ut.now=function(){return t.now()},i.phaselessTypes.autoscroll=!0,e.perAction.autoScroll=Ut.defaults},listeners:{"interactions:new":function(t){t.interaction.autoScroll=null},"interactions:destroy":function(t){t.interaction.autoScroll=null,Ut.stop(),Ut.interaction&&(Ut.interaction=null)},"interactions:stop":Ut.stop,"interactions:action-move":function(t){return Ut.onInteractionMove(t)}}},Wt=Ht;function Kt(t,e){var i=!1;return function(){return i||(v.console.warn(e),i=!0),t.apply(this,arguments)}}function Gt(t,e){return t.name=e.name,t.axis=e.axis,t.edges=e.edges,t}function Yt(t){return w.bool(t)?(this.options.styleCursor=t,this):null===t?(delete this.options.styleCursor,this):this.options.styleCursor}function Xt(t){return w.func(t)?(this.options.actionChecker=t,this):null===t?(delete this.options.actionChecker,this):this.options.actionChecker}var Jt={id:"auto-start/interactableMethods",install:function(t){var e=t.Interactable;e.prototype.getAction=function(e,i,n,o){var r=function(t,e,i,n,o){var r=t.getRect(n),s={action:null,interactable:t,interaction:i,element:n,rect:r,buttons:e.buttons||{0:1,1:4,3:8,4:16}[e.button]};return o.fire("auto-start:check",s),s.action}(this,i,n,o,t);return this.options.actionChecker?this.options.actionChecker(e,i,r,this,o,n):r},e.prototype.ignoreFrom=Kt((function(t){return this._backCompatOption("ignoreFrom",t)}),"Interactable.ignoreFrom() has been deprecated. Use Interactble.draggable({ignoreFrom: newValue})."),e.prototype.allowFrom=Kt((function(t){return this._backCompatOption("allowFrom",t)}),"Interactable.allowFrom() has been deprecated. Use Interactble.draggable({allowFrom: newValue})."),e.prototype.actionChecker=Xt,e.prototype.styleCursor=Yt}};function Zt(t,e,i,n,o){return e.testIgnoreAllow(e.options[t.name],i,n)&&e.options[t.name].enabled&&ie(e,i,t,o)?t:null}function Qt(t,e,i,n,o,r,s){for(var a=0,c=n.length;a<c;a++){var l=n[a],d=o[a],h=l.getAction(e,i,t,d);if(h){var p=Zt(h,l,d,r,s);if(p)return{action:p,interactable:l,element:d}}}return{action:null,interactable:null,element:null}}function te(t,e,i,n,o){var r=[],s=[],a=n;function c(t){r.push(t),s.push(a)}for(;w.element(a);){r=[],s=[],o.interactables.forEachMatch(a,c);var l=Qt(t,e,i,r,s,n,o);if(l.action&&!l.interactable.options[l.action.name].manualStart)return l;a=I(a)}return{action:null,interactable:null,element:null}}function ee(t,e,i){var n=e.action,o=e.interactable,r=e.element;n=n||{name:null},t.interactable=o,t.element=r,Gt(t.prepared,n),t.rect=o&&n.name?o.getRect(r):null,re(t,i),i.fire("autoStart:prepared",{interaction:t})}function ie(t,e,i,n){var o=t.options,r=o[i.name].max,s=o[i.name].maxPerElement,a=n.autoStart.maxInteractions,c=0,l=0,d=0;if(!(r&&s&&a))return!1;for(var h=0,p=n.interactions.list;h<p.length;h++){var u=p[h],f=u.prepared.name;if(u.interacting()){if(++c>=a)return!1;if(u.interactable===t){if((l+=f===i.name?1:0)>=r)return!1;if(u.element===e&&(d++,f===i.name&&d>=s))return!1}}}return a>0}function ne(t,e){return w.number(t)?(e.autoStart.maxInteractions=t,this):e.autoStart.maxInteractions}function oe(t,e,i){var n=i.autoStart.cursorElement;n&&n!==t&&(n.style.cursor=""),t.ownerDocument.documentElement.style.cursor=e,t.style.cursor=e,i.autoStart.cursorElement=e?t:null}function re(t,e){var i=t.interactable,n=t.element,o=t.prepared;if("mouse"===t.pointerType&&i&&i.options.styleCursor){var r="";if(o.name){var s=i.options[o.name].cursorChecker;r=w.func(s)?s(o,i,n,t._interacting):e.actions.map[o.name].getCursor(o)}oe(t.element,r||"",e)}else e.autoStart.cursorElement&&oe(e.autoStart.cursorElement,"",e)}var se={id:"auto-start/base",before:["actions"],install:function(t){var e=t.interactStatic,i=t.defaults;t.usePlugin(Jt),i.base.actionChecker=null,i.base.styleCursor=!0,q(i.perAction,{manualStart:!1,max:1/0,maxPerElement:1,allowFrom:null,ignoreFrom:null,mouseButtons:1}),e.maxInteractions=function(e){return ne(e,t)},t.autoStart={maxInteractions:1/0,withinInteractionLimit:ie,cursorElement:null}},listeners:{"interactions:down":function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;i.interacting()||ee(i,te(i,n,o,r,e),e)},"interactions:move":function(t,e){!function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;"mouse"!==i.pointerType||i.pointerIsDown||i.interacting()||ee(i,te(i,n,o,r,e),e)}(t,e),function(t,e){var i=t.interaction;if(i.pointerIsDown&&!i.interacting()&&i.pointerWasMoved&&i.prepared.name){e.fire("autoStart:before-start",t);var n=i.interactable,o=i.prepared.name;o&&n&&(n.options[o].manualStart||!ie(n,i.element,i.prepared,e)?i.stop():(i.start(i.prepared,n,i.element),re(i,e)))}}(t,e)},"interactions:stop":function(t,e){var i=t.interaction,n=i.interactable;n&&n.options.styleCursor&&oe(i.element,"",e)}},maxInteractions:ne,withinInteractionLimit:ie,validateAction:Zt},ae=se,ce={id:"auto-start/dragAxis",listeners:{"autoStart:before-start":function(t,e){var i=t.interaction,n=t.eventTarget,o=t.dx,r=t.dy;if("drag"===i.prepared.name){var s=Math.abs(o),a=Math.abs(r),c=i.interactable.options.drag,l=c.startAxis,d=s>a?"x":s<a?"y":"xy";if(i.prepared.axis="start"===c.lockAxis?d[0]:c.lockAxis,"xy"!==d&&"xy"!==l&&l!==d){i.prepared.name=null;for(var h=n,p=function(t){if(t!==i.interactable){var o=i.interactable.options.drag;if(!o.manualStart&&t.testIgnoreAllow(o,h,n)){var r=t.getAction(i.downPointer,i.downEvent,i,h);if(r&&"drag"===r.name&&function(t,e){if(!e)return!1;var i=e.options.drag.startAxis;return"xy"===t||"xy"===i||i===t}(d,t)&&ae.validateAction(r,t,h,n,e))return t}}};w.element(h);){var u=e.interactables.forEachMatch(h,p);if(u){i.prepared.name="drag",i.interactable=u,i.element=h;break}h=I(h)}}}}}};function le(t){var e=t.prepared&&t.prepared.name;if(!e)return null;var i=t.interactable.options;return i[e].hold||i[e].delay}var de={id:"auto-start/hold",install:function(t){var e=t.defaults;t.usePlugin(ae),e.perAction.hold=0,e.perAction.delay=0},listeners:{"interactions:new":function(t){t.interaction.autoStartHoldTimer=null},"autoStart:prepared":function(t){var e=t.interaction,i=le(e);i>0&&(e.autoStartHoldTimer=setTimeout((function(){e.start(e.prepared,e.interactable,e.element)}),i))},"interactions:move":function(t){var e=t.interaction,i=t.duplicate;e.autoStartHoldTimer&&e.pointerWasMoved&&!i&&(clearTimeout(e.autoStartHoldTimer),e.autoStartHoldTimer=null)},"autoStart:before-start":function(t){var e=t.interaction;le(e)>0&&(e.prepared.name=null)}},getHoldDuration:le},he=de,pe={id:"auto-start",install:function(t){t.usePlugin(ae),t.usePlugin(he),t.usePlugin(ce)}},ue=function(t){return/^(always|never|auto)$/.test(t)?(this.options.preventDefault=t,this):w.bool(t)?(this.options.preventDefault=t?"always":"never",this):this.options.preventDefault};function fe(t){var e=t.interaction,i=t.event;e.interactable&&e.interactable.checkAndPreventDefault(i)}var ge={id:"core/interactablePreventDefault",install:function(t){var e=t.Interactable;e.prototype.preventDefault=ue,e.prototype.checkAndPreventDefault=function(e){return function(t,e,i){var n=t.options.preventDefault;if("never"!==n)if("always"!==n){if(e.events.supportsPassive&&/^touch(start|move)$/.test(i.type)){var o=b(i.target).document,r=e.getDocOptions(o);if(!r||!r.events||!1!==r.events.passive)return}/^(mouse|pointer|touch)*(down|start)/i.test(i.type)||w.element(i.target)&&D(i.target,"input,select,textarea,[contenteditable=true],[contenteditable=true] *")||i.preventDefault()}else i.preventDefault()}(this,t,e)},t.interactions.docEvents.push({type:"dragstart",listener:function(e){for(var i=0,n=t.interactions.list;i<n.length;i++){var o=n[i];if(o.element&&(o.element===e.target||O(o.element,e.target)))return void o.interactable.checkAndPreventDefault(e)}}})},listeners:["down","move","up","cancel"].reduce((function(t,e){return t["interactions:".concat(e)]=fe,t}),{})};function me(t,e){if(e.phaselessTypes[t])return!0;for(var i in e.map)if(0===t.indexOf(i)&&t.substr(i.length)in e.phases)return!0;return!1}function ve(t){var e={};for(var i in t){var n=t[i];w.plainObject(n)?e[i]=ve(n):w.array(n)?e[i]=yt(n):e[i]=n}return e}var ye=function(){function t(e){o(this,t),this.states=[],this.startOffset={left:0,right:0,top:0,bottom:0},this.startDelta=void 0,this.result=void 0,this.endResult=void 0,this.startEdges=void 0,this.edges=void 0,this.interaction=void 0,this.interaction=e,this.result=be(),this.edges={left:!1,right:!1,top:!1,bottom:!1}}return s(t,[{key:"start",value:function(t,e){var i,n,o=t.phase,r=this.interaction,s=function(t){var e=t.interactable.options[t.prepared.name],i=e.modifiers;return i&&i.length?i:["snap","snapSize","snapEdges","restrict","restrictEdges","restrictSize"].map((function(t){var i=e[t];return i&&i.enabled&&{options:i,methods:i._methods}})).filter((function(t){return!!t}))}(r);this.prepareStates(s),this.startEdges=q({},r.edges),this.edges=q({},this.startEdges),this.startOffset=(n=e,(i=r.rect)?{left:n.x-i.left,top:n.y-i.top,right:i.right-n.x,bottom:i.bottom-n.y}:{left:0,top:0,right:0,bottom:0}),this.startDelta={x:0,y:0};var a=this.fillArg({phase:o,pageCoords:e,preEnd:!1});return this.result=be(),this.startAll(a),this.result=this.setAll(a)}},{key:"fillArg",value:function(t){var e=this.interaction;return t.interaction=e,t.interactable=e.interactable,t.element=e.element,t.rect||(t.rect=e.rect),t.edges||(t.edges=this.startEdges),t.startOffset=this.startOffset,t}},{key:"startAll",value:function(t){for(var e=0,i=this.states;e<i.length;e++){var n=i[e];n.methods.start&&(t.state=n,n.methods.start(t))}}},{key:"setAll",value:function(t){var e=t.phase,i=t.preEnd,n=t.skipModifiers,o=t.rect,r=t.edges;t.coords=q({},t.pageCoords),t.rect=q({},o),t.edges=q({},r);for(var s=n?this.states.slice(n):this.states,a=be(t.coords,t.rect),c=0;c<s.length;c++){var l,d=s[c],h=d.options,p=q({},t.coords),u=null;null!=(l=d.methods)&&l.set&&this.shouldDo(h,i,e)&&(t.state=d,u=d.methods.set(t),Y(t.edges,t.rect,{x:t.coords.x-p.x,y:t.coords.y-p.y})),a.eventProps.push(u)}q(this.edges,t.edges),a.delta.x=t.coords.x-t.pageCoords.x,a.delta.y=t.coords.y-t.pageCoords.y,a.rectDelta.left=t.rect.left-o.left,a.rectDelta.right=t.rect.right-o.right,a.rectDelta.top=t.rect.top-o.top,a.rectDelta.bottom=t.rect.bottom-o.bottom;var f=this.result.coords,g=this.result.rect;if(f&&g){var m=a.rect.left!==g.left||a.rect.right!==g.right||a.rect.top!==g.top||a.rect.bottom!==g.bottom;a.changed=m||f.x!==a.coords.x||f.y!==a.coords.y}return a}},{key:"applyToInteraction",value:function(t){var e=this.interaction,i=t.phase,n=e.coords.cur,o=e.coords.start,r=this.result,s=this.startDelta,a=r.delta;"start"===i&&q(this.startDelta,r.delta);for(var c=0,l=[[o,s],[n,a]];c<l.length;c++){var d=l[c],h=d[0],p=d[1];h.page.x+=p.x,h.page.y+=p.y,h.client.x+=p.x,h.client.y+=p.y}var u=this.result.rectDelta,f=t.rect||e.rect;f.left+=u.left,f.right+=u.right,f.top+=u.top,f.bottom+=u.bottom,f.width=f.right-f.left,f.height=f.bottom-f.top}},{key:"setAndApply",value:function(t){var e=this.interaction,i=t.phase,n=t.preEnd,o=t.skipModifiers,r=this.setAll(this.fillArg({preEnd:n,phase:i,pageCoords:t.modifiedCoords||e.coords.cur.page}));if(this.result=r,!r.changed&&(!o||o<this.states.length)&&e.interacting())return!1;if(t.modifiedCoords){var s=e.coords.cur.page,a={x:t.modifiedCoords.x-s.x,y:t.modifiedCoords.y-s.y};r.coords.x+=a.x,r.coords.y+=a.y,r.delta.x+=a.x,r.delta.y+=a.y}this.applyToInteraction(t)}},{key:"beforeEnd",value:function(t){var e=t.interaction,i=t.event,n=this.states;if(n&&n.length){for(var o=!1,r=0;r<n.length;r++){var s=n[r];t.state=s;var a=s.options,c=s.methods,l=c.beforeEnd&&c.beforeEnd(t);if(l)return this.endResult=l,!1;o=o||!o&&this.shouldDo(a,!0,t.phase,!0)}o&&e.move({event:i,preEnd:!0})}}},{key:"stop",value:function(t){var e=t.interaction;if(this.states&&this.states.length){var i=q({states:this.states,interactable:e.interactable,element:e.element,rect:null},t);this.fillArg(i);for(var n=0,o=this.states;n<o.length;n++){var r=o[n];i.state=r,r.methods.stop&&r.methods.stop(i)}this.states=null,this.endResult=null}}},{key:"prepareStates",value:function(t){this.states=[];for(var e=0;e<t.length;e++){var i=t[e],n=i.options,o=i.methods,r=i.name;this.states.push({options:n,methods:o,index:e,name:r})}return this.states}},{key:"restoreInteractionCoords",value:function(t){var e=t.interaction,i=e.coords,n=e.rect,o=e.modification;if(o.result){for(var r=o.startDelta,s=o.result,a=s.delta,c=s.rectDelta,l=0,d=[[i.start,r],[i.cur,a]];l<d.length;l++){var h=d[l],p=h[0],u=h[1];p.page.x-=u.x,p.page.y-=u.y,p.client.x-=u.x,p.client.y-=u.y}n.left-=c.left,n.right-=c.right,n.top-=c.top,n.bottom-=c.bottom}}},{key:"shouldDo",value:function(t,e,i,n){return!(!t||!1===t.enabled||n&&!t.endOnly||t.endOnly&&!e||"start"===i&&!t.setStart)}},{key:"copyFrom",value:function(t){this.startOffset=t.startOffset,this.startDelta=t.startDelta,this.startEdges=t.startEdges,this.edges=t.edges,this.states=t.states.map((function(t){return ve(t)})),this.result=be(q({},t.result.coords),q({},t.result.rect))}},{key:"destroy",value:function(){for(var t in this)this[t]=null}}]),t}();function be(t,e){return{rect:e,coords:t,delta:{x:0,y:0},rectDelta:{left:0,right:0,top:0,bottom:0},eventProps:[],changed:!0}}function _e(t,e){var i=t.defaults,n={start:t.start,set:t.set,beforeEnd:t.beforeEnd,stop:t.stop},o=function(t){var o=t||{};for(var r in o.enabled=!1!==o.enabled,i)r in o||(o[r]=i[r]);var s={options:o,methods:n,name:e,enable:function(){return o.enabled=!0,s},disable:function(){return o.enabled=!1,s}};return s};return e&&"string"==typeof e&&(o._defaults=i,o._methods=n),o}function xe(t){var e=t.iEvent,i=t.interaction.modification.result;i&&(e.modifiers=i.eventProps)}var we={id:"modifiers/base",before:["actions"],install:function(t){t.defaults.perAction.modifiers=[]},listeners:{"interactions:new":function(t){var e=t.interaction;e.modification=new ye(e)},"interactions:before-action-start":function(t){var e=t.interaction,i=t.interaction.modification;i.start(t,e.coords.start.page),e.edges=i.edges,i.applyToInteraction(t)},"interactions:before-action-move":function(t){var e=t.interaction,i=e.modification,n=i.setAndApply(t);return e.edges=i.edges,n},"interactions:before-action-end":function(t){var e=t.interaction,i=e.modification,n=i.beforeEnd(t);return e.edges=i.startEdges,n},"interactions:action-start":xe,"interactions:action-move":xe,"interactions:action-end":xe,"interactions:after-action-start":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:after-action-move":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:stop":function(t){return t.interaction.modification.stop(t)}}},$e=we,ke={base:{preventDefault:"auto",deltaSource:"page"},perAction:{enabled:!1,origin:{x:0,y:0}},actions:{}},Se=function(t){c(i,t);var e=p(i);function i(t,n,r,s,a,c,l){var d;o(this,i),(d=e.call(this,t)).relatedTarget=null,d.screenX=void 0,d.screenY=void 0,d.button=void 0,d.buttons=void 0,d.ctrlKey=void 0,d.shiftKey=void 0,d.altKey=void 0,d.metaKey=void 0,d.page=void 0,d.client=void 0,d.delta=void 0,d.rect=void 0,d.x0=void 0,d.y0=void 0,d.t0=void 0,d.dt=void 0,d.duration=void 0,d.clientX0=void 0,d.clientY0=void 0,d.velocity=void 0,d.speed=void 0,d.swipe=void 0,d.axes=void 0,d.preEnd=void 0,a=a||t.element;var p=t.interactable,u=(p&&p.options||ke).deltaSource,f=X(p,a,r),g="start"===s,m="end"===s,v=g?h(d):t.prevEvent,y=g?t.coords.start:m?{page:v.page,client:v.client,timeStamp:t.coords.cur.timeStamp}:t.coords.cur;return d.page=q({},y.page),d.client=q({},y.client),d.rect=q({},t.rect),d.timeStamp=y.timeStamp,m||(d.page.x-=f.x,d.page.y-=f.y,d.client.x-=f.x,d.client.y-=f.y),d.ctrlKey=n.ctrlKey,d.altKey=n.altKey,d.shiftKey=n.shiftKey,d.metaKey=n.metaKey,d.button=n.button,d.buttons=n.buttons,d.target=a,d.currentTarget=a,d.preEnd=c,d.type=l||r+(s||""),d.interactable=p,d.t0=g?t.pointers[t.pointers.length-1].downTime:v.t0,d.x0=t.coords.start.page.x-f.x,d.y0=t.coords.start.page.y-f.y,d.clientX0=t.coords.start.client.x-f.x,d.clientY0=t.coords.start.client.y-f.y,d.delta=g||m?{x:0,y:0}:{x:d[u].x-v[u].x,y:d[u].y-v[u].y},d.dt=t.coords.delta.timeStamp,d.duration=d.timeStamp-d.t0,d.velocity=q({},t.coords.velocity[u]),d.speed=Q(d.velocity.x,d.velocity.y),d.swipe=m||"inertiastart"===s?d.getSwipe():null,d}return s(i,[{key:"getSwipe",value:function(){var t=this._interaction;if(t.prevEvent.speed<600||this.timeStamp-t.prevEvent.timeStamp>150)return null;var e=180*Math.atan2(t.prevEvent.velocityY,t.prevEvent.velocityX)/Math.PI;e<0&&(e+=360);var i=112.5<=e&&e<247.5,n=202.5<=e&&e<337.5;return{up:n,down:!n&&22.5<=e&&e<157.5,left:i,right:!i&&(292.5<=e||e<67.5),angle:e,speed:t.prevEvent.speed,velocity:{x:t.prevEvent.velocityX,y:t.prevEvent.velocityY}}}},{key:"preventDefault",value:function(){}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}}]),i}(mt);Object.defineProperties(Se.prototype,{pageX:{get:function(){return this.page.x},set:function(t){this.page.x=t}},pageY:{get:function(){return this.page.y},set:function(t){this.page.y=t}},clientX:{get:function(){return this.client.x},set:function(t){this.client.x=t}},clientY:{get:function(){return this.client.y},set:function(t){this.client.y=t}},dx:{get:function(){return this.delta.x},set:function(t){this.delta.x=t}},dy:{get:function(){return this.delta.y},set:function(t){this.delta.y=t}},velocityX:{get:function(){return this.velocity.x},set:function(t){this.velocity.x=t}},velocityY:{get:function(){return this.velocity.y},set:function(t){this.velocity.y=t}}});var Ee=s((function t(e,i,n,r,s){o(this,t),this.id=void 0,this.pointer=void 0,this.event=void 0,this.downTime=void 0,this.downTarget=void 0,this.id=e,this.pointer=i,this.event=n,this.downTime=r,this.downTarget=s})),Ce=function(t){return t.interactable="",t.element="",t.prepared="",t.pointerIsDown="",t.pointerWasMoved="",t._proxy="",t}({}),Pe=function(t){return t.start="",t.move="",t.end="",t.stop="",t.interacting="",t}({}),Te=0,ze=function(){function t(e){var i=this,n=e.pointerType,r=e.scopeFire;o(this,t),this.interactable=null,this.element=null,this.rect=null,this._rects=void 0,this.edges=null,this._scopeFire=void 0,this.prepared={name:null,axis:null,edges:null},this.pointerType=void 0,this.pointers=[],this.downEvent=null,this.downPointer={},this._latestPointer={pointer:null,event:null,eventTarget:null},this.prevEvent=null,this.pointerIsDown=!1,this.pointerWasMoved=!1,this._interacting=!1,this._ending=!1,this._stopped=!0,this._proxy=void 0,this.simulation=null,this.doMove=Kt((function(t){this.move(t)}),"The interaction.doMove() method has been renamed to interaction.move()"),this.coords={start:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},prev:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},cur:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},delta:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0},velocity:{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0}},this._id=Te++,this._scopeFire=r,this.pointerType=n;var s=this;this._proxy={};var a=function(t){Object.defineProperty(i._proxy,t,{get:function(){return s[t]}})};for(var c in Ce)a(c);var l=function(t){Object.defineProperty(i._proxy,t,{value:function(){return s[t].apply(s,arguments)}})};for(var d in Pe)l(d);this._scopeFire("interactions:new",{interaction:this})}return s(t,[{key:"pointerMoveTolerance",get:function(){return 1}},{key:"pointerDown",value:function(t,e,i){var n=this.updatePointer(t,e,i,!0),o=this.pointers[n];this._scopeFire("interactions:down",{pointer:t,event:e,eventTarget:i,pointerIndex:n,pointerInfo:o,type:"down",interaction:this})}},{key:"start",value:function(t,e,i){return!(this.interacting()||!this.pointerIsDown||this.pointers.length<("gesture"===t.name?2:1)||!e.options[t.name].enabled)&&(Gt(this.prepared,t),this.interactable=e,this.element=i,this.rect=e.getRect(i),this.edges=this.prepared.edges?q({},this.prepared.edges):{left:!0,right:!0,top:!0,bottom:!0},this._stopped=!1,this._interacting=this._doPhase({interaction:this,event:this.downEvent,phase:"start"})&&!this._stopped,this._interacting)}},{key:"pointerMove",value:function(t,e,i){this.simulation||this.modification&&this.modification.endResult||this.updatePointer(t,e,i,!1);var n,o,r=this.coords.cur.page.x===this.coords.prev.page.x&&this.coords.cur.page.y===this.coords.prev.page.y&&this.coords.cur.client.x===this.coords.prev.client.x&&this.coords.cur.client.y===this.coords.prev.client.y;this.pointerIsDown&&!this.pointerWasMoved&&(n=this.coords.cur.client.x-this.coords.start.client.x,o=this.coords.cur.client.y-this.coords.start.client.y,this.pointerWasMoved=Q(n,o)>this.pointerMoveTolerance);var s,a,c,l=this.getPointerIndex(t),d={pointer:t,pointerIndex:l,pointerInfo:this.pointers[l],event:e,type:"move",eventTarget:i,dx:n,dy:o,duplicate:r,interaction:this};r||(s=this.coords.velocity,a=this.coords.delta,c=Math.max(a.timeStamp/1e3,.001),s.page.x=a.page.x/c,s.page.y=a.page.y/c,s.client.x=a.client.x/c,s.client.y=a.client.y/c,s.timeStamp=c),this._scopeFire("interactions:move",d),r||this.simulation||(this.interacting()&&(d.type=null,this.move(d)),this.pointerWasMoved&&it(this.coords.prev,this.coords.cur))}},{key:"move",value:function(t){t&&t.event||nt(this.coords.delta),(t=q({pointer:this._latestPointer.pointer,event:this._latestPointer.event,eventTarget:this._latestPointer.eventTarget,interaction:this},t||{})).phase="move",this._doPhase(t)}},{key:"pointerUp",value:function(t,e,i,n){var o=this.getPointerIndex(t);-1===o&&(o=this.updatePointer(t,e,i,!1));var r=/cancel$/i.test(e.type)?"cancel":"up";this._scopeFire("interactions:".concat(r),{pointer:t,pointerIndex:o,pointerInfo:this.pointers[o],event:e,eventTarget:i,type:r,curEventTarget:n,interaction:this}),this.simulation||this.end(e),this.removePointer(t,e)}},{key:"documentBlur",value:function(t){this.end(t),this._scopeFire("interactions:blur",{event:t,type:"blur",interaction:this})}},{key:"end",value:function(t){var e;this._ending=!0,t=t||this._latestPointer.event,this.interacting()&&(e=this._doPhase({event:t,interaction:this,phase:"end"})),this._ending=!1,!0===e&&this.stop()}},{key:"currentAction",value:function(){return this._interacting?this.prepared.name:null}},{key:"interacting",value:function(){return this._interacting}},{key:"stop",value:function(){this._scopeFire("interactions:stop",{interaction:this}),this.interactable=this.element=null,this._interacting=!1,this._stopped=!0,this.prepared.name=this.prevEvent=null}},{key:"getPointerIndex",value:function(t){var e=at(t);return"mouse"===this.pointerType||"pen"===this.pointerType?this.pointers.length-1:bt(this.pointers,(function(t){return t.id===e}))}},{key:"getPointerInfo",value:function(t){return this.pointers[this.getPointerIndex(t)]}},{key:"updatePointer",value:function(t,e,i,n){var o,r,s,a=at(t),c=this.getPointerIndex(t),l=this.pointers[c];return n=!1!==n&&(n||/(down|start)$/i.test(e.type)),l?l.pointer=t:(l=new Ee(a,t,e,null,null),c=this.pointers.length,this.pointers.push(l)),ct(this.coords.cur,this.pointers.map((function(t){return t.pointer})),this._now()),o=this.coords.delta,r=this.coords.prev,s=this.coords.cur,o.page.x=s.page.x-r.page.x,o.page.y=s.page.y-r.page.y,o.client.x=s.client.x-r.client.x,o.client.y=s.client.y-r.client.y,o.timeStamp=s.timeStamp-r.timeStamp,n&&(this.pointerIsDown=!0,l.downTime=this.coords.cur.timeStamp,l.downTarget=i,et(this.downPointer,t),this.interacting()||(it(this.coords.start,this.coords.cur),it(this.coords.prev,this.coords.cur),this.downEvent=e,this.pointerWasMoved=!1)),this._updateLatestPointer(t,e,i),this._scopeFire("interactions:update-pointer",{pointer:t,event:e,eventTarget:i,down:n,pointerInfo:l,pointerIndex:c,interaction:this}),c}},{key:"removePointer",value:function(t,e){var i=this.getPointerIndex(t);if(-1!==i){var n=this.pointers[i];this._scopeFire("interactions:remove-pointer",{pointer:t,event:e,eventTarget:null,pointerIndex:i,pointerInfo:n,interaction:this}),this.pointers.splice(i,1),this.pointerIsDown=!1}}},{key:"_updateLatestPointer",value:function(t,e,i){this._latestPointer.pointer=t,this._latestPointer.event=e,this._latestPointer.eventTarget=i}},{key:"destroy",value:function(){this._latestPointer.pointer=null,this._latestPointer.event=null,this._latestPointer.eventTarget=null}},{key:"_createPreparedEvent",value:function(t,e,i,n){return new Se(this,t,this.prepared.name,e,this.element,i,n)}},{key:"_fireEvent",value:function(t){var e;null==(e=this.interactable)||e.fire(t),(!this.prevEvent||t.timeStamp>=this.prevEvent.timeStamp)&&(this.prevEvent=t)}},{key:"_doPhase",value:function(t){var e=t.event,i=t.phase,n=t.preEnd,o=t.type,r=this.rect;if(r&&"move"===i&&(Y(this.edges,r,this.coords.delta[this.interactable.options.deltaSource]),r.width=r.right-r.left,r.height=r.bottom-r.top),!1===this._scopeFire("interactions:before-action-".concat(i),t))return!1;var s=t.iEvent=this._createPreparedEvent(e,i,n,o);return this._scopeFire("interactions:action-".concat(i),t),"start"===i&&(this.prevEvent=s),this._fireEvent(s),this._scopeFire("interactions:after-action-".concat(i),t),!0}},{key:"_now",value:function(){return Date.now()}}]),t}();function Ae(t){Oe(t.interaction)}function Oe(t){if(!function(t){return!(!t.offset.pending.x&&!t.offset.pending.y)}(t))return!1;var e=t.offset.pending;return Ie(t.coords.cur,e),Ie(t.coords.delta,e),Y(t.edges,t.rect,e),e.x=0,e.y=0,!0}function Me(t){var e=t.x,i=t.y;this.offset.pending.x+=e,this.offset.pending.y+=i,this.offset.total.x+=e,this.offset.total.y+=i}function Ie(t,e){var i=t.page,n=t.client,o=e.x,r=e.y;i.x+=o,i.y+=r,n.x+=o,n.y+=r}Pe.offsetBy="";var De={id:"offset",before:["modifiers","pointer-events","actions","inertia"],install:function(t){t.Interaction.prototype.offsetBy=Me},listeners:{"interactions:new":function(t){t.interaction.offset={total:{x:0,y:0},pending:{x:0,y:0}}},"interactions:update-pointer":function(t){return function(t){t.pointerIsDown&&(Ie(t.coords.cur,t.offset.total),t.offset.pending.x=0,t.offset.pending.y=0)}(t.interaction)},"interactions:before-action-start":Ae,"interactions:before-action-move":Ae,"interactions:before-action-end":function(t){var e=t.interaction;if(Oe(e))return e.move({offset:!0}),e.end(),!1},"interactions:stop":function(t){var e=t.interaction;e.offset.total.x=0,e.offset.total.y=0,e.offset.pending.x=0,e.offset.pending.y=0}}},Re=De,je=function(){function t(e){o(this,t),this.active=!1,this.isModified=!1,this.smoothEnd=!1,this.allowResume=!1,this.modification=void 0,this.modifierCount=0,this.modifierArg=void 0,this.startCoords=void 0,this.t0=0,this.v0=0,this.te=0,this.targetOffset=void 0,this.modifiedOffset=void 0,this.currentOffset=void 0,this.lambda_v0=0,this.one_ve_v0=0,this.timeout=void 0,this.interaction=void 0,this.interaction=e}return s(t,[{key:"start",value:function(t){var e=this.interaction,i=Le(e);if(!i||!i.enabled)return!1;var n=e.coords.velocity.client,o=Q(n.x,n.y),r=this.modification||(this.modification=new ye(e));if(r.copyFrom(e.modification),this.t0=e._now(),this.allowResume=i.allowResume,this.v0=o,this.currentOffset={x:0,y:0},this.startCoords=e.coords.cur.page,this.modifierArg=r.fillArg({pageCoords:this.startCoords,preEnd:!0,phase:"inertiastart"}),this.t0-e.coords.cur.timeStamp<50&&o>i.minSpeed&&o>i.endSpeed)this.startInertia();else{if(r.result=r.setAll(this.modifierArg),!r.result.changed)return!1;this.startSmoothEnd()}return e.modification.result.rect=null,e.offsetBy(this.targetOffset),e._doPhase({interaction:e,event:t,phase:"inertiastart"}),e.offsetBy({x:-this.targetOffset.x,y:-this.targetOffset.y}),e.modification.result.rect=null,this.active=!0,e.simulation=this,!0}},{key:"startInertia",value:function(){var t=this,e=this.interaction.coords.velocity.client,i=Le(this.interaction),n=i.resistance,o=-Math.log(i.endSpeed/this.v0)/n;this.targetOffset={x:(e.x-o)/n,y:(e.y-o)/n},this.te=o,this.lambda_v0=n/this.v0,this.one_ve_v0=1-i.endSpeed/this.v0;var r=this.modification,s=this.modifierArg;s.pageCoords={x:this.startCoords.x+this.targetOffset.x,y:this.startCoords.y+this.targetOffset.y},r.result=r.setAll(s),r.result.changed&&(this.isModified=!0,this.modifiedOffset={x:this.targetOffset.x+r.result.delta.x,y:this.targetOffset.y+r.result.delta.y}),this.onNextFrame((function(){return t.inertiaTick()}))}},{key:"startSmoothEnd",value:function(){var t=this;this.smoothEnd=!0,this.isModified=!0,this.targetOffset={x:this.modification.result.delta.x,y:this.modification.result.delta.y},this.onNextFrame((function(){return t.smoothEndTick()}))}},{key:"onNextFrame",value:function(t){var e=this;this.timeout=Bt.request((function(){e.active&&t()}))}},{key:"inertiaTick",value:function(){var t,e,i,n,o,r,s,a=this,c=this.interaction,l=Le(c).resistance,d=(c._now()-this.t0)/1e3;if(d<this.te){var h,p=1-(Math.exp(-l*d)-this.lambda_v0)/this.one_ve_v0;this.isModified?(t=0,e=0,i=this.targetOffset.x,n=this.targetOffset.y,o=this.modifiedOffset.x,r=this.modifiedOffset.y,h={x:Fe(s=p,t,i,o),y:Fe(s,e,n,r)}):h={x:this.targetOffset.x*p,y:this.targetOffset.y*p};var u={x:h.x-this.currentOffset.x,y:h.y-this.currentOffset.y};this.currentOffset.x+=u.x,this.currentOffset.y+=u.y,c.offsetBy(u),c.move(),this.onNextFrame((function(){return a.inertiaTick()}))}else c.offsetBy({x:this.modifiedOffset.x-this.currentOffset.x,y:this.modifiedOffset.y-this.currentOffset.y}),this.end()}},{key:"smoothEndTick",value:function(){var t=this,e=this.interaction,i=e._now()-this.t0,n=Le(e).smoothEndDuration;if(i<n){var o={x:Be(i,0,this.targetOffset.x,n),y:Be(i,0,this.targetOffset.y,n)},r={x:o.x-this.currentOffset.x,y:o.y-this.currentOffset.y};this.currentOffset.x+=r.x,this.currentOffset.y+=r.y,e.offsetBy(r),e.move({skipModifiers:this.modifierCount}),this.onNextFrame((function(){return t.smoothEndTick()}))}else e.offsetBy({x:this.targetOffset.x-this.currentOffset.x,y:this.targetOffset.y-this.currentOffset.y}),this.end()}},{key:"resume",value:function(t){var e=t.pointer,i=t.event,n=t.eventTarget,o=this.interaction;o.offsetBy({x:-this.currentOffset.x,y:-this.currentOffset.y}),o.updatePointer(e,i,n,!0),o._doPhase({interaction:o,event:i,phase:"resume"}),it(o.coords.prev,o.coords.cur),this.stop()}},{key:"end",value:function(){this.interaction.move(),this.interaction.end(),this.stop()}},{key:"stop",value:function(){this.active=this.smoothEnd=!1,this.interaction.simulation=null,Bt.cancel(this.timeout)}}]),t}();function Le(t){var e=t.interactable,i=t.prepared;return e&&e.options&&i.name&&e.options[i.name].inertia}var Ne={id:"inertia",before:["modifiers","actions"],install:function(t){var e=t.defaults;t.usePlugin(Re),t.usePlugin($e),t.actions.phases.inertiastart=!0,t.actions.phases.resume=!0,e.perAction.inertia={enabled:!1,resistance:10,minSpeed:100,endSpeed:10,allowResume:!0,smoothEndDuration:300}},listeners:{"interactions:new":function(t){var e=t.interaction;e.inertia=new je(e)},"interactions:before-action-end":function(t){var e=t.interaction,i=t.event;return(!e._interacting||e.simulation||!e.inertia.start(i))&&null},"interactions:down":function(t){var e=t.interaction,i=t.eventTarget,n=e.inertia;if(n.active)for(var o=i;w.element(o);){if(o===e.element){n.resume(t);break}o=I(o)}},"interactions:stop":function(t){var e=t.interaction.inertia;e.active&&e.stop()},"interactions:before-action-resume":function(t){var e=t.interaction.modification;e.stop(t),e.start(t,t.interaction.coords.cur.page),e.applyToInteraction(t)},"interactions:before-action-inertiastart":function(t){return t.interaction.modification.setAndApply(t)},"interactions:action-resume":xe,"interactions:action-inertiastart":xe,"interactions:after-action-inertiastart":function(t){return t.interaction.modification.restoreInteractionCoords(t)},"interactions:after-action-resume":function(t){return t.interaction.modification.restoreInteractionCoords(t)}}};function Fe(t,e,i,n){var o=1-t;return o*o*e+2*o*t*i+t*t*n}function Be(t,e,i,n){return-i*(t/=n)*(t-2)+e}var Ue=Ne;function Ve(t,e){for(var i=0;i<e.length;i++){var n=e[i];if(t.immediatePropagationStopped)break;n(t)}}var qe=function(){function t(e){o(this,t),this.options=void 0,this.types={},this.propagationStopped=!1,this.immediatePropagationStopped=!1,this.global=void 0,this.options=q({},e||{})}return s(t,[{key:"fire",value:function(t){var e,i=this.global;(e=this.types[t.type])&&Ve(t,e),!t.propagationStopped&&i&&(e=i[t.type])&&Ve(t,e)}},{key:"on",value:function(t,e){var i=J(t,e);for(t in i)this.types[t]=vt(this.types[t]||[],i[t])}},{key:"off",value:function(t,e){var i=J(t,e);for(t in i){var n=this.types[t];if(n&&n.length)for(var o=0,r=i[t];o<r.length;o++){var s=r[o],a=n.indexOf(s);-1!==a&&n.splice(a,1)}}}},{key:"getRect",value:function(t){return null}}]),t}(),He=function(){function t(e){o(this,t),this.currentTarget=void 0,this.originalEvent=void 0,this.type=void 0,this.originalEvent=e,et(this,e)}return s(t,[{key:"preventOriginalDefault",value:function(){this.originalEvent.preventDefault()}},{key:"stopPropagation",value:function(){this.originalEvent.stopPropagation()}},{key:"stopImmediatePropagation",value:function(){this.originalEvent.stopImmediatePropagation()}}]),t}();function We(t){return w.object(t)?{capture:!!t.capture,passive:!!t.passive}:{capture:!!t,passive:!1}}function Ke(t,e){return t===e||("boolean"==typeof t?!!e.capture===t&&0==!!e.passive:!!t.capture==!!e.capture&&!!t.passive==!!e.passive)}var Ge={id:"events",install:function(t){var e,i=[],n={},o=[],r={add:s,remove:a,addDelegate:function(t,e,i,r,a){var d=We(a);if(!n[i]){n[i]=[];for(var h=0;h<o.length;h++){var p=o[h];s(p,i,c),s(p,i,l,!0)}}var u=n[i],f=_t(u,(function(i){return i.selector===t&&i.context===e}));f||(f={selector:t,context:e,listeners:[]},u.push(f)),f.listeners.push({func:r,options:d})},removeDelegate:function(t,e,i,o,r){var s,d=We(r),h=n[i],p=!1;if(h)for(s=h.length-1;s>=0;s--){var u=h[s];if(u.selector===t&&u.context===e){for(var f=u.listeners,g=f.length-1;g>=0;g--){var m=f[g];if(m.func===o&&Ke(m.options,d)){f.splice(g,1),f.length||(h.splice(s,1),a(e,i,c),a(e,i,l,!0)),p=!0;break}}if(p)break}}},delegateListener:c,delegateUseCapture:l,delegatedEvents:n,documents:o,targets:i,supportsOptions:!1,supportsPassive:!1};function s(t,e,n,o){if(t.addEventListener){var s=We(o),a=_t(i,(function(e){return e.eventTarget===t}));a||(a={eventTarget:t,events:{}},i.push(a)),a.events[e]||(a.events[e]=[]),_t(a.events[e],(function(t){return t.func===n&&Ke(t.options,s)}))||(t.addEventListener(e,n,r.supportsOptions?s:s.capture),a.events[e].push({func:n,options:s}))}}function a(t,e,n,o){if(t.addEventListener&&t.removeEventListener){var s=bt(i,(function(e){return e.eventTarget===t})),c=i[s];if(c&&c.events)if("all"!==e){var l=!1,d=c.events[e];if(d){if("all"===n){for(var h=d.length-1;h>=0;h--){var p=d[h];a(t,e,p.func,p.options)}return}for(var u=We(o),f=0;f<d.length;f++){var g=d[f];if(g.func===n&&Ke(g.options,u)){t.removeEventListener(e,n,r.supportsOptions?u:u.capture),d.splice(f,1),0===d.length&&(delete c.events[e],l=!0);break}}}l&&!Object.keys(c.events).length&&i.splice(s,1)}else for(e in c.events)c.events.hasOwnProperty(e)&&a(t,e,"all")}}function c(t,e){for(var i=We(e),o=new He(t),r=n[t.type],s=gt(t)[0],a=s;w.element(a);){for(var c=0;c<r.length;c++){var l=r[c],d=l.selector,h=l.context;if(D(a,d)&&O(h,s)&&O(h,a)){var p=l.listeners;o.currentTarget=a;for(var u=0;u<p.length;u++){var f=p[u];Ke(f.options,i)&&f.func(o)}}}a=I(a)}}function l(t){return c(t,!0)}return null==(e=t.document)||e.createElement("div").addEventListener("test",null,{get capture(){return r.supportsOptions=!0},get passive(){return r.supportsPassive=!0}}),t.events=r,r}},Ye={methodOrder:["simulationResume","mouseOrPen","hasPointer","idle"],search:function(t){for(var e=0,i=Ye.methodOrder;e<i.length;e++){var n=i[e],o=Ye[n](t);if(o)return o}return null},simulationResume:function(t){var e=t.pointerType,i=t.eventType,n=t.eventTarget,o=t.scope;if(!/down|start/i.test(i))return null;for(var r=0,s=o.interactions.list;r<s.length;r++){var a=s[r],c=n;if(a.simulation&&a.simulation.allowResume&&a.pointerType===e)for(;c;){if(c===a.element)return a;c=I(c)}}return null},mouseOrPen:function(t){var e,i=t.pointerId,n=t.pointerType,o=t.eventType,r=t.scope;if("mouse"!==n&&"pen"!==n)return null;for(var s=0,a=r.interactions.list;s<a.length;s++){var c=a[s];if(c.pointerType===n){if(c.simulation&&!Xe(c,i))continue;if(c.interacting())return c;e||(e=c)}}if(e)return e;for(var l=0,d=r.interactions.list;l<d.length;l++){var h=d[l];if(!(h.pointerType!==n||/down/i.test(o)&&h.simulation))return h}return null},hasPointer:function(t){for(var e=t.pointerId,i=0,n=t.scope.interactions.list;i<n.length;i++){var o=n[i];if(Xe(o,e))return o}return null},idle:function(t){for(var e=t.pointerType,i=0,n=t.scope.interactions.list;i<n.length;i++){var o=n[i];if(1===o.pointers.length){var r=o.interactable;if(r&&(!r.options.gesture||!r.options.gesture.enabled))continue}else if(o.pointers.length>=2)continue;if(!o.interacting()&&e===o.pointerType)return o}return null}};function Xe(t,e){return t.pointers.some((function(t){return t.id===e}))}var Je=Ye,Ze=["pointerDown","pointerMove","pointerUp","updatePointer","removePointer","windowBlur"];function Qe(t,e){return function(i){var n=e.interactions.list,o=ft(i),r=gt(i),s=r[0],a=r[1],c=[];if(/^touch/.test(i.type)){e.prevTouchTime=e.now();for(var l=0,d=i.changedTouches;l<d.length;l++){var h=d[l],p={pointer:h,pointerId:at(h),pointerType:o,eventType:i.type,eventTarget:s,curEventTarget:a,scope:e},u=ti(p);c.push([p.pointer,p.eventTarget,p.curEventTarget,u])}}else{var f=!1;if(!A.supportsPointerEvent&&/mouse/.test(i.type)){for(var g=0;g<n.length&&!f;g++)f="mouse"!==n[g].pointerType&&n[g].pointerIsDown;f=f||e.now()-e.prevTouchTime<500||0===i.timeStamp}if(!f){var m={pointer:i,pointerId:at(i),pointerType:o,eventType:i.type,curEventTarget:a,eventTarget:s,scope:e},v=ti(m);c.push([m.pointer,m.eventTarget,m.curEventTarget,v])}}for(var y=0;y<c.length;y++){var b=c[y],_=b[0],x=b[1],w=b[2];b[3][t](_,i,x,w)}}}function ti(t){var e=t.pointerType,i=t.scope,n={interaction:Je.search(t),searchDetails:t};return i.fire("interactions:find",n),n.interaction||i.interactions.new({pointerType:e})}function ei(t,e){var i=t.doc,n=t.scope,o=t.options,r=n.interactions.docEvents,s=n.events,a=s[e];for(var c in n.browser.isIOS&&!o.events&&(o.events={passive:!1}),s.delegatedEvents)a(i,c,s.delegateListener),a(i,c,s.delegateUseCapture,!0);for(var l=o&&o.events,d=0;d<r.length;d++){var h=r[d];a(i,h.type,h.listener,l)}}var ii={id:"core/interactions",install:function(t){for(var e={},i=0;i<Ze.length;i++){var n=Ze[i];e[n]=Qe(n,t)}var r,a=A.pEventTypes;function l(){for(var e=0,i=t.interactions.list;e<i.length;e++){var n=i[e];if(n.pointerIsDown&&"touch"===n.pointerType&&!n._interacting)for(var o=function(){var e=s[r];t.documents.some((function(t){return O(t.doc,e.downTarget)}))||n.removePointer(e.pointer,e.event)},r=0,s=n.pointers;r<s.length;r++)o()}}(r=T.PointerEvent?[{type:a.down,listener:l},{type:a.down,listener:e.pointerDown},{type:a.move,listener:e.pointerMove},{type:a.up,listener:e.pointerUp},{type:a.cancel,listener:e.pointerUp}]:[{type:"mousedown",listener:e.pointerDown},{type:"mousemove",listener:e.pointerMove},{type:"mouseup",listener:e.pointerUp},{type:"touchstart",listener:l},{type:"touchstart",listener:e.pointerDown},{type:"touchmove",listener:e.pointerMove},{type:"touchend",listener:e.pointerUp},{type:"touchcancel",listener:e.pointerUp}]).push({type:"blur",listener:function(e){for(var i=0,n=t.interactions.list;i<n.length;i++)n[i].documentBlur(e)}}),t.prevTouchTime=0,t.Interaction=function(e){c(n,e);var i=p(n);function n(){return o(this,n),i.apply(this,arguments)}return s(n,[{key:"pointerMoveTolerance",get:function(){return t.interactions.pointerMoveTolerance},set:function(e){t.interactions.pointerMoveTolerance=e}},{key:"_now",value:function(){return t.now()}}]),n}(ze),t.interactions={list:[],new:function(e){e.scopeFire=function(e,i){return t.fire(e,i)};var i=new t.Interaction(e);return t.interactions.list.push(i),i},listeners:e,docEvents:r,pointerMoveTolerance:1},t.usePlugin(ge)},listeners:{"scope:add-document":function(t){return ei(t,"add")},"scope:remove-document":function(t){return ei(t,"remove")},"interactable:unset":function(t,e){for(var i=t.interactable,n=e.interactions.list.length-1;n>=0;n--){var o=e.interactions.list[n];o.interactable===i&&(o.stop(),e.fire("interactions:destroy",{interaction:o}),o.destroy(),e.interactions.list.length>2&&e.interactions.list.splice(n,1))}}},onDocSignal:ei,doOnInteractions:Qe,methodNames:Ze},ni=ii,oi=function(t){return t[t.On=0]="On",t[t.Off=1]="Off",t}(oi||{}),ri=function(){function t(e,i,n,r){o(this,t),this.target=void 0,this.options=void 0,this._actions=void 0,this.events=new qe,this._context=void 0,this._win=void 0,this._doc=void 0,this._scopeEvents=void 0,this._actions=i.actions,this.target=e,this._context=i.context||n,this._win=b(V(e)?this._context:e),this._doc=this._win.document,this._scopeEvents=r,this.set(i)}return s(t,[{key:"_defaults",get:function(){return{base:{},perAction:{},actions:{}}}},{key:"setOnEvents",value:function(t,e){return w.func(e.onstart)&&this.on("".concat(t,"start"),e.onstart),w.func(e.onmove)&&this.on("".concat(t,"move"),e.onmove),w.func(e.onend)&&this.on("".concat(t,"end"),e.onend),w.func(e.oninertiastart)&&this.on("".concat(t,"inertiastart"),e.oninertiastart),this}},{key:"updatePerActionListeners",value:function(t,e,i){var n,o=this,r=null==(n=this._actions.map[t])?void 0:n.filterEventType,s=function(t){return(null==r||r(t))&&me(t,o._actions)};(w.array(e)||w.object(e))&&this._onOff(oi.Off,t,e,void 0,s),(w.array(i)||w.object(i))&&this._onOff(oi.On,t,i,void 0,s)}},{key:"setPerAction",value:function(t,e){var i=this._defaults;for(var n in e){var o=n,r=this.options[t],s=e[o];"listeners"===o&&this.updatePerActionListeners(t,r.listeners,s),w.array(s)?r[o]=yt(s):w.plainObject(s)?(r[o]=q(r[o]||{},ve(s)),w.object(i.perAction[o])&&"enabled"in i.perAction[o]&&(r[o].enabled=!1!==s.enabled)):w.bool(s)&&w.object(i.perAction[o])?r[o].enabled=s:r[o]=s}}},{key:"getRect",value:function(t){return t=t||(w.element(this.target)?this.target:null),w.string(this.target)&&(t=t||this._context.querySelector(this.target)),B(t)}},{key:"rectChecker",value:function(t){var e=this;return w.func(t)?(this.getRect=function(i){var n=q({},t.apply(e,i));return"width"in n||(n.width=n.right-n.left,n.height=n.bottom-n.top),n},this):null===t?(delete this.getRect,this):this.getRect}},{key:"_backCompatOption",value:function(t,e){if(V(e)||w.object(e)){for(var i in this.options[t]=e,this._actions.map)this.options[i][t]=e;return this}return this.options[t]}},{key:"origin",value:function(t){return this._backCompatOption("origin",t)}},{key:"deltaSource",value:function(t){return"page"===t||"client"===t?(this.options.deltaSource=t,this):this.options.deltaSource}},{key:"getAllElements",value:function(){var t=this.target;return w.string(t)?Array.from(this._context.querySelectorAll(t)):w.func(t)&&t.getAllElements?t.getAllElements():w.element(t)?[t]:[]}},{key:"context",value:function(){return this._context}},{key:"inContext",value:function(t){return this._context===t.ownerDocument||O(this._context,t)}},{key:"testIgnoreAllow",value:function(t,e,i){return!this.testIgnore(t.ignoreFrom,e,i)&&this.testAllow(t.allowFrom,e,i)}},{key:"testAllow",value:function(t,e,i){return!t||!!w.element(i)&&(w.string(t)?L(i,t,e):!!w.element(t)&&O(t,i))}},{key:"testIgnore",value:function(t,e,i){return!(!t||!w.element(i))&&(w.string(t)?L(i,t,e):!!w.element(t)&&O(t,i))}},{key:"fire",value:function(t){return this.events.fire(t),this}},{key:"_onOff",value:function(t,e,i,n,o){w.object(e)&&!w.array(e)&&(n=i,i=null);var r=J(e,i,o);for(var s in r){"wheel"===s&&(s=A.wheelEvent);for(var a=0,c=r[s];a<c.length;a++){var l=c[a];me(s,this._actions)?this.events[t===oi.On?"on":"off"](s,l):w.string(this.target)?this._scopeEvents[t===oi.On?"addDelegate":"removeDelegate"](this.target,this._context,s,l,n):this._scopeEvents[t===oi.On?"add":"remove"](this.target,s,l,n)}}return this}},{key:"on",value:function(t,e,i){return this._onOff(oi.On,t,e,i)}},{key:"off",value:function(t,e,i){return this._onOff(oi.Off,t,e,i)}},{key:"set",value:function(t){var e=this._defaults;for(var i in w.object(t)||(t={}),this.options=ve(e.base),this._actions.methodDict){var n=i,o=this._actions.methodDict[n];this.options[n]={},this.setPerAction(n,q(q({},e.perAction),e.actions[n])),this[o](t[n])}for(var r in t)"getRect"!==r?w.func(this[r])&&this[r](t[r]):this.rectChecker(t.getRect);return this}},{key:"unset",value:function(){if(w.string(this.target))for(var t in this._scopeEvents.delegatedEvents)for(var e=this._scopeEvents.delegatedEvents[t],i=e.length-1;i>=0;i--){var n=e[i],o=n.selector,r=n.context,s=n.listeners;o===this.target&&r===this._context&&e.splice(i,1);for(var a=s.length-1;a>=0;a--)this._scopeEvents.removeDelegate(this.target,this._context,t,s[a][0],s[a][1])}else this._scopeEvents.remove(this.target,"all")}}]),t}(),si=function(){function t(e){var i=this;o(this,t),this.list=[],this.selectorMap={},this.scope=void 0,this.scope=e,e.addListeners({"interactable:unset":function(t){var e=t.interactable,n=e.target,o=w.string(n)?i.selectorMap[n]:n[i.scope.id],r=bt(o,(function(t){return t===e}));o.splice(r,1)}})}return s(t,[{key:"new",value:function(t,e){e=q(e||{},{actions:this.scope.actions});var i=new this.scope.Interactable(t,e,this.scope.document,this.scope.events);return this.scope.addDocument(i._doc),this.list.push(i),w.string(t)?(this.selectorMap[t]||(this.selectorMap[t]=[]),this.selectorMap[t].push(i)):(i.target[this.scope.id]||Object.defineProperty(t,this.scope.id,{value:[],configurable:!0}),t[this.scope.id].push(i)),this.scope.fire("interactable:new",{target:t,options:e,interactable:i,win:this.scope._win}),i}},{key:"getExisting",value:function(t,e){var i=e&&e.context||this.scope.document,n=w.string(t),o=n?this.selectorMap[t]:t[this.scope.id];if(o)return _t(o,(function(e){return e._context===i&&(n||e.inContext(t))}))}},{key:"forEachMatch",value:function(t,e){for(var i=0,n=this.list;i<n.length;i++){var o=n[i],r=void 0;if((w.string(o.target)?w.element(t)&&D(t,o.target):t===o.target)&&o.inContext(t)&&(r=e(o)),void 0!==r)return r}}}]),t}(),ai=function(){function t(){var e=this;o(this,t),this.id="__interact_scope_".concat(Math.floor(100*Math.random())),this.isInitialized=!1,this.listenerMaps=[],this.browser=A,this.defaults=ve(ke),this.Eventable=qe,this.actions={map:{},phases:{start:!0,move:!0,end:!0},methodDict:{},phaselessTypes:{}},this.interactStatic=function(t){var e=function e(i,n){var o=t.interactables.getExisting(i,n);return o||((o=t.interactables.new(i,n)).events.global=e.globalEvents),o};return e.getPointerAverage=dt,e.getTouchBBox=ht,e.getTouchDistance=pt,e.getTouchAngle=ut,e.getElementRect=B,e.getElementClientRect=F,e.matchesSelector=D,e.closest=M,e.globalEvents={},e.version="1.10.27",e.scope=t,e.use=function(t,e){return this.scope.usePlugin(t,e),this},e.isSet=function(t,e){return!!this.scope.interactables.get(t,e&&e.context)},e.on=Kt((function(t,e,i){if(w.string(t)&&-1!==t.search(" ")&&(t=t.trim().split(/ +/)),w.array(t)){for(var n=0,o=t;n<o.length;n++){var r=o[n];this.on(r,e,i)}return this}if(w.object(t)){for(var s in t)this.on(s,t[s],e);return this}return me(t,this.scope.actions)?this.globalEvents[t]?this.globalEvents[t].push(e):this.globalEvents[t]=[e]:this.scope.events.add(this.scope.document,t,e,{options:i}),this}),"The interact.on() method is being deprecated"),e.off=Kt((function(t,e,i){if(w.string(t)&&-1!==t.search(" ")&&(t=t.trim().split(/ +/)),w.array(t)){for(var n=0,o=t;n<o.length;n++){var r=o[n];this.off(r,e,i)}return this}if(w.object(t)){for(var s in t)this.off(s,t[s],e);return this}var a;return me(t,this.scope.actions)?t in this.globalEvents&&-1!==(a=this.globalEvents[t].indexOf(e))&&this.globalEvents[t].splice(a,1):this.scope.events.remove(this.scope.document,t,e,i),this}),"The interact.off() method is being deprecated"),e.debug=function(){return this.scope},e.supportsTouch=function(){return A.supportsTouch},e.supportsPointerEvent=function(){return A.supportsPointerEvent},e.stop=function(){for(var t=0,e=this.scope.interactions.list;t<e.length;t++)e[t].stop();return this},e.pointerMoveTolerance=function(t){return w.number(t)?(this.scope.interactions.pointerMoveTolerance=t,this):this.scope.interactions.pointerMoveTolerance},e.addDocument=function(t,e){this.scope.addDocument(t,e)},e.removeDocument=function(t){this.scope.removeDocument(t)},e}(this),this.InteractEvent=Se,this.Interactable=void 0,this.interactables=new si(this),this._win=void 0,this.document=void 0,this.window=void 0,this.documents=[],this._plugins={list:[],map:{}},this.onWindowUnload=function(t){return e.removeDocument(t.target)};var i=this;this.Interactable=function(t){c(n,t);var e=p(n);function n(){return o(this,n),e.apply(this,arguments)}return s(n,[{key:"_defaults",get:function(){return i.defaults}},{key:"set",value:function(t){return u(l(n.prototype),"set",this).call(this,t),i.fire("interactable:set",{options:t,interactable:this}),this}},{key:"unset",value:function(){u(l(n.prototype),"unset",this).call(this);var t=i.interactables.list.indexOf(this);t<0||(i.interactables.list.splice(t,1),i.fire("interactable:unset",{interactable:this}))}}]),n}(ri)}return s(t,[{key:"addListeners",value:function(t,e){this.listenerMaps.push({id:e,map:t})}},{key:"fire",value:function(t,e){for(var i=0,n=this.listenerMaps;i<n.length;i++){var o=n[i].map[t];if(o&&!1===o(e,this,t))return!1}}},{key:"init",value:function(t){return this.isInitialized?this:function(t,e){return t.isInitialized=!0,w.window(e)&&y(e),T.init(e),A.init(e),Bt.init(e),t.window=e,t.document=e.document,t.usePlugin(ni),t.usePlugin(Ge),t}(this,t)}},{key:"pluginIsInstalled",value:function(t){var e=t.id;return e?!!this._plugins.map[e]:-1!==this._plugins.list.indexOf(t)}},{key:"usePlugin",value:function(t,e){if(!this.isInitialized)return this;if(this.pluginIsInstalled(t))return this;if(t.id&&(this._plugins.map[t.id]=t),this._plugins.list.push(t),t.install&&t.install(this,e),t.listeners&&t.before){for(var i=0,n=this.listenerMaps.length,o=t.before.reduce((function(t,e){return t[e]=!0,t[ci(e)]=!0,t}),{});i<n;i++){var r=this.listenerMaps[i].id;if(r&&(o[r]||o[ci(r)]))break}this.listenerMaps.splice(i,0,{id:t.id,map:t.listeners})}else t.listeners&&this.listenerMaps.push({id:t.id,map:t.listeners});return this}},{key:"addDocument",value:function(t,e){if(-1!==this.getDocIndex(t))return!1;var i=b(t);e=e?q({},e):{},this.documents.push({doc:t,options:e}),this.events.documents.push(t),t!==this.document&&this.events.add(i,"unload",this.onWindowUnload),this.fire("scope:add-document",{doc:t,window:i,scope:this,options:e})}},{key:"removeDocument",value:function(t){var e=this.getDocIndex(t),i=b(t),n=this.documents[e].options;this.events.remove(i,"unload",this.onWindowUnload),this.documents.splice(e,1),this.events.documents.splice(e,1),this.fire("scope:remove-document",{doc:t,window:i,scope:this,options:n})}},{key:"getDocIndex",value:function(t){for(var e=0;e<this.documents.length;e++)if(this.documents[e].doc===t)return e;return-1}},{key:"getDocOptions",value:function(t){var e=this.getDocIndex(t);return-1===e?null:this.documents[e].options}},{key:"now",value:function(){return(this.window.Date||Date).now()}}]),t}();function ci(t){return t&&t.replace(/\/.*$/,"")}var li=new ai,di=li.interactStatic,hi="undefined"!=typeof globalThis?globalThis:window;li.init(hi);var pi=Object.freeze({__proto__:null,edgeTarget:function(){},elements:function(){},grid:function(t){var e=[["x","y"],["left","top"],["right","bottom"],["width","height"]].filter((function(e){var i=e[0],n=e[1];return i in t||n in t})),i=function(i,n){for(var o=t.range,r=t.limits,s=void 0===r?{left:-1/0,right:1/0,top:-1/0,bottom:1/0}:r,a=t.offset,c=void 0===a?{x:0,y:0}:a,l={range:o,grid:t,x:null,y:null},d=0;d<e.length;d++){var h=e[d],p=h[0],u=h[1],f=Math.round((i-c.x)/t[p]),g=Math.round((n-c.y)/t[u]);l[p]=Math.max(s.left,Math.min(s.right,f*t[p]+c.x)),l[u]=Math.max(s.top,Math.min(s.bottom,g*t[u]+c.y))}return l};return i.grid=t,i.coordFields=e,i}}),ui={id:"snappers",install:function(t){var e=t.interactStatic;e.snappers=q(e.snappers||{},pi),e.createSnapGrid=e.snappers.grid}},fi=ui,gi={start:function(t){var e=t.state,n=t.rect,o=t.edges,r=t.pageCoords,s=e.options,a=s.ratio,c=s.enabled,l=e.options,d=l.equalDelta,h=l.modifiers;"preserve"===a&&(a=n.width/n.height),e.startCoords=q({},r),e.startRect=q({},n),e.ratio=a,e.equalDelta=d;var p=e.linkedEdges={top:o.top||o.left&&!o.bottom,left:o.left||o.top&&!o.right,bottom:o.bottom||o.right&&!o.top,right:o.right||o.bottom&&!o.left};if(e.xIsPrimaryAxis=!(!o.left&&!o.right),e.equalDelta){var u=(p.left?1:-1)*(p.top?1:-1);e.edgeSign={x:u,y:u}}else e.edgeSign={x:p.left?-1:1,y:p.top?-1:1};if(!1!==c&&q(o,p),null!=h&&h.length){var f=new ye(t.interaction);f.copyFrom(t.interaction.modification),f.prepareStates(h),e.subModification=f,f.startAll(i({},t))}},set:function(t){var e=t.state,n=t.rect,o=t.coords,r=e.linkedEdges,s=q({},o),a=e.equalDelta?mi:vi;if(q(t.edges,r),a(e,e.xIsPrimaryAxis,o,n),!e.subModification)return null;var c=q({},n);Y(r,c,{x:o.x-s.x,y:o.y-s.y});var l=e.subModification.setAll(i(i({},t),{},{rect:c,edges:r,pageCoords:o,prevCoords:o,prevRect:c})),d=l.delta;return l.changed&&(a(e,Math.abs(d.x)>Math.abs(d.y),l.coords,l.rect),q(o,l.coords)),l.eventProps},defaults:{ratio:"preserve",equalDelta:!1,modifiers:[],enabled:!1}};function mi(t,e,i){var n=t.startCoords,o=t.edgeSign;e?i.y=n.y+(i.x-n.x)*o.y:i.x=n.x+(i.y-n.y)*o.x}function vi(t,e,i,n){var o=t.startRect,r=t.startCoords,s=t.ratio,a=t.edgeSign;if(e){var c=n.width/s;i.y=r.y+(c-o.height)*a.y}else{var l=n.height*s;i.x=r.x+(l-o.width)*a.x}}var yi=_e(gi,"aspectRatio"),bi=function(){};bi._defaults={};var _i=bi;function xi(t,e,i){return w.func(t)?W(t,e.interactable,e.element,[i.x,i.y,e]):W(t,e.interactable,e.element)}var wi={start:function(t){var e=t.rect,i=t.startOffset,n=t.state,o=t.interaction,r=t.pageCoords,s=n.options,a=s.elementRect,c=q({left:0,top:0,right:0,bottom:0},s.offset||{});if(e&&a){var l=xi(s.restriction,o,r);if(l){var d=l.right-l.left-e.width,h=l.bottom-l.top-e.height;d<0&&(c.left+=d,c.right+=d),h<0&&(c.top+=h,c.bottom+=h)}c.left+=i.left-e.width*a.left,c.top+=i.top-e.height*a.top,c.right+=i.right-e.width*(1-a.right),c.bottom+=i.bottom-e.height*(1-a.bottom)}n.offset=c},set:function(t){var e=t.coords,i=t.interaction,n=t.state,o=n.options,r=n.offset,s=xi(o.restriction,i,e);if(s){var a=function(t){return!t||"left"in t&&"top"in t||((t=q({},t)).left=t.x||0,t.top=t.y||0,t.right=t.right||t.left+t.width,t.bottom=t.bottom||t.top+t.height),t}(s);e.x=Math.max(Math.min(a.right-r.right,e.x),a.left+r.left),e.y=Math.max(Math.min(a.bottom-r.bottom,e.y),a.top+r.top)}},defaults:{restriction:null,elementRect:null,offset:null,endOnly:!1,enabled:!1}},$i=_e(wi,"restrict"),ki={top:1/0,left:1/0,bottom:-1/0,right:-1/0},Si={top:-1/0,left:-1/0,bottom:1/0,right:1/0};function Ei(t,e){for(var i=0,n=["top","left","bottom","right"];i<n.length;i++){var o=n[i];o in t||(t[o]=e[o])}return t}var Ci={noInner:ki,noOuter:Si,start:function(t){var e,i=t.interaction,n=t.startOffset,o=t.state,r=o.options;r&&(e=K(xi(r.offset,i,i.coords.start.page))),e=e||{x:0,y:0},o.offset={top:e.y+n.top,left:e.x+n.left,bottom:e.y-n.bottom,right:e.x-n.right}},set:function(t){var e=t.coords,i=t.edges,n=t.interaction,o=t.state,r=o.offset,s=o.options;if(i){var a=q({},e),c=xi(s.inner,n,a)||{},l=xi(s.outer,n,a)||{};Ei(c,ki),Ei(l,Si),i.top?e.y=Math.min(Math.max(l.top+r.top,a.y),c.top+r.top):i.bottom&&(e.y=Math.max(Math.min(l.bottom+r.bottom,a.y),c.bottom+r.bottom)),i.left?e.x=Math.min(Math.max(l.left+r.left,a.x),c.left+r.left):i.right&&(e.x=Math.max(Math.min(l.right+r.right,a.x),c.right+r.right))}},defaults:{inner:null,outer:null,offset:null,endOnly:!1,enabled:!1}},Pi=_e(Ci,"restrictEdges"),Ti=q({get elementRect(){return{top:0,left:0,bottom:1,right:1}},set elementRect(t){}},wi.defaults),zi=_e({start:wi.start,set:wi.set,defaults:Ti},"restrictRect"),Ai={width:-1/0,height:-1/0},Oi={width:1/0,height:1/0},Mi=_e({start:function(t){return Ci.start(t)},set:function(t){var e=t.interaction,i=t.state,n=t.rect,o=t.edges,r=i.options;if(o){var s=G(xi(r.min,e,t.coords))||Ai,a=G(xi(r.max,e,t.coords))||Oi;i.options={endOnly:r.endOnly,inner:q({},Ci.noInner),outer:q({},Ci.noOuter)},o.top?(i.options.inner.top=n.bottom-s.height,i.options.outer.top=n.bottom-a.height):o.bottom&&(i.options.inner.bottom=n.top+s.height,i.options.outer.bottom=n.top+a.height),o.left?(i.options.inner.left=n.right-s.width,i.options.outer.left=n.right-a.width):o.right&&(i.options.inner.right=n.left+s.width,i.options.outer.right=n.left+a.width),Ci.set(t),i.options=r}},defaults:{min:null,max:null,endOnly:!1,enabled:!1}},"restrictSize"),Ii={start:function(t){var e,i=t.interaction,n=t.interactable,o=t.element,r=t.rect,s=t.state,a=t.startOffset,c=s.options,l=c.offsetWithOrigin?function(t){var e=t.interaction.element;return K(W(t.state.options.origin,null,null,[e]))||X(t.interactable,e,t.interaction.prepared.name)}(t):{x:0,y:0};if("startCoords"===c.offset)e={x:i.coords.start.page.x,y:i.coords.start.page.y};else{var d=W(c.offset,n,o,[i]);(e=K(d)||{x:0,y:0}).x+=l.x,e.y+=l.y}var h=c.relativePoints;s.offsets=r&&h&&h.length?h.map((function(t,i){return{index:i,relativePoint:t,x:a.left-r.width*t.x+e.x,y:a.top-r.height*t.y+e.y}})):[{index:0,relativePoint:null,x:e.x,y:e.y}]},set:function(t){var e=t.interaction,i=t.coords,n=t.state,o=n.options,r=n.offsets,s=X(e.interactable,e.element,e.prepared.name),a=q({},i),c=[];o.offsetWithOrigin||(a.x-=s.x,a.y-=s.y);for(var l=0,d=r;l<d.length;l++)for(var h=d[l],p=a.x-h.x,u=a.y-h.y,f=0,g=o.targets.length;f<g;f++){var m=o.targets[f],v=void 0;(v=w.func(m)?m(p,u,e._proxy,h,f):m)&&c.push({x:(w.number(v.x)?v.x:p)+h.x,y:(w.number(v.y)?v.y:u)+h.y,range:w.number(v.range)?v.range:o.range,source:m,index:f,offset:h})}for(var y={target:null,inRange:!1,distance:0,range:0,delta:{x:0,y:0}},b=0;b<c.length;b++){var _=c[b],x=_.range,$=_.x-a.x,k=_.y-a.y,S=Q($,k),E=S<=x;x===1/0&&y.inRange&&y.range!==1/0&&(E=!1),y.target&&!(E?y.inRange&&x!==1/0?S/x<y.distance/y.range:x===1/0&&y.range!==1/0||S<y.distance:!y.inRange&&S<y.distance)||(y.target=_,y.distance=S,y.range=x,y.inRange=E,y.delta.x=$,y.delta.y=k)}return y.inRange&&(i.x=y.target.x,i.y=y.target.y),n.closest=y,y},defaults:{range:1/0,targets:null,offset:null,offsetWithOrigin:!0,origin:null,relativePoints:null,endOnly:!1,enabled:!1}},Di=_e(Ii,"snap"),Ri={start:function(t){var e=t.state,i=t.edges,n=e.options;if(!i)return null;t.state={options:{targets:null,relativePoints:[{x:i.left?0:1,y:i.top?0:1}],offset:n.offset||"self",origin:{x:0,y:0},range:n.range}},e.targetFields=e.targetFields||[["width","height"],["x","y"]],Ii.start(t),e.offsets=t.state.offsets,t.state=e},set:function(t){var e=t.interaction,i=t.state,n=t.coords,o=i.options,r=i.offsets,s={x:n.x-r[0].x,y:n.y-r[0].y};i.options=q({},o),i.options.targets=[];for(var a=0,c=o.targets||[];a<c.length;a++){var l=c[a],d=void 0;if(d=w.func(l)?l(s.x,s.y,e):l){for(var h=0,p=i.targetFields;h<p.length;h++){var u=p[h],f=u[0],g=u[1];if(f in d||g in d){d.x=d[f],d.y=d[g];break}}i.options.targets.push(d)}}var m=Ii.set(t);return i.options=o,m},defaults:{range:1/0,targets:null,offset:null,endOnly:!1,enabled:!1}},ji=_e(Ri,"snapSize"),Li={aspectRatio:yi,restrictEdges:Pi,restrict:$i,restrictRect:zi,restrictSize:Mi,snapEdges:_e({start:function(t){var e=t.edges;return e?(t.state.targetFields=t.state.targetFields||[[e.left?"left":"right",e.top?"top":"bottom"]],Ri.start(t)):null},set:Ri.set,defaults:q(ve(Ri.defaults),{targets:void 0,range:void 0,offset:{x:0,y:0}})},"snapEdges"),snap:Di,snapSize:ji,spring:_i,avoid:_i,transform:_i,rubberband:_i},Ni={id:"modifiers",install:function(t){var e=t.interactStatic;for(var i in t.usePlugin($e),t.usePlugin(fi),e.modifiers=Li,Li){var n=Li[i],o=n._defaults,r=n._methods;o._methods=r,t.defaults.perAction[i]=o}}},Fi=Ni,Bi=function(t){c(i,t);var e=p(i);function i(t,n,r,s,a,c){var l;if(o(this,i),et(h(l=e.call(this,a)),r),r!==n&&et(h(l),n),l.timeStamp=c,l.originalEvent=r,l.type=t,l.pointerId=at(n),l.pointerType=ft(n),l.target=s,l.currentTarget=null,"tap"===t){var d=a.getPointerIndex(n);l.dt=l.timeStamp-a.pointers[d].downTime;var p=l.timeStamp-a.tapTime;l.double=!!a.prevTap&&"doubletap"!==a.prevTap.type&&a.prevTap.target===l.target&&p<500}else"doubletap"===t&&(l.dt=n.timeStamp-a.tapTime,l.double=!0);return l}return s(i,[{key:"_subtractOrigin",value:function(t){var e=t.x,i=t.y;return this.pageX-=e,this.pageY-=i,this.clientX-=e,this.clientY-=i,this}},{key:"_addOrigin",value:function(t){var e=t.x,i=t.y;return this.pageX+=e,this.pageY+=i,this.clientX+=e,this.clientY+=i,this}},{key:"preventDefault",value:function(){this.originalEvent.preventDefault()}}]),i}(mt),Ui={id:"pointer-events/base",before:["inertia","modifiers","auto-start","actions"],install:function(t){t.pointerEvents=Ui,t.defaults.actions.pointerEvents=Ui.defaults,q(t.actions.phaselessTypes,Ui.types)},listeners:{"interactions:new":function(t){var e=t.interaction;e.prevTap=null,e.tapTime=0},"interactions:update-pointer":function(t){var e=t.down,i=t.pointerInfo;!e&&i.hold||(i.hold={duration:1/0,timeout:null})},"interactions:move":function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;t.duplicate||i.pointerIsDown&&!i.pointerWasMoved||(i.pointerIsDown&&Hi(t),Vi({interaction:i,pointer:n,event:o,eventTarget:r,type:"move"},e))},"interactions:down":function(t,e){!function(t,e){for(var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.pointerIndex,a=i.pointers[s].hold,c=U(r),l={interaction:i,pointer:n,event:o,eventTarget:r,type:"hold",targets:[],path:c,node:null},d=0;d<c.length;d++){var h=c[d];l.node=h,e.fire("pointerEvents:collect-targets",l)}if(l.targets.length){for(var p=1/0,u=0,f=l.targets;u<f.length;u++){var g=f[u].eventable.options.holdDuration;g<p&&(p=g)}a.duration=p,a.timeout=setTimeout((function(){Vi({interaction:i,eventTarget:r,pointer:n,event:o,type:"hold"},e)}),p)}}(t,e),Vi(t,e)},"interactions:up":function(t,e){Hi(t),Vi(t,e),function(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget;i.pointerWasMoved||Vi({interaction:i,eventTarget:r,pointer:n,event:o,type:"tap"},e)}(t,e)},"interactions:cancel":function(t,e){Hi(t),Vi(t,e)}},PointerEvent:Bi,fire:Vi,collectEventTargets:qi,defaults:{holdDuration:600,ignoreFrom:null,allowFrom:null,origin:{x:0,y:0}},types:{down:!0,move:!0,up:!0,cancel:!0,tap:!0,doubletap:!0,hold:!0}};function Vi(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.type,a=t.targets,c=void 0===a?qi(t,e):a,l=new Bi(s,n,o,r,i,e.now());e.fire("pointerEvents:new",{pointerEvent:l});for(var d={interaction:i,pointer:n,event:o,eventTarget:r,targets:c,type:s,pointerEvent:l},h=0;h<c.length;h++){var p=c[h];for(var u in p.props||{})l[u]=p.props[u];var f=X(p.eventable,p.node);if(l._subtractOrigin(f),l.eventable=p.eventable,l.currentTarget=p.node,p.eventable.fire(l),l._addOrigin(f),l.immediatePropagationStopped||l.propagationStopped&&h+1<c.length&&c[h+1].node!==l.currentTarget)break}if(e.fire("pointerEvents:fired",d),"tap"===s){var g=l.double?Vi({interaction:i,pointer:n,event:o,eventTarget:r,type:"doubletap"},e):l;i.prevTap=g,i.tapTime=g.timeStamp}return l}function qi(t,e){var i=t.interaction,n=t.pointer,o=t.event,r=t.eventTarget,s=t.type,a=i.getPointerIndex(n),c=i.pointers[a];if("tap"===s&&(i.pointerWasMoved||!c||c.downTarget!==r))return[];for(var l=U(r),d={interaction:i,pointer:n,event:o,eventTarget:r,type:s,path:l,targets:[],node:null},h=0;h<l.length;h++){var p=l[h];d.node=p,e.fire("pointerEvents:collect-targets",d)}return"hold"===s&&(d.targets=d.targets.filter((function(t){var e,n;return t.eventable.options.holdDuration===(null==(e=i.pointers[a])||null==(n=e.hold)?void 0:n.duration)}))),d.targets}function Hi(t){var e=t.interaction,i=t.pointerIndex,n=e.pointers[i].hold;n&&n.timeout&&(clearTimeout(n.timeout),n.timeout=null)}var Wi=Object.freeze({__proto__:null,default:Ui});function Ki(t){var e=t.interaction;e.holdIntervalHandle&&(clearInterval(e.holdIntervalHandle),e.holdIntervalHandle=null)}var Gi={id:"pointer-events/holdRepeat",install:function(t){t.usePlugin(Ui);var e=t.pointerEvents;e.defaults.holdRepeatInterval=0,e.types.holdrepeat=t.actions.phaselessTypes.holdrepeat=!0},listeners:["move","up","cancel","endall"].reduce((function(t,e){return t["pointerEvents:".concat(e)]=Ki,t}),{"pointerEvents:new":function(t){var e=t.pointerEvent;"hold"===e.type&&(e.count=(e.count||0)+1)},"pointerEvents:fired":function(t,e){var i=t.interaction,n=t.pointerEvent,o=t.eventTarget,r=t.targets;if("hold"===n.type&&r.length){var s=r[0].eventable.options.holdRepeatInterval;s<=0||(i.holdIntervalHandle=setTimeout((function(){e.pointerEvents.fire({interaction:i,eventTarget:o,type:"hold",pointer:n,event:n},e)}),s))}}})},Yi=Gi,Xi={id:"pointer-events/interactableTargets",install:function(t){var e=t.Interactable;e.prototype.pointerEvents=function(t){return q(this.events.options,t),this};var i=e.prototype._backCompatOption;e.prototype._backCompatOption=function(t,e){var n=i.call(this,t,e);return n===this&&(this.events.options[t]=e),n}},listeners:{"pointerEvents:collect-targets":function(t,e){var i=t.targets,n=t.node,o=t.type,r=t.eventTarget;e.interactables.forEachMatch(n,(function(t){var e=t.events,s=e.options;e.types[o]&&e.types[o].length&&t.testIgnoreAllow(s,n,r)&&i.push({node:n,eventable:e,props:{interactable:t}})}))},"interactable:new":function(t){var e=t.interactable;e.events.getRect=function(t){return e.getRect(t)}},"interactable:set":function(t,e){var i=t.interactable,n=t.options;q(i.events.options,e.pointerEvents.defaults),q(i.events.options,n.pointerEvents||{})}}},Ji=Xi,Zi={id:"pointer-events",install:function(t){t.usePlugin(Wi),t.usePlugin(Yi),t.usePlugin(Ji)}},Qi=Zi,tn={id:"reflow",install:function(t){var e=t.Interactable;t.actions.phases.reflow=!0,e.prototype.reflow=function(e){return function(t,e,i){for(var n=t.getAllElements(),o=i.window.Promise,r=o?[]:null,s=function(){var s=n[a],c=t.getRect(s);if(!c)return 1;var l,d=_t(i.interactions.list,(function(i){return i.interacting()&&i.interactable===t&&i.element===s&&i.prepared.name===e.name}));if(d)d.move(),r&&(l=d._reflowPromise||new o((function(t){d._reflowResolve=t})));else{var h=G(c),p=function(t){return{coords:t,get page(){return this.coords.page},get client(){return this.coords.client},get timeStamp(){return this.coords.timeStamp},get pageX(){return this.coords.page.x},get pageY(){return this.coords.page.y},get clientX(){return this.coords.client.x},get clientY(){return this.coords.client.y},get pointerId(){return this.coords.pointerId},get target(){return this.coords.target},get type(){return this.coords.type},get pointerType(){return this.coords.pointerType},get buttons(){return this.coords.buttons},preventDefault:function(){}}}({page:{x:h.x,y:h.y},client:{x:h.x,y:h.y},timeStamp:i.now()});l=function(t,e,i,n,o){var r=t.interactions.new({pointerType:"reflow"}),s={interaction:r,event:o,pointer:o,eventTarget:i,phase:"reflow"};r.interactable=e,r.element=i,r.prevEvent=o,r.updatePointer(o,o,i,!0),nt(r.coords.delta),Gt(r.prepared,n),r._doPhase(s);var a=t.window.Promise,c=a?new a((function(t){r._reflowResolve=t})):void 0;return r._reflowPromise=c,r.start(n,e,i),r._interacting?(r.move(s),r.end(o)):(r.stop(),r._reflowResolve()),r.removePointer(o,o),c}(i,t,s,e,p)}r&&r.push(l)},a=0;a<n.length&&!s();a++);return r&&o.all(r).then((function(){return t}))}(this,e,t)}},listeners:{"interactions:stop":function(t,e){var i=t.interaction;"reflow"===i.pointerType&&(i._reflowResolve&&i._reflowResolve(),function(t,e){t.splice(t.indexOf(e),1)}(e.interactions.list,i))}}},en=tn;if(di.use(ge),di.use(Re),di.use(Qi),di.use(Ue),di.use(Fi),di.use(pe),di.use(Nt),di.use(Wt),di.use(en),di.default=di,"object"===n(t)&&t)try{t.exports=di}catch(e){}return di.default=di,di}()),fs.exports;var t}var ms=ps(gs());let vs=class extends lt{constructor(){super(...arguments),this.progress=0,this.reverse=!1,this.min=0,this.max=100,this.showStipes=!1,this.tiltProgress=0,this.height=0,this.startY=0,this.currentProgress=0,this.active=!1,this.moved=!1}async updated(t){t.has("progress")&&(this.currentProgress=this.progress,await this.requestUpdate()),t.has("tiltProgress")&&this.targetRef.style.setProperty("--jalousie-stripe-percentage",`${this.tiltProgress}%`)}initComponent(){if(!this.targetRef)return;this.height=this.targetRef.offsetHeight;const t=ms(this.targetRef);t.draggable({listeners:{onstart:this.onDragStart.bind(this),move:this.onDragMove.bind(this),onend:this.onDragEnd.bind(this)}}),t.on("dragmove",this.onDragMove.bind(this)),t.on("dragend",this.onDragEnd.bind(this)),t.on("dragstart",this.onDragStart.bind(this)),this.targetRef.addEventListener("click",(t=>{this.moved&&(t.preventDefault(),t.stopImmediatePropagation(),this.moved=!1)}),!0)}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}calculateValue(t){const e=t.pageY-this.startY;Math.abs(e)>5&&(this.moved=!0);const i=(this.reverse?e:-e)/this.height*(this.max-this.min),n=this.progress+i;return Math.min(Math.max(n,this.min),this.max)}onDragStart(t){this.startY=t.page.y,this.active=!0,this.moved=!1}async onDragMove(t){this.currentProgress=this.calculateValue(t),await this.requestUpdate()}async onDragEnd(t){t.stopPropagation(),t.preventDefault(),this.currentProgress=this.calculateValue(t),this.dispatchEvent(new CustomEvent("update",{detail:this.currentProgress})),this.active=!0,await this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.targetRef&&ms(this.targetRef).unset()}render(){const t=this.reverse?`bottom: ${100-this.currentProgress}%;`:`top: ${100-this.currentProgress}%;`;return q`
      <div class="progress-overlay ${this.reverse?"progress-overlay--reverse":""}">
        <div
          class="progress-overlay__bar ${this.active?"progress-overlay__bar--active":""} ${this.showStipes&&this.tiltProgress<100?"progress-overlay__bar--tilt":""}"
          .style="${t}"
        ></div>
      </div>
    `}};vs.styles=a`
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
  `,t([ft({type:Number})],vs.prototype,"progress",void 0),t([ft({type:Boolean})],vs.prototype,"reverse",void 0),t([ft({type:Number})],vs.prototype,"min",void 0),t([ft({type:Number})],vs.prototype,"max",void 0),t([ft({type:Boolean})],vs.prototype,"showStipes",void 0),t([ft({type:Number})],vs.prototype,"tiltProgress",void 0),t([vt(".progress-overlay")],vs.prototype,"targetRef",void 0),vs=t([ht("hd-progress-overlay")],vs);let ys=class extends lt{constructor(){super(...arguments),this.model=!1,this.size="default",this.colored=!1}_toggle(){this.model=!this.model,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}render(){return q`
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
    `}};ys.styles=a`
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
  `,t([ft({type:Boolean,reflect:!0})],ys.prototype,"model",void 0),t([ft({type:String})],ys.prototype,"size",void 0),t([ft({type:Boolean})],ys.prototype,"colored",void 0),ys=t([ht("hd-toggle-switch")],ys);class bs extends lt{setConfig(t){if(!t.entity)throw new Error("Entity must be specified");this.config=t}get entity(){return this.stateObj??void 0}get displayName(){return this.config.name||this.entity?.attributes.friendly_name||this.hass?.entities?.[this.config.entity]?.name||this.config.entity}get icon(){return this.config.icon||mn(this.config.entity,this.stateObj,this.hass?.entities?.[this.config.entity]?.icon)}get unavailable(){return void 0===this.stateObj||this.stateObj?.state===wt}get stateText(){return null===this.stateObj?"":this.stateObj?this.hass.formatEntityState(this.stateObj):It(this.hass)("state.unavailable")}}t([ft({attribute:!1})],bs.prototype,"hass",void 0),t([ft({attribute:!1})],bs.prototype,"config",void 0),t([gt(),sn({entityIdPath:["config","entity"]})],bs.prototype,"stateObj",void 0);let _s=class extends bs{constructor(){super(...arguments),this.supportsBrightness=!1,this.supportsColorTemp=!1,this.brightness=0,this.colorTempKelvin=0}get _brightnessPercentage(){return this.brightness/255*100}initComponent(){var t;this.entity&&this.baseActionCardRef&&(this.supportsBrightness=(t=this.entity,t.attributes.supported_color_modes?.some((t=>Et.includes(t)))||!1),this.supportsColorTemp=((t,e)=>t.attributes.supported_color_modes?.includes(e)||!1)(this.entity,"color_temp"),this.brightness=this.entity.attributes.brightness||0,this.colorTempKelvin=this.entity.attributes.color_temp_kelvin||0)}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}updated(t){t.has("stateObj")&&(this.brightness=this.entity?.attributes?.brightness||0,this.colorTempKelvin=this.entity?.attributes?.color_temp_kelvin||0)}handleDimmableClick(){this.supportsColorTemp?this.openModal():this.handleClick()}handleCardClick(){this.supportsBrightness||this.handleClick()}handleClick(){const t=this.config.entity.split(".")[0];this.hass.callService(t,"on"===this.entity?.state?"turn_off":"turn_on",{entity_id:this.config.entity})}handleProgressOverlayChange(t){null!==t.detail&&this.updateBrightness(t.detail)}updateBrightness(t){const e=this.config.entity.split(".")[0];this.hass.callService(e,"turn_on",{entity_id:this.config.entity,brightness_pct:t})}openModal(){this.modalRef?.showModal()}render(){if(!this.hass||!this.config)return q``;const t=this.displayName,e=this.icon,i="on"===this.entity?.state;return q`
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
        ${this.config?.quick_action?q` <hd-toggle-switch slot="action" .model="${i}" @change="${this.handleClick}" size="large" /> `:""}
        ${this.supportsBrightness?q` 
            <hd-progress-overlay 
              slot="overlay" 
              .progress="${this._brightnessPercentage}" 
              @update="${this.handleProgressOverlayChange}" 
              @click="${this.handleDimmableClick}"
            /> `:""}
      </hd-base-action-card>

      <hd-modal .title=${t} .hass=${this.hass}>
        ${this.supportsColorTemp?q`
              <hd-light-card-color-temp-controls
                .entity=${this.entity}
                .hass=${this.hass}
                .icon=${e}
              />
            `:""}
      </hd-modal>
    `}disconnectedCallback(){super.disconnectedCallback()}};_s.styles=a`
    .light-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `,t([vt("hd-base-action-card")],_s.prototype,"baseActionCardRef",void 0),t([vt("hd-modal")],_s.prototype,"modalRef",void 0),t([gt()],_s.prototype,"supportsBrightness",void 0),t([gt()],_s.prototype,"supportsColorTemp",void 0),t([gt()],_s.prototype,"brightness",void 0),t([gt()],_s.prototype,"colorTempKelvin",void 0),_s=t([ht("hd-light-card")],_s);const xs=a`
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
`;let ws=class extends lt{onChange(t){const e=t.detail;this.hass.callService("cover","set_cover_position",{entity_id:this.entity?.entity_id,position:100-e})}onTiltChange(t){const e=t.detail;this.hass.callService("cover","set_cover_tilt_position",{entity_id:this.entity?.entity_id,tilt_position:100-e})}onOpen(t){t.stopPropagation(),this.hass.callService("cover","open_cover",{entity_id:this.entity.entity_id})}onClose(t){t.stopPropagation(),this.hass.callService("cover","close_cover",{entity_id:this.entity.entity_id})}onStop(t){t.stopPropagation(),this.hass.callService("cover","stop_cover",{entity_id:this.entity.entity_id})}render(){const t=It(this.hass),e=100-(this.entity?.attributes?.current_position||0),i=100-(this.entity?.attributes?.current_tilt_position||0);return q`
      <div class="vertical-list">
        <div class="horizontal-list">
          <div class="horizontal-list__item">
              <div class="light-color-temp-controls__label">${t("card.cover.position")}</div>
              <div class="light-color-temp-controls__value">
                <hd-slider-input
                    orientation="vertical"
                    class="light-color-temp-control"
                    .value=${e}
                    .disabled=${!St(this.entity)}
                    .inactive=${!kt(this.entity)}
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
                    .disabled=${!St(this.entity)}
                    .inactive=${!kt(this.entity)}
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
    `}static get styles(){return[ii,xs,a``]}};t([ft({attribute:!1})],ws.prototype,"hass",void 0),t([ft({attribute:!1})],ws.prototype,"entity",void 0),ws=t([ht("hd-cover-card-tilt-controls")],ws);let $s=class extends bs{constructor(){super(...arguments),this.position=0,this.tiltPosition=0}initComponent(){this.entity&&this.baseActionCardRef&&(this.position=100-this.entity?.attributes?.current_position||0,this.tiltPosition=this.entity?.attributes?.current_tilt_position||0)}get supportsTilt(){return!!this.entity&&(bt(this.entity,16)||bt(this.entity,32)||bt(this.entity,64))}connectedCallback(){super.connectedCallback(),this.initComponent()}firstUpdated(){this.initComponent()}updated(t){if(t.has("stateObj")){const t=this.entity?.attributes?.current_position||0;this.position=100-t,this.tiltPosition=this.entity?.attributes?.current_tilt_position||0}}handleProgressOverlayChange(t){null!==t.detail&&this.updatePosition(100-t.detail)}updatePosition(t){const e=this.config.entity.split(".")[0];this.hass.callService(e,"set_cover_position",{entity_id:this.entity?.entity_id,position:t})}handleDimmableClick(){this.supportsTilt&&this.openModal()}openModal(){this.modalRef?.showModal()}render(){if(!this.hass||!this.config)return q``;const t=It(this.hass),e=this.displayName,i=this.icon,n=this.config?.min_position||5,o=this.position>n;return q`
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
        ${this.supportsTilt?q` 
            <hd-cover-card-tilt-controls 
              .entity=${this.entity}
              .hass=${this.hass}
              .icon=${i}
            /> `:""}
      </hd-modal>
    `}disconnectedCallback(){super.disconnectedCallback()}};$s.styles=a`
    .cover-card {
      --base-action-card-active-background: #85B639;
      --base-action-card-active-color: #17161c;
    }
  `,t([vt("hd-base-action-card")],$s.prototype,"baseActionCardRef",void 0),t([vt("hd-modal")],$s.prototype,"modalRef",void 0),t([gt()],$s.prototype,"position",void 0),t([gt()],$s.prototype,"tiltPosition",void 0),$s=t([ht("hd-cover-card")],$s);const ks=270,Ss=90+(360-ks)/2,Es=145,Cs=t=>t*Math.PI/180;function Ps(t,e=Es){const i=Cs(Ss+ks*t);return{x:e*Math.cos(i),y:e*Math.sin(i)}}function Ts(t,e,i){return i<=e?0:Math.min(1,Math.max(0,(t-e)/(i-e)))}function zs(t,e,i,n){const o=n>0?e+Math.round((t-e)/n)*n:t,r=Math.min(i,Math.max(e,o));return Number(r.toFixed(function(t){const[,e=""]=String(t).split(".");return e.length}(n)))}const As=t=>String(Number(t.toFixed(2))||0);function Os(t,e,i=Es){const n=Ps(t,i),o=Ps(e,i),r=(e-t)*ks>180?1:0;return`M ${As(n.x)} ${As(n.y)} A ${i} ${i} 0 ${r} 1 ${As(o.x)} ${As(o.y)}`}const Ms={auto:"full",cool:"end",dry:"full",fan_only:"full",heat:"start",heat_cool:"full",off:"full"};function Is(t){const e=(t.attributes.hvac_modes??[]).filter((t=>["heat","cool","heat_cool"].includes(t))),i=t.state,n=1===e.length&&["off","auto"].includes(i)?e[0]:i;return Ms[n]??"full"}const Ds={heat:"#ff9800",cool:"#2196f3",heat_cool:"#ffc107",dry:"#ffc107",auto:"#4caf50",fan_only:"#00bcd4",off:"#bdbdbd"};const Rs=165,js=Math.ceil(Ps(0,Es).y)+20,Ls=Rs+js;let Ns=class extends lt{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.step=1,this.mode="full",this.disabled=!1,this.label="",this.valueText="",this._lastFraction=0,this._swallowClick=!1,this._moved=!1,this._onClick=t=>{this._swallowClick&&(this._swallowClick=!1,t.stopPropagation())}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._onClick,!0)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this._onClick,!0)}willUpdate(t){t.has("value")&&void 0===this._pointerId&&(this._pending=void 0)}firstUpdated(){this.renderRoot.querySelector(".hit")?.addEventListener("touchstart",(t=>t.cancelable&&t.preventDefault()),{passive:!1})}get shownValue(){return this._pending??zs(this.value,this.min,this.max,this.step)}pointerPoint(t){const e=this._svg?.getBoundingClientRect();if(e?.width&&e.height)return{x:(t.clientX-e.left)/e.width*330-Rs,y:(t.clientY-e.top)/e.height*Ls-Rs}}moveTo(t){const e=this.pointerPoint(t);if(!e)return;let i=function(t,e){const i=((180*Math.atan2(e,t)/Math.PI-Ss)%360+360)%360;return i<=ks?i/ks:i<ks+(360-ks)/2?1:0}(e.x,e.y);Math.abs(i-this._lastFraction)>.5&&(i=this._lastFraction>.5?1:0),this._lastFraction=i,this.setPending(function(t,e,i,n){return zs(e+t*(i-e),e,i,n)}(i,this.min,this.max,this.step))}setPending(t){t!==this.shownValue&&(this._pending=t,this._moved=!0,this.fire("value-changing",t))}commit(){this._moved&&(this._moved=!1,this.fire("value-changed",this.shownValue))}fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:{value:e},bubbles:!0,composed:!0}))}_onPointerDown(t){this.disabled||void 0!==this._pointerId||(t.preventDefault(),t.stopPropagation(),this._swallowClick=!0,this._pointerId=t.pointerId,t.target.setPointerCapture(t.pointerId),this._lastFraction=Ts(this.shownValue,this.min,this.max),this.moveTo(t))}_onPointerMove(t){t.pointerId===this._pointerId&&(t.preventDefault(),this.moveTo(t))}_onPointerUp(t){if(t.pointerId!==this._pointerId)return;this._pointerId=void 0;const e=t.target;e.hasPointerCapture?.(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.commit()}_onKeyDown(t){if(this.disabled)return;const e=Math.max(this.step,(this.max-this.min)/10),i={ArrowUp:this.shownValue+this.step,ArrowRight:this.shownValue+this.step,ArrowDown:this.shownValue-this.step,ArrowLeft:this.shownValue-this.step,PageUp:this.shownValue+e,PageDown:this.shownValue-e,Home:this.min,End:this.max};t.key in i&&(t.preventDefault(),this.setPending(zs(i[t.key],this.min,this.max,this.step)))}_onKeyUp(t){"Tab"!==t.key&&this.commit()}render(){const t=this.shownValue,e=Ts(t,this.min,this.max),i=Ps(e,Es),n="start"===this.mode&&e>0?Os(0,e):"end"===this.mode&&e<1?Os(e,1):void 0,o=void 0!==this.current&&Number.isFinite(this.current)?Ps(Ts(this.current,this.min,this.max),Es):void 0;return q`<svg
      viewBox="${-165} ${-165} ${330} ${Ls}"
      role="slider"
      tabindex=${this.disabled?-1:0}
      aria-label=${this.label||K}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${t}
      aria-valuetext=${this.valueText||K}
      aria-disabled=${this.disabled?"true":"false"}
      @pointerdown=${this._onPointerDown}
      @pointermove=${this._onPointerMove}
      @pointerup=${this._onPointerUp}
      @pointercancel=${this._onPointerUp}
      @keydown=${this._onKeyDown}
      @keyup=${this._onKeyUp}
    >
      <path class="background" d=${Os(0,1)}></path>
      ${n?H`<path class="filled" d=${n}></path>`:K}
      ${o?H`<circle class="current" cx=${o.x} cy=${o.y} r="4"></circle>`:K}
      <circle class="handle-border" cx=${i.x} cy=${i.y} r="16"></circle>
      <circle class="handle" cx=${i.x} cy=${i.y} r="10"></circle>
      <path class="hit" d=${Os(0,1)}></path>
    </svg>`}};Ns.styles=a`
    :host {
      display: block;
      aspect-ratio: ${s(`330 / ${Ls}`)};
      --circular-slider-color: #ff9800;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      outline: none;
      /* Only the ring takes the pointer; its middle belongs to what lies beneath. */
      pointer-events: none;
    }

    path {
      fill: none;
      stroke-linecap: round;
      stroke-width: 24px;
    }

    .background {
      stroke: var(--circular-slider-background, var(--circular-slider-color));
      opacity: var(--circular-slider-background-opacity, 0.3);
    }

    .filled {
      stroke: var(--circular-slider-color);
    }

    .current {
      fill: var(--circular-slider-current, rgba(255, 255, 255, 0.8));
    }

    .handle-border {
      fill: var(--circular-slider-color);
    }

    .handle {
      fill: var(--circular-slider-handle, #fff);
    }

    .handle,
    .handle-border {
      transition: none;
    }

    svg:focus-visible .handle-border {
      stroke: var(--circular-slider-handle, #fff);
      stroke-width: 4px;
    }

    /* A wide, invisible stroke along the ring that takes the pointer; touches on it do not scroll the page. */
    .hit {
      stroke: transparent;
      stroke-width: 72px;
      stroke-linecap: butt;
      pointer-events: stroke;
      touch-action: none;
      cursor: pointer;
    }

    :host([disabled]) .hit {
      pointer-events: none;
    }

    :host([disabled]) .handle,
    :host([disabled]) .handle-border {
      display: none;
    }
  `,t([ft({type:Number})],Ns.prototype,"value",void 0),t([ft({type:Number})],Ns.prototype,"min",void 0),t([ft({type:Number})],Ns.prototype,"max",void 0),t([ft({type:Number})],Ns.prototype,"step",void 0),t([ft({type:Number})],Ns.prototype,"current",void 0),t([ft({type:String})],Ns.prototype,"mode",void 0),t([ft({type:Boolean,reflect:!0})],Ns.prototype,"disabled",void 0),t([ft({type:String})],Ns.prototype,"label",void 0),t([ft({type:String})],Ns.prototype,"valueText",void 0),t([gt()],Ns.prototype,"_pending",void 0),t([vt("svg")],Ns.prototype,"_svg",void 0),Ns=t([ht("hd-circular-slider")],Ns);const Fs=["1x1","2x1"],Bs={off:"mdi:power",heat:"mdi:fire",cool:"mdi:snowflake",heat_cool:"mdi:sun-snowflake-variant",auto:"mdi:thermostat-auto",dry:"mdi:water-percent",fan_only:"mdi:fan"};let Us=class extends bs{willUpdate(t){if(t.has("stateObj")){this.entity&&this.style.setProperty("--climate-color","off"===(e=this.entity).state?Ds.off:"end"===Is(e)?Ds.cool:"start"===Is(e)?Ds.heat:Ds[e.state]??Ds.off);const i=t.get("stateObj");i?.attributes.temperature!==this.entity?.attributes.temperature&&(this._target=void 0)}var e}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._stepTimer)}get unit(){return this.hass.config?.unit_system?.temperature??"°C"}get step(){return this.entity?(t=this.entity,e=this.unit,t.attributes.target_temp_step||("°F"===e?1:.5)):.5;var t,e}get isOff(){return"off"===this.entity?.state}get target(){return this._target??(this.entity?function(t){const e=t.attributes.temperature;return"number"==typeof e&&Number.isFinite(e)?e:void 0}(this.entity):void 0)}formatTemperature(t,e=!0){if(void 0===t||!Number.isFinite(t))return"–";const[,i=""]=String(this.step).split("."),n=new Intl.NumberFormat(this.hass.locale?.language,{minimumFractionDigits:Math.min(i.length,1),maximumFractionDigits:i.length}).format(t);return e?`${n} ${this.unit}`:n}get activityText(){const t=this.entity;return this.unavailable||!t?this.stateText:t.attributes.hvac_action&&!this.isOff?this.hass.formatEntityAttributeValue(t,"hvac_action"):this.stateText}get rangeText(){const{target_temp_low:t,target_temp_high:e}=this.entity?.attributes??{};if("number"==typeof t&&"number"==typeof e)return`${this.formatTemperature(t,!1)} – ${this.formatTemperature(e)}`}statusText(t){if(this.unavailable)return this.stateText;const e=[this.activityText],i=this.entity?.attributes.current_temperature;if("number"==typeof i&&e.push(this.formatTemperature(i)),t&&!this.isOff){const t=void 0!==this.target?this.formatTemperature(this.target):this.rangeText;t&&e.push(It(this.hass)("card.climate.target",{temperature:t}))}return e.join(" · ")}setTemperature(t){this._target=t,this.hass.callService("climate","set_temperature",{entity_id:this.config.entity,temperature:t})}stepTemperature(t){const e=this.entity,i=this.target;if(!e||void 0===i)return;const{min_temp:n,max_temp:o}=e.attributes;this._target=zs(i+t*this.step,n,o,this.step),clearTimeout(this._stepTimer),this._stepTimer=setTimeout((()=>{void 0!==this._target&&this.setTemperature(this._target)}),800)}setHvacMode(t){this.hass.callService("climate","set_hvac_mode",{entity_id:this.config.entity,hvac_mode:t})}openModal(){this._modal?.showModal()}renderSlider(t){const e=this.entity,i=this.target;if(!e||void 0===i)return K;const n=It(this.hass);return q`<hd-circular-slider
      class=${t?"climate-modal__slider":"climate-card__ring"}
      slot=${t?K:"overlay"}
      .mode=${Is(e)}
      .value=${i}
      .min=${e.attributes.min_temp}
      .max=${e.attributes.max_temp}
      .step=${this.step}
      .current=${e.attributes.current_temperature}
      .disabled=${this.isOff||this.unavailable}
      .label=${n("card.climate.target_temperature")}
      .valueText=${this.formatTemperature(i)}
      @value-changing=${t=>this._target=t.detail.value}
      @value-changed=${t=>this.setTemperature(t.detail.value)}
    ></hd-circular-slider>`}renderModalContent(){const t=It(this.hass),e=this.entity,i=this.target,n=[...e?.attributes.hvac_modes??[]],o=(t,e,i)=>q`<button class="round-button" title=${e} aria-label=${e} @click=${i}>
        <ha-icon .icon=${t}></ha-icon>
      </button>`;return q`<div class="climate-modal">
      ${void 0!==i?q`<div class="climate-modal__thermostat">
              ${this.renderSlider(!0)}
              <div class="climate-modal__readout">
                <span class="climate-modal__activity">${this.activityText}</span>
                <span class="climate-modal__target"
                  >${this.formatTemperature(i,!1)}<small>${this.unit}</small></span
                >
                <span class="climate-modal__current"
                  >${t("card.climate.current",{temperature:this.formatTemperature(e?.attributes.current_temperature)})}</span
                >
              </div>
            </div>
            ${this.isOff?K:q`<div class="climate-modal__steps">
                  ${o("mdi:minus",t("card.climate.decrease"),(()=>this.stepTemperature(-1)))}
                  ${o("mdi:plus",t("card.climate.increase"),(()=>this.stepTemperature(1)))}
                </div>`}`:q`<p class="climate-modal__status">${this.statusText(!0)}</p>`}
      ${n.length>1?q`<div class="climate-modal__item">
            <div class="climate-modal__label">${t("card.climate.mode")}</div>
            <div class="climate-modal__modes">
              ${n.map((t=>q`<hd-base-button-card
                    wide
                    icon=${t===e?.state?"mdi:radiobox-marked":Bs[t]??"mdi:thermostat"}
                    label=${e?this.hass.formatEntityState(e,t):t}
                    @click=${()=>this.setHvacMode(t)}
                  ></hd-base-button-card>`))}
            </div>
          </div>`:K}
    </div>`}render(){if(!this.hass||!this.config)return q``;const t=It(this.hass),e=this.displayName,i=!Fs.includes(this.config.size??"")&&void 0!==this.target,n="1x1"===this.config.size&&void 0!==this.target;return q`
      <hd-base-action-card
        class="climate-card ${i?"climate-card--ring":""}"
        @click=${this.openModal}
        @chevron-click=${this.openModal}
        .active=${!this.isOff&&!this.unavailable}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${e}
        .subline=${this.statusText(!i)}
        .chevron=${!0}
        .chevronLabel=${t("edit.more_info")}
      >
        ${i?this.renderSlider(!1):K}
        ${i||n?q`<span slot="icon" class="climate-card__target"
              >${this.formatTemperature(this.target,!1)}<small>${this.unit}</small></span
            >`:K}
      </hd-base-action-card>

      <hd-modal .title=${e} .hass=${this.hass}>${this.renderModalContent()}</hd-modal>
    `}};Us.styles=[ii,a`
      :host {
        display: block;
        height: 100%;
      }

      .climate-card {
        --base-action-card-active-background: var(--climate-color, #ff9800);
        --base-action-card-active-color: #17161c;
      }

      /* On the card the ring takes the card's colours: dark on the active card, light on the grey one. */
      .climate-card__ring {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 92%;
        transform: translate(-50%, -50%);
        --circular-slider-color: #17161c;
        --circular-slider-background: #17161c;
        --circular-slider-background-opacity: 0.2;
        --circular-slider-current: rgba(23, 22, 28, 0.6);
      }

      .climate-card__ring[disabled] {
        --circular-slider-color: rgba(255, 255, 255, 0.35);
        --circular-slider-background: #fff;
        --circular-slider-background-opacity: 0.12;
        --circular-slider-current: rgba(255, 255, 255, 0.6);
      }

      .climate-card__target {
        font-size: min(2rem, 22cqw);
        font-weight: 500;
        line-height: 1.2;
      }

      .climate-card__target small,
      .climate-modal__target small {
        font-size: 0.5em;
        font-weight: 400;
        vertical-align: top;
        margin-left: 2px;
      }

      /* The labels stay inside the ring: a share of the card's width (the card is a size container). */
      .climate-card--ring {
        --base-action-card-labels-max-width: 72cqw;
      }

      .climate-modal {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        width: 100%;
        max-width: 360px;
        text-align: center;
      }

      .climate-modal__thermostat {
        position: relative;
        width: min(320px, 80vw);
      }

      /* In the modal the ring has the colour of the mode, as in HA. */
      /* In the modal the ring has the colour of the mode, as the card has. */
      .climate-modal__slider {
        width: 100%;
        --circular-slider-color: var(--climate-color, #ff9800);
      }

      .climate-modal__readout {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        pointer-events: none;
      }

      .climate-modal__target {
        font-size: 3.5rem;
        font-weight: 500;
        line-height: 1;
      }

      .climate-modal__activity,
      .climate-modal__current {
        opacity: 0.7;
      }

      .climate-modal__status {
        margin: 0;
        font-size: 1.25rem;
      }

      .climate-modal__steps {
        display: flex;
        gap: 16px;
      }

      .climate-modal__item {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        text-align: left;
      }

      .climate-modal__modes {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `],t([vt("hd-modal")],Us.prototype,"_modal",void 0),t([gt()],Us.prototype,"_target",void 0),Us=t([ht("hd-climate-card")],Us);const Vs=["locked","unlocked","jammed","locking","unlocking","open","opening"],qs=["unlocked","unlocking","open","opening","jammed"];let Hs=class extends bs{get lockState(){return this.entity?.state}get isLocked(){return"locked"===this.lockState||"locking"===this.lockState}get supportsOpen(){return!!this.entity&&bt(this.entity,1)}callLock(t){this.hass.callService("lock",t,{entity_id:this.config.entity})}handleClick(){this.isLocked?this.openModal():this.callLock("lock")}openModal(){this._confirm=void 0,this._modal?.showModal()}confirm(){this._confirm&&(this.callLock(this._confirm),this._confirm=void 0,this._modal?.hideModal())}lockFromModal(){this.callLock("lock"),this._modal?.hideModal()}get statusText(){const t=this.lockState;return!this.unavailable&&t&&Vs.includes(t)?It(this.hass)(`card.lock.state.${t}`):this.stateText}renderModalContent(t){const e=It(this.hass);if(this._confirm)return q`
        <div class="lock-modal">
          <ha-icon class="lock-modal__icon" .icon=${this.icon}></ha-icon>
          <p class="lock-modal__question">${e(`card.lock.confirm_${this._confirm}`,{name:t})}</p>
          <div class="lock-modal__buttons">
            <hd-base-button-card
              wide
              icon="mdi:close"
              label=${e("card.lock.cancel")}
              @click=${()=>this._confirm=void 0}
            ></hd-base-button-card>
            <hd-base-button-card
              wide
              class="lock-modal__confirm"
              icon=${"open"===this._confirm?"mdi:door-open":"mdi:lock-open-variant"}
              label=${e(`card.lock.${this._confirm}`)}
              @click=${this.confirm}
            ></hd-base-button-card>
          </div>
        </div>
      `;const i="unlocked"===this.lockState||"open"===this.lockState;return q`
      <div class="lock-modal">
        <ha-icon class="lock-modal__icon" .icon=${this.icon}></ha-icon>
        <p class="lock-modal__status">${this.statusText}</p>
        <div class="lock-modal__buttons">
          ${this.isLocked?K:q`<hd-base-button-card
                wide
                icon="mdi:lock"
                label=${e("card.lock.lock")}
                @click=${this.lockFromModal}
              ></hd-base-button-card>`}
          ${i?K:q`<hd-base-button-card
                wide
                icon="mdi:lock-open-variant"
                label=${e("card.lock.unlock")}
                @click=${()=>this._confirm="unlock"}
              ></hd-base-button-card>`}
          ${this.supportsOpen?q`<hd-base-button-card
                wide
                icon="mdi:door-open"
                label=${e("card.lock.open")}
                @click=${()=>this._confirm="open"}
              ></hd-base-button-card>`:K}
        </div>
      </div>
    `}render(){if(!this.hass||!this.config)return q``;const t=It(this.hass),e=this.displayName,i=this.lockState??"";return q`
      <hd-base-action-card
        class="lock-card ${"jammed"===i?"lock-card--jammed":""}"
        @click=${this.handleClick}
        @chevron-click=${this.openModal}
        .active=${qs.includes(i)}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${e}
        .subline=${this.statusText}
        .chevron=${!0}
        .chevronLabel=${t("edit.more_info")}
      >
      </hd-base-action-card>

      <hd-modal .title=${e} .hass=${this.hass} @modal-closed=${()=>this._confirm=void 0}>
        ${this.renderModalContent(e)}
      </hd-modal>
    `}};Hs.styles=a`
    .lock-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
    .lock-card--jammed {
      --base-action-card-active-background: #e45e65;
      --base-action-card-active-color: #17161c;
    }

    .lock-modal {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 360px;
      text-align: center;
    }
    .lock-modal__icon {
      --mdc-icon-size: 64px;
      width: 64px;
      height: 64px;
    }
    .lock-modal__status,
    .lock-modal__question {
      margin: 0;
      font-size: 1.25rem;
    }
    .lock-modal__buttons {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }
  `,t([vt("hd-modal")],Hs.prototype,"_modal",void 0),t([gt()],Hs.prototype,"_confirm",void 0),Hs=t([ht("hd-lock-card")],Hs);const Ws=["off","standby"];let Ks=class extends bs{supports(t){return!!this.entity&&bt(this.entity,t)}get isPlaying(){return"playing"===this.entity?.state}get isOff(){return Ws.includes(this.entity?.state??"")}get volume(){const t=this.entity?.attributes.volume_level;return"number"==typeof t?Math.round(100*t):void 0}get dragsVolume(){return!this.isOff&&!this.unavailable&&this.supports(4)}get mediaTitle(){return this.entity?.attributes.media_title||this.entity?.attributes.app_name||void 0}get artist(){const{media_artist:t,media_series_title:e}=this.entity?.attributes??{};return t||e||void 0}get cover(){return!this.entity||this.isOff?"":((t=this.entity).attributes.entity_picture_local||t.attributes.entity_picture)??"";var t}callMediaPlayer(t,e={}){this.hass.callService("media_player",t,{entity_id:this.config.entity,...e})}playPause(){this.isOff?this.supports(128)&&this.callMediaPlayer("turn_on"):this.isPlaying?this.callMediaPlayer(this.supports(1)||!this.supports(4096)?"media_pause":"media_stop"):this.callMediaPlayer("media_play")}handleCardClick(){this.dragsVolume||this.playPause()}setVolume(t){this.callMediaPlayer("volume_set",{volume_level:Math.min(Math.max(t,0),100)/100})}openModal(){this._modal?.showModal()}get subline(){return this.unavailable||this.isOff?this.stateText:this.mediaTitle??this.stateText}renderControls(){const t=It(this.hass),e=(t,e,i)=>q`<button class="round-button" title=${e} aria-label=${e} @click=${i}>
        <ha-icon .icon=${t}></ha-icon>
      </button>`;return q`<div class="media-modal__controls">
      ${this.supports(16)?e("mdi:skip-previous",t("card.media.previous"),(()=>this.callMediaPlayer("media_previous_track"))):K}
      ${this.isPlaying?e("mdi:pause",t("card.media.pause"),(()=>this.playPause())):e("mdi:play",t("card.media.play"),(()=>this.playPause()))}
      ${this.supports(32)?e("mdi:skip-next",t("card.media.next"),(()=>this.callMediaPlayer("media_next_track"))):K}
    </div>`}renderSources(){const t=this.entity?.attributes.source_list;if(!this.supports(2048)||!t?.length)return K;const e=It(this.hass),i=this.entity?.attributes.source;return q`<div class="media-modal__item">
      <div class="media-modal__label">${e("card.media.source")}</div>
      <div class="media-modal__sources">
        ${t.map((t=>q`<hd-base-button-card
              wide
              icon=${t===i?"mdi:radiobox-marked":"mdi:radiobox-blank"}
              label=${t}
              @click=${()=>this.callMediaPlayer("select_source",{source:t})}
            ></hd-base-button-card>`))}
      </div>
    </div>`}renderModalContent(){const t=It(this.hass),e=this.cover,i=this.volume;return q`<div class="media-modal">
      <div class="media-modal__now-playing">
        ${e?q`<img class="media-modal__cover" src=${e} alt="" />`:q`<ha-icon class="media-modal__icon" .icon=${this.icon}></ha-icon>`}
        <p class="media-modal__title">${this.subline}</p>
        ${this.artist&&!this.isOff?q`<p class="media-modal__artist">${this.artist}</p>`:K}
      </div>
      ${this.isOff?K:this.renderControls()}
      ${this.dragsVolume?q`<div class="media-modal__item">
            <div class="media-modal__label">${t("card.media.volume")}</div>
            <hd-slider-input
              .value=${i??0}
              .min=${0}
              .max=${100}
              .size=${360}
              @drag-end=${t=>this.setVolume(t.detail)}
            ></hd-slider-input>
          </div>`:K}
      ${this.renderSources()}
    </div>`}render(){if(!this.hass||!this.config)return q``;const t=It(this.hass),e=this.displayName;return q`
      <hd-base-action-card
        class="media-card"
        @click=${this.handleCardClick}
        @chevron-click=${this.openModal}
        .active=${this.isPlaying}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${e}
        .subline=${this.subline}
        .text=${this.isOff?"":this.artist??""}
        .image=${this.cover}
        .chevron=${!0}
        .chevronLabel=${t("edit.more_info")}
      >
        ${this.dragsVolume?q`<hd-progress-overlay
              slot="overlay"
              .progress=${this.volume??0}
              @update=${t=>{null!==t.detail&&this.setVolume(t.detail)}}
              @click=${this.playPause}
            ></hd-progress-overlay>`:K}
      </hd-base-action-card>

      <hd-modal .title=${e} .hass=${this.hass}>${this.renderModalContent()}</hd-modal>
    `}};Ks.styles=[ii,a`
      .media-card {
        --base-action-card-active-background: #ffd300;
        --base-action-card-active-color: #17161c;
      }

      .media-modal {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        width: 100%;
        max-width: 360px;
        text-align: center;
      }
      .media-modal__now-playing {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .media-modal__cover {
        width: 200px;
        height: 200px;
        object-fit: cover;
        border-radius: 24px;
      }
      .media-modal__icon {
        --mdc-icon-size: 64px;
        width: 64px;
        height: 64px;
      }
      .media-modal__title,
      .media-modal__artist {
        margin: 0;
      }
      .media-modal__title {
        font-size: 1.25rem;
      }
      .media-modal__artist {
        opacity: 0.7;
      }
      .media-modal__controls {
        display: flex;
        gap: 16px;
      }
      .media-modal__item {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        text-align: left;
      }
      .media-modal__sources {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `],t([vt("hd-modal")],Ks.prototype,"_modal",void 0),Ks=t([ht("hd-media-card")],Ks);function Gs(t){const[e,i]=t.split("x").map(Number),n=e>=2&&i>=2;return{details:n,hours:n&&e>=4,days:n&&i>=4}}let Ys=class extends bs{constructor(){super(...arguments),this._modalOpen=!1,this._unsubscribe=[]}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe()}updated(t){super.updated(t),this.subscribe()}subscribe(){const t=this.hass?.connection,e=this.entity;if(!this.isConnected||!t||!e)return;const i=function(t){const e=bt(t,1)?"daily":bt(t,4)?"twice_daily":void 0;return{...bt(t,2)?{hours:"hourly"}:{},...e?{days:e}:{}}}(e),n=this.config?.size&&!this._modalOpen?Gs(this.config.size):{hours:!0,days:!0},o={hours:n.hours?i.hours:void 0,days:n.days?i.days:void 0},r=`${e.entity_id}|${o.hours??""}|${o.days??""}`;if(r===this._subscribedKey)return;this.unsubscribe(),this._subscribedKey=r;const s=(i,n)=>{const o=t=>{this._subscribedKey===r&&n(t)},s=function(t,e,i,n){return t.subscribeMessage(n,{type:"weather/subscribe_forecast",entity_id:e,forecast_type:i})}(t,e.entity_id,i,(t=>o(t.forecast??[])));s.catch((()=>o([]))),this._unsubscribe.push(s)};o.hours&&s(o.hours,(t=>this._hours=t)),o.days&&s(o.days,(t=>this._days=t))}unsubscribe(){for(const t of this._unsubscribe)t.then((t=>t())).catch((()=>{}));this._unsubscribe=[],this._subscribedKey=void 0,this._hours&&(this._hours=void 0),this._days&&(this._days=void 0)}get language(){return this.hass?.locale?.language}degrees(t){return null==t?"":`${new Intl.NumberFormat(this.language,{maximumFractionDigits:0}).format(t)}°`}attribute(t){const e=this.entity;return e&&void 0!==e.attributes[t]&&null!==e.attributes[t]?this.hass.formatEntityAttributeValue(e,t):""}renderCurrent(){const t=It(this.hass),e=this.attribute("wind_speed"),i=this.attribute("humidity");return q`<div class="weather__current">
      <ha-icon class="weather__icon" .icon=${gn(this.entity?.state)}></ha-icon>
      <div class="weather__now">
        <span class="weather__temperature">${this.attribute("temperature")}</span>
        <span class="weather__condition">${this.stateText}</span>
      </div>
      <dl class="weather__details">
        ${e?q`<div class="weather__detail">
              <dt><ha-icon icon="mdi:weather-windy" title=${t("card.weather.wind")}></ha-icon></dt>
              <dd>${e}</dd>
            </div>`:K}
        ${i?q`<div class="weather__detail">
              <dt><ha-icon icon="mdi:water-percent" title=${t("card.weather.humidity")}></ha-icon></dt>
              <dd>${i}</dd>
            </div>`:K}
      </dl>
    </div>`}renderHours(t,e=!0){const i=this._hours&&function(t,e,i=12){return t.filter((t=>Date.parse(t.datetime)+36e5>e.getTime())).slice(0,i)}(this._hours,t);if(!i?.length)return K;const n=new Intl.DateTimeFormat(this.language,{hour:"2-digit",minute:"2-digit"});return q`<section class="weather__section">
      ${e?q`<h3 class="weather__heading">${It(this.hass)("card.weather.hours")}</h3>`:K}
      <ol class="weather__hours">
        ${i.map((t=>q`<li class="weather__hour">
              <span class="weather__label">${n.format(new Date(t.datetime))}</span>
              <ha-icon .icon=${gn(t.condition)}></ha-icon>
              <span>${this.degrees(t.temperature)}</span>
            </li>`))}
      </ol>
    </section>`}renderDays(t,e=!0){const i=this._days&&function(t,e,i=5){const n=new Date(e);return n.setHours(0,0,0,0),t.filter((t=>!1!==t.is_daytime&&Date.parse(t.datetime)>=n.getTime())).slice(0,i)}(this._days,t);if(!i?.length)return K;const n=It(this.hass),o=new Intl.DateTimeFormat(this.language,{weekday:"short"}),r=t.toDateString();return q`<section class="weather__section">
      ${e?q`<h3 class="weather__heading">${n("card.weather.days")}</h3>`:K}
      <ol class="weather__days">
        ${i.map((t=>{const e=new Date(t.datetime);return q`<li class="weather__day">
            <span class="weather__label">
              ${e.toDateString()===r?n("card.weather.today"):o.format(e)}
            </span>
            <ha-icon .icon=${gn(t.condition)}></ha-icon>
            <span class="weather__range">
              <span>${this.degrees(t.temperature)}</span>
              ${void 0!==t.templow&&null!==t.templow?q`<span class="weather__low">${this.degrees(t.templow)}</span>`:K}
            </span>
          </li>`}))}
      </ol>
    </section>`}renderCell(t){const e=Gs(t),i=new Date,n=[this.attribute("temperature"),this.stateText].filter(Boolean).join(" · "),o=e.details?[this.attribute("wind_speed"),this.attribute("humidity")].filter(Boolean).join(" · "):"",r=!this.unavailable&&(e.hours||e.days);return q`<hd-base-action-card
        .icon=${gn(this.entity?.state)}
        .label=${this.displayName}
        .subline=${n}
        .text=${o}
        .unavailable=${this.unavailable}
        .chevron=${!0}
        .chevronLabel=${It(this.hass)("edit.more_info")}
        @chevron-click=${()=>this._modal?.showModal()}
      >
        ${r?q`<div slot="extra" class="weather weather--cell">
              ${e.hours?this.renderHours(i,!1):K}
              ${e.days?this.renderDays(i,!1):K}
            </div>`:K}
      </hd-base-action-card>
      <hd-modal
        .title=${this.displayName}
        .hass=${this.hass}
        @modal-opened=${()=>this._modalOpen=!0}
        @modal-closed=${()=>this._modalOpen=!1}
      >
        ${this._modalOpen?this.renderAll(!1):K}
      </hd-modal>`}render(){return this.hass&&this.config?this.config.size?this.renderCell(this.config.size):this.renderAll():q``}renderAll(t=!0){const e=new Date;return q`<article class="weather ${this.unavailable?"weather--unavailable":""}">
      ${t?q`<h2 class="weather__name">${this.displayName}</h2>`:K} ${this.renderCurrent()}
      ${this.unavailable?K:q`${this.renderHours(e)} ${this.renderDays(e)}`}
    </article>`}};function Xs(t){switch(t.id){case"lights":return"mdi:lightbulb-group";case"openings":return"mdi:door-open";case"climate":return"heating"in t&&t.heating?"mdi:radiator":"mdi:thermometer";case"covers":return"mdi:window-shutter-open";case"locks":return"count"in t&&t.count?"mdi:lock-open-variant":"mdi:lock";case"media":return!("count"in t)||t.count?"mdi:music":"mdi:music-off";case"weather":return"condition"in t?gn(t.condition):"mdi:weather-partly-cloudy"}}Ys.styles=a`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
    }

    .weather {
      display: flex;
      flex-direction: column;
      gap: 24px;
      box-sizing: border-box;
      height: 100%;
      padding: 20px;
      border-radius: 24px;
      background-color: var(--base-action-card-background, #363640);
      color: var(--base-action-card-color, #fff);
    }

    .weather--unavailable {
      opacity: 0.5;
    }

    /* The forecasts below or beside the labels of the action card, in a cell of a section. */
    .weather--cell {
      gap: 8px;
      height: auto;
      padding: 0;
      border-radius: 0;
      background: none;
    }

    .weather--cell .weather__hour {
      padding: 6px 4px;
    }

    .weather--cell .weather__days {
      gap: 0;
    }

    .weather--cell .weather__day {
      padding: 2px 0;
    }

    .weather__name,
    .weather__heading {
      margin: 0;
      font-weight: 500;
    }

    .weather__name {
      font-size: 1rem;
      opacity: 0.7;
    }

    .weather__heading {
      font-size: 0.875rem;
      opacity: 0.7;
      margin-bottom: 12px;
    }

    .weather__current {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px 24px;
    }

    .weather__icon {
      --mdc-icon-size: 64px;
      width: 64px;
      height: 64px;
      color: #ffd300;
    }

    .weather__now {
      display: flex;
      flex-direction: column;
    }

    .weather__temperature {
      font-size: 2.5rem;
      line-height: 1.1;
    }

    .weather__details {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 0 0 0 auto;
    }

    .weather__detail {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .weather__detail dt {
      display: flex;
      opacity: 0.7;
    }

    .weather__detail dd {
      margin: 0;
    }

    ol {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .weather__hours {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .weather__hour {
      display: flex;
      flex: 0 0 auto;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      min-width: 52px;
      padding: 10px 4px;
      border-radius: 16px;
      background-color: rgba(255, 255, 255, 0.06);
    }

    .weather__days {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .weather__day {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 8px 0;
    }

    .weather__label {
      font-size: 0.875rem;
      opacity: 0.7;
    }

    .weather__day .weather__label {
      font-size: 1rem;
      opacity: 1;
    }

    .weather__range {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .weather__low {
      opacity: 0.6;
    }
  `,t([gt()],Ys.prototype,"_hours",void 0),t([gt()],Ys.prototype,"_days",void 0),t([gt()],Ys.prototype,"_modalOpen",void 0),t([vt("hd-modal")],Ys.prototype,"_modal",void 0),Ys=t([ht("hd-weather-card")],Ys);const Js={door:"mdi:door-open",window:"mdi:window-open-variant",garage_door:"mdi:garage-open",opening:"mdi:square-outline"};let Zs=class extends lt{constructor(){super(),this._cardConfigs=new Map,this._resizeObserver=new ResizeObserver((()=>this._updateFades())),this.addEventListener("scroll",(()=>this._updateFades()),{passive:!0}),this.addEventListener("wheel",(t=>this._scrollByWheel(t)))}connectedCallback(){super.connectedCallback(),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver.disconnect()}_updateFades(){const t=this.scrollWidth-this.clientWidth;this.toggleAttribute("fade-start",this.scrollLeft>1),this.toggleAttribute("fade-end",this.scrollLeft<t-1)}_scrollByWheel(t){this.scrollWidth<=this.clientWidth||Math.abs(t.deltaX)>=Math.abs(t.deltaY)||(t.preventDefault(),this.scrollLeft+=t.deltaY)}willUpdate(t){if(super.willUpdate(t),!this.hass||!this._states)return this._chips=void 0,void(this._chipsKey=void 0);const e=rs({areas:this.hass.areas,devices:this.hass.devices,entities:this.hass.entities,states:this._states},this.config?.chips),i=JSON.stringify(e);i!==this._chipsKey&&(this._chips=e,this._chipsKey=i)}updated(t){super.updated(t),this._updateFades(),this._open&&!this.visibleChips.some((t=>t.id===this._open))&&this._modal?.hideModal()}get visibleChips(){return(this._chips?.shown??[]).filter((t=>t.reports))}_openChip(t){this._open=t.id,this._modal?.showModal()}_turnLightsOff(t){const e=t.entities.map((t=>t.entity));e.length&&this.hass?.callService("light","turn_off",{entity_id:e}),this._modal?.hideModal()}stateText(t){const e=this._states?.get(t);return e&&this.hass?this.hass.formatEntityState(e):""}cardConfig(t){let e=this._cardConfigs.get(t);return e||(e={entity:t},this._cardConfigs.set(t,e)),e}renderChip(t,e){const i=e(`chip.${t.id}.name`),n=function(t,e,i,n=(()=>"")){const o=(i,n)=>e(`chip.${t.id}.${i}_${1===n?"one":"other"}`,{count:n});switch(t.id){case"lights":case"openings":case"locks":return t.count?o("count",t.count):e(`chip.${t.id}.none`);case"climate":return t.heating?o("heating",t.heating):t.temperatures?ss(t.temperatures,i):e("chip.climate.none");case"covers":return t.open?e("chip.covers.count",{open:t.open,total:t.total}):e("chip.covers.none");case"media":return t.nowPlaying?t.nowPlaying:t.count?o("count",t.count):e("chip.media.none");case"weather":{const{temperature:e}=t;return[e?ss({min:e.value,max:e.value,unit:e.unit},i):"",n(t.entity)||t.condition].filter(Boolean).join(" · ")}}}(t,e,this.hass?.locale?.language,(t=>this.stateText(t)));return q`<hd-base-button-card
      class="chip"
      data-chip=${t.id}
      nowrap
      .icon=${Xs(t)}
      .label=${i}
      .subline=${n}
      title=${`${i}: ${n}`}
      @click=${()=>this._openChip(t)}
    ></hd-base-button-card>`}renderEntity({entity:t,label:e}){const i=xt(t);if("light"===i)return q`<hd-light-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-light-card>`;if("cover"===i)return q`<hd-cover-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-cover-card>`;if("climate"===i)return q`<hd-climate-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-climate-card>`;if("lock"===i)return q`<hd-lock-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-lock-card>`;if("media_player"===i)return q`<hd-media-card .hass=${this.hass} .config=${this.cardConfig(t)}></hd-media-card>`;const n=this._states?.get(t);if(!n||!this.hass)return q``;const o=this.hass.formatEntityState(n),r=this.hass.entities[t]?.icon||("binary_sensor"===i?Js[n.attributes.device_class??""]??"mdi:door-open":"mdi:thermometer");return q`<hd-base-action-card
      .active=${"binary_sensor"===i}
      .icon=${r}
      .label=${e??n.attributes.friendly_name??t}
      .subline=${o}
    ></hd-base-action-card>`}renderModal(t){const e=this._chips?.shown.find((t=>t.id===this._open));return q`<hd-modal
      .hass=${this.hass}
      title=${e?t(`chip.${e.id}.title`):""}
      @modal-closed=${()=>this._open=void 0}
    >
      ${"weather"===e?.id?q`<hd-weather-card
            class="weather"
            .hass=${this.hass}
            .config=${this.cardConfig(e.entity)}
          ></hd-weather-card>`:e?q`<div class="entities">
              ${wi(e.entities,(t=>t.entity),(t=>this.renderEntity(t)))}
            </div>`:K}
      ${"lights"===e?.id?q`<div slot="actions">
            <hd-base-button-card
              icon="mdi:light-switch-off"
              label=${t("chip.lights.all_off")}
              @click=${()=>this._turnLightsOff(e)}
            ></hd-base-button-card>
          </div>`:K}
    </hd-modal>`}render(){const t=It(this.hass),e=this.visibleChips;return q`
      ${wi(e,(t=>t.id),(e=>this.renderChip(e,t)))}
      ${this.renderModal(t)}
    `}};Zs.styles=a`
    :host {
      display: flex;
      align-items: center;
      gap: 20px;
      min-width: 0;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
      --fade: 48px;
    }

    :host::-webkit-scrollbar {
      display: none;
    }

    :host([fade-start]) {
      mask-image: linear-gradient(to right, transparent, #000 var(--fade));
    }

    :host([fade-end]) {
      mask-image: linear-gradient(to left, transparent, #000 var(--fade));
    }

    :host([fade-start][fade-end]) {
      mask-image: linear-gradient(to right, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
    }

    .chip {
      flex: none;
    }

    .weather {
      max-width: 640px;
    }

    .entities {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 160px;
      width: 100%;
      gap: 20px;
    }
  `,t([ft({attribute:!1})],Zs.prototype,"hass",void 0),t([ft({attribute:!1})],Zs.prototype,"config",void 0),t([an({shouldUpdate:(t,e)=>e.replace||[...e.changed.keys()].some((t=>as.includes(xt(t))))})],Zs.prototype,"_states",void 0),t([gt()],Zs.prototype,"_open",void 0),t([vt("hd-modal")],Zs.prototype,"_modal",void 0),Zs=t([ht("hd-status-chips")],Zs);const Qs=["mdi:view-dashboard-outline","mdi:home-automation","mdi:auto-mode","mdi:robot-outline","mdi:fan","mdi:air-filter","mdi:radiator","mdi:thermostat","mdi:window-shutter","mdi:blinds","mdi:weather-partly-cloudy","mdi:lightbulb-group","mdi:lightning-bolt","mdi:solar-power","mdi:water","mdi:music","mdi:television","mdi:shield-home","mdi:lock","mdi:cctv","mdi:flower","mdi:sprinkler","mdi:garage","mdi:car","mdi:star","mdi:heart"];let ta=class extends lt{constructor(){super(...arguments),this._name="",this._icon="",this._start=!1,this._confirming=!1}async open(t){this._options=t,this._name=t.name,this._icon=t.icon??"",this._start=t.start??!1,this._confirming=!1,await this.updateComplete,this._modal?.showModal()}close(){this._modal?.hideModal()}_save(){const t=this._options;t&&this._name.trim()&&(this.dispatchEvent(new CustomEvent("topic-dialog-save",{detail:{name:this._name.trim(),...void 0!==t.icon?{icon:this._icon.trim()}:{},...void 0!==t.start?{start:this._start}:{}},bubbles:!0,composed:!0})),this.close())}_submitOnEnter(t){"Enter"!==t.key||t.target.closest("button")||(t.preventDefault(),this._save())}_delete(){!this._options?.confirmDelete||this._confirming?(this.dispatchEvent(new CustomEvent("topic-dialog-delete",{bubbles:!0,composed:!0})),this.close()):this._confirming=!0}render(){const t=It(this.hass),e=this._options,i={optional:t("edit.optional"),moreInfo:t("edit.more_info"),clear:t("edit.clear")};return q`<hd-modal .hass=${this.hass} title=${e?.heading??""}>
      ${e?q`<form
            class="settings"
            @submit=${t=>{t.preventDefault(),this._save()}}
            @keydown=${this._submitOnEnter}
          >
            <hd-text-field
              .label=${t("edit.name")}
              .value=${this._name}
              .translations=${i}
              with-clear
              @value-changed=${t=>this._name=t.detail}
            ></hd-text-field>
            ${void 0!==e.icon?q`<hd-icon-picker
                  .label=${t("edit.icon")}
                  .hint=${t("topic.icon_hint")}
                  .value=${this._icon}
                  .placeholder=${Qs[0]}
                  .choices=${Qs}
                  .translations=${i}
                  @value-changed=${t=>this._icon=t.detail}
                ></hd-icon-picker>`:K}
            ${void 0!==e.start?q`<button
                  type="button"
                  class="action toggle ${this._start?"action--selected":""}"
                  aria-pressed=${this._start?"true":"false"}
                  @click=${()=>this._start=!this._start}
                >
                  <ha-icon icon=${this._start?"mdi:home":"mdi:home-outline"}></ha-icon>
                  ${t("topic.as_start_page")}
                </button>`:K}
            ${this._confirming?q`<p class="question" role="alert">${e.confirmDelete}</p>`:K}
          </form>`:K}
      <div slot="actions">
        ${e&&!e.create?q`<button class="action ${this._confirming?"action--danger":""}" @click=${this._delete}>
              ${t(this._confirming?"topic.delete_confirm":"topic.delete")}
            </button>`:K}
        <button class="action action--primary" ?disabled=${!this._name.trim()} @click=${this._save}>
          ${t(e?.create?"topic.create":"edit.apply")}
        </button>
      </div>
    </hd-modal>`}};function ea(t){return{topicPages:t.topic_pages?.length??0,roomViews:Object.keys(t.room_views??{}).length}}function ia({topicPages:t,roomViews:e},i){const n=(t,e)=>i(`settings.${t}_${1===e?"one":"other"}`,{count:e});return`${n("summary_pages",t)}, ${n("summary_rooms",e)}`}ta.styles=a`
    .settings {
      width: 100%;
      max-width: 520px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .action {
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .toggle {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
    }

    .toggle ha-icon {
      --mdc-icon-size: 20px;
    }

    .action--selected,
    .action--primary {
      background-color: #ffd300;
      color: #17161c;
      font-weight: bold;
    }

    .action--selected ha-icon {
      color: #17161c;
    }

    .action--danger {
      background-color: #e5484d;
      font-weight: bold;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .question {
      margin: 0;
      font-weight: bold;
    }
  `,t([ft({attribute:!1})],ta.prototype,"hass",void 0),t([gt()],ta.prototype,"_options",void 0),t([gt()],ta.prototype,"_name",void 0),t([gt()],ta.prototype,"_icon",void 0),t([gt()],ta.prototype,"_start",void 0),t([gt()],ta.prototype,"_confirming",void 0),t([vt("hd-modal")],ta.prototype,"_modal",void 0),ta=t([ht("hd-topic-dialog")],ta);const na=["invalid_format","unsupported_version"];function oa(t,e){const i="object"==typeof t&&null!==t&&"code"in t?String(t.code):"";return e(`settings.import_error.${na.includes(i)?i:"other"}`)}let ra=class extends lt{constructor(){super(...arguments),this._busy=!1}clear(){this._step=void 0}async _run(t,e){this._busy=!0;try{await t()}catch(t){console.warn("Hub Dashboard: configuration transfer failed",t),this._step={type:"error",message:e(t)}}finally{this._busy=!1}}_export(){const t=It(this.hass);this._step=void 0,this._run((async()=>{const t=await this.hass.callWS({type:"hub_dashboard/config/export"}),e=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),i=document.createElement("a");i.href=e,i.download=function(t){const e=t=>String(t).padStart(2,"0");return`hub-dashboard-${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}.json`}(new Date),i.click(),URL.revokeObjectURL(e)}),(()=>t("settings.export_error")))}_chooseFile(){this._step=void 0,this._fileInput?.click()}async _fileChosen(t){const e=t.target,i=e.files?.[0];if(e.value="",!i)return;const n=It(this.hass);await this._run((async()=>{const t=function(t){try{const e=JSON.parse(t);return"object"!=typeof e||null===e||Array.isArray(e)?void 0:e}catch{return}}(await i.text());if(!t)throw{code:"invalid_format"};const{config:e}=await this.hass.callWS({type:"hub_dashboard/config/import",document:t,dry_run:!0});this._step={type:"confirm-import",document:t,summary:ia(ea(e),n)}}),(t=>oa(t,n)))}_import(t){const e=It(this.hass);this._run((async()=>{await this.hass.callWS({type:"hub_dashboard/config/import",document:t}),this._step=void 0}),(t=>oa(t,e)))}_reset(){const t=It(this.hass);this._run((async()=>{await this.hass.callWS({type:"hub_dashboard/config/reset"}),this._step=void 0}),(()=>t("settings.reset_error")))}renderStep(){const t=It(this.hass),e=this._step;if(!e)return K;if("error"===e.type)return q`<p class="message message--error" role="alert">${e.message}</p>`;const i="confirm-import"===e.type?t("settings.confirm_import",{summary:e.summary}):t("settings.confirm_reset"),n="confirm-import"===e.type?()=>this._import(e.document):()=>this._reset();return q`<div class="question" role="alert">
      <p class="message">${i}</p>
      <div class="buttons">
        <button class="action action--danger" ?disabled=${this._busy} @click=${n}>
          ${t("confirm-import"===e.type?"settings.import":"settings.reset")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${()=>this._step=void 0}>
          ${t("settings.cancel")}
        </button>
      </div>
    </div>`}render(){const t=It(this.hass);return q`<div class="buttons">
        <button class="action" ?disabled=${this._busy} @click=${this._export}>
          <ha-icon icon="mdi:download"></ha-icon>${t("settings.export")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${this._chooseFile}>
          <ha-icon icon="mdi:upload"></ha-icon>${t("settings.import")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${()=>this._step={type:"confirm-reset"}}>
          <ha-icon icon="mdi:restore"></ha-icon>${t("settings.reset")}
        </button>
      </div>
      <input type="file" accept="application/json,.json" hidden @change=${this._fileChosen} />
      ${this.renderStep()}
      <p class="version">${t("settings.version",{version:yt})}</p>`}};ra.styles=a`
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .action {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .action:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .action ha-icon {
      --mdc-icon-size: 18px;
      width: 18px;
      height: 18px;
      color: #ffffff;
    }

    .action--danger {
      background-color: #e5484d;
      font-weight: bold;
    }

    .action--danger:hover:not(:disabled) {
      background-color: #f05a5f;
    }

    .question {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .message {
      margin: 0;
      font-weight: bold;
    }

    .message--error {
      color: #ff8a8d;
    }

    .version {
      margin: 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }
  `,t([ft({attribute:!1})],ra.prototype,"hass",void 0),t([gt()],ra.prototype,"_step",void 0),t([gt()],ra.prototype,"_busy",void 0),t([vt("input[type=file]")],ra.prototype,"_fileInput",void 0),ra=t([ht("hd-config-transfer")],ra);let sa=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this._quick={entries:[]},this._tab="chips",this._showPane=!1}open(){this._showPane=!1,this._modal?.showModal()}willUpdate(t){super.willUpdate(t),(t.has("navigation")||t.has("topicPages")||t.has("config"))&&(this._quick=He(this.navigation,this.topicPages,this.config?.navigation))}_update(t){ti(this,t)}_moves(t,e,i){const n=t[e-1],o=t[e+1];return{onUp:void 0===n?null:()=>this._update(i(t[e],n)),onDown:void 0===o?null:()=>this._update(i(t[e],o))}}renderButton(t,e,i,n){return q`<button
      class="row__button"
      title=${e}
      aria-label=${e}
      aria-pressed=${void 0===n?K:n?"true":"false"}
      ?disabled=${!i}
      @click=${()=>i?.()}
    >
      <ha-icon .icon=${t}></ha-icon>
    </button>`}renderRows(t,e){return q`<ul class="rows">
      ${wi(t,(t=>t.key),(t=>q`<li class="row ${t.hidden?"row--hidden":""}">
            <ha-icon class="row__icon" .icon=${t.icon}></ha-icon>
            <div class="row__text">
              <span class="row__label">${t.label}</span>
              ${t.hidden||t.subline?q`<span class="row__subline">${t.hidden?e("navigation.hidden"):t.subline}</span>`:K}
            </div>
            ${t.onSettings?this.renderButton("mdi:cog-outline",e("topic.page_settings"),t.onSettings):K}
            ${void 0!==t.onUp?this.renderButton("mdi:chevron-up",e("edit.move_previous"),t.onUp):K}
            ${void 0!==t.onDown?this.renderButton("mdi:chevron-down",e("edit.move_next"),t.onDown):K}
            ${t.onToggle?this.renderButton(t.hidden?"mdi:eye-off-outline":"mdi:eye-outline",e(t.hidden?"edit.unhide":"edit.hide"),t.onToggle,!t.hidden):K}
          </li>`))}
    </ul>`}renderPane(t,e,i,n=K){const o=It(this.hass);return q`<section class="pane" aria-label=${t}>
      <div class="pane__heading">
        <button
          class="back"
          title=${o("settings.back")}
          aria-label=${o("settings.back")}
          @click=${()=>this._showPane=!1}
        >
          <ha-icon icon="mdi:chevron-left"></ha-icon>
        </button>
        <h3>${t}</h3>
      </div>
      <p class="hint">${e}</p>
      ${i} ${n}
    </section>`}tabs(t){const e=(e,i)=>t("settings.count",{shown:e,total:i}),i=os(this.config?.chips?.order),n=new Set(this.config?.chips?.hidden),o=this.navigation.flatMap((t=>t.rooms)),r=this._quick.entries;return[{group:t("settings.group_dashboard"),tabs:[{id:"chips",icon:"mdi:chip",color:"#e0a800",label:t("settings.chips"),value:e(i.filter((t=>!n.has(t))).length,i.length)},{id:"menu",icon:"mdi:menu",color:"#7c5cdb",label:t("settings.menu"),value:e(o.filter((t=>!t.hidden)).length,o.length)},{id:"quick",icon:"mdi:dock-left",color:"#3d7be0",label:t("settings.quick"),value:e(r.filter((t=>!t.hidden)).length,r.length)},{id:"pages",icon:"mdi:view-dashboard-outline",color:"#2fa37a",label:t("settings.topic_pages"),value:String(this.topicPages.length)}]},{group:t("settings.group_system"),tabs:[{id:"system",icon:"mdi:cog-outline",color:"#6b6b7a",label:t("settings.system"),value:yt}]}]}renderTabs(t){return q`<nav class="tabs" aria-label=${t("settings.title")}>
      ${this.tabs(t).map((({group:t,tabs:e})=>q`<h4 class="tabs__group">${t}</h4>
            <ul class="tabs__list" role="tablist">
              ${e.map((t=>q`<li>
                    <button
                      class="tab ${t.id===this._tab?"tab--active":""}"
                      role="tab"
                      aria-selected=${t.id===this._tab?"true":"false"}
                      @click=${()=>{this._tab=t.id,this._showPane=!0}}
                    >
                      <span class="tab__icon" style="background-color: ${t.color}">
                        <ha-icon .icon=${t.icon}></ha-icon>
                      </span>
                      <span class="tab__label">${t.label}</span>
                      ${t.value?q`<span class="tab__value">${t.value}</span>`:K}
                      <ha-icon class="tab__chevron" icon="mdi:chevron-right"></ha-icon>
                    </button>
                  </li>`))}
            </ul>`))}
    </nav>`}renderActivePane(t){switch(this._tab){case"chips":return this.renderChips(t);case"menu":return this.renderMenu(t);case"quick":return this.renderQuickNavigation(t);case"pages":return this.renderTopicPages(t);case"system":return this.renderPane(t("settings.system"),t("settings.config_hint"),q`<hd-config-transfer .hass=${this.hass}></hd-config-transfer>`)}}renderResetOrder(t,e,i){return q`<button class="action" ?disabled=${!t} @click=${e}>
      ${i("edit.reset_order")}
    </button>`}renderChips(t){const e=os(this.config?.chips?.order),i=new Set(this.config?.chips?.hidden),n=e.map(((n,o)=>{const r=i.has(n);return{key:n,icon:Xs({id:n}),label:t(`chip.${n}.name`),hidden:r,onToggle:()=>{return this._update(r?(t=n,e=>{const i=e.chips??{};return i.hidden?.includes(t)?te(e,{...i,hidden:i.hidden.filter((e=>e!==t))}):e}):function(t){return e=>{const i=e.chips??{};return i.hidden?.includes(t)?e:te(e,{...i,hidden:[...i.hidden??[],t]})}}(n));var t},...this._moves(e,o,((t,i)=>function(t,e,i){return n=>{const o=qt(t,e,i);if(o===t)return n;const r=n.chips??{};return te(n,{...r,order:Ht(o,r.order)})}}(e,t,i)))}}));return this.renderPane(t("settings.chips"),t("settings.chips_hint"),this.renderRows(n,t),this.renderResetOrder(ee(this.config),(()=>this._update((t=>ee(t)?te(t,{...t.chips,order:void 0}):t))),t))}renderMenu(t){const e=this.navigation.length>=2,i=this.navigation.map((t=>Ue(t))),n=this.navigation.map(((n,o)=>{const r=n.rooms.map((t=>t.areaId)),s=n.rooms.map(((t,e)=>({key:t.areaId,icon:t.icon,label:t.name,hidden:t.hidden,onToggle:()=>{return this._update(t.hidden?(e=t.areaId,t=>{const i=t.navigation??{};return i.menu_hidden_rooms?.includes(e)?ie(t,{...i,menu_hidden_rooms:i.menu_hidden_rooms.filter((t=>t!==e))}):t}):function(t){return e=>{const i=e.navigation??{};return i.menu_hidden_rooms?.includes(t)?e:ie(e,{...i,menu_hidden_rooms:[...i.menu_hidden_rooms??[],t]})}}(t.areaId));var e},...this._moves(r,e,((t,e)=>function(t,e,i,n){return o=>{const r=qt(e,i,n);if(r===e)return o;const s=o.navigation??{};return ie(o,{...s,room_order:{...s.room_order,[t]:Ht(r,s.room_order?.[t])}})}}(Ue(n),r,t,e)))}))),{onUp:a,onDown:c}=this._moves(i,o,((t,e)=>function(t,e,i){return n=>{const o=qt(t,e,i);if(o===t)return n;const r=n.navigation??{};return ie(n,{...r,floor_order:Ht(o,r.floor_order)})}}(i,t,e)));return q`${e?q`<div class="floor">
            <h4>${n.name??t("navigation.other_rooms")}</h4>
            ${this.renderButton("mdi:chevron-up",t("settings.floor_up"),a)}
            ${this.renderButton("mdi:chevron-down",t("settings.floor_down"),c)}
          </div>`:K}
      ${this.renderRows(s,t)}`}));return this.renderPane(t("settings.menu"),t("settings.menu_hint"),n)}renderQuickNavigation(t){const{start:e,entries:i}=this._quick,n=i.map((t=>t.key)),o=[...e?[{key:e.key,icon:e.icon,label:e.name,subline:t("settings.always_first")}]:[],...i.map(((t,e)=>({key:t.key,icon:t.icon,label:t.name,hidden:t.hidden,onToggle:()=>this._update(t.hidden?function(t){return e=>{const i=e.navigation??{};return i.quick_hidden?.includes(t)?ie(e,{...i,quick_hidden:i.quick_hidden.filter((e=>e!==t))}):e}}(t.key):function(t){return e=>{const i=e.navigation??{};return i.quick_hidden?.includes(t)?e:ie(e,{...i,quick_hidden:[...i.quick_hidden??[],t]})}}(t.key)),...this._moves(n,e,((t,e)=>function(t,e,i){return n=>{const o=qt(t,e,i);if(o===t)return n;const r=n.navigation??{};return ie(n,{...r,quick_order:Ht(o,r.quick_order)})}}(n,t,e)))})))];return this.renderPane(t("settings.quick"),t("settings.quick_hint"),this.renderRows(o,t),this.renderResetOrder(oe(this.config),(()=>this._update((t=>oe(t)?ie(t,{...t.navigation,quick_order:void 0}):t))),t))}renderTopicPages(t){const e=this.topicPages.map((t=>t.id)),i=this.topicPages.map(((i,n)=>({key:i.id,icon:i.icon,label:i.title,subline:i.start?t("navigation.start_page"):void 0,hidden:i.hidden,...Ve(i)?{onToggle:()=>{return this._update((t=!i.hidden,e=>!!e.energy_page?.hidden===t?e:Rt({...e,energy_page:t?{hidden:!0}:void 0})));var t}}:{onSettings:()=>this._openPageDialog(i)},...this._moves(e,n,((t,i)=>function(t,e,i){return n=>{const o=qt(t,e,i);if(o===t)return n;const r=n.navigation??{};return ie(n,{...r,page_order:Ht(o,r.page_order)})}}(e,t,i)))})));return this.renderPane(t("settings.topic_pages"),t("settings.topic_pages_hint"),i.length?this.renderRows(i,t):K,q`<button class="action" @click=${()=>this._openPageDialog()}>
        <ha-icon icon="mdi:plus"></ha-icon>${t("settings.new_page")}
      </button>`)}_openPageDialog(t){const e=It(this.hass);this._editedPage=t,this._pageDialog?.open({heading:e(t?"topic.page_settings":"topic.new_page"),name:t?.title??"",icon:t&&t.icon!==Ne?t.icon:"",start:t?.start??!1,create:!t,confirmDelete:t?e("topic.confirm_delete_page",{name:t.title}):void 0})}_savePage(t){const{name:e,icon:i,start:n}=t.detail,o=this._editedPage,r=o?.id??ae(this.topicPages.map((t=>t.id))),s=[o?ue(r,{title:e,icon:i}):pe(r,{title:e,icon:i})];n?s.push(fe(r)):o?.start&&s.push(fe(void 0)),this._update((t=>s.reduce(((t,e)=>e(t)),t))),o||(this._modal?.hideModal(),Xe(this,{type:"topic",pageId:r}))}_deletePage(){var t;this._editedPage&&this._update((t=this._editedPage.id,e=>{if(!ce(e,t))return e;const i=le(e,e.topic_pages.filter((e=>e.id!==t))),n=e.navigation??{},o=ne({type:"page",pageId:t}),r=ie(i,{...n,page_order:n.page_order?.filter((e=>e!==t)),quick_order:n.quick_order?.filter((t=>t!==o)),quick_hidden:n.quick_hidden?.filter((t=>t!==o))});return se(e)===t?fe(void 0)(r):r}))}render(){const t=It(this.hass),e=t("settings.title");return q`<button class="open" title=${e} aria-label=${e} @click=${this.open}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
      <hd-modal id="settingsModal" .hass=${this.hass} title=${e} @modal-closed=${()=>this._transfer?.clear()}>
        <div class="settings ${this._showPane?"settings--pane":""}">
          <p class="subtitle">${t("settings.subtitle")}</p>
          ${this.renderTabs(t)} ${this.renderActivePane(t)}
        </div>
      </hd-modal>
      <hd-topic-dialog
        .hass=${this.hass}
        @topic-dialog-save=${this._savePage}
        @topic-dialog-delete=${this._deletePage}
      ></hd-topic-dialog>`}};function aa(t){const{host:e,hass:i,localize:n,editMode:o}=t,r=!!i?.user?.is_admin;return q`<hd-layout .hass=${i} .heading=${t.heading}>
    <hd-quick-navigation
      slot="quick-navigation"
      .navigation=${t.navigation}
      .topicPages=${t.topicPages}
      .config=${t.config}
      .page=${t.page}
    ></hd-quick-navigation>
    ${r?function(t,e,i){const n=e(i?"edit.done":"edit.edit");return q`<button
    slot="sidebar-bottom"
    class="round-button ${i?"active":""}"
    title=${n}
    aria-label=${n}
    aria-pressed=${i?"true":"false"}
    @click=${()=>ei(t,!i)}
  >
    <ha-icon icon="mdi:pencil"></ha-icon>
  </button>`}(e,n,o):K} ${o?function({host:t,localize:e,hiddenCount:i,onShowHidden:n,canResetOrder:o,onResetOrder:r}){return q`<div slot="edit-bar" class="edit-bar" role="toolbar" aria-label=${e("edit.title")}>
    <span class="edit-bar__title">${e("edit.title")}</span>
    ${i?q`<button class="edit-bar__button" @click=${n}>
          ${e(1===i?"edit.hidden_count_one":"edit.hidden_count_other",{count:i})}
        </button>`:K}
    ${r?q`<button class="edit-bar__button" ?disabled=${!o} @click=${r}>
          ${e("edit.reset_order")}
        </button>`:K}
    <button class="edit-bar__button" @click=${()=>ei(t,!1)}>${e("edit.done")}</button>
  </div>`}(t):K}
    <hd-navigation-menu
      slot="navigation"
      .hass=${i}
      .navigation=${t.navigation}
      .topicPages=${t.topicPages}
    ></hd-navigation-menu>
    ${r?q`<hd-settings
          slot="header-end"
          .hass=${i}
          .config=${t.config}
          .navigation=${t.navigation}
          .topicPages=${t.topicPages}
        ></hd-settings>`:K}
    ${t.header??K} ${t.content}
    <hd-status-chips slot="chips" .hass=${i} .config=${t.config}></hd-status-chips>
  </hd-layout>`}sa.styles=a`
    :host {
      display: inline-flex;
      /* It sits in the header; its dialogs should not take the heading's type. */
      font-size: 1rem;
      font-weight: normal;
    }

    /* Small and quiet, so it does not compete with the heading. */
    .open {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      cursor: pointer;
    }

    .open ha-icon {
      --mdc-icon-size: 22px;
      color: rgba(255, 255, 255, 0.45);
      transition: color 0.15s;
    }

    .open:hover ha-icon,
    .open:focus-visible ha-icon {
      color: #ffffff;
    }

    .settings {
      width: 100%;
      max-width: 1200px;
      display: grid;
      grid-template-columns: minmax(240px, 320px) minmax(0, 1fr);
      grid-template-rows: auto 1fr;
      column-gap: 40px;
      row-gap: 16px;
      align-items: start;
    }

    .subtitle {
      grid-column: 1 / -1;
      margin: 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }

    /* The list stays in place while a long part scrolls. */
    .tabs {
      position: sticky;
      top: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .tabs__group {
      margin: 8px 0 0 12px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.6;
    }

    .tabs__list {
      list-style: none;
      margin: 0;
      padding: 0;
      border-radius: 20px;
      background-color: #26252c;
      overflow: hidden;
    }

    .tabs__list li + li .tab {
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }

    .tab {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 60px;
      padding: 10px 12px 10px 14px;
      border: 0;
      background: transparent;
      color: #ffffff;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }

    .tab:hover,
    .tab--active {
      background-color: #33323a;
    }

    .tab__icon {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
    }

    .tab__icon ha-icon {
      --mdc-icon-size: 20px;
      color: #ffffff;
    }

    .tab__label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .tab__value {
      flex: none;
      font-size: 0.875rem;
      opacity: 0.55;
    }

    .tab__chevron {
      flex: none;
      --mdc-icon-size: 20px;
      color: rgba(255, 255, 255, 0.45);
    }

    .pane {
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

    .pane__heading {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* ← back to the list only where the list and the part do not fit side by side. */
    .back {
      display: none;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      margin-left: -8px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      cursor: pointer;
    }

    .back ha-icon {
      --mdc-icon-size: 24px;
      color: #ffffff;
    }

    @media (max-width: 767px) {
      .settings {
        grid-template-columns: minmax(0, 1fr);
      }

      .settings:not(.settings--pane) .pane,
      .settings--pane .tabs,
      .settings--pane .subtitle {
        display: none;
      }

      .back {
        display: inline-flex;
      }
    }

    h3,
    h4 {
      margin: 0;
    }

    h3 {
      font-size: 1.25rem;
    }

    .floor {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 8px;
    }

    .floor h4 {
      flex: 1;
      margin-top: 0;
    }

    .pane h4 {
      margin-top: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      opacity: 0.7;
    }

    .hint {
      margin: -8px 0 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }

    .rows {
      list-style: none;
      width: 100%;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 52px;
      padding: 6px 8px 6px 16px;
      border-radius: 16px;
      background-color: #26252c;
    }

    .row__icon {
      flex: none;
      --mdc-icon-size: 22px;
      color: #ffffff;
    }

    .row--hidden .row__icon,
    .row--hidden .row__text {
      opacity: 0.4;
    }

    .row__text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      margin-left: 4px;
    }

    .row__label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .row__subline {
      font-size: 0.8125rem;
      opacity: 0.6;
    }

    .row__button {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      cursor: pointer;
    }

    .row__button:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .row__button:disabled {
      opacity: 0.3;
      cursor: default;
    }

    .row__button ha-icon {
      --mdc-icon-size: 20px;
      color: #ffffff;
    }

    .action {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .action:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .action ha-icon {
      --mdc-icon-size: 18px;
      color: #ffffff;
    }
  `,t([ft({attribute:!1})],sa.prototype,"hass",void 0),t([ft({attribute:!1})],sa.prototype,"config",void 0),t([ft({attribute:!1})],sa.prototype,"navigation",void 0),t([ft({attribute:!1})],sa.prototype,"topicPages",void 0),t([vt("#settingsModal")],sa.prototype,"_modal",void 0),t([vt("hd-topic-dialog")],sa.prototype,"_pageDialog",void 0),t([vt("hd-config-transfer")],sa.prototype,"_transfer",void 0),t([gt()],sa.prototype,"_tab",void 0),t([gt()],sa.prototype,"_showPane",void 0),sa=t([ht("hd-settings")],sa);const ca=a`
  :host {
    display: block;
    height: 100%;
  }

  .round-button.active {
    background-color: #ffd300;
  }

  .round-button.active ha-icon {
    color: #17161c;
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

  .edit-bar__button {
    padding: 8px 16px;
    border: 0;
    border-radius: 999px;
    background-color: #17161c;
    color: #ffffff;
    font: inherit;
    cursor: pointer;
  }

  .edit-bar__button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .hidden-list {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 12px;
  }

  .empty {
    opacity: 0.7;
  }
`;let la=class extends lt{renderValue(t,e,i){return i&&this.hass?q`<span class="value" title=${e}>
      <ha-icon .icon=${t}></ha-icon>${this.hass.formatEntityState(i)}
    </span>`:K}render(){const t=It(this.hass);return q`
      ${this.renderValue("mdi:thermometer",t("room_view.temperature"),this._temperature)}
      ${this.renderValue("mdi:water-percent",t("room_view.humidity"),this._humidity)}
    `}};la.styles=a`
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
  `,t([ft({attribute:!1})],la.prototype,"hass",void 0),t([ft({attribute:!1})],la.prototype,"temperatureEntity",void 0),t([ft({attribute:!1})],la.prototype,"humidityEntity",void 0),t([gt(),sn({entityIdPath:["temperatureEntity"]})],la.prototype,"_temperature",void 0),t([gt(),sn({entityIdPath:["humidityEntity"]})],la.prototype,"_humidity",void 0),la=t([ht("hd-room-header")],la);const da={scenes:"mdi:palette",lights:"mdi:lightbulb-group-outline",covers:"mdi:window-shutter",climate:"mdi:thermostat",media:"mdi:music",locks:"mdi:lock"};let ha=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this.editMode=!1}willUpdate(t){if(super.willUpdate(t),!this.hass||!this.areaId||!this._states)return this._view=void 0,void(this._viewKey=void 0);const e=Re(this.registries,this.areaId,this.hass.locale?.language,Lt(this.config,this.areaId)),i=JSON.stringify(e);i!==this._viewKey&&(this._view=e,this._viewKey=i)}get registries(){if(this.hass&&this._states)return{areas:this.hass.areas,devices:this.hass.devices,entities:this.hass.entities,states:this._states}}cardName(t){return t.name||this.defaultName(t.entity)}defaultName(t){return this._states?Ie(t,{entities:this.hass?.entities??{},states:this._states}):t}cardIcon(t){return t.icon||this.stateIcon(t.entity)}stateIcon(t){return mn(t,this._states?.get(t),this.hass?.entities[t]?.icon)}_update(t){this.areaId&&ti(this,t(this.areaId))}renderSection(t,e,i){return q`<hd-card-section
      .hass=${this.hass}
      .heading=${i(`room_view.section.${t.id}`)}
      .cards=${t.cards}
      .editMode=${this.editMode}
      @card-remove=${t=>this._hide(t.detail)}
      @card-settings=${t=>this._openCardSettings(t.detail)}
      @card-size=${t=>this._update((e=>function(t,e,i){return n=>{const o=Lt(n,t).placements?.[e]??{};return Qt(t,e,Xt(o.size,i))(n)}}(e,t.detail.entity,$e(t.detail.card))))}
      @card-resize=${t=>this._update((e=>Qt(e,t.detail.card.entity,t.detail.size)))}
      @card-move=${e=>this._update((i=>function(t,e,i,n,o){return r=>{const s=qt(i,n,o);if(s===i)return r;const a=Lt(r,t);return jt(r,t,{...a,order:{...a.order,[e]:Ht(s,a.order?.[e])}})}}(i,t.id,t.order,e.detail.entity,e.detail.target)))}
      @card-add=${this._openAddEntity}
    >
      ${this.editMode?this.renderSectionActions(t,e,i):K}
    </hd-card-section>`}renderSectionActions(t,e,i){const n=this._view?.sections??[],o=n[e-1],r=n[e+1],s=(t,e,i,n=!1)=>q`<button
        class="handle handle--inline"
        title=${e}
        aria-label=${e}
        ?disabled=${n}
        @click=${i}
      >
        <ha-icon icon=${t}></ha-icon>
      </button>`;return q`<div slot="actions" class="section-actions">
      ${s("mdi:chevron-left",i("edit.move_left"),(()=>this._moveSection(t.id,o?.id)),!o)}
      ${s("mdi:chevron-right",i("edit.move_right"),(()=>this._moveSection(t.id,r?.id)),!r)}
      ${s("mdi:eye-off-outline",i("edit.hide_section"),(()=>this._update((e=>function(t,e){return i=>{const n=Lt(i,t);return n.hidden_sections?.includes(e)?i:jt(i,t,{...n,hidden_sections:[...n.hidden_sections??[],e]})}}(e,t.id)))))}
    </div>`}_moveSection(t,e){const i=this._view?.sectionOrder;i&&e&&this._update((n=>function(t,e,i,n){return o=>{const r=qt(e,i,n);if(r===e)return o;const s=Lt(o,t);return jt(o,t,{...s,section_order:Ht(r,s.section_order)})}}(n,i,t,e)))}renderAddTile(t){const e=t("edit.add");return q`<button class="add-tile" title=${e} aria-label=${e} @click=${this._openAddEntity}>
      <ha-icon icon="mdi:plus"></ha-icon>
    </button>`}_openAddEntity(){const t=this.registries;t&&this._view&&this._addEntity?.open(function(t,e,i){const n=new Set(e.sections.flatMap((t=>t.cards.map((t=>t.entity))))),o=De(t,e.areaId),r=[];for(const e of Object.values(t.entities)){if(n.has(e.entity_id))continue;const i=Oe(e.entity_id,t.states.get(e.entity_id));i&&r.push({entity:e.entity_id,name:Ie(e.entity_id,t),section:i.section,automatic:o.has(e.entity_id)})}return Tr(t,r,i,e.areaId)}(t,this._view,this.hass?.locale?.language))}_add(t){const{entity:e,section:i,automatic:n}=t.detail;i&&this._update((t=>(n?Bt:Ut)(t,e,i)))}_hide(t){this._update((e=>(t.added?Vt:Nt)(e,t.entity)))}_openCardSettings(t){this.areaId&&this._cardSettings?.open({entity:t.entity,placement:Lt(this.config,this.areaId).placements?.[t.entity]??{},defaultName:this.defaultName(t.entity),defaultIcon:this.stateIcon(t.entity),sizes:$e(t.card)})}hiddenEntries(t){const e=this._view,i=t=>{1===n.length&&this._hiddenModal?.hideModal(),ti(this,t)},n=[...(e?.hiddenSections??[]).map((n=>({key:`section:${n}`,icon:da[n],label:t(`room_view.section.${n}`),unhide:()=>i(Kt(e.areaId,n))}))),...(e?.hidden??[]).map((t=>({key:`card:${t.entity}`,icon:this.cardIcon(t),label:this.cardName(t),unhide:()=>i(Ft(e.areaId,t.entity))})))];return n}updated(t){super.updated(t),t.has("editMode")&&!this.editMode&&(this._hiddenModal?.hideModal(),this._cardSettings?.close(),this._addEntity?.close())}render(){const t=It(this.hass),e=this._view,i=this.hiddenEntries(t),n=e&&e.sections.length?wi(e.sections,(t=>t.id),((e,i)=>this.renderSection(e,i,t))):e&&this.editMode?q`<div class="empty-add">${this.renderAddTile(t)}</div>`:this._states?q`<p class="empty">${t(this.areaId?"room_view.empty":"room_view.no_rooms")}</p>`:K;return q`
      ${aa({host:this,hass:this.hass,localize:t,heading:e?.name??"",page:this.areaId?{type:"room",areaId:this.areaId}:void 0,navigation:this.navigation,topicPages:this.topicPages,config:this.config,editMode:this.editMode,header:e?q`<hd-room-header
              slot="header"
              .hass=${this.hass}
              .temperatureEntity=${e.temperatureEntity}
              .humidityEntity=${e.humidityEntity}
            ></hd-room-header>`:K,content:n,hiddenCount:i.length,onShowHidden:()=>this._hiddenModal?.showModal(),canResetOrder:!!this.areaId&&Wt(Lt(this.config,this.areaId)),onResetOrder:()=>this._update((t=>function(t){return e=>{const i=Lt(e,t);return Wt(i)?jt(e,t,{...i,section_order:void 0,order:void 0}):e}}(t)))})}
      <hd-modal id="hiddenModal" .hass=${this.hass} title=${t("edit.hidden_title")}>
        ${function(t,e){return q`<div class="hidden-list">
    ${wi(t,(t=>t.key),(t=>q`<hd-base-button-card
          wide
          .icon=${t.icon}
          .label=${t.label}
          .subline=${e("edit.unhide")}
          @click=${t.unhide}
        ></hd-base-button-card>`))}
  </div>`}(i,t)}
      </hd-modal>
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${t=>this._update((e=>Zt(e,t.detail.entity,t.detail.placement)))}
        @card-settings-reset=${t=>this._update((e=>function(t,e){return Zt(t,e,{})}(e,t.detail)))}
      ></hd-card-settings>
      <hd-add-entity
        .hass=${this.hass}
        .iconFor=${t=>this.stateIcon(t)}
        @add-entity=${this._add}
      ></hd-add-entity>
    `}};ha.styles=[ii,oi,ri,ca,a`
      .empty-add .add-tile {
        width: 96px;
        height: 96px;
      }
    `],t([ft({attribute:!1})],ha.prototype,"hass",void 0),t([ft({attribute:!1})],ha.prototype,"areaId",void 0),t([ft({attribute:!1})],ha.prototype,"navigation",void 0),t([ft({attribute:!1})],ha.prototype,"topicPages",void 0),t([ft({attribute:!1})],ha.prototype,"config",void 0),t([ft({type:Boolean,reflect:!0,attribute:"edit-mode"})],ha.prototype,"editMode",void 0),t([vt("#hiddenModal")],ha.prototype,"_hiddenModal",void 0),t([vt("hd-card-settings")],ha.prototype,"_cardSettings",void 0),t([vt("hd-add-entity")],ha.prototype,"_addEntity",void 0),t([an({shouldUpdate:(t,e)=>e.replace||[...e.changed].some((([e,i])=>Le(i,t?.get(e))))})],ha.prototype,"_states",void 0),ha=t([ht("hd-room-view")],ha);let pa=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this.editMode=!1}willUpdate(t){super.willUpdate(t);const e=this.pageId?ce(this.config,this.pageId):void 0,i=this.registries;if(!e||!i)return this._view=void 0,void(this._viewKey=void 0);const n=function(t,e){return{id:e.id,title:e.title,icon:e.icon||Ne,sections:(e.sections??[]).map((e=>({id:e.id,title:e.title,cards:(e.items??[]).flatMap((e=>{const i=t.states.get(e.entity);if(!t.entities[e.entity]&&!i)return[];if(Ce(e.entity,i))return[];const n=Fe(e.entity,i);return n?[{entity:e.entity,card:n,...ke(n,e.size)?{size:e.size}:{},...e.name?{name:e.name}:{},...e.icon?{icon:e.icon}:{},added:!0}]:[]}))})))}}(i,e),o=JSON.stringify(n);o!==this._viewKey&&(this._view=n,this._viewKey=o)}get registries(){if(this.hass&&this._states)return{areas:this.hass.areas,devices:this.hass.devices,entities:this.hass.entities,states:this._states}}stateIcon(t){return mn(t,this._states?.get(t),this.hass?.entities[t]?.icon)}_update(t){this.pageId&&ti(this,t(this.pageId))}renderSection(t,e,i){const n=this._view?.sections??[];return q`<hd-card-section
      .hass=${this.hass}
      .heading=${t.title}
      .cards=${t.cards}
      .editMode=${this.editMode}
      @card-remove=${t=>this._update((e=>function(t,e){return i=>{const n=ve(i,t,e);return n?me(i,t,n.id,(t=>t.filter((t=>t.entity!==e)))):i}}(e,t.detail.entity)))}
      @card-settings=${t=>this._openCardSettings(t.detail)}
      @card-size=${t=>this._update((e=>function(t,e,i){return n=>{const o=ye(n,t,e);return _e(t,e,Xt(o.size,i))(n)}}(e,t.detail.entity,$e(t.detail.card))))}
      @card-resize=${t=>this._update((e=>_e(e,t.detail.card.entity,t.detail.size)))}
      @card-move=${t=>this._update((e=>function(t,e,i){return n=>{const o=ve(n,t,e);return o?me(n,t,o.id,(t=>{const n=t.map((t=>t.entity)),o=qt(n,e,i);return o===n?t:o.map((e=>t.find((t=>t.entity===e))))})):n}}(e,t.detail.entity,t.detail.target)))}
      @card-add=${()=>this._openAddEntity(t.id)}
    >
      ${this.editMode?this.renderSectionActions(t,n[e-1],n[e+1],i):K}
    </hd-card-section>`}renderSectionActions(t,e,i,n){const o=(t,e,i,n=!1)=>q`<button
        class="handle handle--inline"
        title=${e}
        aria-label=${e}
        ?disabled=${n}
        @click=${i}
      >
        <ha-icon icon=${t}></ha-icon>
      </button>`,r=e=>e&&this._update((i=>function(t,e,i){return n=>ge(n,t,(t=>{const n=t.map((t=>t.id)),o=qt(n,e,i);return o===n?t:o.map((e=>t.find((t=>t.id===e))))}))}(i,t.id,e.id)));return q`<div slot="actions" class="section-actions">
      ${o("mdi:chevron-left",n("edit.move_left"),(()=>r(e)),!e)}
      ${o("mdi:chevron-right",n("edit.move_right"),(()=>r(i)),!i)}
      ${o("mdi:cog",n("topic.section_settings"),(()=>this._openSectionDialog(t)))}
    </div>`}renderNewSection(t){const e=t("topic.new_section");return q`<div class="new-section">
      <button class="add-tile" title=${e} @click=${()=>this._openSectionDialog()}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${t("topic.section")}</span>
      </button>
    </div>`}_openSectionDialog(t){const e=It(this.hass);this._editedSection=t?.id,this._sectionDialog?.open({heading:e(t?"topic.section_settings":"topic.new_section"),name:t?.title??"",create:!t,confirmDelete:t?.cards.length?e("topic.confirm_delete_section",{name:t.title}):void 0})}_saveSection(t){const e=this._editedSection,{name:i}=t.detail;if(e)return void this._update((t=>function(t,e,i){return n=>ge(n,t,(t=>{const n=i.trim(),o=t.find((t=>t.id===e));return o&&o.title!==n?t.map((t=>t.id===e?{...t,title:n}:t)):t}))}(t,e,i)));const n=(this._view?.sections??[]).map((t=>t.id));this._update((t=>function(t,e,i){return n=>ge(n,t,(t=>t.some((t=>t.id===e))?t:[...t,{id:e,title:i.trim()}]))}(t,ae(n),i)))}_deleteSection(){const t=this._editedSection;t&&this._update((e=>function(t,e){return i=>ge(i,t,(t=>t.some((t=>t.id===e))?t.filter((t=>t.id!==e)):t))}(e,t)))}_openAddEntity(t){const e=this.registries;var i;e&&this._view&&(this._addTo=t,this._addEntity?.open(function(t,e,i){const n=[];for(const i of Object.values(t.entities))e.has(i.entity_id)||Fe(i.entity_id,t.states.get(i.entity_id))&&n.push({entity:i.entity_id,name:Ie(i.entity_id,t)});return Tr(t,n,i)}(e,(i=this._view,new Set(i.sections.flatMap((t=>t.cards.map((t=>t.entity)))))),this.hass?.locale?.language)))}_add(t){const e=this._addTo;e&&this._update((i=>function(t,e,i){return n=>ve(n,t,i)?n:me(n,t,e,(t=>[...t,{entity:i}]))}(i,e,t.detail.entity)))}_openCardSettings(t){this.pageId&&this._cardSettings?.open({entity:t.entity,placement:ye(this.config,this.pageId,t.entity),defaultName:this._states?Ie(t.entity,{entities:this.hass?.entities??{},states:this._states}):t.entity,defaultIcon:this.stateIcon(t.entity),sizes:$e(t.card)})}updated(t){super.updated(t),(t.has("editMode")&&!this.editMode||t.has("pageId"))&&(this._cardSettings?.close(),this._addEntity?.close(),this._sectionDialog?.close())}render(){const t=It(this.hass),e=this._view,i=(e?.sections??[]).filter((t=>this.editMode||t.cards.length)),n=e?q`${wi(i,(t=>t.id),((e,i)=>this.renderSection(e,i,t)))}
        ${this.editMode?this.renderNewSection(t):i.length?K:q`<p class="empty">${t("topic.empty")}</p>`}`:K;return q`
      ${aa({host:this,hass:this.hass,localize:t,heading:e?.title??"",page:this.pageId?{type:"topic",pageId:this.pageId}:void 0,navigation:this.navigation,topicPages:this.topicPages,config:this.config,editMode:this.editMode,content:n})}
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${t=>this._update((e=>be(e,t.detail.entity,t.detail.placement)))}
        @card-settings-reset=${t=>this._update((e=>be(e,t.detail,{})))}
      ></hd-card-settings>
      <hd-add-entity
        .hass=${this.hass}
        .iconFor=${t=>this.stateIcon(t)}
        @add-entity=${this._add}
      ></hd-add-entity>
      <hd-topic-dialog
        .hass=${this.hass}
        @topic-dialog-save=${this._saveSection}
        @topic-dialog-delete=${this._deleteSection}
      ></hd-topic-dialog>
    `}};pa.styles=[ii,oi,ri,ca,a`
      /* Lines up with the cards of a section, below the height of its heading. */
      .new-section {
        flex: none;
        padding-top: 52px;
      }

      .new-section .add-tile {
        width: 120px;
        height: 120px;
      }
    `],t([ft({attribute:!1})],pa.prototype,"hass",void 0),t([ft({attribute:!1})],pa.prototype,"pageId",void 0),t([ft({attribute:!1})],pa.prototype,"navigation",void 0),t([ft({attribute:!1})],pa.prototype,"topicPages",void 0),t([ft({attribute:!1})],pa.prototype,"config",void 0),t([ft({type:Boolean,reflect:!0,attribute:"edit-mode"})],pa.prototype,"editMode",void 0),t([vt("hd-card-settings")],pa.prototype,"_cardSettings",void 0),t([vt("hd-add-entity")],pa.prototype,"_addEntity",void 0),t([vt("hd-topic-dialog")],pa.prototype,"_sectionDialog",void 0),t([an({shouldUpdate:(t,e)=>e.replace||[...e.changed].some((([e,i])=>Le(i,t?.get(e))))})],pa.prototype,"_states",void 0),pa=t([ht("hd-topic-page")],pa);const ua={solar:{x:50,y:17},grid:{x:16,y:55},home:{x:50,y:55},battery:{x:84,y:55}},fa={grid:"mdi:transmission-tower",solar:"mdi:solar-power-variant",battery:"mdi:home-battery",home:"mdi:home"},ga={fromGrid:"mdi:transmission-tower-import",toGrid:"mdi:transmission-tower-export",solar:"mdi:solar-power-variant",consumption:"mdi:home-lightning-bolt"};let ma=class extends lt{constructor(){super(...arguments),this._nodes=new Set(["home"]),this._powerIds=[],this._today={}}connectedCallback(){super.connectedCallback(),this._refresh=setInterval((()=>this._fetchToday()),3e5),this._statistics&&this._fetchToday()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._refresh)}willUpdate(t){if(super.willUpdate(t),t.has("prefs")){const t=this.prefs??{energy_sources:[]};this._nodes=new Set(["home"]);for(const e of t.energy_sources)"grid"!==e.type&&"solar"!==e.type&&"battery"!==e.type||this._nodes.add(e.type);this._sensors=function(t){const e={grid:[],solar:[],battery:[],home:[]};for(const i of t.energy_sources)Ct.has(i.type)&&i.stat_rate&&e[i.type].push(i.stat_rate);return e}(t),this._powerIds=(e=this._sensors,[...new Set(Object.values(e).flat())]),this._statistics=function(t){const e={fromGrid:[],toGrid:[],solar:[],batteryOut:[],batteryIn:[],home:[]},i=(t,...i)=>{for(const n of i)n&&e[t].push(n)};for(const e of t.energy_sources)switch(e.type){case"grid":i("fromGrid",e.stat_energy_from),i("toGrid",e.stat_energy_to);break;case"solar":i("solar",e.stat_energy_from);break;case"battery":i("batteryOut",e.stat_energy_from,e.stat_energy_to_home,e.stat_energy_to_grid),i("batteryIn",e.stat_energy_to,e.stat_energy_from_grid,e.stat_energy_from_solar);break;case"home":i("home",e.stat_energy_to)}return e}(t),this._today={}}var e}updated(t){super.updated(t),(t.has("prefs")||t.has("hass")&&!t.get("hass"))&&this._fetchToday()}async _fetchToday(){const t=this.hass,e=this._statistics;if(!t||!e||!this.isConnected)return;const i=function(t){return[...new Set(Object.values(t).flat())]}(e),n=await Promise.allSettled(i.map((e=>async function(t,e){return(await t.callWS({type:"recorder/statistic_during_period",statistic_id:e,calendar:{period:"day"},types:["change"],units:{energy:"kWh"}})).change??null}(t,e))));if(e!==this._statistics)return;const o={};n.forEach(((t,e)=>{"fulfilled"===t.status&&(o[i[e]]=t.value)})),this._today=function(t,e){const i=t=>{if(t.length&&!t.some((t=>!(t in e))))return t.reduce(((t,i)=>t+(e[i]??0)),0)},n={fromGrid:i(t.fromGrid),toGrid:i(t.toGrid),solar:i(t.solar)};if(t.home.length)n.consumption=i(t.home);else if(t.fromGrid.length||t.solar.length){const e=[t.fromGrid,t.solar,t.batteryOut,t.toGrid,t.batteryIn].map((t=>t.length?i(t):0));if(e.every((t=>void 0!==t))){const[t,i,o,r,s]=e;n.consumption=Math.max(0,t+i+o-r-s)}}return Object.fromEntries(Object.entries(n).filter((([,t])=>void 0!==t)))}(e,o)}render(){const t=It(this.hass),e=this._sensors&&this._power?Tt(this._sensors,this._power):{};return q`
      <section class="block block--now">
        <h3>${t("energy.now")}</h3>
        <div class="flow">${this.renderFlow(e,t)}</div>
      </section>
      <section class="block">
        <h3>${t("energy.today")}</h3>
        <div class="today">${this.renderToday(t)}</div>
      </section>
    `}renderFlow(t,e){const i=["grid","solar","battery"].filter((t=>this._nodes.has(t))),n=this.hass?.locale?.language;return q`
      <svg class="flow__lines" viewBox="0 0 ${100} ${72}" aria-hidden="true">
        ${i.map((e=>{const i=zt(t[e]),n=ua[e],o=ua.home,r=Math.hypot(o.x-n.x,o.y-n.y),s=(o.x-n.x)/r,a=(o.y-n.y)/r;return H`<line
            class="line line--${i}"
            x1=${n.x+13*s}
            y1=${n.y+13*a}
            x2=${o.x-13*s}
            y2=${o.y-13*a}
          ></line>`}))}
      </svg>
      ${[...i,"home"].map((i=>{const o=t[i],r="home"===i?(o??0)>=1:"none"!==zt(o),s=ua[i];return q`<div
          class="node node--${i} ${r?"node--active":""}"
          style="left: ${s.x/100*100}%; top: ${s.y/72*100}%"
        >
          <ha-icon .icon=${fa[i]}></ha-icon>
          <span class="node__value">${void 0===o?"–":function(t,e){const i=Math.abs(t);return i<1e3?`${new Intl.NumberFormat(e,{maximumFractionDigits:0}).format(i)} W`:`${new Intl.NumberFormat(e,{minimumFractionDigits:1,maximumFractionDigits:1}).format(i/1e3)} kW`}(o,n)}</span>
          <span class="node__label">${this.flowLabel(i,o,e)}</span>
        </div>`}))}
    `}flowLabel(t,e,i){const n=zt(e);return i("grid"===t&&"none"!==n?"to-home"===n?"energy.grid_import":"energy.grid_export":"battery"===t&&"none"!==n?"to-home"===n?"energy.battery_discharging":"energy.battery_charging":`energy.${t}`)}renderToday(t){const e=this._statistics;if(!e)return K;const i=this.hass?.locale?.language;return[...e.fromGrid.length?["fromGrid"]:[],...e.toGrid.length?["toGrid"]:[],...e.solar.length?["solar"]:[],"consumption"].map((e=>{const n=this._today[e];return q`<div class="figure">
        <ha-icon .icon=${ga[e]}></ha-icon>
        <span class="figure__value">${void 0===n?"–":function(t,e){return`${new Intl.NumberFormat(e,{minimumFractionDigits:1,maximumFractionDigits:1}).format(t)} kWh`}(n,i)}</span>
        <span class="figure__label">${t(`energy.today_${e}`)}</span>
      </div>`}))}};ma.styles=a`
    :host {
      display: flex;
      gap: 40px;
      height: 100%;
      color: #fff;
    }

    .block {
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    /* Like the heading of a section. */
    h3 {
      display: flex;
      align-items: center;
      min-height: 52px;
      margin: 0;
      font-size: 1.25rem;
    }

    /* Fits the height of the page; the places sit in it by percent. */
    .flow {
      position: relative;
      flex: none;
      width: clamp(280px, calc((100vh - 260px) * 100 / 72), 480px);
      aspect-ratio: 100 / 72;
    }

    .flow__lines {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .line {
      stroke: rgba(255, 255, 255, 0.2);
      stroke-width: 0.8;
      stroke-linecap: round;
    }

    .line--to-home,
    .line--from-home {
      stroke: #ffd300;
      stroke-dasharray: 2 3;
      animation: flow 1s linear infinite;
    }

    .line--from-home {
      animation-direction: reverse;
    }

    @keyframes flow {
      from {
        stroke-dashoffset: 5;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .line--to-home,
      .line--from-home {
        animation: none;
      }
    }

    .node {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      box-sizing: border-box;
      width: 26%;
      aspect-ratio: 1;
      padding: 4px;
      border-radius: 50%;
      background-color: #363640;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .node--active {
      box-shadow: inset 0 0 0 3px #ffd300;
    }

    .node--home.node--active {
      background-color: #ffd300;
      color: #17161c;
    }

    .node ha-icon {
      --mdc-icon-size: 28px;
    }

    .node__value {
      font-weight: bold;
      white-space: nowrap;
    }

    .node__label,
    .figure__label {
      font-size: 0.8rem;
      opacity: 0.7;
    }

    .today {
      display: grid;
      grid-template-columns: repeat(2, 160px);
      grid-auto-rows: 160px;
      gap: 12px;
    }

    .figure {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16px;
      border-radius: 24px;
      background-color: #363640;
    }

    .figure ha-icon {
      --mdc-icon-size: 28px;
      color: #ffd300;
    }

    .figure__value {
      margin-top: auto;
      font-size: 1.4rem;
      font-weight: bold;
    }
  `,t([ft({attribute:!1})],ma.prototype,"hass",void 0),t([ft({attribute:!1})],ma.prototype,"prefs",void 0),t([gt()],ma.prototype,"_powerIds",void 0),t([gt(),(t=>rn({key:e=>{const i=on(e,t.entityIdPath);if(null!=i)return(Array.isArray(i)?i:[i]).filter((t=>"string"==typeof t))},sameKey:$i,subscribe:Ji}))({entityIdPath:["_powerIds"]})],ma.prototype,"_power",void 0),t([gt()],ma.prototype,"_today",void 0),ma=t([ht("hd-energy-card")],ma);let va=class extends lt{constructor(){super(...arguments),this.navigation=[],this.topicPages=[],this.editMode=!1}render(){const t=It(this.hass);return aa({host:this,hass:this.hass,localize:t,heading:t("energy.title"),page:{type:"energy"},navigation:this.navigation,topicPages:this.topicPages,config:this.config,editMode:this.editMode,content:q`<hd-energy-card .hass=${this.hass} .prefs=${this.prefs}></hd-energy-card>`})}};function ya(t,e,i,n){var o,r=arguments.length,s=r<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}va.styles=[ii,ca],t([ft({attribute:!1})],va.prototype,"hass",void 0),t([ft({attribute:!1})],va.prototype,"prefs",void 0),t([ft({attribute:!1})],va.prototype,"navigation",void 0),t([ft({attribute:!1})],va.prototype,"topicPages",void 0),t([ft({attribute:!1})],va.prototype,"config",void 0),t([ft({type:Boolean,reflect:!0,attribute:"edit-mode"})],va.prototype,"editMode",void 0),va=t([ht("hd-energy-page")],va);class ba extends lt{defaultLabel(){return"Loading"}static get observedAttributes(){return[...super.observedAttributes,"aria-hidden"]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),"aria-hidden"===t&&this.requestUpdate()}render(){return q`
      <svg
        part="spinner"
        role="progressbar"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        aria-hidden=${this.getAttribute("aria-hidden")??K}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}}ba.styles=a`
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
  `,ya([ft({reflect:!0})],ba.prototype,"size",void 0),ya([ft({attribute:"accessible-label"})],ba.prototype,"accessibleLabel",void 0);const _a={tagName:"hac-spinner",element:ba};let xa=class extends(kn(lt,[_a])){constructor(){super(...arguments),this.size="medium"}render(){return q`<hac-spinner .size=${this.size}></hac-spinner>`}};xa.styles=a`
    :host {
      display: inline-flex;
    }
  `,t([ft({type:String})],xa.prototype,"size",void 0),xa=t([ht("hd-spinner")],xa);let wa=class extends lt{setConfig(t){if(!t)throw new Error("No config provided");this.config=t}_handleClick(){const t=this.config.tap_action;if(t)switch(t.action){case"navigate":if(t.navigation_path){history.pushState(null,"",t.navigation_path);const e=new Event("location-changed",{bubbles:!0,composed:!0});window.dispatchEvent(e)}break;case"toggle":this.hass&&(t.entity||this.config.entity)&&this.hass.callService("homeassistant","toggle",{entity_id:t.entity??this.config.entity});break;case"call-service":if(this.hass&&t.service){const[e,i]=t.service.split(".");this.hass.callService(e,i,t.service_data||{})}break;default:console.warn("Unsupported tap_action",t)}}render(){return q`
      <div class="button-card" @click=${this._handleClick}>
        <div class="button-card__img">
          ${this.config.icon?q`<ha-icon .icon=${this.config.icon}></ha-icon>`:""}
        </div>
        ${this.config.name?q`<div class="button-card__name">${this.config.name}</div>`:""}
      </div>
    `}};wa.styles=a`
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
  `,t([ft({attribute:!1})],wa.prototype,"hass",void 0),t([ft({type:Object})],wa.prototype,"config",void 0),wa=t([ht("hd-button-card")],wa);let $a=class extends lt{setConfig(t){if(!t)throw new Error("No config provided");this.config=t}_handleClick(){const t=this.config.tap_action;if(t)switch(t.action){case"navigate":if(t.navigation_path){history.pushState(null,"",t.navigation_path);const e=new Event("location-changed",{bubbles:!0,composed:!0});window.dispatchEvent(e)}break;case"toggle":this.hass&&(t.entity||this.config.entity)&&this.hass.callService("homeassistant","toggle",{entity_id:t.entity??this.config.entity});break;case"call-service":if(this.hass&&t.service){const[e,i]=t.service.split(".");this.hass.callService(e,i,t.service_data||{})}break;default:console.warn("Unsupported tap_action",t)}}render(){return q`
      <button class="round-button" @click=${this._handleClick}>
        ${this.config.icon?q`<ha-icon .icon=${this.config.icon}></ha-icon>`:""}
      </button>
    `}static get styles(){return[ii,a``]}};t([ft({attribute:!1})],$a.prototype,"hass",void 0),t([ft({type:Object})],$a.prototype,"config",void 0),$a=t([ht("hd-round-button")],$a);let ka=class extends bs{constructor(){super(...arguments),this._activated=!1}handleClick(){this.hass.callService("scene","turn_on",{entity_id:this.config.entity}),this._activated=!0,clearTimeout(this._feedbackTimer),this._feedbackTimer=setTimeout((()=>{this._activated=!1}),2e3)}render(){if(!this.hass||!this.config)return q``;const t=It(this.hass),e=this._activated?t("state.activated"):this.unavailable?this.stateText:"";return q`
      <hd-base-action-card
        class="scene-card"
        @click="${this.handleClick}"
        .active=${this._activated}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${this.displayName}
        .subline=${e}
      >
      </hd-base-action-card>
    `}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._feedbackTimer),this._activated=!1}};ka.styles=a`
    .scene-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `,t([gt()],ka.prototype,"_activated",void 0),ka=t([ht("hd-scene-card")],ka);let Sa=class extends bs{handleClick(){const t=this.config.entity.split(".")[0];this.hass.callService(t,"on"===this.entity?.state?"turn_off":"turn_on",{entity_id:this.config.entity})}render(){if(!this.hass||!this.config)return q``;const t="on"===this.entity?.state,e=(t?this.config.textOn:this.config.textOff)||this.stateText;return q`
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
    `}disconnectedCallback(){super.disconnectedCallback()}};Sa.styles=a`
    .switch-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `,Sa=t([ht("hd-switch-card")],Sa);let Ea=class extends lt{constructor(){super(),this.narrow=!1,this._iconsReady=!!customElements.get("ha-icon"),this._editMode=!1,this._energyRequested=!1,this._navigation=[],this._topicPages=[],this.addEventListener(Ye,(t=>this._navigate(t.detail))),this.addEventListener(Ze,(t=>{this._isAdmin&&this._configSync?.update(t.detail)})),this.addEventListener(Qe,(t=>{this._editMode=t.detail&&this._isAdmin}))}get _isAdmin(){return!!this.hass?.user?.is_admin}connectedCallback(){super.connectedCallback(),this.hass&&this._connectConfig(),this._iconsReady||customElements.whenDefined("ha-icon").then((()=>{this._iconsReady=!0}))}disconnectedCallback(){super.disconnectedCallback(),this._configSync?.disconnect(),this._energyRequested=!1}_connectConfig(){var t;this._configSync??=new Je((t=this.hass,{subscribe:e=>t.connection.subscribeMessage((t=>e(t.config)),{type:"hub_dashboard/config/subscribe"}),save:(e,i)=>t.callWS({type:"hub_dashboard/config/save",revision:e,config:i})}),(t=>{this._config=t})),this._configSync.connect(),this._fetchEnergyPrefs()}_fetchEnergyPrefs(){this._energyRequested||(this._energyRequested=!0,async function(t){try{return await t.callWS({type:"energy/get_prefs"})}catch{return null}}(this.hass).then((t=>{this._energyPrefs=t})))}willUpdate(t){super.willUpdate(t),t.has("hass")&&this.hass&&this.isConnected&&this._connectConfig(),this._editMode&&!this._isAdmin&&(this._editMode=!1);const e=[this.hass?.areas,this.hass?.floors,this.hass?.locale?.language,this._config?.navigation];this._navigationSource&&!e.some(((t,e)=>t!==this._navigationSource[e]))||(this._navigationSource=e,this._navigation=function(t,e,i,n={}){const o=new Map;for(const t of Object.values(e))o.set(t.floor_id,{floorId:t.floor_id,name:t.name,rooms:[]});o.set(null,{floorId:null,rooms:[]});const r=new Set(n.menu_hidden_rooms);for(const e of Object.values(t)){const t=e.floor_id&&o.has(e.floor_id)?e.floor_id:null;o.get(t).rooms.push({areaId:e.area_id,name:e.name,icon:e.icon||"mdi:home-outline",hidden:r.has(e.area_id)})}const s=new Intl.Collator(i,{numeric:!0,sensitivity:"base"}),a=[...o.values()].filter((t=>t.rooms.length>0)),c=new Map(a.map((t=>[Ue(t),t])));return Te(a.map((t=>Ue(t))),n.floor_order).map((t=>c.get(t))).map((t=>{const e=new Map(t.rooms.map((t=>[t.areaId,t]))),i=t.rooms.sort(((t,e)=>s.compare(t.name,e.name)||t.areaId.localeCompare(e.areaId))).map((t=>t.areaId)),o=Te(i,n.room_order?.[Ue(t)]);return{...t,rooms:o.map((t=>e.get(t)))}}))}(this.hass?.areas??{},this.hass?.floors??{},this.hass?.locale?.language,this._config?.navigation));const i=[this._config?.topic_pages,this._config?.navigation?.page_order,this._config?.start_page,this._config?.energy_page,this._energyPrefs,this.hass?.locale?.language];if(!this._topicPagesSource||i.some(((t,e)=>t!==this._topicPagesSource[e]))){this._topicPagesSource=i;const t=(n=this._energyPrefs,n?.energy_sources.some((t=>Ct.has(t.type)))?It(this.hass)("energy.title"):void 0);this._topicPages=function(t,e){const i=t?.topic_pages??[],n=se(t),o=i.map((t=>({id:t.id,title:t.title,icon:t.icon||Ne,start:t.id===n,hidden:!1})));void 0!==e&&o.unshift({id:Dt,title:e,icon:"mdi:lightning-bolt",start:!1,hidden:!!t?.energy_page?.hidden});const r=new Map(o.map((t=>[t.id,t])));return Te(o.map((t=>t.id)),t?.navigation?.page_order).map((t=>r.get(t)))}(this._config,t)}var n}_navigate(t){const e=function(t,e){const i=t.replace(/\/$/,"");switch(e.type){case"room":return`${i}/${encodeURIComponent(e.areaId)}`;case"topic":return`${i}/${Ke}/${encodeURIComponent(e.pageId)}`;case"energy":return`${i}/${Ke}/${Dt}`}}(this.route?.prefix??`/${this.hass?.panelUrl??"hub-dashboard"}`,t);e!==window.location.pathname&&(history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}render(){if(!this._iconsReady)return q`<div class="loading"><hd-spinner size="large"></hd-spinner></div>`;if(!this._config||void 0===this._energyPrefs)return q`<div class="loading"><hd-spinner size="large"></hd-spinner></div>`;const t=Ge(this.route?.path,this._navigation,this._topicPages);return"energy"===t?.type&&this._energyPrefs?q`<hd-energy-page
        .hass=${this.hass}
        .prefs=${this._energyPrefs}
        .navigation=${this._navigation}
        .topicPages=${this._topicPages}
        .config=${this._config}
        .editMode=${this._editMode}
      ></hd-energy-page>`:"topic"===t?.type?q`<hd-topic-page
        .hass=${this.hass}
        .pageId=${t.pageId}
        .navigation=${this._navigation}
        .topicPages=${this._topicPages}
        .config=${this._config}
        .editMode=${this._editMode}
      ></hd-topic-page>`:q`<hd-room-view
      .hass=${this.hass}
      .areaId=${"room"===t?.type?t.areaId:void 0}
      .navigation=${this._navigation}
      .topicPages=${this._topicPages}
      .config=${this._config}
      .editMode=${this._editMode}
    ></hd-room-view>`}};Ea.styles=a`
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
  `,t([ft({attribute:!1})],Ea.prototype,"hass",void 0),t([ft({type:Boolean,reflect:!0})],Ea.prototype,"narrow",void 0),t([ft({attribute:!1})],Ea.prototype,"route",void 0),t([ft({attribute:!1})],Ea.prototype,"panel",void 0),t([gt()],Ea.prototype,"_iconsReady",void 0),t([gt()],Ea.prototype,"_config",void 0),t([gt()],Ea.prototype,"_editMode",void 0),t([gt()],Ea.prototype,"_energyPrefs",void 0),Ea=t([ht("hd-panel")],Ea),console.info(`%c Hub Dashboard panel - ${yt}`,"color:rgb(0, 99, 198); font-weight: 700;");export{Ea as HdPanel};
