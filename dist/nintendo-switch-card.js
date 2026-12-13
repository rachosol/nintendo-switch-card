var NintendoSwitchCard=function(t){"use strict";function e(t,e,i,o){var a,r=arguments.length,s=r<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,o);else for(var n=t.length-1;n>=0;n--)(a=t[n])&&(s=(r<3?a(s):r>3?a(e,i,s):a(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,o=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),r=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&r.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new s(i,t,a)},l=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,a))(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:g}=Object,f=globalThis,_=f.trustedTypes,m=_?_.emptyScript:"",y=f.reactiveElementPolyfillSupport,$=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&d(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:a}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const r=o?.call(this);a?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=g(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(o)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of e){const e=document.createElement("style"),a=i.litNonce;void 0!==a&&e.setAttribute("nonce",a),e.textContent=o.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(o):this.setAttribute(o,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=o;const r=a.fromAttribute(e,t.type);this[o]=r??this._$Ej?.get(o)??r,this._$Em=null}}requestUpdate(t,e,i,o=!1,a){if(void 0!==t){const r=this.constructor;if(!1===o&&(a=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??b)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:a},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==a||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[$("elementProperties")]=new Map,x[$("finalized")]=new Map,y?.({ReactiveElement:x}),(f.reactiveElementVersions??=[]).push("2.1.2");const S=globalThis,A=t=>t,E=S.trustedTypes,C=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,O="?"+L,P=`<${O}>`,M=document,N=()=>M.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,j=Array.isArray,T="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,z=/>/g,H=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),B=/'/g,D=/"/g,G=/^(?:script|style|textarea|title)$/i,Q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),F=Q(1),V=Q(2),q=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),Y=new WeakMap,J=M.createTreeWalker(M,129);function Z(t,e){if(!j(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,o=[];let a,r=2===e?"<svg>":3===e?"<math>":"",s=U;for(let e=0;e<i;e++){const i=t[e];let n,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===U?"!--"===l[1]?s=I:void 0!==l[1]?s=z:void 0!==l[2]?(G.test(l[2])&&(a=RegExp("</"+l[2],"g")),s=H):void 0!==l[3]&&(s=H):s===H?">"===l[0]?(s=a??U,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,n=l[1],s=void 0===l[3]?H:'"'===l[3]?D:B):s===D||s===B?s=H:s===I||s===z?s=U:(s=H,a=void 0);const h=s===H&&t[e+1].startsWith("/>")?" ":"";r+=s===U?i+P:c>=0?(o.push(n),i.slice(0,c)+k+i.slice(c)+L+h):i+L+(-2===c?e:h)}return[Z(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class K{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let a=0,r=0;const s=t.length-1,n=this.parts,[l,c]=X(t,e);if(this.el=K.createElement(l,i),J.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=J.nextNode())&&n.length<s;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(k)){const e=c[r++],i=o.getAttribute(t).split(L),s=/([.?@])?(.*)/.exec(e);n.push({type:1,index:a,name:s[2],strings:i,ctor:"."===s[1]?at:"?"===s[1]?rt:"@"===s[1]?st:ot}),o.removeAttribute(t)}else t.startsWith(L)&&(n.push({type:6,index:a}),o.removeAttribute(t));if(G.test(o.tagName)){const t=o.textContent.split(L),e=t.length-1;if(e>0){o.textContent=E?E.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],N()),J.nextNode(),n.push({type:2,index:++a});o.append(t[e],N())}}}else if(8===o.nodeType)if(o.data===O)n.push({type:2,index:a});else{let t=-1;for(;-1!==(t=o.data.indexOf(L,t+1));)n.push({type:7,index:a}),t+=L.length-1}a++}}static createElement(t,e){const i=M.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,o){if(e===q)return e;let a=void 0!==o?i._$Co?.[o]:i._$Cl;const r=R(e)?void 0:e._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(t),a._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=a:i._$Cl=a),void 0!==a&&(e=tt(t,a._$AS(t,e.values),a,o)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??M).importNode(e,!0);J.currentNode=o;let a=J.nextNode(),r=0,s=0,n=i[0];for(;void 0!==n;){if(r===n.index){let e;2===n.type?e=new it(a,a.nextSibling,this,t):1===n.type?e=new n.ctor(a,n.name,n.strings,this,t):6===n.type&&(e=new nt(a,this,t)),this._$AV.push(e),n=i[++s]}r!==n?.index&&(a=J.nextNode(),r++)}return J.currentNode=M,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),R(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>j(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new et(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Y.get(t.strings);return void 0===e&&Y.set(t.strings,e=new K(t)),e}k(t){j(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const a of t)o===e.length?e.push(i=new it(this.O(N()),this.O(N()),this,this.options)):i=e[o],i._$AI(a),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}let ot=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,a){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(t,e=this,i,o){const a=this.strings;let r=!1;if(void 0===a)t=tt(this,t,e,0),r=!R(t)||t!==this._$AH&&t!==q,r&&(this._$AH=t);else{const o=t;let s,n;for(t=a[0],s=0;s<a.length-1;s++)n=tt(this,o[i+s],e,s),n===q&&(n=this._$AH[s]),r||=!R(n)||n!==this._$AH[s],n===W?t=W:t!==W&&(t+=(n??"")+a[s+1]),this._$AH[s]=n}r&&!o&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}};class at extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class rt extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends ot{constructor(t,e,i,o,a){super(t,e,i,o,a),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??W)===q)return;const i=this._$AH,o=t===W&&i!==W||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==W&&(i===W||o);o&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const lt=S.litHtmlPolyfillSupport;lt?.(K,it),(S.litHtmlVersions??=[]).push("3.3.2");const ct=globalThis;class dt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const o=i?.renderBefore??e;let a=o._$litPart$;if(void 0===a){const t=i?.renderBefore??null;o._$litPart$=a=new it(e.insertBefore(N(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}dt._$litElement$=!0,dt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:dt});const ht=ct.litElementPolyfillSupport;ht?.({LitElement:dt}),(ct.litElementVersions??=[]).push("4.2.2");const pt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},gt=(t=ut,e,i)=>{const{kind:o,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===o&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===o){const{name:o}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(o,a,t,!0,i)},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===o){const{name:o}=i;return function(i){const a=this[o];e.call(this,i),this.requestUpdate(o,a,t,!0,i)}}throw Error("Unsupported decorator location: "+o)};function ft(t){return(e,i)=>"object"==typeof i?gt(t,e,i):((t,e,i)=>{const o=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function _t(t){return ft({...t,state:!0,attribute:!1})}const mt="nintendo-switch-card",yt=`${mt}-editor`,$t={battery_level:"battery_level",battery_health:"battery_health",battery_temperature:"battery_temperature",battery_voltage:"battery_voltage",is_charging:"is_charging",charger_type:"charger_type",screen_brightness:"screen_brightness",screen:"screen",volume:"volume",audio_output:"audio_output_target",game_running:"game_running",current_game:"current_game",current_game_id:"current_game_id",player_count:"player_count",telemetry_heartbeat:"telemetry_heartbeat",telemetry_online:"telemetry_online"},vt=n`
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
`,bt="#1c1c1c",wt="#0ab9e6",xt="#ff3c28",St="#ff3278",At="#b400e6",Et="#828282",Ct="#e10f00",kt="#ffffff",Lt=(t,e,i={})=>({model:"standard",left:t,right:e,body:bt,buttons:"#2a2a2a",...i}),Ot=(t,e,i={})=>({model:"oled",left:t,right:e,body:bt,buttons:"#2a2a2a",...i}),Pt=(t,e,i={})=>({model:"lite",left:t,right:t,body:t,buttons:e,...i}),Mt={standard_gray:Lt(Et,Et),standard_neon:Lt(wt,xt),standard_mario_red:Lt(Ct,Ct),standard_splatoon_2:Lt("#1edc00",St),standard_neon_blue_yellow:Lt(wt,"#e6ff00"),standard_neon_purple_orange:Lt(At,"#faa005"),standard_monster_hunter_xx:Lt(Et,Et),standard_pokemon_lets_go:Lt("#c88c32","#ffdc6e"),standard_smash_ultimate:Lt(Et,Et,{decorations:["cross_lines"]}),standard_diablo_iii:Lt(Et,Et),standard_dragon_quest_xi_s:Lt("#1b4eb8","#1b4eb8",{decorations:["slimes"]}),standard_tsum_tsum:Lt(At,St,{decorations:["mickey_home"]}),standard_animal_crossing:Lt("#82e6a0","#82d2f0"),standard_fortnite_wildcat:Lt("#f5d200","#1e64dc",{decorations:["circle_home"]}),standard_fortnite_fleet_force:Lt("#1e64dc","#f5d200"),standard_mario_red_blue:Lt(Ct,Ct,{body:"#b4141e"}),standard_monster_hunter_rise:Lt(Et,Et,{decorations:["gold_engraving"]}),oled_white:Ot(kt,kt),oled_neon:Ot(wt,xt),oled_splatoon_3:Ot(["#2850ff","#8c3cdc"],["#e6ff00","#3cdc50"]),oled_pokemon_scarlet_violet:Ot("#e8442a","#7a3cc0",{decorations:["pokemon_emblems"]}),oled_zelda_totk:Ot("#c8a85a","#c8a85a",{decorations:["zelda"]}),oled_mario_red:Ot(Ct,Ct),lite_turquoise:Pt("#3cc8c8",kt),lite_yellow:Pt("#f5d200",kt),lite_gray:Pt("#6e6e73","#c8c8cc"),lite_coral:Pt("#ff7d73",kt),lite_blue:Pt("#4650b4",kt),lite_pokemon_sword_shield:Pt("#cfd2d6",kt,{buttons_left:"#00c3e3",buttons_right:"#e6007e"}),lite_pokemon_dialga_palkia:Pt("#4a4c58","#151515"),lite_animal_crossing_isabelle:Pt("#ff7d73",kt,{decorations:["leaf"]}),lite_animal_crossing_timmy_tommy:Pt("#3cc8c8",kt,{decorations:["leaf"]}),lite_zelda_hyrule:Pt("#b8995a","#151515")},Nt="oled_white",Rt={standard_gray:"Switch · Gray",standard_neon:"Switch · Neon Blue / Neon Red",standard_mario_red:"Switch · Super Mario Odyssey (red)",standard_splatoon_2:"Switch · Splatoon 2",standard_neon_blue_yellow:"Switch · Neon Blue / Neon Yellow",standard_neon_purple_orange:"Switch · Neon Purple / Neon Orange",standard_monster_hunter_xx:"Switch · Monster Hunter XX",standard_pokemon_lets_go:"Switch · Pokémon: Let's Go",standard_smash_ultimate:"Switch · Super Smash Bros. Ultimate",standard_diablo_iii:"Switch · Diablo III",standard_dragon_quest_xi_s:"Switch · Dragon Quest XI S",standard_tsum_tsum:"Switch · Disney Tsum Tsum Festival",standard_animal_crossing:"Switch · Animal Crossing: New Horizons",standard_fortnite_wildcat:"Switch · Fortnite Wildcat",standard_fortnite_fleet_force:"Switch · Fortnite Fleet Force",standard_mario_red_blue:"Switch · Mario Red & Blue",standard_monster_hunter_rise:"Switch · Monster Hunter Rise",oled_white:"OLED · White",oled_neon:"OLED · Neon Blue / Neon Red",oled_splatoon_3:"OLED · Splatoon 3",oled_pokemon_scarlet_violet:"OLED · Pokémon Scarlet & Violet",oled_zelda_totk:"OLED · Zelda: Tears of the Kingdom",oled_mario_red:"OLED · Mario Red",lite_turquoise:"Lite · Turquoise",lite_yellow:"Lite · Yellow",lite_gray:"Lite · Gray",lite_coral:"Lite · Coral",lite_blue:"Lite · Blue",lite_pokemon_sword_shield:"Lite · Pokémon Sword & Shield",lite_pokemon_dialga_palkia:"Lite · Pokémon Dialga & Palkia",lite_animal_crossing_isabelle:"Lite · Animal Crossing (Isabelle)",lite_animal_crossing_timmy_tommy:"Lite · Animal Crossing (Timmy & Tommy)",lite_zelda_hyrule:"Lite · Zelda: Hyrule Edition"},jt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,Tt=t=>"string"==typeof t&&jt.test(t);function Ut(t){let e=t.slice(1);3===e.length&&(e=e.split("").map(t=>t+t).join(""));const i=parseInt(e,16);return[i>>16&255,i>>8&255,255&i]}function It(t,e){const i=e<0?0:255,o=Math.min(1,Math.abs(e)),a=Ut(t).map(t=>Math.round(t+(i-t)*o));return"#"+a.map(t=>t.toString(16).padStart(2,"0")).join("")}function zt(t){const[e,i,o]=Ut(t).map(t=>t/255);return.2126*e+.7152*i+.0722*o}const Ht=t=>Array.isArray(t)?t[0]:t;function Bt(t,e){const[i,o]=Array.isArray(e)?e:[e,e];return V`<linearGradient id=${t} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${i}/><stop offset="100%" stop-color=${o}/>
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
      <stop offset="0%" stop-color=${It(t.body,.1)}/>
      <stop offset="100%" stop-color=${It(t.body,-.6)}/>
    </linearGradient>
    <radialGradient id="nscStick" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5a5a5a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </radialGradient>
    <radialGradient id="nscBtn" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5e5e5e"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </radialGradient>`}const Gt="0 0 600 264",Qt=255,Ft=259,Vt="M 91 4 L 31 4 Q 1 4 1 34 L 1 229 Q 1 259 31 259 L 91 259 Z",qt=509,Wt="M 509 4 L 509 259 L 569 259 Q 599 259 599 229 L 599 34 Q 599 4 569 4 Z",Yt=46,Jt=554;function Zt(t,e){return V`<g>
    <path d="M ${t-8} ${e+5} Q ${t-8} ${e-3} ${t} ${e-11} Q ${t+8} ${e-3} ${t+8} ${e+5} Q ${t} ${e+8} ${t-8} ${e+5} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="1"/>
    <circle cx=${t-3} cy=${e} r="1.2" fill="#0a1a3a"/><circle cx=${t+3} cy=${e} r="1.2" fill="#0a1a3a"/>
  </g>`}function Xt(t,e){const i=It(Ht(t.left),-.22),o=It(Ht(t.right),-.22),a=zt(Ht(t.left))>.6?"#9aa2a6":It(Ht(t.left),-.55),r=zt(Ht(t.right))>.6?"#5d666b":It(Ht(t.right),-.55),s="oled"===t.model,n=91,l=418,c=n+l/2,d=131.5,h=s?{w:388,h:218}:{w:342,h:192},p=s?6:10,u=(t,e,i)=>V`
    <circle cx=${t} cy=${e} r="9.5" fill="url(#nscBtn)"/>
    <text x=${t} y=${e+3.8} font-size="10" fill="#aaa" text-anchor="middle" font-weight="bold">${i}</text>`;return V`
<svg viewBox=${Gt} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${t.model}>
  <defs>${Dt(t)}</defs>
  <ellipse cx="300" cy=${261} rx="285" ry="4" fill="#000" opacity="0.18"/>
  <!-- Tablet -->
  <rect class="body" x=${n-4} y=${4} width=${l+8} height=${Qt} rx="8" fill="url(#nscBody)"/>
  <rect x=${c-h.w/2-p} y=${d-h.h/2-p} width=${h.w+2*p} height=${h.h+2*p} rx="4" fill="#040404"/>
  <rect x=${c-h.w/2} y=${d-h.h/2} width=${h.w} height=${h.h} rx="2" fill="#0c0c0c"/>
  ${te({x:c-h.w/2,y:d-h.h/2,w:h.w,h:h.h},e)}
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${Vt} fill="url(#nscPaintL)" stroke=${i} stroke-width="1.5"/>
  <path d=${Vt} fill="url(#nscShadeL)"/>
  <rect x=${88} y=${4} width="3" height=${Qt} fill="#000" opacity="0.35"/>
  <circle cx=${Yt} cy="70" r="20" fill="url(#nscStick)"/>
  <circle cx=${Yt} cy="70" r="14" fill="#0a0a0a"/>
  <circle cx=${Yt} cy="133" r="9" fill="url(#nscBtn)"/>
  <circle cx=${Yt} cy="183" r="9" fill="url(#nscBtn)"/>
  <circle cx=${21} cy="158" r="9" fill="url(#nscBtn)"/>
  <circle cx=${71} cy="158" r="9" fill="url(#nscBtn)"/>
  <rect x="64" y="21" width="14" height="4" rx="2" fill=${a}/>
  <rect x="58" y="211" width="15" height="15" rx="2.5" fill="url(#nscBtn)"/>
  <!-- Joy-Con R -->
  <path class="joycon-right" d=${Wt} fill="url(#nscPaintR)" stroke=${o} stroke-width="1.5"/>
  <path d=${Wt} fill="url(#nscShadeR)"/>
  <rect x=${qt} y=${4} width="3" height=${Qt} fill="#000" opacity="0.35"/>
  ${function(t){const e=[];for(const i of t.decorations??[])switch(i){case"cross_lines":e.push(V`<g stroke="#ffffff" stroke-width="3" opacity="0.85" fill="none">
          <line x1="1" y1="112" x2=${91} y2="112"/><line x1=${68} y1=${4} x2=${68} y2=${Ft}/>
          <line x1=${qt} y1="112" x2="599" y2="112"/><line x1=${532} y1=${4} x2=${532} y2=${Ft}/>
        </g>`);break;case"slimes":e.push(V`${Zt(20,112)}${Zt(74,200)}${Zt(22,236)}${Zt(582,122)}${Zt(530,112)}${Zt(578,236)}`);break;case"gold_engraving":e.push(V`<g stroke="#c9a44c" stroke-width="1.6" fill="none" opacity="0.9">
          <path d="M 10 112 Q 46 98 84 114 M 10 196 Q 46 184 84 200 M 18 242 Q 46 230 84 244"/>
          <path d="M 516 112 Q 554 98 592 114 M 516 128 Q 554 116 592 130 M 556 242 Q 574 232 592 240"/>
        </g>`);break;case"zelda":e.push(V`<g fill="none" stroke-width="2">
          <path d="M 8 112 Q 46 98 86 114 Q 46 126 8 112 Z M 10 196 Q 46 184 84 200" stroke="#2f6b4f"/>
          <path d="M 18 242 Q 46 230 84 244" stroke="#f4f1e6"/>
          <path d="M 514 112 Q 554 98 594 114 Q 554 126 514 112 Z M 516 128 Q 554 116 592 130" stroke="#2f6b4f"/>
          <path d="M 556 242 Q 574 232 592 240" stroke="#f4f1e6"/>
        </g>`);break;case"pokemon_emblems":e.push(V`<circle cx=${Yt} cy="236" r="10" fill="#ff8a1f" opacity="0.95"/>
          <circle cx=${Yt} cy="236" r="4" fill="none" stroke="#fff3e0" stroke-width="1.6"/>
          <circle cx=${566} cy="118" r="10" fill="#5a1f8c" opacity="0.95"/>
          <circle cx=${566} cy="118" r="4" fill="none" stroke="#efe3ff" stroke-width="1.6"/>`);break;case"mickey_home":e.push(V`<circle cx=${529} cy="211" r="4.5" fill="#0a0a0a"/><circle cx=${543} cy="211" r="4.5" fill="#0a0a0a"/>`);break;case"circle_home":e.push(V`<circle cx=${536} cy="218" r="11.5" fill="none" stroke="#f5d200" stroke-width="2"/>`)}return e}(t)}
  ${u(Jt,45,"X")}${u(579,70,"A")}${u(529,70,"Y")}${u(Jt,95,"B")}
  <circle cx=${Jt} cy="158" r="20" fill="url(#nscStick)"/>
  <circle cx=${Jt} cy="158" r="14" fill="#0a0a0a"/>
  <g stroke=${r} stroke-width="3.5" stroke-linecap="round">
    <line x1=${522} y1="23" x2=${536} y2="23"/>
    <line x1=${529} y1="16" x2=${529} y2="30"/>
  </g>
  <circle cx=${536} cy="218" r="8" fill="#0a0a0a"/>
  <circle cx=${536} cy="218" r="7" fill="none" stroke="#aaa" stroke-width="0.8" opacity="0.4"/>
</svg>`}function Kt(t,e){const i=t.buttons_left??t.buttons,o=t.buttons_right??t.buttons,a=t.buttons,r=It(t.body,-.25),s=(t.decorations??[]).includes("leaf"),n=228,l=(t,e,i)=>V`
    <circle cx=${t} cy=${e} r="9.5" fill=${o} stroke=${It(o,-.25)} stroke-width="1"/>
    <text x=${t} y=${e+3.6} font-size="10" fill=${(t=>zt(t)>.55?It(t,-.55):It(t,.6))(o)} text-anchor="middle" font-weight="bold">${i}</text>`;return V`
<svg viewBox=${Gt} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${Dt(t)}</defs>
  <ellipse cx="300" cy=${247} rx="250" ry="4" fill="#000" opacity="0.18"/>
  <rect class="body" x=${40} y=${16} width=${520} height=${n} rx="52" fill=${t.body} stroke=${r} stroke-width="1.5"/>
  <rect x=${40} y=${16} width=${520} height=${n} rx="52" fill="url(#nscShadeV)"/>
  <rect x="130" y=${28} width="340" height="204" rx="10" fill="#060606"/>
  <rect x=${147.5} y=${44.5} width="305" height="171" rx="2" fill="#0c0c0c"/>
  ${te({x:147.5,y:44.5,w:305,h:171},e)}
  <!-- Left controls -->
  <rect x="104" y="30" width="14" height="4" rx="2" fill=${It(a,-.3)}/>
  <circle cx="85" cy="72" r="21" fill=${It(i,-.2)}/>
  <circle cx="85" cy="72" r="15" fill=${i}/>
  <path d="M 79 132 h 12 v 16 h 16 v 12 h -16 v 16 h -12 v -16 h -16 v -12 h 16 Z"
    fill=${i} stroke=${It(i,-.25)} stroke-width="1"/>
  <rect x="96" y="200" width="13" height="13" rx="2.5" fill=${It(a,-.3)}/>
  <!-- Right controls -->
  <g stroke=${It(a,-.3)} stroke-width="3.5" stroke-linecap="round">
    <line x1="482" y1="32" x2="496" y2="32"/><line x1="489" y1="25" x2="489" y2="39"/>
  </g>
  ${l(515,56,"X")}${l(537,78,"A")}${l(493,78,"Y")}${l(515,100,"B")}
  <circle cx="500" cy="160" r="21" fill=${It(o,-.2)}/>
  <circle cx="500" cy="160" r="15" fill=${o}/>
  <circle cx="490" cy="210" r="7.5" fill=${It(a,-.3)}/>
  ${s?V`<path class="leaf" d="M 512 228 Q 512 202 540 194 Q 543 222 512 228 Z" fill="#ffffff" opacity="0.95"/>`:V``}
</svg>`}function te(t,e){if(!e)return V``;const i=Math.round(.8*t.h),o=t.x+(t.w-i)/2,a=t.y+(t.h-i)/2,r=()=>e.onError?.();return V`
  <defs>
    <clipPath id="nscScreenClip"><rect x=${t.x} y=${t.y} width=${t.w} height=${t.h} rx="2"/></clipPath>
    <clipPath id="nscIconClip"><rect x=${o} y=${a} width=${i} height=${i} rx=${.06*i}/></clipPath>
    <filter id="nscScreenBlur" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <g class="screen-game" clip-path="url(#nscScreenClip)">
    <image href=${e.href} x=${t.x-20} y=${t.y-20} width=${t.w+40} height=${t.h+40}
      preserveAspectRatio="xMidYMid slice" filter="url(#nscScreenBlur)" opacity="0.45" @error=${r}/>
    <image class="game-icon" href=${e.href} x=${o} y=${a} width=${i} height=${i}
      preserveAspectRatio="xMidYMid meet" clip-path="url(#nscIconClip)" @error=${r}/>
  </g>`}function ee(t=Mt[Nt],e){return"lite"===t.model?Kt(t,e):Xt(t,e)}ee();const ie={en:{state:{standby:"Standby",home:"Home",awake:"No game running",activity_unconfirmed:"Activity not confirmed",last_session:"Last session",running:"Running",charging:"Charging",not_charging:"Not charging",unavailable:"Unavailable"},stat:{brightness:"Brightness",volume:"Volume",voltage:"Voltage",players:"Players",health:"Health",temperature:"Temperature",telemetry:"Telemetry",charger:"Charger",charge:"Charge",battery_title:"Battery"},action:{reboot:"Reboot",shutdown:"Shutdown",notify:"Notify",notify_prompt:"Message to send to the Switch:",charger:"Charger",charger_on:"Turn charger on",charger_off:"Turn charger off"},error:{no_entity:"Missing required entity configuration",invalid_config:"Invalid configuration"},catalog:{title:"Game name",hint:"Press and hold to name this game",placeholder:"Game name",save:"Save",delete:"Delete",cancel:"Cancel",list:"Catalog",empty:"The catalog is empty",edit_hint:"Press and hold the game to edit its name",saved:"Saved in Home Assistant",error:"Could not save"},editor:{entity:"Entity prefix (e.g. nintendo_switch)",name:"Name",theme:"Console colours",colors:"Custom colours",colors_left:"Left Joy-Con",colors_right:"Right Joy-Con",colors_body:"Console front / Lite shell",colors_buttons:"Lite buttons and sticks",reset_colors:"Reset custom colours",power_switch:"Charger plug (optional)",catalog:"Game catalog",catalog_entity:"Catalog sensor",catalog_script:"Save script",entities:"Entity overrides",game_icon_url:"Game icon URL with {title_id} (optional)",language:"Language",language_auto:"Home Assistant language",compact:"Compact (hide metrics and toolbar)",image:"Image URL instead of the drawing (optional)",yaml_only:"Stats, actions and notify_action are edited in YAML mode.",loading:"Loading the editor… If it does not appear, use YAML mode."}},"pt-BR":{state:{standby:"Em espera",home:"Início",awake:"Nenhum jogo em execução",activity_unconfirmed:"Atividade não confirmada",last_session:"Última sessão",running:"Em execução",charging:"Carregando",not_charging:"Não carregando",unavailable:"Indisponível"},stat:{brightness:"Brilho",volume:"Volume",voltage:"Voltagem",players:"Jogadores",health:"Saúde",temperature:"Temperatura",telemetry:"Telemetria",charger:"Carregador",charge:"Carga",battery_title:"Bateria"},action:{reboot:"Reiniciar",shutdown:"Desligar",notify:"Notificar",notify_prompt:"Mensagem para enviar ao Switch:",charger:"Carregador",charger_on:"Ligar carregador",charger_off:"Desligar carregador"},error:{no_entity:"Configuração de entidade obrigatória ausente",invalid_config:"Configuração inválida"},catalog:{title:"Nome do jogo",hint:"Mantenha pressionado para nomear este jogo",placeholder:"Nome do jogo",save:"Salvar",delete:"Excluir",cancel:"Cancelar",list:"Catálogo",empty:"O catálogo está vazio",edit_hint:"Mantenha o jogo pressionado para editar o nome",saved:"Salvo no Home Assistant",error:"Não foi possível salvar"},editor:{entity:"Prefixo das entidades (ex.: nintendo_switch)",name:"Nome",theme:"Cores do console",colors:"Cores personalizadas",colors_left:"Joy-Con esquerdo",colors_right:"Joy-Con direito",colors_body:"Frente do console / carcaça Lite",colors_buttons:"Botões e alavancas (Lite)",reset_colors:"Remover cores personalizadas",power_switch:"Tomada do carregador (opcional)",catalog:"Catálogo de jogos",catalog_entity:"Sensor do catálogo",catalog_script:"Script para salvar",entities:"Entidades personalizadas",game_icon_url:"URL do ícone do jogo com {title_id} (opcional)",language:"Idioma",language_auto:"Idioma do Home Assistant",compact:"Compacto (sem métricas nem barra)",image:"URL de imagem em vez do desenho (opcional)",yaml_only:"Métricas, ações e notify_action são editadas no modo YAML.",loading:"Carregando o editor… Se não aparecer, use o modo YAML."}},es:{state:{standby:"En reposo",home:"Inicio",awake:"Sin juego en ejecución",activity_unconfirmed:"Actividad no confirmada",last_session:"Última sesión",running:"En ejecución",charging:"Cargando",not_charging:"Sin carga",unavailable:"Desconectada"},stat:{brightness:"Brillo",volume:"Volumen",voltage:"Voltaje",players:"Mandos",health:"Estado",temperature:"Temperatura",telemetry:"Telemetría",charger:"Cargador",charge:"Carga",battery_title:"Batería"},action:{reboot:"Reiniciar",shutdown:"Apagar",notify:"Notificar",notify_prompt:"Mensaje para enviar a la Switch:",charger:"Cargador",charger_on:"Encender cargador",charger_off:"Apagar cargador"},error:{no_entity:"Falta la configuración de entidad requerida",invalid_config:"Configuración no válida"},catalog:{title:"Nombre del juego",hint:"Mantén presionado para nombrar este juego",placeholder:"Nombre del juego",save:"Guardar",delete:"Borrar",cancel:"Cancelar",list:"Catálogo",empty:"El catálogo está vacío",edit_hint:"Mantén presionado el juego para editar su nombre",saved:"Guardado en Home Assistant",error:"No se pudo guardar"},editor:{entity:"Prefijo de entidades (p. ej. nintendo_switch)",name:"Nombre",theme:"Colores de la consola",colors:"Colores propios",colors_left:"Joy-Con izquierdo",colors_right:"Joy-Con derecho",colors_body:"Frente de la consola / carcasa Lite",colors_buttons:"Botones y palancas (Lite)",reset_colors:"Quitar colores propios",power_switch:"Enchufe del cargador (opcional)",catalog:"Catálogo de juegos",catalog_entity:"Sensor del catálogo",catalog_script:"Guion para guardar",entities:"Entidades personalizadas",game_icon_url:"URL del icono del juego con {title_id} (opcional)",language:"Idioma",language_auto:"Idioma de Home Assistant",compact:"Compacta (sin métricas ni barra)",image:"URL de imagen en lugar del dibujo (opcional)",yaml_only:"Las métricas, acciones y notify_action se editan en modo YAML.",loading:"Cargando el editor… Si no aparece, usa el modo YAML."}}};function oe(t,e){let i=t;for(const t of e){if(!i||"object"!=typeof i||!(t in i))return;i=i[t]}return"string"==typeof i?i:void 0}function ae(t,e="en"){const i=t.split("."),o=ie[e]??ie[e.split("-")[0]],a=o?oe(o,i):void 0;if(void 0!==a)return a;const r=oe(ie.en,i);return void 0!==r?r:t}const re=["left","right","body","buttons"],se=["entity","name","theme","power_switch","catalog_entity","catalog_script","game_icon_url","language","compact","image"],ne=["en","es","pt-BR"];const le=t=>null==t||""===t||!1===t;let ce=class extends dt{constructor(){super(...arguments),this._formReady=!!customElements.get("ha-form")}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),this._formReady||this._loadForm()}async _loadForm(){try{const t=window,e=await(t.loadCardHelpers?.());if(e){const t=e.createCardElement({type:"entities",entities:[]});await(t.constructor.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-form"),new Promise(t=>setTimeout(t,3e3))])}catch{}this._formReady=!!customElements.get("ha-form")}get _lang(){return this._config?.language||this.hass?.locale?.language||"en"}_formData(){const t=this._config??{};return{...t,theme:t.theme??Nt,language:t.language??"",colors:t.colors??{},entities:t.entities??{}}}_emit(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}handleFormValue(t){this._config&&this._emit(function(t,e){const i={...t};for(const t of se){if(!(t in e))continue;const o=e[t];le(o)?delete i[t]:i[t]="string"==typeof o?o.trim():o}if("colors"in e){const t=Object.fromEntries(Object.entries(e.colors??{}).filter(([t,e])=>re.includes(t)&&Tt(e)));Object.keys(t).length?i.colors=t:delete i.colors}if("entities"in e){const t=Object.fromEntries(Object.entries(e.entities??{}).filter(([t,e])=>t in $t&&"string"==typeof e&&e.length>0));Object.keys(t).length?i.entities=t:delete i.entities}return i}(this._config,t))}render(){if(!this._config)return W;const t=this._lang;return this._formReady?F`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${function(t){const e=e=>ae(`editor.${e}`,t);return[{name:"entity",selector:{text:{}}},{name:"name",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:Object.keys(Mt).map(t=>({value:t,label:Rt[t]??t}))}}},{type:"expandable",name:"colors",title:e("colors"),schema:re.map(t=>({name:t,selector:{text:{type:"color"}}}))},{name:"power_switch",selector:{entity:{domain:["switch","input_boolean","light"]}}},{name:"game_icon_url",selector:{text:{}}},{type:"expandable",name:"",title:e("catalog"),flatten:!0,schema:[{name:"catalog_entity",selector:{entity:{domain:"sensor"}}},{name:"catalog_script",selector:{entity:{domain:"script"}}}]},{type:"expandable",name:"entities",title:e("entities"),schema:Object.keys($t).map(t=>({name:t,selector:{entity:{}}}))},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"",label:e("language_auto")},...ne.map(t=>({value:t,label:t}))]}}},{name:"compact",selector:{boolean:{}}},{name:"image",selector:{text:{}}}]}(t)}
        .computeLabel=${e=>function(t,e){return t in $t?(i=t).charAt(0).toUpperCase()+i.slice(1).replace(/_/g," "):re.includes(t)?ae(`editor.colors_${t}`,e):ae(`editor.${t}`,e);var i}(e.name,t)}
        @value-changed=${t=>this.handleFormValue(t.detail.value)}
      ></ha-form>
      ${this._config.colors?F`<button class="reset" @click=${()=>this.handleFormValue({colors:{}})}>${ae("editor.reset_colors",t)}</button>`:W}
      <div class="note">${ae("editor.yaml_only",t)}</div>
    `:F`<div class="note">${ae("editor.loading",t)}</div>`}};ce.styles=n`
    .note { color: var(--secondary-text-color, #666); font-size: 12px; margin-top: 12px; }
    .reset { margin-top: 8px; background: none; border: 1px solid var(--divider-color, #ccc);
      border-radius: 16px; padding: 4px 12px; color: var(--primary-text-color); cursor: pointer; font: inherit; }
  `,e([ft({attribute:!1})],ce.prototype,"hass",void 0),e([_t()],ce.prototype,"_config",void 0),e([_t()],ce.prototype,"_formReady",void 0),ce=e([pt(yt)],ce);const de=["is_charging","game_running","telemetry_online"];function he(t){const e=t.entities??{},i=t.entity,o={};return Object.keys($t).forEach(t=>{const a=e[t];if(a)o[t]=a;else if(i){const e=function(t){return de.includes(t)?"binary_sensor":"sensor"}(t);o[t]=`${e}.${i}_${$t[t]}`}else o[t]=""}),o}const pe=new Set(["unavailable","unknown","none",""]);function ue(t,e){if(void 0===t||pe.has(t))return"—";if(void 0!==e.multiply||void 0!==e.precision||void 0!==e.max){const i=Number(t);if(!Number.isFinite(i))return"—";const o=void 0!==e.multiply?i*e.multiply:i,a=void 0!==e.max?Math.min(o,e.max):o;return ge(void 0!==e.precision?a.toFixed(e.precision):String(a),e)}return ge(t,e)}function ge(t,e){return e.suffix?`${t}${e.suffix}`:e.unit?`${t} ${e.unit}`:t}const fe=/^[0-9A-F]{16}$/,_e=new Set(["","unknown","unavailable","none","0"]);function me(t){const e=(t??"").trim().toUpperCase();return fe.test(e)?e:""}var ye;console.info("%c NINTENDO-SWITCH-CARD %c v0.1.19 ","color: white; background: #E60012; font-weight: 700;","color: white; background: #0AB9E6; font-weight: 700;");const $e=window;return $e.customCards=$e.customCards||[],$e.customCards.push({type:mt,name:"Nintendo Switch Card",description:"Card for Nintendo Switch via switch-assistant MQTT integration",preview:!1}),t.NintendoSwitchCard=ye=class extends dt{constructor(){super(...arguments),this._showList=!1,this._missingIcons=new Map,this._pressFired=!1}setConfig(t){if(!t)throw new Error("invalid_config: config is empty");const e="string"==typeof t.entity&&t.entity.length>0,i=t.entities??{},o=!!i.battery_level&&!!i.is_charging;if(!e&&!o)throw new Error("missing required entity: provide `entity:` prefix or `entities.battery_level` + `entities.is_charging`");if(t.stats&&t.stats.length>4)throw new Error("invalid_config: stats can have at most 4 items");if(void 0!==t.power_switch){const e=t.power_switch;if("string"!=typeof e||!/^[a-z_]+\.[a-z0-9_]+$/.test(e))throw new Error("invalid_config: power_switch must be an entity id such as `switch.charger`")}for(const e of["catalog_entity","catalog_script"]){const i=t[e];if(void 0!==i&&("string"!=typeof i||!/^[a-z_]+\.[a-z0-9_]+$/.test(i)))throw new Error(`invalid_config: ${e} must be an entity id`)}if(t.catalog_script&&!t.catalog_script.startsWith("script."))throw new Error("invalid_config: catalog_script must be a script entity id such as `script.save_game`");if(void 0!==t.theme&&("string"!=typeof t.theme||!(t.theme in Mt)))throw new Error(`invalid_config: theme must be one of ${Object.keys(Mt).join(", ")}`);if(void 0!==t.colors){if("object"!=typeof t.colors||null===t.colors)throw new Error("invalid_config: colors must be a mapping of left/right/body/buttons to hex colours");for(const[e,i]of Object.entries(t.colors))if(!["left","right","body","buttons"].includes(e)||!Tt(i))throw new Error(`invalid_config: colors.${e} must be a hex colour such as #ff3c28 (keys: left, right, body, buttons)`)}if(void 0!==t.game_icon_url){const e=t.game_icon_url;if("string"!=typeof e||!e.includes("{title_id}"))throw new Error("invalid_config: game_icon_url must be a path or URL containing {title_id}, e.g. `/local/switch_icons/{title_id}.jpg`")}if(t.image&&"switch-default"!==t.image)try{t.image.startsWith("/local/")||t.image.startsWith("/")||new URL(t.image)}catch{throw new Error("invalid_config: image must be `switch-default`, a `/local/...` path, or an absolute URL")}this._config=t}getCardSize(){return 5}static getConfigElement(){return document.createElement("nintendo-switch-card-editor")}static getStubConfig(){return{type:"custom:nintendo-switch-card",entity:"nintendo_switch"}}_stateOf(t){return this.hass&&t?this.hass.states[t]?.state??"unavailable":"unavailable"}_resolveLang(){return this._config?.language??this.hass?.locale.language??"en"}_isAnyEssentialUnavailable(t){return[t.battery_level,t.is_charging].some(t=>!t||!this.hass.states[t]||"unavailable"===this.hass.states[t].state)}_renderHeader(t){const e="on"===this._stateOf(t.is_charging),i=this._resolveLang(),o=ae(e?"state.charging":"state.not_charging",i),a=this._stateOf(t.telemetry_heartbeat),r=void 0!==a&&"unavailable"!==a,s="off"===this._stateOf(t.telemetry_online),n=ae("stat.telemetry",i);return F`
      <div class="header">
        <div class="header-item charge">
          <ha-icon icon="${e?"mdi:power-plug":"mdi:power-plug-off"}"></ha-icon>
          <span>${o}</span>
        </div>
        ${r?F`<div class="header-item telemetry ${s?"offline":""}"
              title="${n}" aria-label="${n}: ${a}">
              <ha-icon icon="mdi:heart-pulse"></ha-icon>
              <span class="telemetry-value">${ue(a,{precision:0})}</span>
            </div>`:F`<div class="header-item"></div>`}
        <div class="header-item power-slot">${this._renderPower(i)}</div>
      </div>
    `}_gameIconUrl(t,e){const i=this._config?.game_icon_url;if(!i||e||"on"!==this._stateOf(t.game_running))return;const{titleId:o}=this._gameInfo(t);if(!o)return;const a=i.split("{title_id}").join(o),r=this._missingIcons.get(a);return r?r.count>1&&Date.now()-r.at<ye.ICON_RETRY_MS?void 0:`${a}${a.includes("?")?"&":"?"}retry=${r.at}`:a}_iconFailed(t){const e=t.replace(/[?&]retry=\d+$/,""),i=(this._missingIcons.get(e)?.count??0)+1;this._missingIcons=new Map(this._missingIcons).set(e,{at:Date.now(),count:i})}_renderHero(t,e){const i=this._config.image,o=i&&"switch-default"!==i,a=o?void 0:this._gameIconUrl(t,e),r=a?{href:a,onError:()=>this._iconFailed(a)}:void 0;return F`
      <div class="hero ${e?"unavailable":""}">
        ${o?F`<img src=${i} alt="Nintendo Switch" />`:ee(function(t,e){const i={...Mt[t??Nt]??Mt[Nt]};return e?.left&&(i.left=e.left),e?.right&&(i.right=e.right),e?.body&&(i.body=e.body,"lite"===i.model&&(i.left=e.body,i.right=e.body)),e?.buttons&&(i.buttons=e.buttons,i.buttons_left=void 0,i.buttons_right=void 0),i}(this._config.theme,this._config.colors),r)}
      </div>
    `}_renderName(){const t=this._config?.name??"Nintendo Switch";return F`<div class="name">${t}</div>`}_catalog(){const t=this._config?.catalog_entity;return t&&this.hass?function(t){if(!t||"object"!=typeof t||Array.isArray(t))return{};const e={};for(const[i,o]of Object.entries(t)){const t=me(i);t&&("string"==typeof o||"number"==typeof o)&&String(o).trim()&&(e[t]=String(o).trim())}return e}(this.hass.states[t]?.attributes?.games):{}}_catalogEditable(){const t=this._config;return!!(t?.catalog_entity&&t.catalog_script&&this.hass?.states[t.catalog_script])}_gameInfo(t){return function(t,e,i){const o=me(t),a=(e??"").trim();if(!o){const t=!_e.has(a.toLowerCase())&&!fe.test(a.toUpperCase());return{titleId:"",name:t?a:"",source:t?"console":"none"}}const r=i[o];return r?{titleId:o,name:r,catalogName:r,source:"catalog"}:_e.has(a.toLowerCase())||fe.test(a.toUpperCase())?{titleId:o,name:o,source:"unidentified"}:{titleId:o,name:a,source:"console"}}(this._stateOf(t.current_game_id),this._stateOf(t.current_game),this._catalog())}_openEditor(t,e){this._editing={titleId:t,name:e},this._status=void 0}_startPress(t){this._cancelPress(),this._pressFired=!1,this._pressTimer=setTimeout(()=>{this._pressFired=!0,this._openEditor(t.titleId,"unidentified"===t.source?"":t.name)},ye.LONG_PRESS_MS)}_cancelPress(){void 0!==this._pressTimer&&clearTimeout(this._pressTimer),this._pressTimer=void 0}disconnectedCallback(){this._cancelPress(),super.disconnectedCallback()}async _saveEntry(t,e){const i=this._config?.catalog_script;if(this.hass&&i)try{await this.hass.callService("script",i.split(".")[1],{title_id:t,name:e.trim()}),this._status="saved",this._editing=void 0}catch{this._status="error"}}_renderStateLine(t,e){const i=this._gameInfo(t),o=this._resolveLang(),a=function(t){if(t.anyUnavailable)return{text:ae("state.unavailable",t.lang),color:"error"};const e="on"===t.isCharging,i="on"===t.gameRunning,o=t.currentGame&&"Unknown"!==t.currentGame?t.currentGame:ae("state.running",t.lang);return i&&"off"===t.telemetryOnline?{text:`${ae("state.activity_unconfirmed",t.lang)} · ${ae("state.last_session",t.lang)}: ${o}`,color:"muted"}:e&&i?{text:`⚡ ${ae("state.charging",t.lang)} · ▶ ${o}`,color:"charging"}:e?{text:`⚡ ${ae("state.charging",t.lang)} · ${ae("state.awake",t.lang)}`,color:"charging"}:i?{text:`▶ ${o}`,color:"default"}:{text:ae("state.awake",t.lang),color:"default"}}({isCharging:this._stateOf(t.is_charging),gameRunning:this._stateOf(t.game_running),currentGame:i.name||"Unknown",chargerType:this._stateOf(t.charger_type),telemetryOnline:this._config?.entities?.telemetry_online?this._stateOf(t.telemetry_online):"unknown",anyUnavailable:e,lang:this._resolveLang()});if(!(this._catalogEditable()&&!!i.titleId&&!e))return F`<div class="state ${a.color}" aria-live="polite">${a.text}</div>`;const r="unidentified"===i.source&&"on"===this._stateOf(t.game_running),s=()=>this._openEditor(i.titleId,"unidentified"===i.source?"":i.name);return F`
      <div
        class="state editable ${a.color}"
        aria-live="polite"
        role="button"
        tabindex="0"
        title=${ae("catalog.edit_hint",o)}
        @pointerdown=${()=>this._startPress(i)}
        @pointerup=${()=>this._cancelPress()}
        @pointerleave=${()=>this._cancelPress()}
        @pointercancel=${()=>this._cancelPress()}
        @contextmenu=${t=>{t.preventDefault(),this._cancelPress(),s()}}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),s())}}
      >${a.text}</div>
      ${r?F`<div class="catalog-hint">${ae("catalog.hint",o)}</div>`:W}
      ${"saved"!==this._status||this._editing?W:F`<div class="catalog-hint ok">${ae("catalog.saved",o)}</div>`}
    `}_renderCatalogEditor(){const t=this._editing;if(!t)return W;const e=this._resolveLang(),i=this._catalog(),o=t.titleId in i,a=Object.entries(i).sort((t,e)=>t[1].localeCompare(e[1]));return F`
      <div class="catalog" role="dialog" aria-label=${ae("catalog.title",e)}>
        <div class="catalog-title">${ae("catalog.title",e)}</div>
        <div class="catalog-id">${t.titleId}</div>
        <input
          class="catalog-input"
          type="text"
          maxlength="80"
          .value=${t.name}
          placeholder=${ae("catalog.placeholder",e)}
          @input=${e=>{this._editing={...t,name:e.target.value}}}
          @keydown=${e=>{"Enter"===e.key&&t.name.trim()&&this._saveEntry(t.titleId,t.name),"Escape"===e.key&&(this._editing=void 0)}}
        />
        ${"error"===this._status?F`<div class="catalog-hint error">${ae("catalog.error",e)}</div>`:W}
        <div class="catalog-actions">
          <button class="catalog-save" ?disabled=${!t.name.trim()}
            @click=${()=>this._saveEntry(t.titleId,t.name)}>${ae("catalog.save",e)}</button>
          ${o?F`<button class="catalog-delete" @click=${()=>this._saveEntry(t.titleId,"")}>${ae("catalog.delete",e)}</button>`:W}
          <button class="catalog-cancel" @click=${()=>{this._editing=void 0,this._showList=!1}}>${ae("catalog.cancel",e)}</button>
        </div>
        <button class="catalog-toggle" aria-expanded=${this._showList?"true":"false"}
          @click=${()=>{this._showList=!this._showList}}>
          ${ae("catalog.list",e)} (${a.length})
        </button>
        ${this._showList?0===a.length?F`<div class="catalog-hint">${ae("catalog.empty",e)}</div>`:F`<ul class="catalog-list">
                ${a.map(([e,i])=>F`
                  <li><button class="catalog-entry ${e===t.titleId?"current":""}"
                    @click=${()=>this._openEditor(e,i)}>
                    <span class="entry-name">${i}</span><span class="entry-id">${e}</span>
                  </button></li>`)}
              </ul>`:W}
      </div>
    `}_defaultStats(t){return[{entity:t.battery_level,unit:"%",precision:0,subtitle:"stat.charge",icon:"mdi:battery"},{entity:t.battery_health,unit:"%",precision:0,max:100,subtitle:"stat.health",icon:"mdi:battery-heart-variant"},{entity:t.battery_temperature,unit:"°C",precision:1,subtitle:"stat.temperature",icon:"mdi:thermometer"},{entity:t.battery_voltage,unit:"V",multiply:.001,precision:2,subtitle:"stat.voltage",icon:"mdi:current-dc"}]}_renderStats(t){const e=this._config.stats??this._defaultStats(t),i=this._resolveLang(),o=e.filter(t=>"unavailable"!==this._stateOf(t.entity)),a=this._config.stats_title??(this._config.stats?void 0:ae("stat.battery_title",i)),r="on"===this._stateOf(t.is_charging),s=Number(this._stateOf(t.battery_level)),n=!r&&Number.isFinite(s)&&s>0&&s<15;return o.length?F`
      <div class="stats">
        ${a?F`<div class="stats-title">${a}</div>`:W}
        <div class="stats-row" style="--stat-count: ${o.length}">
        ${o.map(e=>{const o=e.entity===t.battery_level,a=ue(this._stateOf(e.entity),{unit:e.unit,multiply:e.multiply,precision:e.precision,suffix:e.suffix,max:e.max}),s=e.subtitle.startsWith("stat.")?ae(e.subtitle,i):e.subtitle,l=o&&r?"mdi:battery-charging":e.icon;return F`
            <div class="stat ${o?"charge":""} ${o&&r?"charging-pulse":""} ${o&&n?"battery-low":""}"
              title="${s}" aria-label="${s}: ${a}">
              ${l?F`<ha-icon icon="${l}"></ha-icon>`:F`<span class="stat-label">${s}</span>`}
              <span class="stat-value">${a}</span>
            </div>
          `})}
        </div>
      </div>
    `:F``}_defaultActions(){return[]}_handleAction(t){if(!this.hass)return;const[e,i]=t.service.split(".");e&&i&&this.hass.callService(e,i,t.service_data,t.target)}_togglePower(t){if(!this.hass)return;const e=t.split(".")[0];this.hass.callService(e,"toggle",{entity_id:t})}_renderPower(t){const e=this._config?.power_switch;if(!e)return W;const i=this._stateOf(e),o="on"===i,a="unavailable"===i||"unknown"===i,r=ae("action.charger",t),s=a?`${r}: ${ae("state.unavailable",t)}`:ae(o?"action.charger_off":"action.charger_on",t);return F`
      <button
        class="tool power ${o?"on":"off"}"
        aria-label=${s}
        aria-pressed=${o?"true":"false"}
        title=${s}
        ?disabled=${a}
        @click=${()=>this._togglePower(e)}
      >
        <ha-icon icon=${o?"mdi:power-plug":"mdi:power-plug-off-outline"}></ha-icon>
        <span>${r}</span>
      </button>
    `}_renderToolbar(t){const e=this._resolveLang(),i=this._config?.actions??this._defaultActions(),o=this._stateOf(t.audio_output),a="unavailable"!==o;return 0!==i.length||a?F`
      <div class="toolbar">
        <div class="tool-group">
          ${i.map(t=>{const i=t.name_key?ae(t.name_key,e):t.name??t.service,o="action.reboot"===t.name_key?"reboot":"action.shutdown"===t.name_key?"shutdown":"";return F`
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
          ${a?F`<span class="tool" aria-label="Audio ${o}" title="Audio: ${o}">
            <ha-icon icon="mdi:speaker"></ha-icon>
          </span>`:W}
        </div>
      </div>
    `:W}render(){if(!this._config||!this.hass)return W;const t=he(this._config),e=this._isAnyEssentialUnavailable(t),i=this._config.compact?"compact":"";return F`
      <ha-card class=${i} role="article" aria-label=${this._config.name??"Nintendo Switch"}>
        ${this._renderHeader(t)}
        ${this._renderHero(t,e)}
        ${this._renderName()}
        ${this._renderStateLine(t,e)}
        ${this._renderCatalogEditor()}
        ${this._renderStats(t)}
        ${this._renderToolbar(t)}
      </ha-card>
    `}},t.NintendoSwitchCard.styles=vt,t.NintendoSwitchCard.ICON_RETRY_MS=6e4,t.NintendoSwitchCard.LONG_PRESS_MS=550,e([ft({attribute:!1})],t.NintendoSwitchCard.prototype,"hass",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_config",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_editing",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_showList",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_status",void 0),e([_t()],t.NintendoSwitchCard.prototype,"_missingIcons",void 0),t.NintendoSwitchCard=ye=e([pt(mt)],t.NintendoSwitchCard),t}({});
//# sourceMappingURL=nintendo-switch-card.js.map
