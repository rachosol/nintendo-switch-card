var NintendoSwitchCard=function(t){"use strict";function e(t,e,o,i){var r,a=arguments.length,s=a<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,o,i);else for(var n=t.length-1;n>=0;n--)(r=t[n])&&(s=(a<3?r(s):a>3?r(e,o,s):r(e,o))||s);return a>3&&s&&Object.defineProperty(e,o,s),s}"function"==typeof SuppressedError&&SuppressedError;const o=globalThis,i=o.ShadowRoot&&(void 0===o.ShadyCSS||o.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),a=new WeakMap;let s=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const o=void 0!==e&&1===e.length;o&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&a.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,o,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[i+1],t[0]);return new s(o,t,r)},l=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:g}=Object,f=globalThis,_=f.trustedTypes,m=_?_.emptyScript:"",y=f.reactiveElementPolyfillSupport,$=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=null!==t;break;case Number:o=null===t?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch(t){o=null}}return o}},b=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,e);void 0!==i&&d(this.prototype,t,i)}}static getPropertyDescriptor(t,e,o){const{get:i,set:r}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const a=i?.call(this);r?.call(this,e),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=g(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const o of e)this.createProperty(o,t[o])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const o=this._$Eu(t,e);void 0!==o&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const t of o)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const o=e.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(i)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),r=o.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(void 0!==i&&!0===o.reflect){const r=(void 0!==o.converter?.toAttribute?o.converter:v).toAttribute(e,o.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const o=this.constructor,i=o._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=o.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const a=r.fromAttribute(e,t.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,o,i=!1,r){if(void 0!==t){const a=this.constructor;if(!1===i&&(r=this[t]),o??=a.getPropertyOptions(t),!((o.hasChanged??b)(r,e)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,o))))return;this.C(t,e,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:i,wrapped:r},a){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==r||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,o]of t){const{wrapped:t}=o,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,o,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[$("elementProperties")]=new Map,x[$("finalized")]=new Map,y?.({ReactiveElement:x}),(f.reactiveElementVersions??=[]).push("2.1.2");const S=globalThis,A=t=>t,E=S.trustedTypes,k=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+L,N=`<${P}>`,O=document,M=()=>O.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,j="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,H=/>/g,I=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),B=/'/g,D=/"/g,G=/^(?:script|style|textarea|title)$/i,Q=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),F=Q(1),V=Q(2),q=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),J=new WeakMap,Y=O.createTreeWalker(O,129);function Z(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const X=(t,e)=>{const o=t.length-1,i=[];let r,a=2===e?"<svg>":3===e?"<math>":"",s=U;for(let e=0;e<o;e++){const o=t[e];let n,l,c=-1,d=0;for(;d<o.length&&(s.lastIndex=d,l=s.exec(o),null!==l);)d=s.lastIndex,s===U?"!--"===l[1]?s=z:void 0!==l[1]?s=H:void 0!==l[2]?(G.test(l[2])&&(r=RegExp("</"+l[2],"g")),s=I):void 0!==l[3]&&(s=I):s===I?">"===l[0]?(s=r??U,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,n=l[1],s=void 0===l[3]?I:'"'===l[3]?D:B):s===D||s===B?s=I:s===z||s===H?s=U:(s=I,r=void 0);const h=s===I&&t[e+1].startsWith("/>")?" ":"";a+=s===U?o+N:c>=0?(i.push(n),o.slice(0,c)+C+o.slice(c)+L+h):o+L+(-2===c?e:h)}return[Z(t,a+(t[o]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class K{constructor({strings:t,_$litType$:e},o){let i;this.parts=[];let r=0,a=0;const s=t.length-1,n=this.parts,[l,c]=X(t,e);if(this.el=K.createElement(l,o),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=Y.nextNode())&&n.length<s;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(C)){const e=c[a++],o=i.getAttribute(t).split(L),s=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:s[2],strings:o,ctor:"."===s[1]?rt:"?"===s[1]?at:"@"===s[1]?st:it}),i.removeAttribute(t)}else t.startsWith(L)&&(n.push({type:6,index:r}),i.removeAttribute(t));if(G.test(i.tagName)){const t=i.textContent.split(L),e=t.length-1;if(e>0){i.textContent=E?E.emptyScript:"";for(let o=0;o<e;o++)i.append(t[o],M()),Y.nextNode(),n.push({type:2,index:++r});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===P)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(L,t+1));)n.push({type:7,index:r}),t+=L.length-1}r++}}static createElement(t,e){const o=O.createElement("template");return o.innerHTML=t,o}}function tt(t,e,o=t,i){if(e===q)return e;let r=void 0!==i?o._$Co?.[i]:o._$Cl;const a=R(e)?void 0:e._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),void 0===a?r=void 0:(r=new a(t),r._$AT(t,o,i)),void 0!==i?(o._$Co??=[])[i]=r:o._$Cl=r),void 0!==r&&(e=tt(t,r._$AS(t,e.values),r,i)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,i=(t?.creationScope??O).importNode(e,!0);Y.currentNode=i;let r=Y.nextNode(),a=0,s=0,n=o[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new ot(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new nt(r,this,t)),this._$AV.push(e),n=o[++s]}a!==n?.index&&(r=Y.nextNode(),a++)}return Y.currentNode=O,i}p(t){let e=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class ot{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),R(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:o}=t,i="number"==typeof o?this._$AC(t):(void 0===o.el&&(o.el=K.createElement(Z(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new et(i,this),o=t.u(this.options);t.p(e),this.T(o),this._$AH=t}}_$AC(t){let e=J.get(t.strings);return void 0===e&&J.set(t.strings,e=new K(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,i=0;for(const r of t)i===e.length?e.push(o=new ot(this.O(M()),this.O(M()),this,this.options)):o=e[i],o._$AI(r),i++;i<e.length&&(this._$AR(o&&o._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=W}_$AI(t,e=this,o,i){const r=this.strings;let a=!1;if(void 0===r)t=tt(this,t,e,0),a=!R(t)||t!==this._$AH&&t!==q,a&&(this._$AH=t);else{const i=t;let s,n;for(t=r[0],s=0;s<r.length-1;s++)n=tt(this,i[o+s],e,s),n===q&&(n=this._$AH[s]),a||=!R(n)||n!==this._$AH[s],n===W?t=W:t!==W&&(t+=(n??"")+r[s+1]),this._$AH[s]=n}a&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class at extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends it{constructor(t,e,o,i,r){super(t,e,o,i,r),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??W)===q)return;const o=this._$AH,i=t===W&&o!==W||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==W&&(o===W||i);i&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const lt=S.litHtmlPolyfillSupport;lt?.(K,ot),(S.litHtmlVersions??=[]).push("3.3.2");const ct=globalThis;class dt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,o)=>{const i=o?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=o?.renderBefore??null;i._$litPart$=r=new ot(e.insertBefore(M(),t),t,void 0,o??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}dt._$litElement$=!0,dt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:dt});const ht=ct.litElementPolyfillSupport;ht?.({LitElement:dt}),(ct.litElementVersions??=[]).push("4.2.2");const pt=t=>(e,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},gt=(t=ut,e,o)=>{const{kind:i,metadata:r}=o;let a=globalThis.litPropertyMetadata.get(r);if(void 0===a&&globalThis.litPropertyMetadata.set(r,a=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),a.set(o.name,t),"accessor"===i){const{name:i}=o;return{set(o){const r=e.get.call(this);e.set.call(this,o),this.requestUpdate(i,r,t,!0,o)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=o;return function(o){const r=this[i];e.call(this,o),this.requestUpdate(i,r,t,!0,o)}}throw Error("Unsupported decorator location: "+i)};function ft(t){return(e,o)=>"object"==typeof o?gt(t,e,o):((t,e,o)=>{const i=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),i?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}function _t(t){return ft({...t,state:!0,attribute:!1})}const mt="nintendo-switch-card",yt=`${mt}-editor`,$t={battery_level:"battery_level",battery_health:"battery_health",battery_temperature:"battery_temperature",battery_voltage:"battery_voltage",is_charging:"is_charging",charger_type:"charger_type",screen_brightness:"screen_brightness",screen:"screen",volume:"volume",audio_output:"audio_output_target",game_running:"game_running",current_game:"current_game",current_game_id:"current_game_id",player_count:"player_count",telemetry_heartbeat:"telemetry_heartbeat",telemetry_online:"telemetry_online"},vt=n`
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
`,bt="#1c1c1c",wt="#0ab9e6",xt="#ff3c28",St="#ff3278",At="#b400e6",Et="#828282",kt="#e10f00",Ct="#ffffff",Lt=(t,e,o={})=>({model:"standard",left:t,right:e,body:bt,buttons:"#2a2a2a",...o}),Pt=(t,e,o={})=>({model:"oled",left:t,right:e,body:bt,buttons:"#2a2a2a",...o}),Nt=(t,e,o={})=>({model:"lite",left:t,right:t,body:t,buttons:e,...o}),Ot={standard_gray:Lt(Et,Et),standard_neon:Lt(wt,xt),standard_mario_red:Lt(kt,kt),standard_splatoon_2:Lt("#1edc00",St),standard_neon_blue_yellow:Lt(wt,"#e6ff00"),standard_neon_purple_orange:Lt(At,"#faa005"),standard_monster_hunter_xx:Lt(Et,Et),standard_pokemon_lets_go:Lt("#c88c32","#ffdc6e"),standard_smash_ultimate:Lt(Et,Et,{decorations:["cross_lines"]}),standard_diablo_iii:Lt(Et,Et),standard_dragon_quest_xi_s:Lt("#1b4eb8","#1b4eb8",{decorations:["slimes"]}),standard_tsum_tsum:Lt(At,St,{decorations:["mickey_home"]}),standard_animal_crossing:Lt("#82e6a0","#82d2f0"),standard_fortnite_wildcat:Lt("#f5d200","#1e64dc",{decorations:["circle_home"]}),standard_fortnite_fleet_force:Lt("#1e64dc","#f5d200"),standard_mario_red_blue:Lt(kt,kt,{body:"#b4141e"}),standard_monster_hunter_rise:Lt(Et,Et,{decorations:["gold_engraving"]}),oled_white:Pt(Ct,Ct),oled_neon:Pt(wt,xt),oled_splatoon_3:Pt(["#2850ff","#8c3cdc"],["#e6ff00","#3cdc50"]),oled_pokemon_scarlet_violet:Pt("#e8442a","#7a3cc0",{decorations:["pokemon_emblems"]}),oled_zelda_totk:Pt("#c8a85a","#c8a85a",{decorations:["zelda"]}),oled_mario_red:Pt(kt,kt),lite_turquoise:Nt("#3cc8c8",Ct),lite_yellow:Nt("#f5d200",Ct),lite_gray:Nt("#6e6e73","#c8c8cc"),lite_coral:Nt("#ff7d73",Ct),lite_blue:Nt("#4650b4",Ct),lite_pokemon_sword_shield:Nt("#cfd2d6",Ct,{buttons_left:"#00c3e3",buttons_right:"#e6007e"}),lite_pokemon_dialga_palkia:Nt("#4a4c58","#151515"),lite_animal_crossing_isabelle:Nt("#ff7d73",Ct,{decorations:["leaf"]}),lite_animal_crossing_timmy_tommy:Nt("#3cc8c8",Ct,{decorations:["leaf"]}),lite_zelda_hyrule:Nt("#b8995a","#151515")},Mt="oled_white",Rt={standard_gray:"Switch · Gray",standard_neon:"Switch · Neon Blue / Neon Red",standard_mario_red:"Switch · Super Mario Odyssey (red)",standard_splatoon_2:"Switch · Splatoon 2",standard_neon_blue_yellow:"Switch · Neon Blue / Neon Yellow",standard_neon_purple_orange:"Switch · Neon Purple / Neon Orange",standard_monster_hunter_xx:"Switch · Monster Hunter XX",standard_pokemon_lets_go:"Switch · Pokémon: Let's Go",standard_smash_ultimate:"Switch · Super Smash Bros. Ultimate",standard_diablo_iii:"Switch · Diablo III",standard_dragon_quest_xi_s:"Switch · Dragon Quest XI S",standard_tsum_tsum:"Switch · Disney Tsum Tsum Festival",standard_animal_crossing:"Switch · Animal Crossing: New Horizons",standard_fortnite_wildcat:"Switch · Fortnite Wildcat",standard_fortnite_fleet_force:"Switch · Fortnite Fleet Force",standard_mario_red_blue:"Switch · Mario Red & Blue",standard_monster_hunter_rise:"Switch · Monster Hunter Rise",oled_white:"OLED · White",oled_neon:"OLED · Neon Blue / Neon Red",oled_splatoon_3:"OLED · Splatoon 3",oled_pokemon_scarlet_violet:"OLED · Pokémon Scarlet & Violet",oled_zelda_totk:"OLED · Zelda: Tears of the Kingdom",oled_mario_red:"OLED · Mario Red",lite_turquoise:"Lite · Turquoise",lite_yellow:"Lite · Yellow",lite_gray:"Lite · Gray",lite_coral:"Lite · Coral",lite_blue:"Lite · Blue",lite_pokemon_sword_shield:"Lite · Pokémon Sword & Shield",lite_pokemon_dialga_palkia:"Lite · Pokémon Dialga & Palkia",lite_animal_crossing_isabelle:"Lite · Animal Crossing (Isabelle)",lite_animal_crossing_timmy_tommy:"Lite · Animal Crossing (Timmy & Tommy)",lite_zelda_hyrule:"Lite · Zelda: Hyrule Edition"},Tt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,jt=t=>"string"==typeof t&&Tt.test(t);function Ut(t){let e=t.slice(1);3===e.length&&(e=e.split("").map(t=>t+t).join(""));const o=parseInt(e,16);return[o>>16&255,o>>8&255,255&o]}function zt(t,e){const o=e<0?0:255,i=Math.min(1,Math.abs(e)),r=Ut(t).map(t=>Math.round(t+(o-t)*i));return"#"+r.map(t=>t.toString(16).padStart(2,"0")).join("")}function Ht(t){const[e,o,i]=Ut(t).map(t=>t/255);return.2126*e+.7152*o+.0722*i}const It=t=>Array.isArray(t)?t[0]:t;function Bt(t,e){const[o,i]=Array.isArray(e)?e:[e,e];return V`<linearGradient id=${t} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${o}/><stop offset="100%" stop-color=${i}/>
    </linearGradient>`}function Dt(t){return V`
    ${Bt("nscPaintL",t.left)}
    ${Bt("nscPaintR",t.right)}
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
      <stop offset="0%" stop-color=${zt(t.body,.1)}/>
      <stop offset="100%" stop-color=${zt(t.body,-.6)}/>
    </linearGradient>
    <radialGradient id="nscStick" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5a5a5a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </radialGradient>
    <radialGradient id="nscBtn" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5e5e5e"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </radialGradient>`}const Gt="M 22 14 Q 4 14 4 36 L 4 164 Q 4 186 22 186 L 60 186 L 60 14 Z",Qt="M 540 14 L 540 186 L 578 186 Q 596 186 596 164 L 596 36 Q 596 14 578 14 Z";function Ft(t,e){return V`<g>
    <path d="M ${t-6} ${e+4} Q ${t-6} ${e-2} ${t} ${e-8} Q ${t+6} ${e-2} ${t+6} ${e+4} Q ${t} ${e+6} ${t-6} ${e+4} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="0.8"/>
    <circle cx=${t-2} cy=${e} r="0.9" fill="#0a1a3a"/><circle cx=${t+2} cy=${e} r="0.9" fill="#0a1a3a"/>
  </g>`}function Vt(t){const e=zt(It(t.left),-.22),o=zt(It(t.right),-.22),i=Ht(It(t.left))>.6?"#9aa2a6":zt(It(t.left),-.55),r=Ht(It(t.right))>.6?"#5d666b":zt(It(t.right),-.55),a="oled"===t.model,s=a?{x:71,y:20,w:458,h:160}:{x:75,y:22,w:450,h:156},n=a?{x:79,y:26,w:442,h:148}:{x:87,y:30,w:426,h:140};return V`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${t.model}>
  <defs>${Dt(t)}</defs>
  <ellipse cx="300" cy="194" rx="270" ry="5" fill="#000" opacity="0.18"/>
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${Gt} fill="url(#nscPaintL)" stroke=${e} stroke-width="1.2"/>
  <path d=${Gt} fill="url(#nscShadeL)"/>
  <circle cx="22" cy="42" r="11" fill="url(#nscStick)"/>
  <circle cx="22" cy="42" r="8" fill="#0a0a0a"/>
  <circle cx="32" cy="86" r="5" fill="url(#nscBtn)"/>
  <circle cx="32" cy="116" r="5" fill="url(#nscBtn)"/>
  <circle cx="18" cy="101" r="5" fill="url(#nscBtn)"/>
  <circle cx="46" cy="101" r="5" fill="url(#nscBtn)"/>
  <rect x="44" y="38" width="9" height="2" rx="1" fill=${i}/>
  <rect x="42" y="148" width="9" height="9" rx="1.5" fill="url(#nscBtn)"/>
  <!-- Tablet -->
  <rect x="60" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <rect class="body" x="63" y="6" width="474" height="188" rx="10" fill="url(#nscBody)"/>
  <rect x=${s.x} y=${s.y} width=${s.w} height=${s.h} rx="4" fill="#040404"/>
  <rect x=${n.x} y=${n.y} width=${n.w} height=${n.h} rx="2" fill="#0c0c0c"/>
  <rect x="294" y="190" width="14" height="2" rx="1" fill="#000" opacity="0.7"/>
  <!-- Joy-Con R -->
  <rect x="537" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <path class="joycon-right" d=${Qt} fill="url(#nscPaintR)" stroke=${o} stroke-width="1.2"/>
  <path d=${Qt} fill="url(#nscShadeR)"/>
  ${function(t){const e=[];for(const o of t.decorations??[])switch(o){case"cross_lines":e.push(V`<g stroke="#ffffff" stroke-width="2" opacity="0.85" fill="none">
          <line x1="4" y1="128" x2="60" y2="128"/><line x1="46" y1="14" x2="46" y2="186"/>
          <line x1="540" y1="100" x2="596" y2="100"/><line x1="556" y1="14" x2="556" y2="186"/>
        </g>`);break;case"slimes":e.push(V`${Ft(16,68)}${Ft(46,132)}${Ft(20,172)}${Ft(586,98)}${Ft(556,116)}${Ft(584,172)}`);break;case"gold_engraving":e.push(V`<g stroke="#c9a44c" stroke-width="1.1" fill="none" opacity="0.9">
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
</svg>`}function qt(t){const e=t.buttons_left??t.buttons,o=t.buttons_right??t.buttons,i=t.buttons,r=zt(t.body,-.25),a=(t.decorations??[]).includes("leaf"),s=(t,e,i)=>V`
    <circle cx=${t} cy=${e} r="7" fill=${o} stroke=${zt(o,-.25)} stroke-width="0.8"/>
    <text x=${t} y=${e+2.6} font-size="7.5" fill=${(t=>Ht(t)>.55?zt(t,-.55):zt(t,.6))(o)} text-anchor="middle" font-weight="bold">${i}</text>`;return V`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${Dt(t)}</defs>
  <ellipse cx="300" cy="194" rx="235" ry="5" fill="#000" opacity="0.18"/>
  <rect class="body" x="66" y="10" width="468" height="180" rx="44" fill=${t.body} stroke=${r} stroke-width="1.2"/>
  <rect x="66" y="10" width="468" height="180" rx="44" fill="url(#nscShadeV)"/>
  <rect x="150" y="18" width="300" height="164" rx="8" fill="#060606"/>
  <rect x="162" y="30" width="276" height="140" rx="2" fill="#0c0c0c"/>
  <!-- Left controls -->
  <circle cx="106" cy="56" r="14" fill=${zt(e,-.2)}/>
  <circle cx="106" cy="56" r="10" fill=${e}/>
  <g fill=${e} stroke=${zt(e,-.25)} stroke-width="0.8">
    <path d="M 102 98 h 8 v 10 h 10 v 8 h -10 v 10 h -8 v -10 h -10 v -8 h 10 Z"/>
  </g>
  <rect x="124" y="150" width="9" height="9" rx="1.5" fill=${zt(i,-.3)}/>
  <rect x="128" y="30" width="9" height="2" rx="1" fill=${zt(i,-.3)}/>
  <!-- Right controls -->
  ${s(494,44,"X")}${s(510,60,"A")}${s(478,60,"Y")}${s(494,76,"B")}
  <circle cx="480" cy="132" r="14" fill=${zt(o,-.2)}/>
  <circle cx="480" cy="132" r="10" fill=${o}/>
  <circle cx="512" cy="158" r="5" fill=${zt(i,-.3)}/>
  <g stroke=${zt(i,-.3)} stroke-width="2" stroke-linecap="round">
    <line x1="462" y1="32" x2="470" y2="32"/><line x1="466" y1="28" x2="466" y2="36"/>
  </g>
  ${a?V`<path class="leaf" d="M 500 176 Q 500 156 522 150 Q 524 172 500 176 Z M 500 176 L 516 158" fill="#ffffff" stroke="#ffffff" stroke-width="1" opacity="0.95"/>`:V``}
</svg>`}function Wt(t=Ot[Mt]){return"lite"===t.model?qt(t):Vt(t)}Wt();const Jt={en:{state:{standby:"Standby",home:"Home",awake:"No game running",activity_unconfirmed:"Activity not confirmed",last_session:"Last session",running:"Running",charging:"Charging",not_charging:"Not charging",unavailable:"Unavailable"},stat:{brightness:"Brightness",volume:"Volume",voltage:"Voltage",players:"Players",health:"Health",temperature:"Temperature",telemetry:"Telemetry",charger:"Charger"},action:{reboot:"Reboot",shutdown:"Shutdown",notify:"Notify",notify_prompt:"Message to send to the Switch:",charger:"Charger",charger_on:"Turn charger on",charger_off:"Turn charger off"},error:{no_entity:"Missing required entity configuration",invalid_config:"Invalid configuration"},catalog:{title:"Game name",hint:"Press and hold to name this game",placeholder:"Game name",save:"Save",delete:"Delete",cancel:"Cancel",list:"Catalog",empty:"The catalog is empty",edit_hint:"Press and hold the game to edit its name",saved:"Saved in Home Assistant",error:"Could not save"},editor:{entity:"Entity prefix (e.g. nintendo_switch)",name:"Name",theme:"Console colours",colors:"Custom colours",colors_left:"Left Joy-Con",colors_right:"Right Joy-Con",colors_body:"Console front / Lite shell",colors_buttons:"Lite buttons and sticks",reset_colors:"Reset custom colours",power_switch:"Charger plug (optional)",catalog:"Game catalog",catalog_entity:"Catalog sensor",catalog_script:"Save script",entities:"Entity overrides",language:"Language",language_auto:"Home Assistant language",compact:"Compact (hide metrics and toolbar)",image:"Image URL instead of the drawing (optional)",yaml_only:"Stats, actions and notify_action are edited in YAML mode.",loading:"Loading the editor… If it does not appear, use YAML mode."}},"pt-BR":{state:{standby:"Em espera",home:"Início",awake:"Nenhum jogo em execução",activity_unconfirmed:"Atividade não confirmada",last_session:"Última sessão",running:"Em execução",charging:"Carregando",not_charging:"Não carregando",unavailable:"Indisponível"},stat:{brightness:"Brilho",volume:"Volume",voltage:"Voltagem",players:"Jogadores",health:"Saúde",temperature:"Temperatura",telemetry:"Telemetria",charger:"Carregador"},action:{reboot:"Reiniciar",shutdown:"Desligar",notify:"Notificar",notify_prompt:"Mensagem para enviar ao Switch:",charger:"Carregador",charger_on:"Ligar carregador",charger_off:"Desligar carregador"},error:{no_entity:"Configuração de entidade obrigatória ausente",invalid_config:"Configuração inválida"},catalog:{title:"Nome do jogo",hint:"Mantenha pressionado para nomear este jogo",placeholder:"Nome do jogo",save:"Salvar",delete:"Excluir",cancel:"Cancelar",list:"Catálogo",empty:"O catálogo está vazio",edit_hint:"Mantenha o jogo pressionado para editar o nome",saved:"Salvo no Home Assistant",error:"Não foi possível salvar"},editor:{entity:"Prefixo das entidades (ex.: nintendo_switch)",name:"Nome",theme:"Cores do console",colors:"Cores personalizadas",colors_left:"Joy-Con esquerdo",colors_right:"Joy-Con direito",colors_body:"Frente do console / carcaça Lite",colors_buttons:"Botões e alavancas (Lite)",reset_colors:"Remover cores personalizadas",power_switch:"Tomada do carregador (opcional)",catalog:"Catálogo de jogos",catalog_entity:"Sensor do catálogo",catalog_script:"Script para salvar",entities:"Entidades personalizadas",language:"Idioma",language_auto:"Idioma do Home Assistant",compact:"Compacto (sem métricas nem barra)",image:"URL de imagem em vez do desenho (opcional)",yaml_only:"Métricas, ações e notify_action são editadas no modo YAML.",loading:"Carregando o editor… Se não aparecer, use o modo YAML."}},es:{state:{standby:"En reposo",home:"Inicio",awake:"Sin juego en ejecución",activity_unconfirmed:"Actividad no confirmada",last_session:"Última sesión",running:"En ejecución",charging:"Cargando",not_charging:"Sin carga",unavailable:"Desconectada"},stat:{brightness:"Brillo",volume:"Volumen",voltage:"Voltaje",players:"Mandos",health:"Salud",temperature:"Temperatura",telemetry:"Telemetría",charger:"Cargador"},action:{reboot:"Reiniciar",shutdown:"Apagar",notify:"Notificar",notify_prompt:"Mensaje para enviar a la Switch:",charger:"Cargador",charger_on:"Encender cargador",charger_off:"Apagar cargador"},error:{no_entity:"Falta la configuración de entidad requerida",invalid_config:"Configuración no válida"},catalog:{title:"Nombre del juego",hint:"Mantén presionado para nombrar este juego",placeholder:"Nombre del juego",save:"Guardar",delete:"Borrar",cancel:"Cancelar",list:"Catálogo",empty:"El catálogo está vacío",edit_hint:"Mantén presionado el juego para editar su nombre",saved:"Guardado en Home Assistant",error:"No se pudo guardar"},editor:{entity:"Prefijo de entidades (p. ej. nintendo_switch)",name:"Nombre",theme:"Colores de la consola",colors:"Colores propios",colors_left:"Joy-Con izquierdo",colors_right:"Joy-Con derecho",colors_body:"Frente de la consola / carcasa Lite",colors_buttons:"Botones y palancas (Lite)",reset_colors:"Quitar colores propios",power_switch:"Enchufe del cargador (opcional)",catalog:"Catálogo de juegos",catalog_entity:"Sensor del catálogo",catalog_script:"Guion para guardar",entities:"Entidades personalizadas",language:"Idioma",language_auto:"Idioma de Home Assistant",compact:"Compacta (sin métricas ni barra)",image:"URL de imagen en lugar del dibujo (opcional)",yaml_only:"Las métricas, acciones y notify_action se editan en modo YAML.",loading:"Cargando el editor… Si no aparece, usa el modo YAML."}}};function Yt(t,e){let o=t;for(const t of e){if(!o||"object"!=typeof o||!(t in o))return;o=o[t]}return"string"==typeof o?o:void 0}function Zt(t,e="en"){const o=t.split("."),i=Jt[e]??Jt[e.split("-")[0]],r=i?Yt(i,o):void 0;if(void 0!==r)return r;const a=Yt(Jt.en,o);return void 0!==a?a:t}const Xt=["left","right","body","buttons"],Kt=["entity","name","theme","power_switch","catalog_entity","catalog_script","language","compact","image"],te=["en","es","pt-BR"];const ee=t=>null==t||""===t||!1===t;let oe=class extends dt{constructor(){super(...arguments),this._formReady=!!customElements.get("ha-form")}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),this._formReady||this._loadForm()}async _loadForm(){try{const t=window,e=await(t.loadCardHelpers?.());if(e){const t=e.createCardElement({type:"entities",entities:[]});await(t.constructor.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-form"),new Promise(t=>setTimeout(t,3e3))])}catch{}this._formReady=!!customElements.get("ha-form")}get _lang(){return this._config?.language||this.hass?.locale?.language||"en"}_formData(){const t=this._config??{};return{...t,theme:t.theme??Mt,language:t.language??"",colors:t.colors??{},entities:t.entities??{}}}_emit(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}handleFormValue(t){this._config&&this._emit(function(t,e){const o={...t};for(const t of Kt){if(!(t in e))continue;const i=e[t];ee(i)?delete o[t]:o[t]="string"==typeof i?i.trim():i}if("colors"in e){const t=Object.fromEntries(Object.entries(e.colors??{}).filter(([t,e])=>Xt.includes(t)&&jt(e)));Object.keys(t).length?o.colors=t:delete o.colors}if("entities"in e){const t=Object.fromEntries(Object.entries(e.entities??{}).filter(([t,e])=>t in $t&&"string"==typeof e&&e.length>0));Object.keys(t).length?o.entities=t:delete o.entities}return o}(this._config,t))}render(){if(!this._config)return W;const t=this._lang;return this._formReady?F`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${function(t){const e=e=>Zt(`editor.${e}`,t);return[{name:"entity",selector:{text:{}}},{name:"name",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:Object.keys(Ot).map(t=>({value:t,label:Rt[t]??t}))}}},{type:"expandable",name:"colors",title:e("colors"),schema:Xt.map(t=>({name:t,selector:{text:{type:"color"}}}))},{name:"power_switch",selector:{entity:{domain:["switch","input_boolean","light"]}}},{type:"expandable",name:"",title:e("catalog"),flatten:!0,schema:[{name:"catalog_entity",selector:{entity:{domain:"sensor"}}},{name:"catalog_script",selector:{entity:{domain:"script"}}}]},{type:"expandable",name:"entities",title:e("entities"),schema:Object.keys($t).map(t=>({name:t,selector:{entity:{}}}))},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"",label:e("language_auto")},...te.map(t=>({value:t,label:t}))]}}},{name:"compact",selector:{boolean:{}}},{name:"image",selector:{text:{}}}]}(t)}
        .computeLabel=${e=>function(t,e){return t in $t?(o=t).charAt(0).toUpperCase()+o.slice(1).replace(/_/g," "):Xt.includes(t)?Zt(`editor.colors_${t}`,e):Zt(`editor.${t}`,e);var o}(e.name,t)}
        @value-changed=${t=>this.handleFormValue(t.detail.value)}
      ></ha-form>
      ${this._config.colors?F`<button class="reset" @click=${()=>this.handleFormValue({colors:{}})}>${Zt("editor.reset_colors",t)}</button>`:W}
      <div class="note">${Zt("editor.yaml_only",t)}</div>
    `:F`<div class="note">${Zt("editor.loading",t)}</div>`}};oe.styles=n`
    .note { color: var(--secondary-text-color, #666); font-size: 12px; margin-top: 12px; }
    .reset { margin-top: 8px; background: none; border: 1px solid var(--divider-color, #ccc);
      border-radius: 16px; padding: 4px 12px; color: var(--primary-text-color); cursor: pointer; font: inherit; }
  `,e([ft({attribute:!1})],oe.prototype,"hass",void 0),e([_t()],oe.prototype,"_config",void 0),e([_t()],oe.prototype,"_formReady",void 0),oe=e([pt(yt)],oe);const ie=["is_charging","game_running","telemetry_online"];function re(t){const e=t.entities??{},o=t.entity,i={};return Object.keys($t).forEach(t=>{const r=e[t];if(r)i[t]=r;else if(o){const e=function(t){return ie.includes(t)?"binary_sensor":"sensor"}(t);i[t]=`${e}.${o}_${$t[t]}`}else i[t]=""}),i}const ae=new Set(["unavailable","unknown","none",""]);function se(t,e){return e.suffix?`${t}${e.suffix}`:e.unit?`${t} ${e.unit}`:t}const ne=/^[0-9A-F]{16}$/,le=new Set(["","unknown","unavailable","none","0"]);function ce(t){const e=(t??"").trim().toUpperCase();return ne.test(e)?e:""}var de;console.info("%c NINTENDO-SWITCH-CARD %c v0.1.14 ","color: white; background: #E60012; font-weight: 700;","color: white; background: #0AB9E6; font-weight: 700;");const he=window;return he.customCards=he.customCards||[],he.customCards.push({type:mt,name:"Nintendo Switch Card",description:"Card for Nintendo Switch via switch-assistant MQTT integration",preview:!1}),t.NintendoSwitchCard=de=class extends dt{constructor(){super(...arguments),this._showList=!1,this._pressFired=!1}setConfig(t){if(!t)throw new Error("invalid_config: config is empty");const e="string"==typeof t.entity&&t.entity.length>0,o=t.entities??{},i=!!o.battery_level&&!!o.is_charging;if(!e&&!i)throw new Error("missing required entity: provide `entity:` prefix or `entities.battery_level` + `entities.is_charging`");if(t.stats&&t.stats.length>4)throw new Error("invalid_config: stats can have at most 4 items");if(void 0!==t.power_switch){const e=t.power_switch;if("string"!=typeof e||!/^[a-z_]+\.[a-z0-9_]+$/.test(e))throw new Error("invalid_config: power_switch must be an entity id such as `switch.charger`")}for(const e of["catalog_entity","catalog_script"]){const o=t[e];if(void 0!==o&&("string"!=typeof o||!/^[a-z_]+\.[a-z0-9_]+$/.test(o)))throw new Error(`invalid_config: ${e} must be an entity id`)}if(t.catalog_script&&!t.catalog_script.startsWith("script."))throw new Error("invalid_config: catalog_script must be a script entity id such as `script.save_game`");if(void 0!==t.theme&&("string"!=typeof t.theme||!(t.theme in Ot)))throw new Error(`invalid_config: theme must be one of ${Object.keys(Ot).join(", ")}`);if(void 0!==t.colors){if("object"!=typeof t.colors||null===t.colors)throw new Error("invalid_config: colors must be a mapping of left/right/body/buttons to hex colours");for(const[e,o]of Object.entries(t.colors))if(!["left","right","body","buttons"].includes(e)||!jt(o))throw new Error(`invalid_config: colors.${e} must be a hex colour such as #ff3c28 (keys: left, right, body, buttons)`)}if(t.image&&"switch-default"!==t.image)try{t.image.startsWith("/local/")||t.image.startsWith("/")||new URL(t.image)}catch{throw new Error("invalid_config: image must be `switch-default`, a `/local/...` path, or an absolute URL")}this._config=t}getCardSize(){return 5}static getConfigElement(){return document.createElement("nintendo-switch-card-editor")}static getStubConfig(){return{type:"custom:nintendo-switch-card",entity:"nintendo_switch"}}_stateOf(t){return this.hass&&t?this.hass.states[t]?.state??"unavailable":"unavailable"}_resolveLang(){return this._config?.language??this.hass?.locale.language??"en"}_isAnyEssentialUnavailable(t){return[t.battery_level,t.is_charging].some(t=>!t||!this.hass.states[t]||"unavailable"===this.hass.states[t].state)}_renderHeader(t){const e=this._stateOf(t.battery_level),o="on"===this._stateOf(t.is_charging),i=Zt(o?"state.charging":"state.not_charging",this._resolveLang()),r=Number(e),a=!o&&Number.isFinite(r)&&r>0&&r<15;return F`
      <div class="header">
        <div class="header-item charge">
          <ha-icon icon="${o?"mdi:power-plug":"mdi:power-plug-off"}"></ha-icon>
          <span>${i}</span>
        </div>
        <div class="header-item battery ${o?"charging-pulse":""} ${a?"battery-low":""}">
          <ha-icon icon="${o?"mdi:flash":"mdi:battery"}"></ha-icon>
          <span>${"unavailable"===e?"—":`${e}%`}</span>
        </div>
        <div class="header-item power-slot">${this._renderPower(this._resolveLang())}</div>
      </div>
    `}_renderHero(t){const e=this._config.image;return F`
      <div class="hero ${t?"unavailable":""}">
        ${e&&"switch-default"!==e?F`<img src=${e} alt="Nintendo Switch" />`:Wt(function(t,e){const o={...Ot[t??Mt]??Ot[Mt]};return e?.left&&(o.left=e.left),e?.right&&(o.right=e.right),e?.body&&(o.body=e.body,"lite"===o.model&&(o.left=e.body,o.right=e.body)),e?.buttons&&(o.buttons=e.buttons,o.buttons_left=void 0,o.buttons_right=void 0),o}(this._config.theme,this._config.colors))}
      </div>
    `}_renderName(){const t=this._config?.name??"Nintendo Switch";return F`<div class="name">${t}</div>`}_catalog(){const t=this._config?.catalog_entity;return t&&this.hass?function(t){if(!t||"object"!=typeof t||Array.isArray(t))return{};const e={};for(const[o,i]of Object.entries(t)){const t=ce(o);t&&("string"==typeof i||"number"==typeof i)&&String(i).trim()&&(e[t]=String(i).trim())}return e}(this.hass.states[t]?.attributes?.games):{}}_catalogEditable(){const t=this._config;return!!(t?.catalog_entity&&t.catalog_script&&this.hass?.states[t.catalog_script])}_gameInfo(t){return function(t,e,o){const i=ce(t),r=(e??"").trim();if(!i){const t=!le.has(r.toLowerCase())&&!ne.test(r.toUpperCase());return{titleId:"",name:t?r:"",source:t?"console":"none"}}const a=o[i];return a?{titleId:i,name:a,catalogName:a,source:"catalog"}:le.has(r.toLowerCase())||ne.test(r.toUpperCase())?{titleId:i,name:i,source:"unidentified"}:{titleId:i,name:r,source:"console"}}(this._stateOf(t.current_game_id),this._stateOf(t.current_game),this._catalog())}_openEditor(t,e){this._editing={titleId:t,name:e},this._status=void 0}_startPress(t){this._cancelPress(),this._pressFired=!1,this._pressTimer=setTimeout(()=>{this._pressFired=!0,this._openEditor(t.titleId,"unidentified"===t.source?"":t.name)},de.LONG_PRESS_MS)}_cancelPress(){void 0!==this._pressTimer&&clearTimeout(this._pressTimer),this._pressTimer=void 0}disconnectedCallback(){this._cancelPress(),super.disconnectedCallback()}async _saveEntry(t,e){const o=this._config?.catalog_script;if(this.hass&&o)try{await this.hass.callService("script",o.split(".")[1],{title_id:t,name:e.trim()}),this._status="saved",this._editing=void 0}catch{this._status="error"}}_renderStateLine(t,e){const o=this._gameInfo(t),i=this._resolveLang(),r=function(t){if(t.anyUnavailable)return{text:Zt("state.unavailable",t.lang),color:"error"};const e="on"===t.isCharging,o="on"===t.gameRunning,i=t.currentGame&&"Unknown"!==t.currentGame?t.currentGame:Zt("state.running",t.lang);return o&&"off"===t.telemetryOnline?{text:`${Zt("state.activity_unconfirmed",t.lang)} · ${Zt("state.last_session",t.lang)}: ${i}`,color:"muted"}:e&&o?{text:`⚡ ${Zt("state.charging",t.lang)} · ▶ ${i}`,color:"charging"}:e?{text:`⚡ ${Zt("state.charging",t.lang)} · ${Zt("state.awake",t.lang)}`,color:"charging"}:o?{text:`▶ ${i}`,color:"default"}:{text:Zt("state.awake",t.lang),color:"default"}}({isCharging:this._stateOf(t.is_charging),gameRunning:this._stateOf(t.game_running),currentGame:o.name||"Unknown",chargerType:this._stateOf(t.charger_type),telemetryOnline:this._config?.entities?.telemetry_online?this._stateOf(t.telemetry_online):"unknown",anyUnavailable:e,lang:this._resolveLang()});if(!(this._catalogEditable()&&!!o.titleId&&!e))return F`<div class="state ${r.color}" aria-live="polite">${r.text}</div>`;const a="unidentified"===o.source&&"on"===this._stateOf(t.game_running),s=()=>this._openEditor(o.titleId,"unidentified"===o.source?"":o.name);return F`
      <div
        class="state editable ${r.color}"
        aria-live="polite"
        role="button"
        tabindex="0"
        title=${Zt("catalog.edit_hint",i)}
        @pointerdown=${()=>this._startPress(o)}
        @pointerup=${()=>this._cancelPress()}
        @pointerleave=${()=>this._cancelPress()}
        @pointercancel=${()=>this._cancelPress()}
        @contextmenu=${t=>{t.preventDefault(),this._cancelPress(),s()}}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),s())}}
      >${r.text}</div>
      ${a?F`<div class="catalog-hint">${Zt("catalog.hint",i)}</div>`:W}
      ${"saved"!==this._status||this._editing?W:F`<div class="catalog-hint ok">${Zt("catalog.saved",i)}</div>`}
    `}_renderCatalogEditor(){const t=this._editing;if(!t)return W;const e=this._resolveLang(),o=this._catalog(),i=t.titleId in o,r=Object.entries(o).sort((t,e)=>t[1].localeCompare(e[1]));return F`
      <div class="catalog" role="dialog" aria-label=${Zt("catalog.title",e)}>
        <div class="catalog-title">${Zt("catalog.title",e)}</div>
        <div class="catalog-id">${t.titleId}</div>
        <input
          class="catalog-input"
          type="text"
          maxlength="80"
          .value=${t.name}
          placeholder=${Zt("catalog.placeholder",e)}
          @input=${e=>{this._editing={...t,name:e.target.value}}}
          @keydown=${e=>{"Enter"===e.key&&t.name.trim()&&this._saveEntry(t.titleId,t.name),"Escape"===e.key&&(this._editing=void 0)}}
        />
        ${"error"===this._status?F`<div class="catalog-hint error">${Zt("catalog.error",e)}</div>`:W}
        <div class="catalog-actions">
          <button class="catalog-save" ?disabled=${!t.name.trim()}
            @click=${()=>this._saveEntry(t.titleId,t.name)}>${Zt("catalog.save",e)}</button>
          ${i?F`<button class="catalog-delete" @click=${()=>this._saveEntry(t.titleId,"")}>${Zt("catalog.delete",e)}</button>`:W}
          <button class="catalog-cancel" @click=${()=>{this._editing=void 0,this._showList=!1}}>${Zt("catalog.cancel",e)}</button>
        </div>
        <button class="catalog-toggle" aria-expanded=${this._showList?"true":"false"}
          @click=${()=>{this._showList=!this._showList}}>
          ${Zt("catalog.list",e)} (${r.length})
        </button>
        ${this._showList?0===r.length?F`<div class="catalog-hint">${Zt("catalog.empty",e)}</div>`:F`<ul class="catalog-list">
                ${r.map(([e,o])=>F`
                  <li><button class="catalog-entry ${e===t.titleId?"current":""}"
                    @click=${()=>this._openEditor(e,o)}>
                    <span class="entry-name">${o}</span><span class="entry-id">${e}</span>
                  </button></li>`)}
              </ul>`:W}
      </div>
    `}_defaultStats(t){return[{entity:t.battery_voltage,unit:"V",multiply:.001,precision:2,subtitle:"stat.voltage"},{entity:t.battery_temperature,unit:"°C",precision:1,subtitle:"stat.temperature"},{entity:t.battery_health,unit:"%",precision:0,subtitle:"stat.health"},{entity:t.telemetry_heartbeat,precision:0,subtitle:"stat.telemetry"}]}_renderStats(t){const e=this._config.stats??this._defaultStats(t),o=this._resolveLang(),i=e.filter(t=>"unavailable"!==this._stateOf(t.entity));return F`
      <div class="stats">
        ${i.map(t=>{const e=function(t,e){if(void 0===t||ae.has(t))return"—";if(void 0!==e.multiply||void 0!==e.precision){const o=Number(t);if(!Number.isFinite(o))return"—";const i=void 0!==e.multiply?o*e.multiply:o;return se(void 0!==e.precision?i.toFixed(e.precision):String(i),e)}return se(t,e)}(this._stateOf(t.entity),{unit:t.unit,multiply:t.multiply,precision:t.precision,suffix:t.suffix}),i=t.subtitle.startsWith("stat.")?Zt(t.subtitle,o):t.subtitle;return F`
            <div class="stat">
              <div class="stat-value">${e}</div>
              <div class="stat-label">${i}</div>
            </div>
          `})}
      </div>
    `}_defaultActions(){return[]}_handleAction(t){if(!this.hass)return;const[e,o]=t.service.split(".");e&&o&&this.hass.callService(e,o,t.service_data,t.target)}_togglePower(t){if(!this.hass)return;const e=t.split(".")[0];this.hass.callService(e,"toggle",{entity_id:t})}_renderPower(t){const e=this._config?.power_switch;if(!e)return W;const o=this._stateOf(e),i="on"===o,r="unavailable"===o||"unknown"===o,a=Zt("action.charger",t),s=r?`${a}: ${Zt("state.unavailable",t)}`:Zt(i?"action.charger_off":"action.charger_on",t);return F`
      <button
        class="tool power ${i?"on":"off"}"
        aria-label=${s}
        aria-pressed=${i?"true":"false"}
        title=${s}
        ?disabled=${r}
        @click=${()=>this._togglePower(e)}
      >
        <ha-icon icon=${i?"mdi:power-plug":"mdi:power-plug-off-outline"}></ha-icon>
        <span>${a}</span>
      </button>
    `}_renderToolbar(t){const e=this._resolveLang(),o=this._config?.actions??this._defaultActions(),i=this._stateOf(t.audio_output),r="unavailable"!==i;return 0!==o.length||r?F`
      <div class="toolbar">
        <div class="tool-group">
          ${o.map(t=>{const o=t.name_key?Zt(t.name_key,e):t.name??t.service,i="action.reboot"===t.name_key?"reboot":"action.shutdown"===t.name_key?"shutdown":"";return F`
              <button
                class="tool ${i}"
                aria-label=${o}
                title=${o}
                @click=${()=>this._handleAction(t)}
              >
                <ha-icon icon=${t.icon??"mdi:flash"}></ha-icon>
              </button>
            `})}
        </div>
        <div class="tool-group">
          ${r?F`<span class="tool" aria-label="Audio ${i}" title="Audio: ${i}">
            <ha-icon icon="mdi:speaker"></ha-icon>
          </span>`:W}
        </div>
      </div>
    `:W}render(){if(!this._config||!this.hass)return W;const t=re(this._config),e=this._isAnyEssentialUnavailable(t),o=this._config.compact?"compact":"";return F`
      <ha-card class=${o} role="article" aria-label=${this._config.name??"Nintendo Switch"}>
        ${this._renderHeader(t)}
        ${this._renderHero(e)}
        ${this._renderName()}
        ${this._renderStateLine(t,e)}
        ${this._renderCatalogEditor()}
        ${this._renderStats(t)}
        ${this._renderToolbar(t)}
      </ha-card>
    `}},t.NintendoSwitchCard.styles=vt,t.NintendoSwitchCard.LONG_PRESS_MS=550,e([ft({attribute:!1})],t.NintendoSwitchCard.prototype,"hass",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_config",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_editing",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_showList",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_status",void 0),t.NintendoSwitchCard=de=e([pt(mt)],t.NintendoSwitchCard),t}({});
//# sourceMappingURL=nintendo-switch-card.js.map
