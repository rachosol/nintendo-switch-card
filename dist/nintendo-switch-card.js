var NintendoSwitchCard=function(t){"use strict";function e(t,e,i,o){var r,s=arguments.length,a=s<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,i,o);else for(var n=t.length-1;n>=0;n--)(r=t[n])&&(a=(s<3?r(a):s>3?r(e,i,a):r(e,i))||a);return s>3&&a&&Object.defineProperty(e,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,o=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),s=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=s.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(e,t))}return t}toString(){return this.cssText}};const n=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:f}=Object,u=globalThis,g=u.trustedTypes,_=g?g.emptyScript:"",y=u.reactiveElementPolyfillSupport,m=(t,e)=>t,$={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!l(t,e),b={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&c(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const s=o?.call(this);r?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=f(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(o)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of e){const e=document.createElement("style"),r=i.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=o.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:$).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$;this._$Em=o;const s=r.fromAttribute(e,t.type);this[o]=s??this._$Ej?.get(o)??s,this._$Em=null}}requestUpdate(t,e,i,o=!1,r){if(void 0!==t){const s=this.constructor;if(!1===o&&(r=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??v)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:r},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==r||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[m("elementProperties")]=new Map,x[m("finalized")]=new Map,y?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,A=t=>t,S=w.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+C,N=`<${P}>`,M=document,O=()=>M.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,L="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,H=/>/g,z=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,B=/"/g,D=/^(?:script|style|textarea|title)$/i,G=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),Q=G(1),V=G(2),q=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),F=new WeakMap,Z=M.createTreeWalker(M,129);function J(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,o=[];let r,s=2===e?"<svg>":3===e?"<math>":"",a=j;for(let e=0;e<i;e++){const i=t[e];let n,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===j?"!--"===l[1]?a=R:void 0!==l[1]?a=H:void 0!==l[2]?(D.test(l[2])&&(r=RegExp("</"+l[2],"g")),a=z):void 0!==l[3]&&(a=z):a===z?">"===l[0]?(a=r??j,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?z:'"'===l[3]?B:I):a===B||a===I?a=z:a===R||a===H?a=j:(a=z,r=void 0);const h=a===z&&t[e+1].startsWith("/>")?" ":"";s+=a===j?i+N:c>=0?(o.push(n),i.slice(0,c)+k+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[J(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class K{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let r=0,s=0;const a=t.length-1,n=this.parts,[l,c]=Y(t,e);if(this.el=K.createElement(l,i),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=Z.nextNode())&&n.length<a;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(k)){const e=c[s++],i=o.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:a[2],strings:i,ctor:"."===a[1]?ot:"?"===a[1]?rt:"@"===a[1]?st:it}),o.removeAttribute(t)}else t.startsWith(C)&&(n.push({type:6,index:r}),o.removeAttribute(t));if(D.test(o.tagName)){const t=o.textContent.split(C),e=t.length-1;if(e>0){o.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],O()),Z.nextNode(),n.push({type:2,index:++r});o.append(t[e],O())}}}else if(8===o.nodeType)if(o.data===P)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=o.data.indexOf(C,t+1));)n.push({type:7,index:r}),t+=C.length-1}r++}}static createElement(t,e){const i=M.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,o){if(e===q)return e;let r=void 0!==o?i._$Co?.[o]:i._$Cl;const s=T(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),void 0===s?r=void 0:(r=new s(t),r._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=r:i._$Cl=r),void 0!==r&&(e=X(t,r._$AS(t,e.values),r,o)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??M).importNode(e,!0);Z.currentNode=o;let r=Z.nextNode(),s=0,a=0,n=i[0];for(;void 0!==n;){if(s===n.index){let e;2===n.type?e=new et(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new at(r,this,t)),this._$AV.push(e),n=i[++a]}s!==n?.index&&(r=Z.nextNode(),s++)}return Z.currentNode=M,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),T(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new tt(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new K(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const r of t)o===e.length?e.push(i=new et(this.O(O()),this.O(O()),this,this.options)):i=e[o],i._$AI(r),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(t,e=this,i,o){const r=this.strings;let s=!1;if(void 0===r)t=X(this,t,e,0),s=!T(t)||t!==this._$AH&&t!==q,s&&(this._$AH=t);else{const o=t;let a,n;for(t=r[0],a=0;a<r.length-1;a++)n=X(this,o[i+a],e,a),n===q&&(n=this._$AH[a]),s||=!T(n)||n!==this._$AH[a],n===W?t=W:t!==W&&(t+=(n??"")+r[a+1]),this._$AH[a]=n}s&&!o&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ot extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class rt extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends it{constructor(t,e,i,o,r){super(t,e,i,o,r),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??W)===q)return;const i=this._$AH,o=t===W&&i!==W||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==W&&(i===W||o);o&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const nt=w.litHtmlPolyfillSupport;nt?.(K,et),(w.litHtmlVersions??=[]).push("3.3.2");const lt=globalThis;class ct extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const o=i?.renderBefore??e;let r=o._$litPart$;if(void 0===r){const t=i?.renderBefore??null;o._$litPart$=r=new et(e.insertBefore(O(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:v},ft=(t=pt,e,i)=>{const{kind:o,metadata:r}=i;let s=globalThis.litPropertyMetadata.get(r);if(void 0===s&&globalThis.litPropertyMetadata.set(r,s=new Map),"setter"===o&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),"accessor"===o){const{name:o}=i;return{set(i){const r=e.get.call(this);e.set.call(this,i),this.requestUpdate(o,r,t,!0,i)},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===o){const{name:o}=i;return function(i){const r=this[o];e.call(this,i),this.requestUpdate(o,r,t,!0,i)}}throw Error("Unsupported decorator location: "+o)};function ut(t){return(e,i)=>"object"==typeof i?ft(t,e,i):((t,e,i)=>{const o=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function gt(t){return ut({...t,state:!0,attribute:!1})}const _t="nintendo-switch-card",yt=`${_t}-editor`,mt={battery_level:"battery_level",battery_health:"battery_health",battery_temperature:"battery_temperature",battery_voltage:"battery_voltage",is_charging:"is_charging",charger_type:"charger_type",screen_brightness:"screen_brightness",screen:"screen",volume:"volume",audio_output:"audio_output_target",game_running:"game_running",current_game:"current_game",current_game_id:"current_game_id",player_count:"player_count",telemetry_heartbeat:"telemetry_heartbeat",telemetry_online:"telemetry_online"},$t=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new a(i,t,r)})`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    font-family: var(--primary-font-family, -apple-system, system-ui, sans-serif);
  }
  .header {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 12px 16px 0;
    font-size: 14px;
    color: var(--secondary-text-color, #666);
  }
  .header-item {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  .header-item ha-icon {
    --mdc-icon-size: 18px;
    opacity: 0.75;
  }
  .header-item.power-slot { justify-self: end; }
  .header-item.charging-pulse {
    color: #00a854;
    animation: pulse 1.5s ease-in-out infinite;
  }
  .header-item.battery-low {
    color: #d32f2f;
    animation: battery-low 1s ease-in-out infinite;
  }
  .hero {
    padding: 18px 12px 8px;
    display: flex;
    justify-content: center;
  }
  .hero svg, .hero img {
    width: 100%;
    max-width: 460px;
    height: auto;
  }
  .hero.unavailable { opacity: 0.5; }
  .name {
    text-align: center;
    font-weight: 600;
    font-size: 20px;
    margin: 4px 0 2px;
    color: var(--primary-text-color, #2c2c2c);
  }
  .state {
    text-align: center;
    font-size: 14px;
    margin-bottom: 14px;
    color: var(--secondary-text-color, #666);
  }
  .state.charging { color: #00a854; font-weight: 500; }
  .state.error { color: #d32f2f; font-weight: 500; }
  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--divider-color, #eee);
  }
  .stat {
    padding: 12px 6px;
    text-align: center;
    border-right: 1px solid var(--divider-color, #eee);
    transition: transform 150ms ease;
  }
  .stat:last-child { border-right: 0; }
  .stat:hover { transform: translateY(-1px); }
  .stat-value {
    font-size: 20px;
    font-weight: 500;
    color: var(--primary-text-color, #2c2c2c);
  }
  .stat-label {
    font-size: 12px;
    color: var(--secondary-text-color, #888);
    margin-top: 2px;
  }
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    border-top: 1px solid var(--divider-color, #eee);
  }
  .tool-group { display: flex; gap: 14px; }
  .tool {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #666);
    cursor: pointer;
    border-radius: 6px;
    background: none;
    border: none;
    padding: 0;
    transition: transform 80ms ease;
  }
  .tool:hover { background: var(--secondary-background-color, #f0f0f0); color: var(--primary-text-color, #222); }
  .tool:active { transform: scale(0.92); }
  .tool:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); }
  .tool.power {
    width: auto;
    gap: 4px;
    padding: 0 10px 0 6px;
    height: 26px;
    border-radius: 13px;
    font-size: 13px;
    font-weight: 500;
    border: 1px solid var(--divider-color, #ddd);
  }
  .tool.power ha-icon { --mdc-icon-size: 18px; opacity: 1; }
  .tool.power.on {
    color: #00a854;
    border-color: #00a854;
    background: rgba(0, 168, 84, 0.1);
  }
  .tool.power:disabled { opacity: 0.45; cursor: default; }
  .compact .stats, .compact .toolbar { display: none; }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  @keyframes battery-low {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  @media (prefers-reduced-motion: reduce) {
    .header-item.charging-pulse,
    .header-item.battery-low { animation: none; }
    .stat, .tool { transition: none; }
  }
  .state.editable {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    touch-action: manipulation;
  }
  .catalog-hint {
    text-align: center;
    font-size: 12px;
    color: var(--secondary-text-color, #666);
    padding: 2px 16px 0;
  }
  .catalog-hint.ok { color: #00a854; }
  .catalog-hint.error { color: #d32f2f; }
  .catalog {
    margin: 8px 16px 4px;
    padding: 12px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .catalog-title { font-weight: 600; font-size: 14px; }
  .catalog-id {
    font-family: var(--code-font-family, monospace);
    font-size: 12px;
    color: var(--secondary-text-color, #666);
  }
  .catalog-input {
    font: inherit;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #ccc);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #000);
  }
  .catalog-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .catalog button {
    font: inherit;
    font-size: 13px;
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #ccc);
    background: transparent;
    color: var(--primary-text-color, #000);
    cursor: pointer;
  }
  .catalog button.catalog-save {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  .catalog button.catalog-delete { color: #d32f2f; border-color: #d32f2f; }
  .catalog button:disabled { opacity: 0.5; cursor: default; }
  .catalog button.catalog-toggle { align-self: flex-start; border: none; padding: 4px 0; color: var(--primary-color, #03a9f4); }
  .catalog-list { list-style: none; margin: 0; padding: 0; max-height: 220px; overflow-y: auto; }
  .catalog-list li + li { border-top: 1px solid var(--divider-color, #ddd); }
  .catalog button.catalog-entry {
    width: 100%;
    border: none;
    border-radius: 0;
    display: flex;
    justify-content: space-between;
    gap: 8px;
    text-align: left;
    padding: 8px 4px;
  }
  .catalog button.catalog-entry.current { font-weight: 600; }
  .entry-id {
    font-family: var(--code-font-family, monospace);
    font-size: 11px;
    color: var(--secondary-text-color, #666);
    white-space: nowrap;
  }
`;let vt=class extends ct{render(){return Q`<div style="padding:16px;color:#666">
      Visual editor not implemented yet — please use YAML mode.
    </div>`}};vt=e([ht(yt)],vt);const bt="#1c1c1c",xt="#0ab9e6",wt="#ff3c28",At="#ff3278",St="#b400e6",Et="#828282",kt="#e10f00",Ct="#ffffff",Pt=(t,e,i={})=>({model:"standard",left:t,right:e,body:bt,buttons:"#2a2a2a",...i}),Nt=(t,e,i={})=>({model:"oled",left:t,right:e,body:bt,buttons:"#2a2a2a",...i}),Mt=(t,e,i={})=>({model:"lite",left:t,right:t,body:t,buttons:e,...i}),Ot={standard_gray:Pt(Et,Et),standard_neon:Pt(xt,wt),standard_mario_red:Pt(kt,kt),standard_splatoon_2:Pt("#1edc00",At),standard_neon_blue_yellow:Pt(xt,"#e6ff00"),standard_neon_purple_orange:Pt(St,"#faa005"),standard_monster_hunter_xx:Pt(Et,Et),standard_pokemon_lets_go:Pt("#c88c32","#ffdc6e"),standard_smash_ultimate:Pt(Et,Et,{decorations:["cross_lines"]}),standard_diablo_iii:Pt(Et,Et),standard_dragon_quest_xi_s:Pt("#1b4eb8","#1b4eb8",{decorations:["slimes"]}),standard_tsum_tsum:Pt(St,At,{decorations:["mickey_home"]}),standard_animal_crossing:Pt("#82e6a0","#82d2f0"),standard_fortnite_wildcat:Pt("#f5d200","#1e64dc",{decorations:["circle_home"]}),standard_fortnite_fleet_force:Pt("#1e64dc","#f5d200"),standard_mario_red_blue:Pt(kt,kt,{body:"#b4141e"}),standard_monster_hunter_rise:Pt(Et,Et,{decorations:["gold_engraving"]}),oled_white:Nt(Ct,Ct),oled_neon:Nt(xt,wt),oled_splatoon_3:Nt(["#2850ff","#8c3cdc"],["#e6ff00","#3cdc50"]),oled_pokemon_scarlet_violet:Nt("#e8442a","#7a3cc0",{decorations:["pokemon_emblems"]}),oled_zelda_totk:Nt("#c8a85a","#c8a85a",{decorations:["zelda"]}),oled_mario_red:Nt(kt,kt),lite_turquoise:Mt("#3cc8c8",Ct),lite_yellow:Mt("#f5d200",Ct),lite_gray:Mt("#6e6e73","#c8c8cc"),lite_coral:Mt("#ff7d73",Ct),lite_blue:Mt("#4650b4",Ct),lite_pokemon_sword_shield:Mt("#cfd2d6",Ct,{buttons_left:"#00c3e3",buttons_right:"#e6007e"}),lite_pokemon_dialga_palkia:Mt("#4a4c58","#151515"),lite_animal_crossing_isabelle:Mt("#ff7d73",Ct,{decorations:["leaf"]}),lite_animal_crossing_timmy_tommy:Mt("#3cc8c8",Ct,{decorations:["leaf"]}),lite_zelda_hyrule:Mt("#b8995a","#151515")},Tt="oled_white",Ut=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,Lt=t=>"string"==typeof t&&Ut.test(t);function jt(t){let e=t.slice(1);3===e.length&&(e=e.split("").map(t=>t+t).join(""));const i=parseInt(e,16);return[i>>16&255,i>>8&255,255&i]}function Rt(t,e){const i=e<0?0:255,o=Math.min(1,Math.abs(e)),r=jt(t).map(t=>Math.round(t+(i-t)*o));return"#"+r.map(t=>t.toString(16).padStart(2,"0")).join("")}function Ht(t){const[e,i,o]=jt(t).map(t=>t/255);return.2126*e+.7152*i+.0722*o}const zt=t=>Array.isArray(t)?t[0]:t;function It(t,e){const[i,o]=Array.isArray(e)?e:[e,e];return V`<linearGradient id=${t} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${i}/><stop offset="100%" stop-color=${o}/>
    </linearGradient>`}function Bt(t){return V`
    ${It("nscPaintL",t.left)}
    ${It("nscPaintR",t.right)}
    <linearGradient id="nscShadeL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscShadeR" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscShadeV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#fff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${Rt(t.body,.1)}/>
      <stop offset="100%" stop-color=${Rt(t.body,-.6)}/>
    </linearGradient>
    <radialGradient id="nscStick" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5a5a5a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </radialGradient>
    <radialGradient id="nscBtn" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5e5e5e"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </radialGradient>`}const Dt="M 22 14 Q 4 14 4 36 L 4 164 Q 4 186 22 186 L 60 186 L 60 14 Z",Gt="M 540 14 L 540 186 L 578 186 Q 596 186 596 164 L 596 36 Q 596 14 578 14 Z";function Qt(t,e){return V`<g>
    <path d="M ${t-6} ${e+4} Q ${t-6} ${e-2} ${t} ${e-8} Q ${t+6} ${e-2} ${t+6} ${e+4} Q ${t} ${e+6} ${t-6} ${e+4} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="0.8"/>
    <circle cx=${t-2} cy=${e} r="0.9" fill="#0a1a3a"/><circle cx=${t+2} cy=${e} r="0.9" fill="#0a1a3a"/>
  </g>`}function Vt(t){const e=Rt(zt(t.left),-.22),i=Rt(zt(t.right),-.22),o=Ht(zt(t.left))>.6?"#9aa2a6":Rt(zt(t.left),-.55),r=Ht(zt(t.right))>.6?"#5d666b":Rt(zt(t.right),-.55),s="oled"===t.model,a=s?{x:71,y:20,w:458,h:160}:{x:75,y:22,w:450,h:156},n=s?{x:79,y:26,w:442,h:148}:{x:87,y:30,w:426,h:140};return V`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${t.model}>
  <defs>${Bt(t)}</defs>
  <ellipse cx="300" cy="194" rx="270" ry="5" fill="#000" opacity="0.18"/>
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${Dt} fill="url(#nscPaintL)" stroke=${e} stroke-width="1.2"/>
  <path d=${Dt} fill="url(#nscShadeL)"/>
  <circle cx="22" cy="42" r="11" fill="url(#nscStick)"/>
  <circle cx="22" cy="42" r="8" fill="#0a0a0a"/>
  <circle cx="32" cy="86" r="5" fill="url(#nscBtn)"/>
  <circle cx="32" cy="116" r="5" fill="url(#nscBtn)"/>
  <circle cx="18" cy="101" r="5" fill="url(#nscBtn)"/>
  <circle cx="46" cy="101" r="5" fill="url(#nscBtn)"/>
  <rect x="44" y="38" width="9" height="2" rx="1" fill=${o}/>
  <rect x="42" y="148" width="9" height="9" rx="1.5" fill="url(#nscBtn)"/>
  <!-- Tablet -->
  <rect x="60" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <rect class="body" x="63" y="6" width="474" height="188" rx="10" fill="url(#nscBody)"/>
  <rect x=${a.x} y=${a.y} width=${a.w} height=${a.h} rx="4" fill="#040404"/>
  <rect x=${n.x} y=${n.y} width=${n.w} height=${n.h} rx="2" fill="#0c0c0c"/>
  <rect x="294" y="190" width="14" height="2" rx="1" fill="#000" opacity="0.7"/>
  <!-- Joy-Con R -->
  <rect x="537" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <path class="joycon-right" d=${Gt} fill="url(#nscPaintR)" stroke=${i} stroke-width="1.2"/>
  <path d=${Gt} fill="url(#nscShadeR)"/>
  ${function(t){const e=[];for(const i of t.decorations??[])switch(i){case"cross_lines":e.push(V`<g stroke="#ffffff" stroke-width="2" opacity="0.85" fill="none">
          <line x1="4" y1="128" x2="60" y2="128"/><line x1="46" y1="14" x2="46" y2="186"/>
          <line x1="540" y1="100" x2="596" y2="100"/><line x1="556" y1="14" x2="556" y2="186"/>
        </g>`);break;case"slimes":e.push(V`${Qt(16,68)}${Qt(46,132)}${Qt(20,172)}${Qt(586,98)}${Qt(556,116)}${Qt(584,172)}`);break;case"gold_engraving":e.push(V`<g stroke="#c9a44c" stroke-width="1.1" fill="none" opacity="0.9">
          <path d="M 10 70 Q 30 60 54 72 M 10 132 Q 30 124 54 136 M 14 176 Q 32 166 54 178"/>
          <path d="M 546 92 Q 566 84 590 96 M 546 112 Q 568 104 590 116 M 548 176 Q 566 168 590 178"/>
        </g>`);break;case"zelda":e.push(V`<g fill="none" stroke-width="1.4">
          <path d="M 8 66 Q 32 58 56 70 Q 32 78 8 66 Z M 10 134 Q 30 126 54 138" stroke="#2f6b4f"/>
          <path d="M 12 172 Q 32 164 54 176" stroke="#f4f1e6"/>
          <path d="M 544 94 Q 568 86 592 98 Q 568 106 544 94 Z M 546 114 Q 566 106 590 118" stroke="#2f6b4f"/>
          <path d="M 546 176 Q 566 168 590 178" stroke="#f4f1e6"/>
        </g>`);break;case"pokemon_emblems":e.push(V`<circle cx="32" cy="172" r="7" fill="#ff8a1f" opacity="0.95"/>
          <circle cx="32" cy="172" r="3" fill="none" stroke="#fff3e0" stroke-width="1.2"/>
          <circle cx="572" cy="104" r="7" fill="#5a1f8c" opacity="0.95"/>
          <circle cx="572" cy="104" r="3" fill="none" stroke="#efe3ff" stroke-width="1.2"/>`);break;case"mickey_home":e.push(V`<circle cx="547" cy="153" r="3" fill="#0a0a0a"/><circle cx="557" cy="153" r="3" fill="#0a0a0a"/>`);break;case"circle_home":e.push(V`<circle cx="552" cy="158" r="7.5" fill="none" stroke="#f5d200" stroke-width="1.5"/>`)}return e}(t)}
  <circle cx="572" cy="42" r="6" fill="url(#nscBtn)"/>
  <text x="572" y="45" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">X</text>
  <circle cx="586" cy="56" r="6" fill="url(#nscBtn)"/>
  <text x="586" y="59" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">A</text>
  <circle cx="558" cy="56" r="6" fill="url(#nscBtn)"/>
  <text x="558" y="59" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">Y</text>
  <circle cx="572" cy="70" r="6" fill="url(#nscBtn)"/>
  <text x="572" y="73" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">B</text>
  <circle cx="578" cy="138" r="11" fill="url(#nscStick)"/>
  <circle cx="578" cy="138" r="8" fill="#0a0a0a"/>
  <g stroke=${r} stroke-width="2" stroke-linecap="round">
    <line x1="548" y1="38" x2="556" y2="38"/>
    <line x1="552" y1="34" x2="552" y2="42"/>
  </g>
  <circle cx="552" cy="158" r="5" fill="#0a0a0a"/>
  <circle cx="552" cy="158" r="4.5" fill="none" stroke="#aaa" stroke-width="0.6" opacity="0.4"/>
</svg>`}function qt(t){const e=t.buttons_left??t.buttons,i=t.buttons_right??t.buttons,o=t.buttons,r=Rt(t.body,-.25),s=(t.decorations??[]).includes("leaf"),a=(t,e,o)=>V`
    <circle cx=${t} cy=${e} r="7" fill=${i} stroke=${Rt(i,-.25)} stroke-width="0.8"/>
    <text x=${t} y=${e+2.6} font-size="7.5" fill=${(t=>Ht(t)>.55?Rt(t,-.55):Rt(t,.6))(i)} text-anchor="middle" font-weight="bold">${o}</text>`;return V`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${Bt(t)}</defs>
  <ellipse cx="300" cy="194" rx="235" ry="5" fill="#000" opacity="0.18"/>
  <rect class="body" x="66" y="10" width="468" height="180" rx="44" fill=${t.body} stroke=${r} stroke-width="1.2"/>
  <rect x="66" y="10" width="468" height="180" rx="44" fill="url(#nscShadeV)"/>
  <rect x="150" y="18" width="300" height="164" rx="8" fill="#060606"/>
  <rect x="162" y="30" width="276" height="140" rx="2" fill="#0c0c0c"/>
  <!-- Left controls -->
  <circle cx="106" cy="56" r="14" fill=${Rt(e,-.2)}/>
  <circle cx="106" cy="56" r="10" fill=${e}/>
  <g fill=${e} stroke=${Rt(e,-.25)} stroke-width="0.8">
    <path d="M 102 98 h 8 v 10 h 10 v 8 h -10 v 10 h -8 v -10 h -10 v -8 h 10 Z"/>
  </g>
  <rect x="124" y="150" width="9" height="9" rx="1.5" fill=${Rt(o,-.3)}/>
  <rect x="128" y="30" width="9" height="2" rx="1" fill=${Rt(o,-.3)}/>
  <!-- Right controls -->
  ${a(494,44,"X")}${a(510,60,"A")}${a(478,60,"Y")}${a(494,76,"B")}
  <circle cx="480" cy="132" r="14" fill=${Rt(i,-.2)}/>
  <circle cx="480" cy="132" r="10" fill=${i}/>
  <circle cx="512" cy="158" r="5" fill=${Rt(o,-.3)}/>
  <g stroke=${Rt(o,-.3)} stroke-width="2" stroke-linecap="round">
    <line x1="462" y1="32" x2="470" y2="32"/><line x1="466" y1="28" x2="466" y2="36"/>
  </g>
  ${s?V`<path class="leaf" d="M 500 176 Q 500 156 522 150 Q 524 172 500 176 Z M 500 176 L 516 158" fill="#ffffff" stroke="#ffffff" stroke-width="1" opacity="0.95"/>`:V``}
</svg>`}function Wt(t=Ot[Tt]){return"lite"===t.model?qt(t):Vt(t)}Wt();const Ft=["is_charging","game_running","telemetry_online"];function Zt(t){const e=t.entities??{},i=t.entity,o={};return Object.keys(mt).forEach(t=>{const r=e[t];if(r)o[t]=r;else if(i){const e=function(t){return Ft.includes(t)?"binary_sensor":"sensor"}(t);o[t]=`${e}.${i}_${mt[t]}`}else o[t]=""}),o}const Jt={en:{state:{standby:"Standby",home:"Home",awake:"No game running",activity_unconfirmed:"Activity not confirmed",last_session:"Last session",running:"Running",charging:"Charging",not_charging:"Not charging",unavailable:"Unavailable"},stat:{brightness:"Brightness",volume:"Volume",voltage:"Voltage",players:"Players",health:"Health",temperature:"Temperature",telemetry:"Telemetry",charger:"Charger"},action:{reboot:"Reboot",shutdown:"Shutdown",notify:"Notify",notify_prompt:"Message to send to the Switch:",charger:"Charger",charger_on:"Turn charger on",charger_off:"Turn charger off"},error:{no_entity:"Missing required entity configuration",invalid_config:"Invalid configuration"},catalog:{title:"Game name",hint:"Press and hold to name this game",placeholder:"Game name",save:"Save",delete:"Delete",cancel:"Cancel",list:"Catalog",empty:"The catalog is empty",edit_hint:"Press and hold the game to edit its name",saved:"Saved in Home Assistant",error:"Could not save"}},"pt-BR":{state:{standby:"Em espera",home:"Início",awake:"Nenhum jogo em execução",activity_unconfirmed:"Atividade não confirmada",last_session:"Última sessão",running:"Em execução",charging:"Carregando",not_charging:"Não carregando",unavailable:"Indisponível"},stat:{brightness:"Brilho",volume:"Volume",voltage:"Voltagem",players:"Jogadores",health:"Saúde",temperature:"Temperatura",telemetry:"Telemetria",charger:"Carregador"},action:{reboot:"Reiniciar",shutdown:"Desligar",notify:"Notificar",notify_prompt:"Mensagem para enviar ao Switch:",charger:"Carregador",charger_on:"Ligar carregador",charger_off:"Desligar carregador"},error:{no_entity:"Configuração de entidade obrigatória ausente",invalid_config:"Configuração inválida"},catalog:{title:"Nome do jogo",hint:"Mantenha pressionado para nomear este jogo",placeholder:"Nome do jogo",save:"Salvar",delete:"Excluir",cancel:"Cancelar",list:"Catálogo",empty:"O catálogo está vazio",edit_hint:"Mantenha o jogo pressionado para editar o nome",saved:"Salvo no Home Assistant",error:"Não foi possível salvar"}},es:{state:{standby:"En reposo",home:"Inicio",awake:"Sin juego en ejecución",activity_unconfirmed:"Actividad no confirmada",last_session:"Última sesión",running:"En ejecución",charging:"Cargando",not_charging:"Sin carga",unavailable:"Desconectada"},stat:{brightness:"Brillo",volume:"Volumen",voltage:"Voltaje",players:"Mandos",health:"Salud",temperature:"Temperatura",telemetry:"Telemetría",charger:"Cargador"},action:{reboot:"Reiniciar",shutdown:"Apagar",notify:"Notificar",notify_prompt:"Mensaje para enviar a la Switch:",charger:"Cargador",charger_on:"Encender cargador",charger_off:"Apagar cargador"},error:{no_entity:"Falta la configuración de entidad requerida",invalid_config:"Configuración no válida"},catalog:{title:"Nombre del juego",hint:"Mantén presionado para nombrar este juego",placeholder:"Nombre del juego",save:"Guardar",delete:"Borrar",cancel:"Cancelar",list:"Catálogo",empty:"El catálogo está vacío",edit_hint:"Mantén presionado el juego para editar su nombre",saved:"Guardado en Home Assistant",error:"No se pudo guardar"}}};function Yt(t,e){let i=t;for(const t of e){if(!i||"object"!=typeof i||!(t in i))return;i=i[t]}return"string"==typeof i?i:void 0}function Kt(t,e="en"){const i=t.split("."),o=Jt[e]??Jt[e.split("-")[0]],r=o?Yt(o,i):void 0;if(void 0!==r)return r;const s=Yt(Jt.en,i);return void 0!==s?s:t}const Xt=new Set(["unavailable","unknown","none",""]);function te(t,e){return e.suffix?`${t}${e.suffix}`:e.unit?`${t} ${e.unit}`:t}const ee=/^[0-9A-F]{16}$/,ie=new Set(["","unknown","unavailable","none","0"]);function oe(t){const e=(t??"").trim().toUpperCase();return ee.test(e)?e:""}var re;console.info("%c NINTENDO-SWITCH-CARD %c v0.1.13 ","color: white; background: #E60012; font-weight: 700;","color: white; background: #0AB9E6; font-weight: 700;");const se=window;return se.customCards=se.customCards||[],se.customCards.push({type:_t,name:"Nintendo Switch Card",description:"Card for Nintendo Switch via switch-assistant MQTT integration",preview:!1}),t.NintendoSwitchCard=re=class extends ct{constructor(){super(...arguments),this._showList=!1,this._pressFired=!1}setConfig(t){if(!t)throw new Error("invalid_config: config is empty");const e="string"==typeof t.entity&&t.entity.length>0,i=t.entities??{},o=!!i.battery_level&&!!i.is_charging;if(!e&&!o)throw new Error("missing required entity: provide `entity:` prefix or `entities.battery_level` + `entities.is_charging`");if(t.stats&&t.stats.length>4)throw new Error("invalid_config: stats can have at most 4 items");if(void 0!==t.power_switch){const e=t.power_switch;if("string"!=typeof e||!/^[a-z_]+\.[a-z0-9_]+$/.test(e))throw new Error("invalid_config: power_switch must be an entity id such as `switch.charger`")}for(const e of["catalog_entity","catalog_script"]){const i=t[e];if(void 0!==i&&("string"!=typeof i||!/^[a-z_]+\.[a-z0-9_]+$/.test(i)))throw new Error(`invalid_config: ${e} must be an entity id`)}if(t.catalog_script&&!t.catalog_script.startsWith("script."))throw new Error("invalid_config: catalog_script must be a script entity id such as `script.save_game`");if(void 0!==t.theme&&("string"!=typeof t.theme||!(t.theme in Ot)))throw new Error(`invalid_config: theme must be one of ${Object.keys(Ot).join(", ")}`);if(void 0!==t.colors){if("object"!=typeof t.colors||null===t.colors)throw new Error("invalid_config: colors must be a mapping of left/right/body/buttons to hex colours");for(const[e,i]of Object.entries(t.colors))if(!["left","right","body","buttons"].includes(e)||!Lt(i))throw new Error(`invalid_config: colors.${e} must be a hex colour such as #ff3c28 (keys: left, right, body, buttons)`)}if(t.image&&"switch-default"!==t.image)try{t.image.startsWith("/local/")||t.image.startsWith("/")||new URL(t.image)}catch{throw new Error("invalid_config: image must be `switch-default`, a `/local/...` path, or an absolute URL")}this._config=t}getCardSize(){return 5}static getConfigElement(){return document.createElement("nintendo-switch-card-editor")}static getStubConfig(){return{type:"custom:nintendo-switch-card",entity:"nintendo_switch"}}_stateOf(t){return this.hass&&t?this.hass.states[t]?.state??"unavailable":"unavailable"}_resolveLang(){return this._config?.language??this.hass?.locale.language??"en"}_isAnyEssentialUnavailable(t){return[t.battery_level,t.is_charging].some(t=>!t||!this.hass.states[t]||"unavailable"===this.hass.states[t].state)}_renderHeader(t){const e=this._stateOf(t.battery_level),i="on"===this._stateOf(t.is_charging),o=Kt(i?"state.charging":"state.not_charging",this._resolveLang()),r=Number(e),s=!i&&Number.isFinite(r)&&r>0&&r<15;return Q`
      <div class="header">
        <div class="header-item charge">
          <ha-icon icon="${i?"mdi:power-plug":"mdi:power-plug-off"}"></ha-icon>
          <span>${o}</span>
        </div>
        <div class="header-item battery ${i?"charging-pulse":""} ${s?"battery-low":""}">
          <ha-icon icon="${i?"mdi:flash":"mdi:battery"}"></ha-icon>
          <span>${"unavailable"===e?"—":`${e}%`}</span>
        </div>
        <div class="header-item power-slot">${this._renderPower(this._resolveLang())}</div>
      </div>
    `}_renderHero(t){const e=this._config.image;return Q`
      <div class="hero ${t?"unavailable":""}">
        ${e&&"switch-default"!==e?Q`<img src=${e} alt="Nintendo Switch" />`:Wt(function(t,e){const i={...Ot[t??Tt]??Ot[Tt]};return e?.left&&(i.left=e.left),e?.right&&(i.right=e.right),e?.body&&(i.body=e.body,"lite"===i.model&&(i.left=e.body,i.right=e.body)),e?.buttons&&(i.buttons=e.buttons,i.buttons_left=void 0,i.buttons_right=void 0),i}(this._config.theme,this._config.colors))}
      </div>
    `}_renderName(){const t=this._config?.name??"Nintendo Switch";return Q`<div class="name">${t}</div>`}_catalog(){const t=this._config?.catalog_entity;return t&&this.hass?function(t){if(!t||"object"!=typeof t||Array.isArray(t))return{};const e={};for(const[i,o]of Object.entries(t)){const t=oe(i);t&&("string"==typeof o||"number"==typeof o)&&String(o).trim()&&(e[t]=String(o).trim())}return e}(this.hass.states[t]?.attributes?.games):{}}_catalogEditable(){const t=this._config;return!!(t?.catalog_entity&&t.catalog_script&&this.hass?.states[t.catalog_script])}_gameInfo(t){return function(t,e,i){const o=oe(t),r=(e??"").trim();if(!o){const t=!ie.has(r.toLowerCase())&&!ee.test(r.toUpperCase());return{titleId:"",name:t?r:"",source:t?"console":"none"}}const s=i[o];return s?{titleId:o,name:s,catalogName:s,source:"catalog"}:ie.has(r.toLowerCase())||ee.test(r.toUpperCase())?{titleId:o,name:o,source:"unidentified"}:{titleId:o,name:r,source:"console"}}(this._stateOf(t.current_game_id),this._stateOf(t.current_game),this._catalog())}_openEditor(t,e){this._editing={titleId:t,name:e},this._status=void 0}_startPress(t){this._cancelPress(),this._pressFired=!1,this._pressTimer=setTimeout(()=>{this._pressFired=!0,this._openEditor(t.titleId,"unidentified"===t.source?"":t.name)},re.LONG_PRESS_MS)}_cancelPress(){void 0!==this._pressTimer&&clearTimeout(this._pressTimer),this._pressTimer=void 0}disconnectedCallback(){this._cancelPress(),super.disconnectedCallback()}async _saveEntry(t,e){const i=this._config?.catalog_script;if(this.hass&&i)try{await this.hass.callService("script",i.split(".")[1],{title_id:t,name:e.trim()}),this._status="saved",this._editing=void 0}catch{this._status="error"}}_renderStateLine(t,e){const i=this._gameInfo(t),o=this._resolveLang(),r=function(t){if(t.anyUnavailable)return{text:Kt("state.unavailable",t.lang),color:"error"};const e="on"===t.isCharging,i="on"===t.gameRunning,o=t.currentGame&&"Unknown"!==t.currentGame?t.currentGame:Kt("state.running",t.lang);return i&&"off"===t.telemetryOnline?{text:`${Kt("state.activity_unconfirmed",t.lang)} · ${Kt("state.last_session",t.lang)}: ${o}`,color:"muted"}:e&&i?{text:`⚡ ${Kt("state.charging",t.lang)} · ▶ ${o}`,color:"charging"}:e?{text:`⚡ ${Kt("state.charging",t.lang)} · ${Kt("state.awake",t.lang)}`,color:"charging"}:i?{text:`▶ ${o}`,color:"default"}:{text:Kt("state.awake",t.lang),color:"default"}}({isCharging:this._stateOf(t.is_charging),gameRunning:this._stateOf(t.game_running),currentGame:i.name||"Unknown",chargerType:this._stateOf(t.charger_type),telemetryOnline:this._config?.entities?.telemetry_online?this._stateOf(t.telemetry_online):"unknown",anyUnavailable:e,lang:this._resolveLang()});if(!(this._catalogEditable()&&!!i.titleId&&!e))return Q`<div class="state ${r.color}" aria-live="polite">${r.text}</div>`;const s="unidentified"===i.source&&"on"===this._stateOf(t.game_running),a=()=>this._openEditor(i.titleId,"unidentified"===i.source?"":i.name);return Q`
      <div
        class="state editable ${r.color}"
        aria-live="polite"
        role="button"
        tabindex="0"
        title=${Kt("catalog.edit_hint",o)}
        @pointerdown=${()=>this._startPress(i)}
        @pointerup=${()=>this._cancelPress()}
        @pointerleave=${()=>this._cancelPress()}
        @pointercancel=${()=>this._cancelPress()}
        @contextmenu=${t=>{t.preventDefault(),this._cancelPress(),a()}}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),a())}}
      >${r.text}</div>
      ${s?Q`<div class="catalog-hint">${Kt("catalog.hint",o)}</div>`:W}
      ${"saved"!==this._status||this._editing?W:Q`<div class="catalog-hint ok">${Kt("catalog.saved",o)}</div>`}
    `}_renderCatalogEditor(){const t=this._editing;if(!t)return W;const e=this._resolveLang(),i=this._catalog(),o=t.titleId in i,r=Object.entries(i).sort((t,e)=>t[1].localeCompare(e[1]));return Q`
      <div class="catalog" role="dialog" aria-label=${Kt("catalog.title",e)}>
        <div class="catalog-title">${Kt("catalog.title",e)}</div>
        <div class="catalog-id">${t.titleId}</div>
        <input
          class="catalog-input"
          type="text"
          maxlength="80"
          .value=${t.name}
          placeholder=${Kt("catalog.placeholder",e)}
          @input=${e=>{this._editing={...t,name:e.target.value}}}
          @keydown=${e=>{"Enter"===e.key&&t.name.trim()&&this._saveEntry(t.titleId,t.name),"Escape"===e.key&&(this._editing=void 0)}}
        />
        ${"error"===this._status?Q`<div class="catalog-hint error">${Kt("catalog.error",e)}</div>`:W}
        <div class="catalog-actions">
          <button class="catalog-save" ?disabled=${!t.name.trim()}
            @click=${()=>this._saveEntry(t.titleId,t.name)}>${Kt("catalog.save",e)}</button>
          ${o?Q`<button class="catalog-delete" @click=${()=>this._saveEntry(t.titleId,"")}>${Kt("catalog.delete",e)}</button>`:W}
          <button class="catalog-cancel" @click=${()=>{this._editing=void 0,this._showList=!1}}>${Kt("catalog.cancel",e)}</button>
        </div>
        <button class="catalog-toggle" aria-expanded=${this._showList?"true":"false"}
          @click=${()=>{this._showList=!this._showList}}>
          ${Kt("catalog.list",e)} (${r.length})
        </button>
        ${this._showList?0===r.length?Q`<div class="catalog-hint">${Kt("catalog.empty",e)}</div>`:Q`<ul class="catalog-list">
                ${r.map(([e,i])=>Q`
                  <li><button class="catalog-entry ${e===t.titleId?"current":""}"
                    @click=${()=>this._openEditor(e,i)}>
                    <span class="entry-name">${i}</span><span class="entry-id">${e}</span>
                  </button></li>`)}
              </ul>`:W}
      </div>
    `}_defaultStats(t){return[{entity:t.battery_voltage,unit:"V",multiply:.001,precision:2,subtitle:"stat.voltage"},{entity:t.battery_temperature,unit:"°C",precision:1,subtitle:"stat.temperature"},{entity:t.battery_health,unit:"%",precision:0,subtitle:"stat.health"},{entity:t.telemetry_heartbeat,precision:0,subtitle:"stat.telemetry"}]}_renderStats(t){const e=this._config.stats??this._defaultStats(t),i=this._resolveLang(),o=e.filter(t=>"unavailable"!==this._stateOf(t.entity));return Q`
      <div class="stats">
        ${o.map(t=>{const e=function(t,e){if(void 0===t||Xt.has(t))return"—";if(void 0!==e.multiply||void 0!==e.precision){const i=Number(t);if(!Number.isFinite(i))return"—";const o=void 0!==e.multiply?i*e.multiply:i;return te(void 0!==e.precision?o.toFixed(e.precision):String(o),e)}return te(t,e)}(this._stateOf(t.entity),{unit:t.unit,multiply:t.multiply,precision:t.precision,suffix:t.suffix}),o=t.subtitle.startsWith("stat.")?Kt(t.subtitle,i):t.subtitle;return Q`
            <div class="stat">
              <div class="stat-value">${e}</div>
              <div class="stat-label">${o}</div>
            </div>
          `})}
      </div>
    `}_defaultActions(){return[]}_handleAction(t){if(!this.hass)return;const[e,i]=t.service.split(".");e&&i&&this.hass.callService(e,i,t.service_data,t.target)}_togglePower(t){if(!this.hass)return;const e=t.split(".")[0];this.hass.callService(e,"toggle",{entity_id:t})}_renderPower(t){const e=this._config?.power_switch;if(!e)return W;const i=this._stateOf(e),o="on"===i,r="unavailable"===i||"unknown"===i,s=Kt("action.charger",t),a=r?`${s}: ${Kt("state.unavailable",t)}`:Kt(o?"action.charger_off":"action.charger_on",t);return Q`
      <button
        class="tool power ${o?"on":"off"}"
        aria-label=${a}
        aria-pressed=${o?"true":"false"}
        title=${a}
        ?disabled=${r}
        @click=${()=>this._togglePower(e)}
      >
        <ha-icon icon=${o?"mdi:power-plug":"mdi:power-plug-off-outline"}></ha-icon>
        <span>${s}</span>
      </button>
    `}_renderToolbar(t){const e=this._resolveLang(),i=this._config?.actions??this._defaultActions(),o=this._stateOf(t.audio_output),r="unavailable"!==o;return 0!==i.length||r?Q`
      <div class="toolbar">
        <div class="tool-group">
          ${i.map(t=>{const i=t.name_key?Kt(t.name_key,e):t.name??t.service,o="action.reboot"===t.name_key?"reboot":"action.shutdown"===t.name_key?"shutdown":"";return Q`
              <button
                class="tool ${o}"
                aria-label=${i}
                title=${i}
                @click=${()=>this._handleAction(t)}
              >
                <ha-icon icon=${t.icon??"mdi:flash"}></ha-icon>
              </button>
            `})}
        </div>
        <div class="tool-group">
          ${r?Q`<span class="tool" aria-label="Audio ${o}" title="Audio: ${o}">
            <ha-icon icon="mdi:speaker"></ha-icon>
          </span>`:W}
        </div>
      </div>
    `:W}render(){if(!this._config||!this.hass)return W;const t=Zt(this._config),e=this._isAnyEssentialUnavailable(t),i=this._config.compact?"compact":"";return Q`
      <ha-card class=${i} role="article" aria-label=${this._config.name??"Nintendo Switch"}>
        ${this._renderHeader(t)}
        ${this._renderHero(e)}
        ${this._renderName()}
        ${this._renderStateLine(t,e)}
        ${this._renderCatalogEditor()}
        ${this._renderStats(t)}
        ${this._renderToolbar(t)}
      </ha-card>
    `}},t.NintendoSwitchCard.styles=$t,t.NintendoSwitchCard.LONG_PRESS_MS=550,e([ut({attribute:!1})],t.NintendoSwitchCard.prototype,"hass",void 0),e([gt()],t.NintendoSwitchCard.prototype,"_config",void 0),e([gt()],t.NintendoSwitchCard.prototype,"_editing",void 0),e([gt()],t.NintendoSwitchCard.prototype,"_showList",void 0),e([gt()],t.NintendoSwitchCard.prototype,"_status",void 0),t.NintendoSwitchCard=re=e([ht(_t)],t.NintendoSwitchCard),t}({});
//# sourceMappingURL=nintendo-switch-card.js.map
