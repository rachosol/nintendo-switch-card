var NintendoSwitchCard=function(t){"use strict";function e(t,e,i,o){var r,a=arguments.length,s=a<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,o);else for(var n=t.length-1;n>=0;n--)(r=t[n])&&(s=(a<3?r(s):a>3?r(e,i,s):r(e,i))||s);return a>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,o=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),a=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new s(i,t,r)},c=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:g}=Object,f=globalThis,_=f.trustedTypes,m=_?_.emptyScript:"",$=f.reactiveElementPolyfillSupport,y=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&d(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:r}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const a=o?.call(this);r?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=g(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(c(t))}else void 0!==t&&e.push(c(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(o)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of e){const e=document.createElement("style"),r=i.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=o.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=o;const a=r.fromAttribute(e,t.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,i,o=!1,r){if(void 0!==t){const a=this.constructor;if(!1===o&&(r=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??x)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:r},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==r||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[y("elementProperties")]=new Map,w[y("finalized")]=new Map,$?.({ReactiveElement:w}),(f.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,S=t=>t,C=k.trustedTypes,A=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,O="?"+L,M=`<${O}>`,N=document,P=()=>N.createComment(""),j=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,R="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,I=/>/g,B=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,D=/"/g,G=/^(?:script|style|textarea|title)$/i,Q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),V=Q(1),F=Q(2),q=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),Z=new WeakMap,W=N.createTreeWalker(N,129);function Y(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,o=[];let r,a=2===e?"<svg>":3===e?"<math>":"",s=U;for(let e=0;e<i;e++){const i=t[e];let n,c,l=-1,d=0;for(;d<i.length&&(s.lastIndex=d,c=s.exec(i),null!==c);)d=s.lastIndex,s===U?"!--"===c[1]?s=z:void 0!==c[1]?s=I:void 0!==c[2]?(G.test(c[2])&&(r=RegExp("</"+c[2],"g")),s=B):void 0!==c[3]&&(s=B):s===B?">"===c[0]?(s=r??U,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,n=c[1],s=void 0===c[3]?B:'"'===c[3]?D:H):s===D||s===H?s=B:s===z||s===I?s=U:(s=B,r=void 0);const h=s===B&&t[e+1].startsWith("/>")?" ":"";a+=s===U?i+M:l>=0?(o.push(n),i.slice(0,l)+E+i.slice(l)+L+h):i+L+(-2===l?e:h)}return[Y(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class K{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let r=0,a=0;const s=t.length-1,n=this.parts,[c,l]=X(t,e);if(this.el=K.createElement(c,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=W.nextNode())&&n.length<s;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(E)){const e=l[a++],i=o.getAttribute(t).split(L),s=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:s[2],strings:i,ctor:"."===s[1]?rt:"?"===s[1]?at:"@"===s[1]?st:ot}),o.removeAttribute(t)}else t.startsWith(L)&&(n.push({type:6,index:r}),o.removeAttribute(t));if(G.test(o.tagName)){const t=o.textContent.split(L),e=t.length-1;if(e>0){o.textContent=C?C.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],P()),W.nextNode(),n.push({type:2,index:++r});o.append(t[e],P())}}}else if(8===o.nodeType)if(o.data===O)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=o.data.indexOf(L,t+1));)n.push({type:7,index:r}),t+=L.length-1}r++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,o){if(e===q)return e;let r=void 0!==o?i._$Co?.[o]:i._$Cl;const a=j(e)?void 0:e._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),void 0===a?r=void 0:(r=new a(t),r._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=r:i._$Cl=r),void 0!==r&&(e=tt(t,r._$AS(t,e.values),r,o)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??N).importNode(e,!0);W.currentNode=o;let r=W.nextNode(),a=0,s=0,n=i[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new it(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new nt(r,this,t)),this._$AV.push(e),n=i[++s]}a!==n?.index&&(r=W.nextNode(),a++)}return W.currentNode=N,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),j(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&j(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new et(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new K(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const r of t)o===e.length?e.push(i=new it(this.O(P()),this.O(P()),this,this.options)):i=e[o],i._$AI(r),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=S(t).nextSibling;S(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}let ot=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,r){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,o){const r=this.strings;let a=!1;if(void 0===r)t=tt(this,t,e,0),a=!j(t)||t!==this._$AH&&t!==q,a&&(this._$AH=t);else{const o=t;let s,n;for(t=r[0],s=0;s<r.length-1;s++)n=tt(this,o[i+s],e,s),n===q&&(n=this._$AH[s]),a||=!j(n)||n!==this._$AH[s],n===J?t=J:t!==J&&(t+=(n??"")+r[s+1]),this._$AH[s]=n}a&&!o&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}};class rt extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class at extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class st extends ot{constructor(t,e,i,o,r){super(t,e,i,o,r),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??J)===q)return;const i=this._$AH,o=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==J&&(i===J||o);o&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const ct=k.litHtmlPolyfillSupport;ct?.(K,it),(k.litHtmlVersions??=[]).push("3.3.2");const lt=globalThis;class dt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const o=i?.renderBefore??e;let r=o._$litPart$;if(void 0===r){const t=i?.renderBefore??null;o._$litPart$=r=new it(e.insertBefore(P(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ht=lt.litElementPolyfillSupport;ht?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const pt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:x},gt=(t=ut,e,i)=>{const{kind:o,metadata:r}=i;let a=globalThis.litPropertyMetadata.get(r);if(void 0===a&&globalThis.litPropertyMetadata.set(r,a=new Map),"setter"===o&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),"accessor"===o){const{name:o}=i;return{set(i){const r=e.get.call(this);e.set.call(this,i),this.requestUpdate(o,r,t,!0,i)},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===o){const{name:o}=i;return function(i){const r=this[o];e.call(this,i),this.requestUpdate(o,r,t,!0,i)}}throw Error("Unsupported decorator location: "+o)};function ft(t){return(e,i)=>"object"==typeof i?gt(t,e,i):((t,e,i)=>{const o=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function _t(t){return ft({...t,state:!0,attribute:!1})}const mt="nintendo-switch-card",$t=`${mt}-editor`,yt={battery_level:"battery_level",battery_health:"battery_health",battery_temperature:"battery_temperature",battery_voltage:"battery_voltage",is_charging:"is_charging",charger_type:"charger_type",screen_brightness:"screen_brightness",screen:"screen",volume:"volume",audio_output:"audio_output_target",game_running:"game_running",current_game:"current_game",current_game_id:"current_game_id",player_count:"player_count",telemetry_heartbeat:"telemetry_heartbeat",telemetry_online:"telemetry_online",in_use:"in_use",last_game:"last_game",active_player:"active_player",games_today:"games_today",screen_time_used:"screen_time_used",screen_time_remaining:"screen_time_remaining",screen_time_limit:"screen_time_limit",last_sync:"last_sync",plug_power:"plug_power"},vt=n`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    container-type: inline-size;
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
  .header-stack { display: flex; flex-direction: column; gap: 2px; }
  .header-stack .sync { font-size: 12px; opacity: 0.85; }
  .header-item.charge.charging ha-icon { color: #00a854; opacity: 1; }
  .header-item.telemetry { justify-self: center; }
  .header-item.telemetry.offline { opacity: 0.45; }
  .charging-pulse .stat-value {
    color: #00a854;
    animation: pulse 1.5s ease-in-out infinite;
  }
  .battery-low .stat-value {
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
  .hero.holdable { cursor: pointer; -webkit-touch-callout: none; user-select: none; touch-action: manipulation; }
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
  /* The title is centred between two rules above the values, so the four
     values read as one group (all of them are battery data). */
  .stats {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 16px 14px;
    font-size: 14px;
    color: var(--secondary-text-color, #666);
  }
  .stats-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .stats-title::before,
  .stats-title::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .header-item.player { justify-content: center; gap: 6px; font-weight: 500; color: var(--primary-text-color); }
  .avatar { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
  .games-today { display: flex; flex-direction: column; gap: 8px; padding: 0 16px 14px; font-size: 12px; color: var(--secondary-text-color, #666); }
  .games-row { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
  .game { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 0 0 auto; }
  .game img, .game-initial { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; }
  .game-initial { display: flex; align-items: center; justify-content: center; background: var(--secondary-background-color, #eee); font-weight: 600; }
  .game-minutes { font-size: 11px; white-space: nowrap; }
  /* One row, one column per stat: the items never wrap to a second line,
     even on a narrow phone. */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(var(--stat-count, 4), minmax(0, 1fr));
    gap: 8px;
    align-items: center;
  }
  .stat {
    display: flex;
    gap: 4px;
    align-items: center;
    justify-content: center;
    min-width: 0;
    white-space: nowrap;
  }
  .stat:first-child { justify-content: flex-start; }
  .stat:last-child:not(:first-child) { justify-content: flex-end; }
  .stat ha-icon {
    --mdc-icon-size: 18px;
    opacity: 0.75;
    flex: none;
  }
  .stat-value, .stat-label { overflow: hidden; text-overflow: ellipsis; }
  @container (max-width: 360px) {
    .stats { font-size: 13px; }
    .stat ha-icon { --mdc-icon-size: 16px; }
    .stats-row { gap: 4px; }
  }
  .stat-value { color: var(--primary-text-color, #2c2c2c); }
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
    .charging-pulse .stat-value,
    .battery-low .stat-value { animation: none; }
    .tool { transition: none; }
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
`,xt={savage_raven_fissiongrip_zelda:{bumper:"#f2a81d",grip:"#0c5a52",glitter:"#e9c75a",cover:"#2a9a6c",cover_panel:"#36413b",cover_line:"#123f2a",cover_emblem:"#e2cd6e",caps:"#2f8f6b"}};const bt="-30 0 660 272",wt="matrix(-1 0 0 1 600 0)";function kt(t,e){if(!e.grips)return F``;const i=t.x1-t.x0,o=e.colors,r=t.bottom-t.top,a=`M ${t.x0+.3*i} ${t.top+.3*r}\n    C ${t.x0-12} ${t.top+.34*r}, ${t.x0-26} ${t.top+.62*r}, ${t.x0-22} ${t.bottom-18}\n    C ${t.x0-18} ${t.bottom+6}, ${t.x0+8} ${t.bottom+10}, ${t.x0+.45*i} ${t.bottom-2}\n    L ${t.x0+.6*i} ${t.top+.5*r} Z`,s=o.glitter?[[-18,.5],[-12,.58],[-20,.66],[-8,.7],[-16,.78],[-22,.84],[-10,.88],[-4,.95],[-14,.93],[-6,.62]]:[],n=F`
    <path d=${a} fill="url(#nscGrip)" stroke=${Ct(o.grip,-.35)} stroke-width="1.2"/>
    ${s.map(([e,i])=>F`<circle cx=${t.x0+e} cy=${t.top+r*i} r="1.1" fill=${o.glitter} opacity="0.85"/>`)}
    <path d="M ${t.x0-14} ${t.top+.5*r} Q ${t.x0-20} ${t.top+.7*r} ${t.x0-15} ${t.bottom-10}"
      fill="none" stroke="#fff" stroke-width="2" opacity="0.18" stroke-linecap="round"/>`;return F`
  <defs>
    <radialGradient id="nscGrip" cx="45%" cy="30%" r="80%">
      <stop offset="0%" stop-color=${Ct(o.grip,.35)}/>
      <stop offset="100%" stop-color=${Ct(o.grip,-.45)}/>
    </radialGradient>
  </defs>
  <g class="case-grips" opacity="0.95">
    <g class="grip-left">${n}</g>
    <g class="grip-right" transform=${wt}>${n}</g>
  </g>`}function St(t,e,i){return F`${function(t,e){const i=e.colors.caps,o=e.thumb_grips?t.sticks.map(t=>F`
      <circle cx=${t.x} cy=${t.y} r=${.82*t.r} fill=${i} stroke=${Ct(i,-.4)} stroke-width="1.2"/>
      <circle cx=${t.x} cy=${t.y} r=${.55*t.r} fill="none" stroke=${Ct(i,.35)} stroke-width="1" opacity="0.7"/>
      <circle cx=${t.x} cy=${t.y} r=${.28*t.r} fill="none" stroke=${Ct(i,.35)} stroke-width="1" opacity="0.5"/>`):[],r=e.button_caps?[...t.buttons.map(t=>F`<circle cx=${t.x} cy=${t.y} r=${t.r} fill=${i} opacity="0.88"/>`),...t.squares.map(t=>F`<rect x=${t.x} y=${t.y} width=${t.w} height=${t.h} rx="3" fill=${i} opacity="0.88"/>`)]:[];return F`<g class="case-caps">${o}${r}</g>`}(t,e)}${i?function(t,e){const i=e.colors,o={x:t.screen.x-10,y:t.screen.y-8,w:t.screen.w+20,h:t.screen.h+16},r=`M ${t.x0+t.r} ${t.top} L ${600-t.x0-t.r} ${t.top} Q ${600-t.x0} ${t.top} ${600-t.x0} ${t.top+t.r}\n    L ${600-t.x0} ${t.bottom-t.r} Q ${600-t.x0} ${t.bottom} ${600-t.x0-t.r} ${t.bottom}\n    L ${t.x0+t.r} ${t.bottom} Q ${t.x0} ${t.bottom} ${t.x0} ${t.bottom-t.r}\n    L ${t.x0} ${t.top+t.r} Q ${t.x0} ${t.top} ${t.x0+t.r} ${t.top} Z`,a=46,s=9,n=.85*o.h,c=[];for(let t=-n;t<o.w;t+=a+s){const e=o.x+t;c.push(F`<path d="M ${e} ${o.y+o.h} L ${e+a} ${o.y+o.h} L ${e+a+n} ${o.y} L ${e+n} ${o.y} Z"/>`)}const l=t=>F`
    <circle cx=${t.x} cy=${t.y} r=${t.r+3} fill=${i.cover} opacity="0.35" stroke=${i.cover_line} stroke-width="1.2"/>`,d=t.bottom-t.top,h=t.x0+.32*(t.x1-t.x0),p=t.top+.82*d,u=8,g=(t,e)=>F`<path d="M ${t} ${e-u} L ${t+u/2} ${e} L ${t-u/2} ${e} Z"/>`;return F`
  <defs>
    <linearGradient id="nscCover" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color=${i.cover} stop-opacity="0.85"/>
      <stop offset="22%" stop-color=${Ct(i.cover,-.15)} stop-opacity="0.7"/>
      <stop offset="50%" stop-color=${Ct(i.cover,-.6)} stop-opacity="0.8"/>
      <stop offset="78%" stop-color=${Ct(i.cover,-.15)} stop-opacity="0.7"/>
      <stop offset="100%" stop-color=${i.cover} stop-opacity="0.85"/>
    </linearGradient>
    <clipPath id="nscCoverPanel"><rect x=${o.x+7} y=${o.y+7} width=${o.w-14} height=${o.h-14} rx="4"/></clipPath>
  </defs>
  <g class="case-cover">
    <path d=${r} fill="url(#nscCover)" stroke=${i.cover_line} stroke-width="1.5"/>
    <rect x=${o.x} y=${o.y} width=${o.w} height=${o.h} rx="7" fill=${i.cover_panel} stroke=${i.cover_line} stroke-width="2.5"/>
    <g clip-path="url(#nscCoverPanel)" fill=${Ct(i.cover_panel,.06)} stroke=${i.cover_line}
      stroke-width="2.2" stroke-linejoin="round">${c}</g>
    ${t.sticks.map(l)}
    ${i.cover_emblem?F`<g class="cover-emblem" fill=${i.cover_emblem} opacity="0.9">
      ${g(h,p)}${g(h-u/2,p+u)}${g(h+u/2,p+u)}</g>`:F``}
  </g>`}(t,e):F``}${function(t,e){const i=e.colors.bumper,o=t.bottom-t.top,r=t.top+.34*o,a=t.x0+1.5,s=t.bottom-1.5,n=`M ${a} ${r} L ${a} ${s-t.r} Q ${a} ${s} ${a+t.r} ${s} L ${t.x1-4} ${s}`,c=F`
    <path d=${n} fill="none" stroke=${i} stroke-width="8" stroke-linecap="round" opacity="0.75"/>
    <path d=${n} fill="none" stroke=${Ct(i,.45)} stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
    <g class="clip" stroke=${Ct(i,-.3)} stroke-width="1" opacity="0.8">
      <line x1=${a-4} y1=${r+6} x2=${a+4} y2=${r+6}/>
      <line x1=${a-4} y1=${r+10} x2=${a+4} y2=${r+10}/>
      <line x1=${a-4} y1=${r+14} x2=${a+4} y2=${r+14}/>
    </g>
    <rect x=${t.x1-14} y=${s+3} width="9" height="5" rx="2" fill=${i} opacity="0.72"/>`;return F`<g class="case-bumper">
    <g class="bumper-left">${c}</g>
    <g class="bumper-right" transform=${wt}>${c}</g>
  </g>`}(t,e)}`}function Ct(t,e){let i=t.replace("#","");3===i.length&&(i=i.split("").map(t=>t+t).join(""));const o=parseInt(i,16),r=[o>>16&255,o>>8&255,255&o].map(t=>Math.round(e>=0?t+(255-t)*e:t*(1+e)));return`#${r.map(t=>Math.max(0,Math.min(255,t)).toString(16).padStart(2,"0")).join("")}`}const At="#1c1c1c",Et="#0ab9e6",Lt="#ff3c28",Ot="#ff3278",Mt="#b400e6",Nt="#828282",Pt="#e10f00",jt="#ffffff",Tt=(t,e,i={})=>({model:"standard",left:t,right:e,body:At,buttons:"#2a2a2a",...i}),Rt=(t,e,i={})=>({model:"oled",left:t,right:e,body:At,buttons:"#2a2a2a",...i}),Ut=(t,e,i={})=>({model:"switch2",left:"#2a2a2d",right:"#2a2a2d",body:"#161618",buttons:"#2a2a2a",accent_left:t,accent_right:e,...i}),zt=(t,e,i={})=>({model:"lite",left:t,right:t,body:t,buttons:e,...i}),It={standard_gray:Tt(Nt,Nt),standard_neon:Tt(Et,Lt),standard_mario_red:Tt(Pt,Pt),standard_splatoon_2:Tt("#1edc00",Ot),standard_neon_blue_yellow:Tt(Et,"#e6ff00"),standard_neon_purple_orange:Tt(Mt,"#faa005"),standard_monster_hunter_xx:Tt(Nt,Nt),standard_pokemon_lets_go:Tt("#c88c32","#ffdc6e"),standard_smash_ultimate:Tt(Nt,Nt,{decorations:["cross_lines"]}),standard_diablo_iii:Tt(Nt,Nt),standard_dragon_quest_xi_s:Tt("#1b4eb8","#1b4eb8",{decorations:["slimes"]}),standard_tsum_tsum:Tt(Mt,Ot,{decorations:["mickey_home"]}),standard_animal_crossing:Tt("#82e6a0","#82d2f0"),standard_fortnite_wildcat:Tt("#f5d200","#1e64dc",{decorations:["circle_home"]}),standard_fortnite_fleet_force:Tt("#1e64dc","#f5d200"),standard_mario_red_blue:Tt(Pt,Pt,{body:"#b4141e"}),standard_monster_hunter_rise:Tt(Nt,Nt,{decorations:["gold_engraving"]}),oled_white:Rt(jt,jt),oled_neon:Rt(Et,Lt),oled_splatoon_3:Rt(["#2850ff","#8c3cdc"],["#e6ff00","#3cdc50"]),oled_pokemon_scarlet_violet:Rt("#e8442a","#7a3cc0",{decorations:["pokemon_emblems"]}),oled_zelda_totk:Rt("#c8a85a","#c8a85a",{decorations:["zelda"]}),oled_mario_red:Rt(Pt,Pt),lite_turquoise:zt("#3cc8c8",jt),lite_yellow:zt("#f5d200",jt),lite_gray:zt("#6e6e73","#c8c8cc"),lite_coral:zt("#ff7d73",jt),lite_blue:zt("#4650b4",jt),lite_pokemon_sword_shield:zt("#cfd2d6",jt,{buttons_left:"#00c3e3",buttons_right:"#e6007e"}),lite_pokemon_dialga_palkia:zt("#4a4c58","#151515"),lite_animal_crossing_isabelle:zt("#ff7d73",jt,{decorations:["leaf"]}),lite_animal_crossing_timmy_tommy:zt("#3cc8c8",jt,{decorations:["leaf"]}),lite_zelda_hyrule:zt("#b8995a","#151515"),switch2_black:Ut("#3fc1e6","#ff6464"),switch2_zelda_40th:Ut("#d4ae52","#d4ae52",{left:["#2f7a68","#1c5246"],right:["#2f7a68","#1c5246"],decorations:["triforce"]}),switch2_light_purple_green:Ut("#b7a3e6","#9fdfae"),switch2_deep_cut:Ut("#2f6be0","#f2e07a")},Bt="oled_white",Ht={standard_gray:"Switch · Gray",standard_neon:"Switch · Neon Blue / Neon Red",standard_mario_red:"Switch · Super Mario Odyssey (red)",standard_splatoon_2:"Switch · Splatoon 2",standard_neon_blue_yellow:"Switch · Neon Blue / Neon Yellow",standard_neon_purple_orange:"Switch · Neon Purple / Neon Orange",standard_monster_hunter_xx:"Switch · Monster Hunter XX",standard_pokemon_lets_go:"Switch · Pokémon: Let's Go",standard_smash_ultimate:"Switch · Super Smash Bros. Ultimate",standard_diablo_iii:"Switch · Diablo III",standard_dragon_quest_xi_s:"Switch · Dragon Quest XI S",standard_tsum_tsum:"Switch · Disney Tsum Tsum Festival",standard_animal_crossing:"Switch · Animal Crossing: New Horizons",standard_fortnite_wildcat:"Switch · Fortnite Wildcat",standard_fortnite_fleet_force:"Switch · Fortnite Fleet Force",standard_mario_red_blue:"Switch · Mario Red & Blue",standard_monster_hunter_rise:"Switch · Monster Hunter Rise",oled_white:"OLED · White",oled_neon:"OLED · Neon Blue / Neon Red",oled_splatoon_3:"OLED · Splatoon 3",oled_pokemon_scarlet_violet:"OLED · Pokémon Scarlet & Violet",oled_zelda_totk:"OLED · Zelda: Tears of the Kingdom",oled_mario_red:"OLED · Mario Red",lite_turquoise:"Lite · Turquoise",lite_yellow:"Lite · Yellow",lite_gray:"Lite · Gray",lite_coral:"Lite · Coral",lite_blue:"Lite · Blue",lite_pokemon_sword_shield:"Lite · Pokémon Sword & Shield",lite_pokemon_dialga_palkia:"Lite · Pokémon Dialga & Palkia",lite_animal_crossing_isabelle:"Lite · Animal Crossing (Isabelle)",lite_animal_crossing_timmy_tommy:"Lite · Animal Crossing (Timmy & Tommy)",lite_zelda_hyrule:"Lite · Zelda: Hyrule Edition",switch2_black:"Switch 2 · Standard (Light Blue / Light Red)",switch2_zelda_40th:"Switch 2 · The Legend of Zelda 40th Anniversary",switch2_light_purple_green:"Switch 2 · Joy-Con 2 Light Purple / Light Green",switch2_deep_cut:"Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut)"},Dt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,Gt=t=>"string"==typeof t&&Dt.test(t);function Qt(t){let e=t.slice(1);3===e.length&&(e=e.split("").map(t=>t+t).join(""));const i=parseInt(e,16);return[i>>16&255,i>>8&255,255&i]}function Vt(t,e){const i=e<0?0:255,o=Math.min(1,Math.abs(e)),r=Qt(t).map(t=>Math.round(t+(i-t)*o));return"#"+r.map(t=>t.toString(16).padStart(2,"0")).join("")}function Ft(t){const[e,i,o]=Qt(t).map(t=>t/255);return.2126*e+.7152*i+.0722*o}const qt=t=>Array.isArray(t)?t[0]:t;function Jt(t,e){const[i,o]=Array.isArray(e)?e:[e,e];return F`<linearGradient id=${t} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${i}/><stop offset="100%" stop-color=${o}/>
    </linearGradient>`}function Zt(t){return F`
    ${Jt("nscPaintL",t.left)}
    ${Jt("nscPaintR",t.right)}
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
      <stop offset="0%" stop-color=${Vt(t.body,.1)}/>
      <stop offset="100%" stop-color=${Vt(t.body,-.6)}/>
    </linearGradient>
    <radialGradient id="nscStick" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5a5a5a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </radialGradient>
    <radialGradient id="nscBtn" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5e5e5e"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </radialGradient>`}const Wt="0 0 600 264",Yt=255,Xt=259,Kt="M 91 4 L 31 4 Q 1 4 1 34 L 1 229 Q 1 259 31 259 L 91 259 Z",te=509,ee="M 509 4 L 509 259 L 569 259 Q 599 259 599 229 L 599 34 Q 599 4 569 4 Z",ie=46,oe=554;function re(t,e){return F`<g>
    <path d="M ${t-8} ${e+5} Q ${t-8} ${e-3} ${t} ${e-11} Q ${t+8} ${e-3} ${t+8} ${e+5} Q ${t} ${e+8} ${t-8} ${e+5} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="1"/>
    <circle cx=${t-3} cy=${e} r="1.2" fill="#0a1a3a"/><circle cx=${t+3} cy=${e} r="1.2" fill="#0a1a3a"/>
  </g>`}function ae(t,e,i,o=!1){const r=Vt(qt(t.left),-.22),a=Vt(qt(t.right),-.22),s=Ft(qt(t.left))>.6?"#9aa2a6":Vt(qt(t.left),-.55),n=Ft(qt(t.right))>.6?"#5d666b":Vt(qt(t.right),-.55),c="oled"===t.model,l=91,d=418,h=l+d/2,p=131.5,u=c?{w:388,h:218}:{w:342,h:192},g=c?6:10,f=(t,e,i)=>F`
    <circle cx=${t} cy=${e} r="9.5" fill="url(#nscBtn)"/>
    <text x=${t} y=${e+3.8} font-size="10" fill="#aaa" text-anchor="middle" font-weight="bold">${i}</text>`,_={x0:1,x1:91,top:4,bottom:Xt,r:30,screen:{x:h-u.w/2,y:p-u.h/2,w:u.w,h:u.h},sticks:[{x:ie,y:70,r:20},{x:oe,y:158,r:20}],buttons:[{x:ie,y:133,r:9},{x:ie,y:183,r:9},{x:21,y:158,r:9},{x:71,y:158,r:9},{x:oe,y:45,r:9.5},{x:579,y:70,r:9.5},{x:529,y:70,r:9.5},{x:oe,y:95,r:9.5},{x:536,y:218,r:8}],squares:[{x:58,y:211,w:15,h:15}]};return F`
<svg viewBox=${i?bt:Wt} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${t.model}>
  <defs>${Zt(t)}</defs>
  ${i?kt(_,i):F``}
  <ellipse cx="300" cy=${261} rx="285" ry="4" fill="#000" opacity="0.18"/>
  <!-- Tablet -->
  <rect class="body" x=${l-4} y=${4} width=${d+8} height=${Yt} rx="8" fill="url(#nscBody)"/>
  <rect x=${h-u.w/2-g} y=${p-u.h/2-g} width=${u.w+2*g} height=${u.h+2*g} rx="4" fill="#040404"/>
  <rect x=${h-u.w/2} y=${p-u.h/2} width=${u.w} height=${u.h} rx="2" fill="#0c0c0c"/>
  ${ne({x:h-u.w/2,y:p-u.h/2,w:u.w,h:u.h},e)}
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${Kt} fill="url(#nscPaintL)" stroke=${r} stroke-width="1.5"/>
  <path d=${Kt} fill="url(#nscShadeL)"/>
  <rect x=${88} y=${4} width="3" height=${Yt} fill="#000" opacity="0.35"/>
  <circle cx=${ie} cy="70" r="20" fill="url(#nscStick)"/>
  <circle cx=${ie} cy="70" r="14" fill="#0a0a0a"/>
  <circle cx=${ie} cy="133" r="9" fill="url(#nscBtn)"/>
  <circle cx=${ie} cy="183" r="9" fill="url(#nscBtn)"/>
  <circle cx=${21} cy="158" r="9" fill="url(#nscBtn)"/>
  <circle cx=${71} cy="158" r="9" fill="url(#nscBtn)"/>
  <rect x="64" y="21" width="14" height="4" rx="2" fill=${s}/>
  <rect x="58" y="211" width="15" height="15" rx="2.5" fill="url(#nscBtn)"/>
  <!-- Joy-Con R -->
  <path class="joycon-right" d=${ee} fill="url(#nscPaintR)" stroke=${a} stroke-width="1.5"/>
  <path d=${ee} fill="url(#nscShadeR)"/>
  <rect x=${te} y=${4} width="3" height=${Yt} fill="#000" opacity="0.35"/>
  ${function(t){const e=[];for(const i of t.decorations??[])switch(i){case"cross_lines":e.push(F`<g stroke="#ffffff" stroke-width="3" opacity="0.85" fill="none">
          <line x1="1" y1="112" x2=${91} y2="112"/><line x1=${68} y1=${4} x2=${68} y2=${Xt}/>
          <line x1=${te} y1="112" x2="599" y2="112"/><line x1=${532} y1=${4} x2=${532} y2=${Xt}/>
        </g>`);break;case"slimes":e.push(F`${re(20,112)}${re(74,200)}${re(22,236)}${re(582,122)}${re(530,112)}${re(578,236)}`);break;case"gold_engraving":e.push(F`<g stroke="#c9a44c" stroke-width="1.6" fill="none" opacity="0.9">
          <path d="M 10 112 Q 46 98 84 114 M 10 196 Q 46 184 84 200 M 18 242 Q 46 230 84 244"/>
          <path d="M 516 112 Q 554 98 592 114 M 516 128 Q 554 116 592 130 M 556 242 Q 574 232 592 240"/>
        </g>`);break;case"zelda":e.push(F`<g fill="none" stroke-width="2">
          <path d="M 8 112 Q 46 98 86 114 Q 46 126 8 112 Z M 10 196 Q 46 184 84 200" stroke="#2f6b4f"/>
          <path d="M 18 242 Q 46 230 84 244" stroke="#f4f1e6"/>
          <path d="M 514 112 Q 554 98 594 114 Q 554 126 514 112 Z M 516 128 Q 554 116 592 130" stroke="#2f6b4f"/>
          <path d="M 556 242 Q 574 232 592 240" stroke="#f4f1e6"/>
        </g>`);break;case"pokemon_emblems":e.push(F`<circle cx=${ie} cy="236" r="10" fill="#ff8a1f" opacity="0.95"/>
          <circle cx=${ie} cy="236" r="4" fill="none" stroke="#fff3e0" stroke-width="1.6"/>
          <circle cx=${566} cy="118" r="10" fill="#5a1f8c" opacity="0.95"/>
          <circle cx=${566} cy="118" r="4" fill="none" stroke="#efe3ff" stroke-width="1.6"/>`);break;case"mickey_home":e.push(F`<circle cx=${529} cy="211" r="4.5" fill="#0a0a0a"/><circle cx=${543} cy="211" r="4.5" fill="#0a0a0a"/>`);break;case"circle_home":e.push(F`<circle cx=${536} cy="218" r="11.5" fill="none" stroke="#f5d200" stroke-width="2"/>`)}return e}(t)}
  ${f(oe,45,"X")}${f(579,70,"A")}${f(529,70,"Y")}${f(oe,95,"B")}
  <circle cx=${oe} cy="158" r="20" fill="url(#nscStick)"/>
  <circle cx=${oe} cy="158" r="14" fill="#0a0a0a"/>
  <g stroke=${n} stroke-width="3.5" stroke-linecap="round">
    <line x1=${522} y1="23" x2=${536} y2="23"/>
    <line x1=${529} y1="16" x2=${529} y2="30"/>
  </g>
  <circle cx=${536} cy="218" r="8" fill="#0a0a0a"/>
  <circle cx=${536} cy="218" r="7" fill="none" stroke="#aaa" stroke-width="0.8" opacity="0.4"/>
  ${i?St(_,i,o):F``}
</svg>`}function se(t,e,i,o=!1){const r=t.buttons_left??t.buttons,a=t.buttons_right??t.buttons,s=t.buttons,n=Vt(t.body,-.25),c=(t.decorations??[]).includes("leaf"),l=16,d=228,h=(t,e,i)=>F`
    <circle cx=${t} cy=${e} r="9.5" fill=${a} stroke=${Vt(a,-.25)} stroke-width="1"/>
    <text x=${t} y=${e+3.6} font-size="10" fill=${(t=>Ft(t)>.55?Vt(t,-.55):Vt(t,.6))(a)} text-anchor="middle" font-weight="bold">${i}</text>`,p={x0:40,x1:130,top:l,bottom:244,r:52,screen:{x:147.5,y:44.5,w:305,h:171},sticks:[{x:85,y:72,r:21},{x:500,y:160,r:21}],buttons:[{x:515,y:56,r:9.5},{x:537,y:78,r:9.5},{x:493,y:78,r:9.5},{x:515,y:100,r:9.5},{x:490,y:210,r:7.5}],squares:[{x:96,y:200,w:13,h:13},{x:79,y:132,w:12,h:44},{x:63,y:148,w:44,h:12}]};return F`
<svg viewBox=${i?bt:Wt} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${Zt(t)}</defs>
  ${i?kt(p,i):F``}
  <ellipse cx="300" cy=${247} rx="250" ry="4" fill="#000" opacity="0.18"/>
  <rect class="body" x=${40} y=${l} width=${520} height=${d} rx="52" fill=${t.body} stroke=${n} stroke-width="1.5"/>
  <rect x=${40} y=${l} width=${520} height=${d} rx="52" fill="url(#nscShadeV)"/>
  <rect x="130" y=${28} width="340" height="204" rx="10" fill="#060606"/>
  <rect x=${147.5} y=${44.5} width="305" height="171" rx="2" fill="#0c0c0c"/>
  ${ne({x:147.5,y:44.5,w:305,h:171},e)}
  <!-- Left controls -->
  <rect x="104" y="30" width="14" height="4" rx="2" fill=${Vt(s,-.3)}/>
  <circle cx="85" cy="72" r="21" fill=${Vt(r,-.2)}/>
  <circle cx="85" cy="72" r="15" fill=${r}/>
  <path d="M 79 132 h 12 v 16 h 16 v 12 h -16 v 16 h -12 v -16 h -16 v -12 h 16 Z"
    fill=${r} stroke=${Vt(r,-.25)} stroke-width="1"/>
  <rect x="96" y="200" width="13" height="13" rx="2.5" fill=${Vt(s,-.3)}/>
  <!-- Right controls -->
  <g stroke=${Vt(s,-.3)} stroke-width="3.5" stroke-linecap="round">
    <line x1="482" y1="32" x2="496" y2="32"/><line x1="489" y1="25" x2="489" y2="39"/>
  </g>
  ${h(515,56,"X")}${h(537,78,"A")}${h(493,78,"Y")}${h(515,100,"B")}
  <circle cx="500" cy="160" r="21" fill=${Vt(a,-.2)}/>
  <circle cx="500" cy="160" r="15" fill=${a}/>
  <circle cx="490" cy="210" r="7.5" fill=${Vt(s,-.3)}/>
  ${c?F`<path class="leaf" d="M 512 228 Q 512 202 540 194 Q 543 222 512 228 Z" fill="#ffffff" opacity="0.95"/>`:F``}
  ${i?St(p,i,o):F``}
</svg>`}function ne(t,e){if(!e)return F``;const i=Math.round(.8*t.h),o=t.x+(t.w-i)/2,r=t.y+(t.h-i)/2,a=()=>e.onError?.();return F`
  <defs>
    <clipPath id="nscScreenClip"><rect x=${t.x} y=${t.y} width=${t.w} height=${t.h} rx="2"/></clipPath>
    <clipPath id="nscIconClip"><rect x=${o} y=${r} width=${i} height=${i} rx=${.06*i}/></clipPath>
    <filter id="nscScreenBlur" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <g class="screen-game" clip-path="url(#nscScreenClip)">
    <image href=${e.href} x=${t.x-20} y=${t.y-20} width=${t.w+40} height=${t.h+40}
      preserveAspectRatio="xMidYMid slice" filter="url(#nscScreenBlur)" opacity="0.45" @error=${a}/>
    <image class="game-icon" href=${e.href} x=${o} y=${r} width=${i} height=${i}
      preserveAspectRatio="xMidYMid meet" clip-path="url(#nscIconClip)" @error=${a}/>
  </g>`}function ce(t=It[Bt],e,i,o=!1){const r=i&&o?void 0:e;return"lite"===t.model?se(t,r,i,o):"switch2"===t.model?function(t,e,i,o=!1){const r=36,a="M 77 4 L 37 4 Q 1 4 1 40 L 1 223 Q 1 259 37 259 L 77 259 Z",s=523,n="M 523 4 L 523 259 L 563 259 Q 599 259 599 223 L 599 40 Q 599 4 563 4 Z",c=39,l=561,d=64,h=134,p=t.accent_left??"#3fc1e6",u=t.accent_right??"#ff6464",g=Vt(qt(t.left),-.35),f=Vt(qt(t.right),-.35),_=Ft(qt(t.left))>.5?"#4a4a4a":"#8a8f93",m=300,$=131.5,y=385,v=216,x=(t,e,i)=>F`
    <circle cx=${t} cy=${e} r="17.5" fill=${i}/>
    <circle cx=${t} cy=${e} r="14.5" fill="url(#nscStick)"/>
    <circle cx=${t} cy=${e} r="10" fill="#0a0a0a"/>`,b=(t,e,i)=>F`
    <circle cx=${t} cy=${e} r="7.5" fill="url(#nscBtn)"/>
    <text x=${t} y=${e+3} font-size="8" fill="#aaa" text-anchor="middle" font-weight="bold">${i}</text>`,w=(t.decorations??[]).includes("triforce"),k=(t,e,i)=>F`
    <path d="M ${t} ${e-i} L ${t+i/2} ${e} L ${t-i/2} ${e} Z"/>`,S=47,C=170,A=12,E={x:552,y:172},L={x:552,y:196},O={x0:1,x1:77,top:4,bottom:Xt,r:r,screen:{x:m-y/2,y:$-v/2,w:y,h:v},sticks:[{x:c,y:d,r:17.5},{x:l,y:h,r:17.5}],buttons:[{x:c,y:118,r:7.5},{x:c,y:150,r:7.5},{x:23,y:h,r:7.5},{x:55,y:h,r:7.5},{x:l,y:48,r:7.5},{x:577,y:d,r:7.5},{x:545,y:d,r:7.5},{x:l,y:80,r:7.5},{x:E.x,y:E.y,r:7},{x:L.x,y:L.y,r:6}],squares:[{x:S-A/2,y:C-A/2,w:A,h:A}]};return F`
<svg viewBox=${i?bt:Wt} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="switch2">
  <defs>${Zt(t)}</defs>
  ${i?kt(O,i):F``}
  <ellipse cx="300" cy=${261} rx="290" ry="4" fill="#000" opacity="0.18"/>
  <!-- Tablet -->
  <rect class="body" x=${71} y=${4} width=${458} height=${Yt} rx="6" fill="url(#nscBody)"/>
  <rect x=${m-y/2-5} y=${$-v/2-5} width=${y+10} height=${v+10} rx="5" fill="#040404"/>
  <rect x=${m-y/2} y=${$-v/2} width=${y} height=${v} rx="2" fill="#0c0c0c"/>
  ${ne({x:m-y/2,y:$-v/2,w:y,h:v},e)}
  <!-- Joy-Con 2 L -->
  <path class="joycon-left" d=${a} fill="url(#nscPaintL)" stroke=${g} stroke-width="1.5"/>
  <path d=${a} fill="url(#nscShadeL)" opacity="0.6"/>
  <rect class="connector-left" x=${74} y=${30} width="3" height=${203} rx="1.5" fill=${p}/>
  <rect x=${47} y="20" width="12" height="3.2" rx="1.6" fill=${_}/>
  ${x(c,d,p)}
  <circle cx=${c} cy=${118} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${c} cy=${150} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${23} cy=${h} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${55} cy=${h} r="7.5" fill="url(#nscBtn)"/>
  <rect x=${S-A/2} y=${C-A/2} width=${A} height=${A} rx="3" fill="url(#nscBtn)"/>
  ${w?F`<g class="triforce" fill=${p}>${k(c,206,10)}${k(34,216,10)}${k(44,216,10)}</g>`:F``}
  <!-- Joy-Con 2 R -->
  <path class="joycon-right" d=${n} fill="url(#nscPaintR)" stroke=${f} stroke-width="1.5"/>
  <path d=${n} fill="url(#nscShadeR)" opacity="0.6"/>
  <rect class="connector-right" x=${s} y=${30} width="3" height=${203} rx="1.5" fill=${u}/>
  <g stroke=${_} stroke-width="3" stroke-linecap="round">
    <line x1=${541} y1="22" x2=${552} y2="22"/><line x1=${546.5} y1="16.5" x2=${546.5} y2="27.5"/>
  </g>
  ${b(l,48,"X")}${b(577,d,"A")}${b(545,d,"Y")}${b(l,80,"B")}
  ${x(l,h,u)}
  <circle cx=${E.x} cy=${E.y} r="7" fill="#0a0a0a"/>
  <circle cx=${E.x} cy=${E.y} r="6" fill="none" stroke="#aaa" stroke-width="0.8" opacity="0.4"/>
  <circle class="c-button" cx=${L.x} cy=${L.y} r="6" fill="url(#nscBtn)"/>
  <text x=${L.x} y=${L.y+3} font-size="7.5" fill="#aaa" text-anchor="middle" font-weight="bold">C</text>
  ${i?St(O,i,o):F``}
</svg>`}(t,r,i,o):ae(t,r,i,o)}ce();const le={en:{state:{standby:"Standby",home:"Home",awake:"No game running",activity_unconfirmed:"Activity not confirmed",last_session:"Last session",running:"Running",charging:"Charging",not_charging:"Not charging",unavailable:"Unavailable"},stat:{brightness:"Brightness",volume:"Volume",voltage:"Voltage",players:"Players",health:"Health",temperature:"Temperature",telemetry:"Telemetry",charger:"Charger",charge:"Charge",battery_title:"Battery"},action:{reboot:"Reboot",shutdown:"Shutdown",notify:"Notify",notify_prompt:"Message to send to the Switch:",charger:"Charger",charger_on:"Turn charger on",charger_off:"Turn charger off"},error:{no_entity:"Missing required entity configuration",invalid_config:"Invalid configuration"},catalog:{title:"Game name",hint:"Press and hold to name this game",placeholder:"Game name",save:"Save",delete:"Delete",cancel:"Cancel",list:"Catalog",empty:"The catalog is empty",edit_hint:"Press and hold the game to edit its name",saved:"Saved in Home Assistant",error:"Could not save"},editor:{entity:"Entity prefix (e.g. nintendo_switch)",name:"Name",theme:"Console colours",colors:"Custom colours",colors_left:"Left Joy-Con",colors_right:"Right Joy-Con",colors_body:"Console front / Lite shell",colors_buttons:"Lite buttons and sticks",reset_colors:"Reset custom colours",power_switch:"Charger plug (optional)",catalog:"Game catalog",catalog_entity:"Catalog sensor",catalog_script:"Save script",entities:"Entity overrides",game_icon_url:"Game icon URL with {title_id} (optional)",language:"Language",language_auto:"Home Assistant language",compact:"Compact (hide metrics and toolbar)",image:"Image URL instead of the drawing (optional)",yaml_only:"Stats, actions, notify_action, mode, case and hold_action are edited in YAML mode.",loading:"Loading the editor… If it does not appear, use YAML mode."},stock:{screen_time_title:"Screen time",used:"Used today",remaining:"Remaining",limit:"Daily limit",power:"Plug power",last_sync:"Last sync",games_today:"Played today",not_playing:"Not playing",last_game:"Last",in_use:"In use",playing_as:"Playing"}},"pt-BR":{state:{standby:"Em espera",home:"Início",awake:"Nenhum jogo em execução",activity_unconfirmed:"Atividade não confirmada",last_session:"Última sessão",running:"Em execução",charging:"Carregando",not_charging:"Não carregando",unavailable:"Indisponível"},stat:{brightness:"Brilho",volume:"Volume",voltage:"Voltagem",players:"Jogadores",health:"Saúde",temperature:"Temperatura",telemetry:"Telemetria",charger:"Carregador",charge:"Carga",battery_title:"Bateria"},action:{reboot:"Reiniciar",shutdown:"Desligar",notify:"Notificar",notify_prompt:"Mensagem para enviar ao Switch:",charger:"Carregador",charger_on:"Ligar carregador",charger_off:"Desligar carregador"},error:{no_entity:"Configuração de entidade obrigatória ausente",invalid_config:"Configuração inválida"},catalog:{title:"Nome do jogo",hint:"Mantenha pressionado para nomear este jogo",placeholder:"Nome do jogo",save:"Salvar",delete:"Excluir",cancel:"Cancelar",list:"Catálogo",empty:"O catálogo está vazio",edit_hint:"Mantenha o jogo pressionado para editar o nome",saved:"Salvo no Home Assistant",error:"Não foi possível salvar"},editor:{entity:"Prefixo das entidades (ex.: nintendo_switch)",name:"Nome",theme:"Cores do console",colors:"Cores personalizadas",colors_left:"Joy-Con esquerdo",colors_right:"Joy-Con direito",colors_body:"Frente do console / carcaça Lite",colors_buttons:"Botões e alavancas (Lite)",reset_colors:"Remover cores personalizadas",power_switch:"Tomada do carregador (opcional)",catalog:"Catálogo de jogos",catalog_entity:"Sensor do catálogo",catalog_script:"Script para salvar",entities:"Entidades personalizadas",game_icon_url:"URL do ícone do jogo com {title_id} (opcional)",language:"Idioma",language_auto:"Idioma do Home Assistant",compact:"Compacto (sem métricas nem barra)",image:"URL de imagem em vez do desenho (opcional)",yaml_only:"Métricas, ações, notify_action, mode, case e hold_action são editados no modo YAML.",loading:"Carregando o editor… Se não aparecer, use o modo YAML."},stock:{screen_time_title:"Tempo de tela",used:"Usado hoje",remaining:"Restante",limit:"Limite diário",power:"Consumo da tomada",last_sync:"Última sincronização",games_today:"Jogado hoje",not_playing:"Sem jogar",last_game:"Último",in_use:"Em uso",playing_as:"Jogando"}},es:{state:{standby:"En reposo",home:"Inicio",awake:"Sin juego en ejecución",activity_unconfirmed:"Actividad no confirmada",last_session:"Última sesión",running:"En ejecución",charging:"Cargando",not_charging:"Sin carga",unavailable:"Desconectada"},stat:{brightness:"Brillo",volume:"Volumen",voltage:"Voltaje",players:"Mandos",health:"Estado",temperature:"Temperatura",telemetry:"Telemetría",charger:"Cargador",charge:"Carga",battery_title:"Batería"},action:{reboot:"Reiniciar",shutdown:"Apagar",notify:"Notificar",notify_prompt:"Mensaje para enviar a la Switch:",charger:"Cargador",charger_on:"Encender cargador",charger_off:"Apagar cargador"},error:{no_entity:"Falta la configuración de entidad requerida",invalid_config:"Configuración no válida"},catalog:{title:"Nombre del juego",hint:"Mantén presionado para nombrar este juego",placeholder:"Nombre del juego",save:"Guardar",delete:"Borrar",cancel:"Cancelar",list:"Catálogo",empty:"El catálogo está vacío",edit_hint:"Mantén presionado el juego para editar su nombre",saved:"Guardado en Home Assistant",error:"No se pudo guardar"},editor:{entity:"Prefijo de entidades (p. ej. nintendo_switch)",name:"Nombre",theme:"Colores de la consola",colors:"Colores propios",colors_left:"Joy-Con izquierdo",colors_right:"Joy-Con derecho",colors_body:"Frente de la consola / carcasa Lite",colors_buttons:"Botones y palancas (Lite)",reset_colors:"Quitar colores propios",power_switch:"Enchufe del cargador (opcional)",catalog:"Catálogo de juegos",catalog_entity:"Sensor del catálogo",catalog_script:"Guion para guardar",entities:"Entidades personalizadas",game_icon_url:"URL del icono del juego con {title_id} (opcional)",language:"Idioma",language_auto:"Idioma de Home Assistant",compact:"Compacta (sin métricas ni barra)",image:"URL de imagen en lugar del dibujo (opcional)",yaml_only:"Las métricas, acciones, notify_action, mode, case y hold_action se editan en modo YAML.",loading:"Cargando el editor… Si no aparece, usa el modo YAML."},stock:{screen_time_title:"Tiempo de pantalla",used:"Usado hoy",remaining:"Restante",limit:"Límite diario",power:"Consumo del enchufe",last_sync:"Última sincronización",games_today:"Jugado hoy",not_playing:"Sin jugar",last_game:"Último",in_use:"En uso",playing_as:"Jugando"}}};function de(t,e){let i=t;for(const t of e){if(!i||"object"!=typeof i||!(t in i))return;i=i[t]}return"string"==typeof i?i:void 0}function he(t,e="en"){const i=t.split("."),o=le[e]??le[e.split("-")[0]],r=o?de(o,i):void 0;if(void 0!==r)return r;const a=de(le.en,i);return void 0!==a?a:t}const pe=["left","right","body","buttons"],ue=["entity","name","theme","power_switch","catalog_entity","catalog_script","game_icon_url","language","compact","image"],ge=["en","es","pt-BR"];const fe=t=>null==t||""===t||!1===t;let _e=class extends dt{constructor(){super(...arguments),this._formReady=!!customElements.get("ha-form")}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),this._formReady||this._loadForm()}async _loadForm(){try{const t=window,e=await(t.loadCardHelpers?.());if(e){const t=e.createCardElement({type:"entities",entities:[]});await(t.constructor.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-form"),new Promise(t=>setTimeout(t,3e3))])}catch{}this._formReady=!!customElements.get("ha-form")}get _lang(){return this._config?.language||this.hass?.locale?.language||"en"}_formData(){const t=this._config??{};return{...t,theme:t.theme??Bt,language:t.language??"",colors:t.colors??{},entities:t.entities??{}}}_emit(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}handleFormValue(t){this._config&&this._emit(function(t,e){const i={...t};for(const t of ue){if(!(t in e))continue;const o=e[t];fe(o)?delete i[t]:i[t]="string"==typeof o?o.trim():o}if("colors"in e){const t=Object.fromEntries(Object.entries(e.colors??{}).filter(([t,e])=>pe.includes(t)&&Gt(e)));Object.keys(t).length?i.colors=t:delete i.colors}if("entities"in e){const t=Object.fromEntries(Object.entries(e.entities??{}).filter(([t,e])=>t in yt&&"string"==typeof e&&e.length>0));Object.keys(t).length?i.entities=t:delete i.entities}return i}(this._config,t))}render(){if(!this._config)return J;const t=this._lang;return this._formReady?V`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${function(t){const e=e=>he(`editor.${e}`,t);return[{name:"entity",selector:{text:{}}},{name:"name",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:Object.keys(It).map(t=>({value:t,label:Ht[t]??t}))}}},{type:"expandable",name:"colors",title:e("colors"),schema:pe.map(t=>({name:t,selector:{text:{type:"color"}}}))},{name:"power_switch",selector:{entity:{domain:["switch","input_boolean","light"]}}},{name:"game_icon_url",selector:{text:{}}},{type:"expandable",name:"",title:e("catalog"),flatten:!0,schema:[{name:"catalog_entity",selector:{entity:{domain:"sensor"}}},{name:"catalog_script",selector:{entity:{domain:"script"}}}]},{type:"expandable",name:"entities",title:e("entities"),schema:Object.keys(yt).map(t=>({name:t,selector:{entity:{}}}))},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"",label:e("language_auto")},...ge.map(t=>({value:t,label:t}))]}}},{name:"compact",selector:{boolean:{}}},{name:"image",selector:{text:{}}}]}(t)}
        .computeLabel=${e=>function(t,e){return t in yt?(i=t).charAt(0).toUpperCase()+i.slice(1).replace(/_/g," "):pe.includes(t)?he(`editor.colors_${t}`,e):he(`editor.${t}`,e);var i}(e.name,t)}
        @value-changed=${t=>this.handleFormValue(t.detail.value)}
      ></ha-form>
      ${this._config.colors?V`<button class="reset" @click=${()=>this.handleFormValue({colors:{}})}>${he("editor.reset_colors",t)}</button>`:J}
      <div class="note">${he("editor.yaml_only",t)}</div>
    `:V`<div class="note">${he("editor.loading",t)}</div>`}};_e.styles=n`
    .note { color: var(--secondary-text-color, #666); font-size: 12px; margin-top: 12px; }
    .reset { margin-top: 8px; background: none; border: 1px solid var(--divider-color, #ccc);
      border-radius: 16px; padding: 4px 12px; color: var(--primary-text-color); cursor: pointer; font: inherit; }
  `,e([ft({attribute:!1})],_e.prototype,"hass",void 0),e([_t()],_e.prototype,"_config",void 0),e([_t()],_e.prototype,"_formReady",void 0),_e=e([pt($t)],_e);const me=["is_charging","game_running","telemetry_online","in_use"];function $e(t){const e=t.entities??{},i=t.entity,o={};return Object.keys(yt).forEach(t=>{const r=e[t];if(r)o[t]=r;else if(i){const e=function(t){return"screen_time_limit"===t?"number":me.includes(t)?"binary_sensor":"sensor"}(t);o[t]=`${e}.${i}_${yt[t]}`}else o[t]=""}),o}const ye=new Set(["unavailable","unknown","none",""]);function ve(t,e){if(void 0===t||ye.has(t))return"—";if(void 0!==e.multiply||void 0!==e.precision||void 0!==e.max){const i=Number(t);if(!Number.isFinite(i))return"—";const o=void 0!==e.multiply?i*e.multiply:i,r=void 0!==e.max?Math.min(o,e.max):o;return xe(void 0!==e.precision?r.toFixed(e.precision):String(r),e)}return xe(t,e)}function xe(t,e){return e.suffix?`${t}${e.suffix}`:e.unit?`${t} ${e.unit}`:t}const be=/^[0-9A-F]{16}$/,we=new Set(["","unknown","unavailable","none","0"]);function ke(t){const e=(t??"").trim().toUpperCase();return be.test(e)?e:""}var Se;console.info("%c NINTENDO-SWITCH-CARD %c v0.3.2 ","color: white; background: #E60012; font-weight: 700;","color: white; background: #0AB9E6; font-weight: 700;");const Ce=window;return Ce.customCards=Ce.customCards||[],Ce.customCards.push({type:mt,name:"Nintendo Switch Card",description:"Nintendo Switch and Switch 2: homebrew MQTT telemetry or stock firmware (Nintendo parental controls)",preview:!1}),t.NintendoSwitchCard=Se=class extends dt{constructor(){super(...arguments),this._showList=!1,this._missingIcons=new Map,this._pressFired=!1,this._heroDown=()=>{this._heroCancel(),this._config?.hold_action&&(this._heroTimer=setTimeout(()=>{this._heroTimer=void 0,this._runAction(this._config.hold_action)},Se.LONG_PRESS_MS))},this._heroCancel=()=>{void 0!==this._heroTimer&&clearTimeout(this._heroTimer),this._heroTimer=void 0},this._heroContext=t=>{this._config?.hold_action&&(t.preventDefault(),this._heroCancel(),this._runAction(this._config.hold_action))}}setConfig(t){if(!t)throw new Error("invalid_config: config is empty");const e="string"==typeof t.entity&&t.entity.length>0,i=t.entities??{},o=!!i.battery_level&&!!i.is_charging;if(void 0!==t.mode&&!["telemetry","stock","auto"].includes(t.mode))throw new Error("invalid_config: mode must be `telemetry`, `stock` or `auto`");if("auto"===t.mode){const e=t.firmware_entity;if("string"!=typeof e||!/^[a-z_]+\.[a-z0-9_]+$/.test(e))throw new Error("invalid_config: mode `auto` needs `firmware_entity` (state `stock` or `cfw`)")}if(Se.validateCase(t.case),Se.validateAction(t.hold_action),!(void 0===t.charging_threshold||"number"==typeof t.charging_threshold&&t.charging_threshold>=0))throw new Error("invalid_config: charging_threshold must be a number of watts (0 or more)");if(void 0!==t.time_format&&"12"!==t.time_format&&"24"!==t.time_format)throw new Error('invalid_config: time_format must be "12" or "24"');if(void 0!==t.stock_entities){const e=t.stock_entities;if("object"!=typeof e||null===e||Object.values(e).some(t=>"string"!=typeof t))throw new Error("invalid_config: stock_entities must be a mapping of entity keys to entity ids")}const r={...i,...t.stock_entities??{}},a=("auto"===t.mode||Se.isStock(t))&&(!!r.screen_time_used||!!r.current_game);if(!e&&!o&&!a)throw new Error("missing required entity: provide `entity:` prefix, `entities.battery_level` + `entities.is_charging`, or (stock firmware) `entities.screen_time_used`");if(t.stats&&t.stats.length>4)throw new Error("invalid_config: stats can have at most 4 items");if(void 0!==t.power_switch){const e=t.power_switch;if("string"!=typeof e||!/^[a-z_]+\.[a-z0-9_]+$/.test(e))throw new Error("invalid_config: power_switch must be an entity id such as `switch.charger`")}for(const e of["catalog_entity","catalog_script"]){const i=t[e];if(void 0!==i&&("string"!=typeof i||!/^[a-z_]+\.[a-z0-9_]+$/.test(i)))throw new Error(`invalid_config: ${e} must be an entity id`)}if(t.catalog_script&&!t.catalog_script.startsWith("script."))throw new Error("invalid_config: catalog_script must be a script entity id such as `script.save_game`");if(void 0!==t.theme&&("string"!=typeof t.theme||!(t.theme in It)))throw new Error(`invalid_config: theme must be one of ${Object.keys(It).join(", ")}`);if(void 0!==t.colors){if("object"!=typeof t.colors||null===t.colors)throw new Error("invalid_config: colors must be a mapping of left/right/body/buttons to hex colours");for(const[e,i]of Object.entries(t.colors))if(!["left","right","body","buttons"].includes(e)||!Gt(i))throw new Error(`invalid_config: colors.${e} must be a hex colour such as #ff3c28 (keys: left, right, body, buttons)`)}if(void 0!==t.game_icon_url){const e=t.game_icon_url;if("string"!=typeof e||!e.includes("{title_id}"))throw new Error("invalid_config: game_icon_url must be a path or URL containing {title_id}, e.g. `/local/switch_icons/{title_id}.jpg`")}if(t.image&&"switch-default"!==t.image)try{t.image.startsWith("/local/")||t.image.startsWith("/")||new URL(t.image)}catch{throw new Error("invalid_config: image must be `switch-default`, a `/local/...` path, or an absolute URL")}this._config=t}static validateAction(t){if(void 0===t)return;if(!(!!t&&"object"==typeof t&&("navigate"===t.action&&"string"==typeof t.navigation_path&&t.navigation_path.startsWith("/")||"url"===t.action&&"string"==typeof t.url_path||"more-info"===t.action||"none"===t.action)))throw new Error("invalid_config: hold_action must be navigate (navigation_path: /...), url (url_path), more-info (entity) or none")}static validateCase(t){if(void 0===t)return;const e="string"==typeof t?{preset:t}:t;if(!e||"object"!=typeof e||!(e.preset in xt))throw new Error(`invalid_config: case must be one of ${Object.keys(xt).join(", ")} (or a mapping with \`preset\`)`);if(void 0!==e.cover&&!["auto","open","closed"].includes(e.cover))throw new Error("invalid_config: case.cover must be `auto`, `open` or `closed`");for(const t of["grips","thumb_grips","button_caps"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`invalid_config: case.${t} must be true or false`);for(const[t,i]of Object.entries(e.colors??{}))if(!["bumper","grip","cover","caps"].includes(t)||!Gt(i))throw new Error(`invalid_config: case.colors.${t} must be a hex colour (keys: bumper, grip, cover, caps)`)}static isStock(t,e){if("auto"===t.mode)return"stock"===(e??"").toLowerCase();if(t.mode)return"stock"===t.mode;const i=t.entities??{};return!i.battery_level&&!!i.screen_time_used}getCardSize(){return 5}static getConfigElement(){return document.createElement("nintendo-switch-card-editor")}static getStubConfig(){return{type:"custom:nintendo-switch-card",entity:"nintendo_switch"}}_stateOf(t){return this.hass&&t?this.hass.states[t]?.state??"unavailable":"unavailable"}_resolveLang(){return this._config?.language??this.hass?.locale.language??"en"}_isAnyEssentialUnavailable(t){return[t.battery_level,t.is_charging].some(t=>!t||!this.hass.states[t]||"unavailable"===this.hass.states[t].state)}_renderHeader(t){const e="on"===this._stateOf(t.is_charging),i=this._resolveLang(),o=he(e?"state.charging":"state.not_charging",i),r=this._stateOf(t.telemetry_heartbeat),a=void 0!==r&&"unavailable"!==r,s="off"===this._stateOf(t.telemetry_online),n=he("stat.telemetry",i);return V`
      <div class="header">
        <div class="header-item charge">
          <ha-icon icon="${e?"mdi:power-plug":"mdi:power-plug-off"}"></ha-icon>
          <span>${o}</span>
        </div>
        ${a?V`<div class="header-item telemetry ${s?"offline":""}"
              title="${n}" aria-label="${n}: ${r}">
              <ha-icon icon="mdi:heart-pulse"></ha-icon>
              <span class="telemetry-value">${ve(r,{precision:0})}</span>
            </div>`:V`<div class="header-item"></div>`}
        <div class="header-item power-slot">${this._renderPower(i)}</div>
      </div>
    `}_gameIconUrl(t,e){const i=this._config?.game_icon_url;if(!i||e||"on"!==this._stateOf(t.game_running))return;const{titleId:o}=this._gameInfo(t);if(!o)return;const r=i.split("{title_id}").join(o),a=this._missingIcons.get(r);return a?a.count>1&&Date.now()-a.at<Se.ICON_RETRY_MS?void 0:`${r}${r.includes("?")?"&":"?"}retry=${a.at}`:r}_iconFailed(t){const e=t.replace(/[?&]retry=\d+$/,""),i=(this._missingIcons.get(e)?.count??0)+1;this._missingIcons=new Map(this._missingIcons).set(e,{at:Date.now(),count:i})}_renderHero(t,e){const i=this._config.image,o=i&&"switch-default"!==i,r=o?void 0:this._gameIconUrl(t,e),a=r?{href:r,onError:()=>this._iconFailed(r)}:void 0;return V`
      <div class="hero ${e?"unavailable":""} ${this._config.hold_action?"holdable":""}"
        @pointerdown=${this._heroDown} @pointerup=${this._heroCancel} @pointerleave=${this._heroCancel}
        @pointercancel=${this._heroCancel} @contextmenu=${this._heroContext}>
        ${o?V`<img src=${i} alt="Nintendo Switch" />`:this._handheld(a,t,!1)}
      </div>
    `}_handheld(t,e,i){const o=function(t){if(!t)return;const e="string"==typeof t?{preset:t}:t,i=xt[e.preset];return i?{colors:{...i,...e.colors??{}},cover:e.cover??"auto",grips:e.grips??!0,thumb_grips:e.thumb_grips??!1,button_caps:e.button_caps??!1}:void 0}(this._config.case);let r=!1;if(o)if("closed"===o.cover)r=!0;else if("auto"===o.cover){const t="on"===this._stateOf(e.game_running);r=i?!t&&!!e.in_use&&"off"===this._stateOf(e.in_use):!t&&!!e.telemetry_online&&"off"===this._stateOf(e.telemetry_online)}return ce(function(t,e){const i={...It[t??Bt]??It[Bt]};return e?.left&&(i.left=e.left),e?.right&&(i.right=e.right),e?.body&&(i.body=e.body,"lite"===i.model&&(i.left=e.body,i.right=e.body)),e?.buttons&&(i.buttons=e.buttons,i.buttons_left=void 0,i.buttons_right=void 0),i}(this._config.theme,this._config.colors),t,o,r)}_renderName(){const t=this._config?.name??"Nintendo Switch";return V`<div class="name">${t}</div>`}_catalog(){const t=this._config?.catalog_entity;return t&&this.hass?function(t){if(!t||"object"!=typeof t||Array.isArray(t))return{};const e={};for(const[i,o]of Object.entries(t)){const t=ke(i);t&&("string"==typeof o||"number"==typeof o)&&String(o).trim()&&(e[t]=String(o).trim())}return e}(this.hass.states[t]?.attributes?.games):{}}_catalogEditable(){const t=this._config;return!!(t?.catalog_entity&&t.catalog_script&&this.hass?.states[t.catalog_script])}_gameInfo(t){return function(t,e,i){const o=ke(t),r=(e??"").trim();if(!o){const t=!we.has(r.toLowerCase())&&!be.test(r.toUpperCase());return{titleId:"",name:t?r:"",source:t?"console":"none"}}const a=i[o];return a?{titleId:o,name:a,catalogName:a,source:"catalog"}:we.has(r.toLowerCase())||be.test(r.toUpperCase())?{titleId:o,name:o,source:"unidentified"}:{titleId:o,name:r,source:"console"}}(this._stateOf(t.current_game_id),this._stateOf(t.current_game),this._catalog())}_openEditor(t,e){this._editing={titleId:t,name:e},this._status=void 0}_runAction(t){if("navigate"===t.action&&t.navigation_path)window.history.pushState(null,"",t.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if("url"===t.action&&t.url_path)window.open(t.url_path,"_blank","noopener");else if("more-info"===t.action){const e=t.entity??this._config?.power_switch;e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}}_startPress(t){this._cancelPress(),this._pressFired=!1,this._pressTimer=setTimeout(()=>{this._pressFired=!0,this._openEditor(t.titleId,"unidentified"===t.source?"":t.name)},Se.LONG_PRESS_MS)}_cancelPress(){void 0!==this._pressTimer&&clearTimeout(this._pressTimer),this._pressTimer=void 0}disconnectedCallback(){this._cancelPress(),this._heroCancel(),super.disconnectedCallback()}async _saveEntry(t,e){const i=this._config?.catalog_script;if(this.hass&&i)try{await this.hass.callService("script",i.split(".")[1],{title_id:t,name:e.trim()}),this._status="saved",this._editing=void 0}catch{this._status="error"}}_renderStateLine(t,e){const i=this._gameInfo(t),o=this._resolveLang(),r=function(t){if(t.anyUnavailable)return{text:he("state.unavailable",t.lang),color:"error"};const e="on"===t.isCharging,i="on"===t.gameRunning,o=t.currentGame&&"Unknown"!==t.currentGame?t.currentGame:he("state.running",t.lang);return i&&"off"===t.telemetryOnline?{text:`${he("state.activity_unconfirmed",t.lang)} · ${he("state.last_session",t.lang)}: ${o}`,color:"muted"}:e&&i?{text:`⚡ ${he("state.charging",t.lang)} · ▶ ${o}`,color:"charging"}:e?{text:`⚡ ${he("state.charging",t.lang)} · ${he("state.awake",t.lang)}`,color:"charging"}:i?{text:`▶ ${o}`,color:"default"}:{text:he("state.awake",t.lang),color:"default"}}({isCharging:this._stateOf(t.is_charging),gameRunning:this._stateOf(t.game_running),currentGame:i.name||"Unknown",chargerType:this._stateOf(t.charger_type),telemetryOnline:this._config?.entities?.telemetry_online?this._stateOf(t.telemetry_online):"unknown",anyUnavailable:e,lang:this._resolveLang()});if(!(this._catalogEditable()&&!!i.titleId&&!e))return V`<div class="state ${r.color}" aria-live="polite">${r.text}</div>`;const a="unidentified"===i.source&&"on"===this._stateOf(t.game_running),s=()=>this._openEditor(i.titleId,"unidentified"===i.source?"":i.name);return V`
      <div
        class="state editable ${r.color}"
        aria-live="polite"
        role="button"
        tabindex="0"
        title=${he("catalog.edit_hint",o)}
        @pointerdown=${()=>this._startPress(i)}
        @pointerup=${()=>this._cancelPress()}
        @pointerleave=${()=>this._cancelPress()}
        @pointercancel=${()=>this._cancelPress()}
        @contextmenu=${t=>{t.preventDefault(),this._cancelPress(),s()}}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),s())}}
      >${r.text}</div>
      ${a?V`<div class="catalog-hint">${he("catalog.hint",o)}</div>`:J}
      ${"saved"!==this._status||this._editing?J:V`<div class="catalog-hint ok">${he("catalog.saved",o)}</div>`}
    `}_renderCatalogEditor(){const t=this._editing;if(!t)return J;const e=this._resolveLang(),i=this._catalog(),o=t.titleId in i,r=Object.entries(i).sort((t,e)=>t[1].localeCompare(e[1]));return V`
      <div class="catalog" role="dialog" aria-label=${he("catalog.title",e)}>
        <div class="catalog-title">${he("catalog.title",e)}</div>
        <div class="catalog-id">${t.titleId}</div>
        <input
          class="catalog-input"
          type="text"
          maxlength="80"
          .value=${t.name}
          placeholder=${he("catalog.placeholder",e)}
          @input=${e=>{this._editing={...t,name:e.target.value}}}
          @keydown=${e=>{"Enter"===e.key&&t.name.trim()&&this._saveEntry(t.titleId,t.name),"Escape"===e.key&&(this._editing=void 0)}}
        />
        ${"error"===this._status?V`<div class="catalog-hint error">${he("catalog.error",e)}</div>`:J}
        <div class="catalog-actions">
          <button class="catalog-save" ?disabled=${!t.name.trim()}
            @click=${()=>this._saveEntry(t.titleId,t.name)}>${he("catalog.save",e)}</button>
          ${o?V`<button class="catalog-delete" @click=${()=>this._saveEntry(t.titleId,"")}>${he("catalog.delete",e)}</button>`:J}
          <button class="catalog-cancel" @click=${()=>{this._editing=void 0,this._showList=!1}}>${he("catalog.cancel",e)}</button>
        </div>
        <button class="catalog-toggle" aria-expanded=${this._showList?"true":"false"}
          @click=${()=>{this._showList=!this._showList}}>
          ${he("catalog.list",e)} (${r.length})
        </button>
        ${this._showList?0===r.length?V`<div class="catalog-hint">${he("catalog.empty",e)}</div>`:V`<ul class="catalog-list">
                ${r.map(([e,i])=>V`
                  <li><button class="catalog-entry ${e===t.titleId?"current":""}"
                    @click=${()=>this._openEditor(e,i)}>
                    <span class="entry-name">${i}</span><span class="entry-id">${e}</span>
                  </button></li>`)}
              </ul>`:J}
      </div>
    `}_defaultStats(t){return[{entity:t.battery_level,unit:"%",precision:0,subtitle:"stat.charge",icon:"mdi:battery"},{entity:t.battery_health,unit:"%",precision:0,max:100,subtitle:"stat.health",icon:"mdi:battery-heart-variant"},{entity:t.battery_temperature,unit:"°C",precision:1,subtitle:"stat.temperature",icon:"mdi:thermometer"},{entity:t.battery_voltage,unit:"V",multiply:.001,precision:2,subtitle:"stat.voltage",icon:"mdi:current-dc"}]}_renderStats(t){const e=this._config.stats??this._defaultStats(t),i=this._resolveLang(),o=e.filter(t=>"unavailable"!==this._stateOf(t.entity)),r=this._config.stats_title??(this._config.stats?void 0:he("stat.battery_title",i)),a="on"===this._stateOf(t.is_charging),s=Number(this._stateOf(t.battery_level)),n=!a&&Number.isFinite(s)&&s>0&&s<15;return o.length?V`
      <div class="stats">
        ${r?V`<div class="stats-title">${r}</div>`:J}
        <div class="stats-row" style="--stat-count: ${o.length}">
        ${o.map(e=>{const o=e.entity===t.battery_level,r=ve(this._stateOf(e.entity),{unit:e.unit,multiply:e.multiply,precision:e.precision,suffix:e.suffix,max:e.max}),s=e.subtitle.startsWith("stat.")?he(e.subtitle,i):e.subtitle,c=o&&a?"mdi:battery-charging":e.icon;return V`
            <div class="stat ${o?"charge":""} ${o&&a?"charging-pulse":""} ${o&&n?"battery-low":""}"
              title="${s}" aria-label="${s}: ${r}">
              ${c?V`<ha-icon icon="${c}"></ha-icon>`:V`<span class="stat-label">${s}</span>`}
              <span class="stat-value">${r}</span>
            </div>
          `})}
        </div>
      </div>
    `:V``}_defaultActions(){return[]}_handleAction(t){if(!this.hass)return;const[e,i]=t.service.split(".");e&&i&&this.hass.callService(e,i,t.service_data,t.target)}_togglePower(t){if(!this.hass)return;const e=t.split(".")[0];this.hass.callService(e,"toggle",{entity_id:t})}_renderPower(t){const e=this._config?.power_switch;if(!e)return J;const i=this._stateOf(e),o="on"===i,r="unavailable"===i||"unknown"===i,a=he("action.charger",t),s=r?`${a}: ${he("state.unavailable",t)}`:he(o?"action.charger_off":"action.charger_on",t);return V`
      <button
        class="tool power ${o?"on":"off"}"
        aria-label=${s}
        aria-pressed=${o?"true":"false"}
        title=${s}
        ?disabled=${r}
        @click=${()=>this._togglePower(e)}
      >
        <ha-icon icon=${o?"mdi:power-plug":"mdi:power-plug-off-outline"}></ha-icon>
        <span>${a}</span>
      </button>
    `}_renderToolbar(t){const e=this._resolveLang(),i=this._config?.actions??this._defaultActions(),o=this._stateOf(t.audio_output),r="unavailable"!==o;return 0!==i.length||r?V`
      <div class="toolbar">
        <div class="tool-group">
          ${i.map(t=>{const i=t.name_key?he(t.name_key,e):t.name??t.service,o="action.reboot"===t.name_key?"reboot":"action.shutdown"===t.name_key?"shutdown":"";return V`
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
          ${r?V`<span class="tool" aria-label="Audio ${o}" title="Audio: ${o}">
            <ha-icon icon="mdi:speaker"></ha-icon>
          </span>`:J}
        </div>
      </div>
    `:J}_hasValue(t){return!!t&&!Se.NO_VALUE.includes(this._stateOf(t))}_attr(t,e){return t?this.hass?.states[t]?.attributes?.[e]:void 0}_formatTime(t){const e=new Date(t);if(Number.isNaN(e.getTime()))return"";const i=this._resolveLang(),o=this._config?.time_format??this.hass?.locale?.time_format,r="12"===o||"24"!==o&&void 0,a=e.toLocaleTimeString(i,{hour:"numeric",minute:"2-digit",hour12:r}),s=new Date;return e.toDateString()===s.toDateString()?a:`${e.toLocaleDateString(i,{day:"numeric",month:"short"})} ${a}`}static formatMinutes(t){const e=Math.round(Number(t));if(!Number.isFinite(e))return"—";if(e<60)return`${e} min`;const i=e%60;return i?`${Math.floor(e/60)} h ${String(i).padStart(2,"0")} min`:e/60+" h"}_stockGameName(t){return this._gameInfo(t).name||this._stateOf(t.current_game)}_stockCharging(t){if(t.is_charging&&this._hasValue(t.is_charging))return"on"===this._stateOf(t.is_charging);if(!t.plug_power||!this._hasValue(t.plug_power))return;const e=this._config?.power_switch;if(e&&"off"===this._stateOf(e))return!1;const i=Number(this._stateOf(t.plug_power));return Number.isFinite(i)?i>=(this._config?.charging_threshold??2):void 0}_renderStockHeader(t){const e=this._resolveLang(),i=this._hasValue(t.last_sync)?this._formatTime(this._stateOf(t.last_sync)):"",o=he("stock.last_sync",e),r=this._hasValue(t.active_player)?this._stateOf(t.active_player):"",a=r?this._attr(t.active_player,"entity_picture"):void 0,s=this._stockCharging(t),n=V`<div class="header-item sync" title=${o} aria-label="${o}: ${i||"—"}">
      <ha-icon icon="mdi:cloud-sync-outline"></ha-icon>
      <span>${i||"—"}</span>
    </div>`;return V`
      <div class="header">
        ${void 0===s?n:V`<div class="header-stack">
              <div class="header-item charge ${s?"charging":""}">
                <ha-icon icon="${s?"mdi:power-plug":"mdi:power-plug-off"}"></ha-icon>
                <span>${he(s?"state.charging":"state.not_charging",e)}</span>
              </div>
              ${n}
            </div>`}
        ${r?V`<div class="header-item player" title=${he("stock.playing_as",e)}>
              ${a?V`<img class="avatar" src=${a} alt="" />`:V`<ha-icon icon="mdi:account-outline"></ha-icon>`}
              <span>${r}</span>
            </div>`:V`<div class="header-item"></div>`}
        <div class="header-item power-slot">${this._renderPower(e)}</div>
      </div>
    `}_stockScreen(t){if("on"!==this._stateOf(t.game_running))return;const e=this._gameIconUrl(t,!1);if(e)return{href:e,onError:()=>this._iconFailed(e)};const i=this._attr(t.current_game,"entity_picture")??this._attr(t.current_game,"image_url");return i?{href:i}:void 0}_renderStockState(t,e){const i=this._resolveLang();if(e)return V`<div class="state error" aria-live="polite">${he("state.unavailable",i)}</div>`;if("on"===this._stateOf(t.game_running)&&this._hasValue(t.current_game))return V`<div class="state default" aria-live="polite">▶ ${this._stockGameName(t)}</div>`;if("on"===this._stateOf(t.in_use))return V`<div class="state default" aria-live="polite">${he("stock.in_use",i)}</div>`;const o=this._hasValue(t.last_game)?this._stateOf(t.last_game):"",r=o?`${he("stock.not_playing",i)} · ${he("stock.last_game",i)}: ${o}`:he("stock.not_playing",i);return V`<div class="state muted" aria-live="polite">${r}</div>`}_renderStockStats(t){const e=this._resolveLang(),i=[],o=(t,o,r)=>{this._hasValue(t)&&i.push({icon:o,label:he(r,e),text:Se.formatMinutes(this._stateOf(t))})};if(o(t.screen_time_used,"mdi:timer-sand-complete","stock.used"),o(t.screen_time_remaining,"mdi:timer-sand","stock.remaining"),o(t.screen_time_limit,"mdi:timer-lock-outline","stock.limit"),this._hasValue(t.plug_power)&&i.push({icon:"mdi:flash",label:he("stock.power",e),text:ve(this._stateOf(t.plug_power),{unit:"W",precision:0})}),!i.length)return J;const r=this._config.stats_title??he("stock.screen_time_title",e);return V`
      <div class="stats">
        <div class="stats-title">${r}</div>
        <div class="stats-row" style="--stat-count: ${i.length}">
          ${i.map(t=>V`
            <div class="stat" title=${t.label} aria-label="${t.label}: ${t.text}">
              <ha-icon icon=${t.icon}></ha-icon>
              <span class="stat-value">${t.text}</span>
            </div>`)}
        </div>
      </div>
    `}_renderGamesToday(t){const e=this._attr(t.games_today,"games");if(!Array.isArray(e)||0===e.length)return J;const i=this._resolveLang(),o=e.filter(t=>!!t&&"object"==typeof t).slice(0,8);return V`
      <div class="games-today">
        <div class="stats-title">${he("stock.games_today",i)}</div>
        <div class="games-row">
          ${o.map(t=>{const e=String(t.name??t.application_id??""),i=`${e} · ${Se.formatMinutes(t.minutes)}`,o="string"==typeof t.image_url?t.image_url:"";return V`<div class="game" title=${i} aria-label=${i}>
              ${o?V`<img src=${o} alt="" loading="lazy" />`:V`<span class="game-initial">${e.slice(0,1)}</span>`}
              <span class="game-minutes">${Se.formatMinutes(t.minutes)}</span>
            </div>`})}
        </div>
      </div>
    `}_renderStock(t){const e=!!t.screen_time_used&&"unavailable"===this._stateOf(t.screen_time_used),i=this._config.compact?"compact":"",o=this._config.image,r=o&&"switch-default"!==o;return V`
      <ha-card class="stock ${i}" role="article" aria-label=${this._config.name??"Nintendo Switch"}>
        ${this._renderStockHeader(t)}
        <div class="hero ${e?"unavailable":""} ${this._config.hold_action?"holdable":""}"
        @pointerdown=${this._heroDown} @pointerup=${this._heroCancel} @pointerleave=${this._heroCancel}
        @pointercancel=${this._heroCancel} @contextmenu=${this._heroContext}>
          ${r?V`<img src=${o} alt="Nintendo Switch" />`:this._handheld(this._stockScreen(t),t,!0)}
        </div>
        ${this._renderName()}
        ${this._renderStockState(t,e)}
        ${this._renderStockStats(t)}
        ${this._renderGamesToday(t)}
        ${this._renderToolbar(t)}
      </ha-card>
    `}render(){if(!this._config||!this.hass)return J;const t=$e(this._config),e=this._config.firmware_entity?this._stateOf(this._config.firmware_entity):void 0;if(Se.isStock(this._config,e))return this._renderStock({...t,...this._config.stock_entities??{}});const i=t,o=this._isAnyEssentialUnavailable(i),r=this._config.compact?"compact":"";return V`
      <ha-card class=${r} role="article" aria-label=${this._config.name??"Nintendo Switch"}>
        ${this._renderHeader(i)}
        ${this._renderHero(i,o)}
        ${this._renderName()}
        ${this._renderStateLine(i,o)}
        ${this._renderCatalogEditor()}
        ${this._renderStats(i)}
        ${this._renderToolbar(i)}
      </ha-card>
    `}},t.NintendoSwitchCard.styles=vt,t.NintendoSwitchCard.ICON_RETRY_MS=6e4,t.NintendoSwitchCard.LONG_PRESS_MS=550,t.NintendoSwitchCard.NO_VALUE=["unavailable","unknown","none",""],e([ft({attribute:!1})],t.NintendoSwitchCard.prototype,"hass",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_config",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_editing",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_showList",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_status",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_missingIcons",void 0),t.NintendoSwitchCard=Se=e([pt(mt)],t.NintendoSwitchCard),t}({});
//# sourceMappingURL=nintendo-switch-card.js.map
