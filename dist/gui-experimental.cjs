"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),X=require("@opencode/plugin/gui"),W=require("effect"),d=require("solid-js"),de=require("solid-js/store"),De='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',Pe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',Le='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',Ee='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',qe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',Fe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',Ve='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',Be='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',He='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',Te='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',_e='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',Oe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',Ke='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Ue={claude:De,codex:Pe,deepseek:Le,gemini:Ee,gemma:qe,grok:Fe,kimi:Ve,meta:Be,minimax:He,mistral:Te,openai:_e,qwen:Oe,zai:Ke};function Ae(){const e=document.getElementById("vertical-tabs-sidebar");return e==null?void 0:e.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function Re(e){const[n,r]=d.createSignal(Ae());let o;X.createKeyed(n,c=>{const y=document.createElement("div");y.className="ocft-host",o=y,c.before(y),d.onCleanup(()=>{o=void 0,y.remove()}),t.insert(y,e())});const v=new MutationObserver(()=>{const c=n();if(c!=null&&c.isConnected){o&&o.nextElementSibling!==c&&c.before(o);return}r(Ae())});v.observe(document.body,{childList:!0,subtree:!0}),d.onCleanup(()=>v.disconnect())}const ue={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function ve({time:e}){return e.idle!==void 0&&(e.viewed===void 0||e.idle>e.viewed)}function Ne(e,n,r){let o=r(e);for(const v of n){if(o==="approval")break;if(v===e)continue;const c=r(v);c&&(!o||ue[c]>ue[o])&&(o=c)}return o}function We(e,n,r){if(e.time.archived===void 0){if(r)return"unread";if(!(n||!ve(e)))return e.outcome==="failed"?"failed":e.outcome==="succeeded"?"done":"unread"}}function je(e,n,r,o){if(!r||!e.children.length){if(!e.sessionID)return;const y=o(e);return y?{row:e,status:y}:void 0}let v;const c=[e];for(const y of c){if(y.sessionID){const f=o(y);if(f==="approval")return{row:y,status:f};f&&(!v||ue[f]>ue[v.status])&&(v={row:y,status:f})}for(const f of y.children)c.push(n.get(f))}return v}function Ye(e,n){const r=e.stores.marks,[o,v]=d.createSignal(),[c,y]=d.createSignal(),[f,L]=d.createSignal(),[D,V]=de.createStore({});function s(m){r.value.unread.includes(m)&&r.update(g=>{g.unread=g.unread.filter(w=>w!==m)})}function j(m){s(m.key),e.tabs.open({server:m.server,id:m.sessionID},{focus:!0})}function x(m,g){var w;m.data.session.remember(g),(w=n(m.id))==null||w.remember(g),e.tabs.open({server:m.id,id:g.id},{focus:!0})}async function z(m){const g=e.servers.get(m.server);if(!(!(g!=null&&g.connected)||o())){v(m.key);try{const w=await g.client.session.create({location:{directory:m.directory}},{signal:e.signal});e.signal.aborted||x(g,w)}catch(w){e.signal.aborted||e.toast.show({variant:"error",title:e.t("createFailed"),description:w instanceof Error?w.message:String(w)})}finally{v(void 0)}}}function q(m){const g=e.tabs.list().find(w=>{var a;return((a=w.session)==null?void 0:a.key)===m});g&&e.tabs.close(g.key)}async function E(m,g){var k,i,b,l,p;const{key:w,sessionID:a}=g;if(!a||e.signal.aborted||m==="archive"&&D[w])return;const I=e.servers.get(g.server);if(!(I!=null&&I.connected))return;const u={signal:e.signal};try{switch(m){case"showInList":j(g),e.stores.view.update(h=>{h.tree=!1});return;case"pin":case"unpin":r.update(h=>{h.pinned=h.pinned.filter(M=>M!==w),m==="pin"&&h.pinned.unshift(w)});return;case"markUnread":r.update(h=>{h.unread.includes(w)||h.unread.push(w)});return;case"markRead":{const h=g.time.idle;h!==void 0&&ve(g)&&(await I.client.session.view({sessionID:a,idle:h},u),(k=n(g.server))==null||k.markViewed(a,h)),s(w);return}case"archive":{if(V(w,!0),await I.client.session.update({sessionID:a,archived:!0},u),e.signal.aborted)return;(i=n(g.server))==null||i.forget(a),q(w),e.toast.show({title:e.t("archived"),description:g.title||e.t("untitled"),actions:[{label:e.t("undo"),run:()=>void E("restore",g)}]});return}case"restore":await I.client.session.update({sessionID:a,archived:!1},u);return;case"delete":{if(!await e.dialogs.confirm({title:e.t("deleteTitle"),description:e.t("deleteDescription",{name:g.title||e.t("untitled")}),confirm:e.t("deleteConfirm"),danger:!0})||e.signal.aborted||(await I.client.session.remove({sessionID:a},u),e.signal.aborted))return;(b=n(g.server))==null||b.forget(a),q(w),r.update(M=>{M.pinned=M.pinned.filter(F=>F!==w),M.unread=M.unread.filter(F=>F!==w)});return}case"export":{L(w);const h=await I.client.experimental.session.export({sessionID:a},u);if(e.signal.aborted)return;const M=(l=h.info.title)==null?void 0:l.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await e.system.save({name:`${M||a}.json`,content:JSON.stringify(h,null,2)});return}case"rename":{const h=(p=await e.dialogs.prompt({title:e.t("rename"),value:g.title,submit:e.t("save")}))==null?void 0:p.trim();h&&h!==g.title&&await I.client.session.update({sessionID:a,title:h},u);return}case"fork":{y(w);const h=await I.client.session.fork({sessionID:a},u);e.signal.aborted||x(I,h)}}}catch(h){if(e.signal.aborted)return;const M=h instanceof Error?h.message:String(h);e.toast.show({variant:"error",title:e.t(m==="fork"?"forkFailed":m==="rename"?"renameFailed":"actionFailed"),description:M.includes("Cannot fork empty session")?e.t("forkEmpty"):M})}finally{m==="fork"&&y(void 0),m==="export"&&L(void 0),m==="archive"&&V(w,void 0)}}return{creating:o,pending:c,exporting:f,archiving:D,createChat:z,open:j,clearUnread:s,run:E}}function fe(e){const n=e.slice(e.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const Me=new WeakMap;function Ge(e,n){let r=Me.get(n);return r||(r=new Map(n.map(o=>[`${o.providerID}
${o.id}`,o])),Me.set(n,r)),r.get(`${e.providerID}
${e.id}`)}function Xe(e,n,r){var D,V,s;const o=n&&Ge(e,n),v=((D=r==null?void 0:r.find(j=>j.id===e.providerID))==null?void 0:D.name)||e.providerID,c=(o==null?void 0:o.name)||e.id,y=fe(e.id)??(o&&(fe(o.modelID)??fe(o.family??"")??fe(c))),f=((s=(V=o==null?void 0:o.experimental)==null?void 0:V.speed)==null?void 0:s.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(e.id.split("/").at(-1)),L=[c,f&&!/\bfast\b/i.test(c)&&"Fast",v,e.variant].filter(Boolean).join(" · ");return{family:y,fast:f,label:L}}function Je(e,n){var r,o;return e.id===n.id&&e.parentID===n.parentID&&e.projectID===n.projectID&&e.location.directory===n.location.directory&&((r=e.fork)==null?void 0:r.sessionID)===((o=n.fork)==null?void 0:o.sessionID)&&e.time.updated===n.time.updated&&e.time.archived===n.time.archived}function Ie(e,n){return`${e}
${n}`}function Ze(e){return e.split(/[/\\]/).filter(Boolean).at(-1)||e}function ce(e){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(e)?e.replaceAll("\\","/"):e).replace(/\/+$/,"")||"/"}function se(e,n){return`${e}
${ce(n)}`}function Qe(e,n,r){const o=new Set(r),v=[],c=[];for(const y of e){const f=n.get(y);!f||f.sessionID!==void 0||(o.size&&o.has(se(f.server,f.directory))?c.push(f):v.push(y))}return{visible:v,hidden:c}}function et(e){const n=new Map,r=new Map,o=new Set;for(const v of e){if(n.set(v.id,v),!v.canonical)continue;const c=ce(v.canonical);if(v.time.archived!==void 0){o.add(c);continue}const y=r.get(c);(!y||v.id!=="global"&&(y.id==="global"||v.time.active>y.time.active))&&r.set(c,v)}return{byID:n,byDirectory:r,archivedPaths:o}}function tt(e){const n=[...e.values()].sort((r,o)=>r.pin-o.pin||o.updated-r.updated||r.row.key.localeCompare(o.row.key));for(const r of n){let o=r;for(;!o.row.parent;){const{group:v,row:c,forkOf:y}=o;o.visitedFrom=r.row.key;const f=y?e.get(y):void 0;if(!f||f.group!==v||f.visitedFrom===r.row.key){v.children.push(c.key),c.parent=v.key;break}f.row.children.push(c.key),c.parent=f.row.key,o=f}}}function nt(e,n=[]){const r=new Map,o=new Map(n.map((f,L)=>[f,L])),v=new Map,c=new Map;for(const{server:f,sessions:L,projects:D,folders:V=[]}of e){let s=function(m,g,w){var h;const a=m==="global"?void 0:x.get(m),I=w??ce((a==null?void 0:a.canonical)||g),u=z.get(I)??a,k=(u==null?void 0:u.id)??m,i=`project
${f}
${k==="global"?I:k}`,b=r.get(i);if(b&&b.sessionID===void 0)return b;const l=(u==null?void 0:u.canonical)||g,p={key:i,server:f,directory:l,title:((h=u==null?void 0:u.name)==null?void 0:h.trim())||Ze(l),children:[],count:0};return r.set(i,p),p},j=function(m){const g=m.projectID,w=m.location.directory;if(g==="global"){const k=ce(w);return q.has(k)&&!z.has(k)?void 0:s(g,w,k)}const a=E.get(g);if(a)return a;const I=x.get(g);if((I==null?void 0:I.time.archived)!==void 0)return;const u=s(g,w);return I!=null&&I.canonical&&E.set(g,u),u};const{byID:x,byDirectory:z,archivedPaths:q}=et(D),E=new Map;for(const m of L){if(m.parentID||m.time.archived!==void 0)continue;const g=Ie(f,m.id);if(v.has(g))continue;const w=j(m);if(!w)continue;const a={key:g,server:f,directory:m.location.directory,sessionID:m.id,children:[],count:0};c.set(w.key,Math.max(c.get(w.key)??0,m.time.updated)),w.count++,r.set(g,a),v.set(g,{row:a,group:w,updated:m.time.updated,pin:o.get(g)??o.size,forkOf:m.fork&&Ie(f,m.fork.sessionID)})}for(const m of z.values()){const g=s(m.id,m.canonical);c.has(g.key)||c.set(g.key,m.time.active)}for(const m of V){const g=ce(m);if(z.has(g)||q.has(g))continue;const w=s("global",m,g);c.has(w.key)||c.set(w.key,0)}}return tt(v),{projects:[...c].sort((f,L)=>L[1]-f[1]).map(([f])=>f),rows:r}}function ot(e,n){var v,c;const r=new Set;let o=(v=e.get(n))==null?void 0:v.parent;for(;o;)r.add(o),o=(c=e.get(o))==null?void 0:c.parent;return r}function rt(e,n){const{folders:r,hiddenProjects:o}=e.stores,[v,c]=d.createSignal(!1),y=()=>e.servers.get("sidecar"),f=()=>{var s;return!!e.desktop&&!!((s=y())!=null&&s.connected)};function L(s){return o.value.includes(s)&&o.set(o.value.filter(j=>j!==s)),s}function D(s){const j=se(s.server,s.directory);o.value.includes(j)||(o.update(x=>{x.push(j)}),e.toast.show({title:e.t("projectHidden"),description:s.title,actions:[{label:e.t("undo"),run:()=>L(j)}]}))}async function V(){if(!v()){c(!0);try{const s=n();if(s.length){const E=await e.dialogs.select({title:e.t("addProject"),options:[...f()?[{title:e.t("pickFolder"),value:"pick"}]:[],...s.map(({server:m,directory:g,title:w})=>{var a;return{title:w,value:se(m,g),group:e.t("hiddenProjects"),description:m==="sidecar"?g:`${((a=e.servers.get(m))==null?void 0:a.name)??m} · ${g}`}})]});if(!E||e.signal.aborted)return;if(E!=="pick")return L(E)}const j=y();if(!e.desktop||!(j!=null&&j.connected))return;const[x]=await e.desktop.pick({directory:!0,title:e.t("addProject")});if(!x||e.signal.aborted)return;const{project:z}=await j.client.location.get({location:{directory:x}},{signal:e.signal});if(e.signal.aborted)return;const q=z.id==="global"?z.directory:z.canonical;if(z.id==="global"&&!r.value.includes(q)&&r.update(E=>{E.push(q)}),j.data.project.invalidate(),await j.data.project.sync(),!e.signal.aborted)return L(se(j.id,q))}catch(s){e.signal.aborted||e.toast.show({variant:"error",title:e.t("projectFailed"),description:s instanceof Error?s.message:String(s)})}finally{c(!1)}}}return{add:V,hide:D,canAdd:()=>!v()&&(f()||n().length>0)}}function le(e,n){return e===n||e.length===n.length&&e.every((r,o)=>r===n[o])}function it(e,n,r){const o=new Set(n),v=new Set(r),c=new Set(e);return[...e.filter(y=>!v.has(y)&&!o.has(y)),...r.filter(y=>c.has(y)&&!o.has(y)),...o]}function at(e,n,r,o=r){let v=0;for(let c=0;c<e.length;c++){if(c===r)continue;const y=e[c]+(c<r?4:-4)+(v<o?-2:2);if(n<y)break;v++}return v}function ct(e,n,r){if(n===r.key||!e.includes(n))return;const o=e.filter(y=>y!==n),v=o.indexOf(r.key);if(v<0)return;const c=r.side==="before"?v:v+1;if(e[c]!==n)return o.splice(c,0,n),o}async function st(e,n){const r=[];let o;do{const v=await e.session.list({parentID:null,archived:!1,order:"desc",limit:500,cursor:o},{signal:n});if(r.push(...v.data),!v.data.length||v.cursor.next===o)break;o=v.cursor.next??void 0}while(o);return r}function lt(e){const[n,r]=d.createSignal([]),o=d.createMemo(()=>{const u=n(),k=new Set(u.map(i=>i.id));return[...u,...e.data.project.list().filter(i=>!k.has(i.id))]}),[v,c]=d.createSignal([]),[y,f]=d.createSignal(!0),[L,D]=d.createSignal(!1),[V,s]=d.createSignal(0),j=new Map,x=new Map;let z=!1;function q(){c(d.untrack(()=>Array.from(j.values(),([u])=>u())))}function E(u){var k;return(k=j.get(u))==null?void 0:k[0]()}const[m,g]=de.createStore({});function w(u,k){g(u,{id:k.id,providerID:k.providerID,variant:k.variant})}function a(u,k){z?x.delete(u):x.set(u,null),d.batch(()=>{if(!k||k.parentID||k.time.archived!==void 0){g(u,void 0),j.delete(u)&&q();return}const i=j.get(u);if(i){const[b,l]=i,p=!Je(b(),k);if(l(k),!p)return}else j.set(u,d.createSignal(k));q()})}function I(u,k){const i=E(u);i&&a(u,{...i,time:{...i.time,viewed:k}})}return X.createKeyed(()=>e.connected&&{data:e.data,client:e.client,attempt:V()},({data:u,client:k})=>{const i=new AbortController,{signal:b}=i;d.onCleanup(()=>i.abort()),z=!1,x.clear(),g(de.reconcile({})),f(!0),D(!1);const{session:l}=u,p=d.untrack(()=>[...l.permission.sessions(),...l.form.sessions()]),h=new Set;function M(P){for(const A of P)h.has(A)||(h.add(A),Promise.allSettled([l.permission.sync(A),l.form.sync(A),l.pending.sync(A)]))}M(p),d.createEffect(()=>M(l.active()));const F=new Map;d.onCleanup(u.on("project.updated",({data:P})=>{F.set(P.id,P),z&&r([...F.values()])}));async function O(P){const A=Symbol();if(x.set(P,A),await Promise.resolve(),!(b.aborted||A!==x.get(P)))try{const $=await k.session.get({sessionID:P},{signal:b});!b.aborted&&A===x.get(P)&&a(P,$)}catch{!b.aborted&&A===x.get(P)&&D(!0)}}d.onCleanup(u.on("session.created",P=>{P.data.parentID||O(P.data.sessionID)}));for(const P of["session.forked","session.unarchived"])d.onCleanup(u.on(P,A=>void O(A.data.sessionID)));for(const P of["session.archived","session.deleted"])d.onCleanup(u.on(P,A=>a(A.data.sessionID)));const K=P=>j.has(P)||(x.has(P)?!!x.get(P):!z);d.onCleanup(u.on("session.model.selected",({data:{sessionID:P,model:A}})=>{K(P)&&w(P,A)}));for(const P of["session.moved","session.renamed","session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])d.onCleanup(u.on(P,A=>{if(A.type==="session.execution.interrupted"&&A.data.reason==="shutdown")return;const $=A.data.sessionID;K($)&&O($)}));Promise.all([st(k,b),k.project.list({archived:!0},{signal:b})]).then(([P,A])=>{if(!b.aborted){for(const $ of A)F.has($.id)||F.set($.id,$);for(const $ of j.keys())x.has($)||j.delete($);for(const $ of P)x.has($.id)||j.set($.id,d.createSignal($));z=!0;for(const[$,_]of x)_||x.delete($);d.batch(()=>{r([...F.values()]),q(),f(!1)})}},()=>{b.aborted||(f(!1),D(!0))})}),{server:e,projects:o,sessions:v,chat:E,loading:y,failed:L,selections:m,selectModel:w,markViewed:I,forget:u=>a(u),remember:u=>a(u.id,u),retry:()=>s(u=>u+1)}}function dt(e,n){return Ne(n,e.family(n),r=>{var o,v;if((o=e.permission.list(r))!=null&&o.length)return"approval";if((v=e.form.list(r))!=null&&v.some(({metadata:c})=>(c==null?void 0:c.kind)==="question"||(c==null?void 0:c.kind)==="websearch.provider"||(c==null?void 0:c.kind)==="mcp-elicitation"))return"question";if(e.status(r)==="running"||e.pending.list(r).some(c=>c.type!=="synthetic"))return"working"})}function he(e){return d.createSelector(()=>new Set(e()),(n,r)=>r.has(n))}function ft(e){const{view:n,marks:r,projectOrder:o}=e.stores,v=d.createMemo(d.mapArray(()=>e.servers.list().map(l=>e.servers.get(l)).filter(l=>!!l),lt)),c=d.createMemo(()=>new Map(v().map(l=>[l.server.id,l]))),y=l=>c().get(l),f=Ye(e,y),L=d.createMemo(()=>[...r.value.pinned],[],{equals:le}),D=he(L),V=he(()=>r.value.unread),s=he(()=>n.value.collapsed),j=d.createMemo(()=>nt(v().map(({server:l,projects:p,sessions:h})=>({server:l.id,projects:p(),folders:l.builtin?e.stores.folders.value:void 0,sessions:h()})),L())),x=d.createMemo(l=>it(j().projects,o.value,l),[]),z=d.createMemo(()=>Qe(x(),j().rows,e.stores.hiddenProjects.value)),q=d.createMemo(()=>z().visible,[],{equals:le}),E=rt(e,()=>z().hidden);function m(l,p){const h=ct(x(),l,p);h&&o.set(h)}function g(l){const p=new Set(n.value.collapsed);p.delete(l)||p.add(l),n.set({...n.value,collapsed:[...p]})}const w=d.createMemo(()=>{var l,p,h;return((l=e.sessions.current())==null?void 0:l.key)??((h=(p=e.tabs.list().find(M=>M.active))==null?void 0:p.session)==null?void 0:h.key)}),a=d.createMemo(()=>ot(j().rows,w()??"")),I=d.createSelector(w),u=d.createSelector(f.pending);X.createKeyed(w,f.clearUnread),d.createEffect(()=>{var h,M;const l=e.sessions.current(),p=(h=e.screen.current())==null?void 0:h.composer.model();!(l!=null&&l.server.connected)||!p||(M=y(l.server.id))==null||M.selectModel(l.id,{id:p.modelID,providerID:p.providerID,variant:p.variant})});function k(l){return y(l.server).chat(l.sessionID)}function i(l,p){const h=y(l),M=(h==null?void 0:h.selections[p.id])??p.model;if(!M)return;const F=h!=null&&h.server.connected?h.server.data.location:void 0,{directory:O}=p.location,K=(F==null?void 0:F.model.list({directory:O}))??(F==null?void 0:F.model.list()),P=(F==null?void 0:F.provider.list({directory:O}))??(F==null?void 0:F.provider.list());return Xe(M,de.unwrap(K),de.unwrap(P))}function b(l){const p=e.servers.get(l.server);if(p!=null&&p.connected){const h=dt(p.data.session,l.sessionID);if(h)return h}return u(l.key)?"forking":We(k(l),I(l.key),V(l.key))}return{indexes:v,tree:j,projects:q,move:m,toggle:g,collapsed:s,current:w,currentPath:a,active:I,pinned:D,manuallyUnread:V,chat:k,modelFor:i,statusOf:b,actions:f,projectActions:E}}const ut=X.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var ht=t.template("<button type=button role=menuitem>"),pt=t.template("<div class=ocft-menu popover=manual role=menu>"),pe=t.template("<div role=separator>");const vt={newChat:"plus",hideProject:"outline-eye-slash",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function gt(e,n){const r=e.ui,{pending:o,creating:v,exporting:c,archiving:y,createChat:f,run:L}=n.actions,[D,V]=d.createSignal(),s=d.createSelector(()=>{var a;return(a=D())==null?void 0:a.key}),j=a=>n.manuallyUnread(a.key)||ve(a);let x,z;function q(){x.hidePopover(),z=void 0,V(void 0)}d.createEffect(()=>{const a=D();a&&!n.tree().rows.has(a.key)&&q()}),X.createKeyed(D,()=>{var k;const a=new AbortController,I={capture:!0,signal:a.signal},u=i=>{const b=i.composedPath();b.includes(x)||(z==null?void 0:z.ariaHasPopup)==="menu"&&b.includes(z)||q()};document.addEventListener("pointerdown",u,I),document.addEventListener("focusin",u,I),(k=x.parentElement)==null||k.addEventListener("scroll",q,{signal:a.signal}),window.addEventListener("blur",q,{signal:a.signal}),d.onCleanup(()=>a.abort())});function E(a,I){(a.key==="ContextMenu"||a.shiftKey&&a.key==="F10")&&m(a,I())}function m(a,I){var p;a.preventDefault(),a.stopPropagation();const u=a.currentTarget;if(a.type==="click"&&z===u)return q();z=a.type==="click"?u:a.type==="keydown"?a.target:void 0;const k=u.getBoundingClientRect(),i=a instanceof MouseEvent&&a.type==="contextmenu"&&(a.clientX||a.clientY),b=i?a.clientX:k.right,l=i?a.clientY:k.bottom+3;V(I),x.showPopover(),x.style.left=`${Math.max(4,Math.min(b,innerWidth-x.offsetWidth-4))}px`,x.style.top=`${Math.max(4,Math.min(l,innerHeight-x.offsetHeight-4))}px`,(p=x.querySelector("button:enabled"))==null||p.focus({preventScroll:!0})}function g(a){var b;if(a.key==="Escape"){a.preventDefault(),a.stopPropagation();const l=z;q(),l==null||l.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(a.key))return;a.preventDefault();const I=[...x.querySelectorAll("button:enabled")],u=I.findIndex(l=>l===document.activeElement),k=a.key==="ArrowDown"?1:-1,i=a.key==="Home"?0:a.key==="End"?I.length-1:u+k;(b=I[(i+I.length)%I.length])==null||b.focus()}function w(a){const I=()=>{const k=D(),i=a.action;q(),k&&(i==="hideProject"?k.sessionID===void 0&&n.projectActions.hide(k):i==="newChat"?k.sessionID===void 0&&f(k):k.sessionID!==void 0&&L(i,k))},u=()=>a.action==="newChat"?"untitled":a.action==="fork"&&o()?"forking":a.action;return(()=>{var k=ht();return k.$$click=I,t.insert(k,t.createComponent(r.Icon,{get name(){return vt[a.action]}}),null),t.insert(k,()=>e.t(u()),null),t.effect(i=>{var b=a.disabled,l=a.action==="delete";return b!==i.e&&(k.disabled=i.e=b),l!==i.t&&k.classList.toggle("ocft-danger",i.t=l),i},{e:void 0,t:void 0}),k})()}return{show:m,keydown:E,isSelected:s,element:(()=>{var a=pt();a.$$keydown=g;var I=x;return typeof I=="function"?t.use(I,a):x=a,t.insert(a,t.createComponent(d.Show,{get when(){return D()},keyed:!0,children:u=>u.sessionID===void 0?[t.createComponent(w,{action:"newChat",get disabled(){var k;return!((k=e.servers.get(u.server))!=null&&k.connected)||!!v()}}),pe(),t.createComponent(w,{action:"hideProject"})]:[t.createComponent(w,{action:"fork",get disabled(){return!!o()}}),t.createComponent(w,{action:"rename"}),t.createComponent(w,{action:"export",get disabled(){return!!c()}}),pe(),t.createComponent(w,{get action(){return n.pinned(u.key)?"unpin":"pin"}}),t.createComponent(w,{get action(){return j(u)?"markRead":"markUnread"}}),t.createComponent(w,{action:"showInList"}),pe(),t.createComponent(w,{action:"archive",get disabled(){var k;return y[u.key]||!((k=e.servers.get(u.server))!=null&&k.connected)}}),t.createComponent(w,{action:"delete"})]})),t.effect(()=>{var u;return t.setAttribute(a,"aria-label",((u=D())==null?void 0:u.title)||e.t("untitled"))}),a})()}}t.delegateEvents(["click","keydown"]);function mt(e,n,r){const[o,v]=d.createSignal(),[c,y]=d.createSignal();let f,L=!1;d.onCleanup(()=>f==null?void 0:f()),d.createEffect(()=>{const s=o();s&&!le(s.keys,n())&&(f==null||f())});function D(s,j){if(s.button!==0||!s.isPrimary||s.ctrlKey)return;f==null||f(),L=!1;const x=n(),z=x.indexOf(j);if(x.length<2||z<0||s.target.closest(".ocft-chevron"))return;const q=s.currentTarget,E=e(),m=[...E.querySelectorAll(".ocft-roots > .ocft-project")],g=m.map(A=>A.firstElementChild),{pointerId:w,clientY:a}=s,I=new AbortController,u={signal:I.signal,capture:!0};let k=s,i=0,b=0,l=0,p=0;const h=E.scrollTop;let M=z;function F(){o()&&!i&&(i=requestAnimationFrame(K))}function O(A,$,_){const Y=Math.min(30,A.height/4),te=Math.max(0,$-A.bottom+Y)-Math.max(0,A.top+Y-$),G=$-a+E.scrollTop-h,U=te*G>0?Math.sign(te):0;U!==p&&(p=U,l=_);const S=Math.min(32,_-b);if(b=_,!U)return;if(_-l<160)return F();const R=E.scrollTop;E.scrollTop+=U*(te/Y)**2*S*.36,R!==E.scrollTop&&F()}function K(A){var oe,J,C,H;i=0;const $=E.getBoundingClientRect(),{clientX:_,clientY:Y}=k;if(!(_>=$.left&&_<=$.right&&Y>=$.top&&Y<=$.bottom)){p=0,M=z,y(void 0);return}A!==void 0&&O($,Y,A);const G=g.map(ee=>{const Q=ee.getBoundingClientRect();return(Q.top+Q.bottom)/2});if(M=at(G,Y,z,M),M===z){y(void 0);return}const U=M<z?M:M+1,S=(oe=m[U-1])==null?void 0:oe.getBoundingClientRect().bottom,R=(J=m[U])==null?void 0:J.getBoundingClientRect().top,B=S===void 0?R:R===void 0?S:(S+R)/2,T=Math.max(4,Math.min(B-$.top,$.height-4)),N=Math.round(E.scrollTop+T),Z=B<$.top?"top":B>$.bottom?"bottom":void 0;(((C=c())==null?void 0:C.top)!==N||((H=c())==null?void 0:H.edge)!==Z)&&y({top:N,edge:Z})}function P(A=!1){I.abort(),cancelAnimationFrame(i),q.hasPointerCapture(w)&&q.releasePointerCapture(w),f=void 0,y(void 0);try{if(!A||M===z||!le(x,n()))return;const $=E.scrollTop;r(j,{key:x[M],side:M<z?"before":"after"}),E.scrollTop=$,matchMedia("(prefers-reduced-motion: reduce)").matches||q.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{v(void 0)}}f=()=>P(),q.setPointerCapture(w),window.addEventListener("pointermove",A=>{if(A.pointerId===w){if(!L){if(Math.abs(A.clientY-a)<6)return;if(L=!0,!le(x,n()))return P();v({keys:x,source:j})}k=A,F()}},u),window.addEventListener("pointerup",A=>{A.pointerId===w&&(cancelAnimationFrame(i),k=A,o()&&K(),P(!0))},u),window.addEventListener("keydown",A=>{A.key==="Escape"&&(A.preventDefault(),A.stopPropagation(),L=!0,P())},u),window.addEventListener("blur",f,{signal:I.signal});for(const A of["pointercancel","lostpointercapture"])window.addEventListener(A,$=>{$.pointerId===w&&P()},u);E.addEventListener("scroll",F,u)}function V(s,j){if(!s.altKey||s.metaKey||s.ctrlKey||f||s.key!=="ArrowUp"&&s.key!=="ArrowDown")return;s.preventDefault(),s.stopPropagation();const x=s.key==="ArrowUp",z=n()[n().indexOf(j)+(x?-1:1)];if(!z)return;const q=s.currentTarget;r(j,{key:z,side:x?"before":"after"}),q.focus({preventScroll:!0}),q.scrollIntoView({block:"nearest"})}return{dragging:()=>{var s;return(s=o())==null?void 0:s.source},marker:c,start:D,keydown:V,clicked:s=>!L||s.detail===0}}var $e=t.template("<span class=ocft-spinner>"),bt=t.template("<span class=ocft-status role=img>"),wt=t.template("<span class=ocft-status-dot>"),yt=t.template("<span class=ocft-server>"),ze=t.template("<ul class=ocft-children>"),kt=t.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),xt=t.template("<button type=button class=ocft-disclosure>"),Ct=t.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),St=t.template("<span class=ocft-pin role=img>"),At=t.template("<span class=ocft-extras>"),jt=t.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts=Shift+F10><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),Mt=t.template("<span class=ocft-count>#"),It=t.template("<div class=ocft-notice role=status>"),$t=t.template("<div class=ocft-tree><ul class=ocft-roots>"),zt=t.template("<button type=button class=ocft-notice> · "),Dt=t.template("<div class=ocft-drop-line aria-hidden=true>");function Pt(e){var y,f,L;if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return;const n=".ocft-name",r=e.target.closest("li"),o=r==null?void 0:r.querySelector(n);if(!r||!o||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;if(e.preventDefault(),e.stopPropagation(),e.key==="ArrowUp"||e.key==="ArrowDown"){const D=[...e.currentTarget.querySelectorAll(n)];(y=D[D.indexOf(o)+(e.key==="ArrowUp"?-1:1)])==null||y.focus();return}const v=e.key==="ArrowRight",c=r.querySelector(":scope > .ocft-row > .ocft-disclosure")??o;if(c.ariaExpanded===String(!v))c.click(),o.focus({preventScroll:!0});else{const D=v?r.querySelector("ul"):(f=r.parentElement)==null?void 0:f.closest("li");(L=D==null?void 0:D.querySelector(n))==null||L.focus()}}function Lt(e){const{ctx:n,state:r}=e,{ui:o}=n,v=n.stores.view,{indexes:c,tree:y,projects:f,current:L,currentPath:D,collapsed:V,toggle:s,statusOf:j}=r,{creating:x,createChat:z,archiving:q}=r.actions;let E;const m=mt(()=>E,f,r.move),g=gt(n,r),w=d.createMemo(()=>n.list(ut));function a(i){var b;return`${((b=r.chat(i.row).title)==null?void 0:b.trim())||n.t("untitled")} — ${n.t(`status.${i.status}`)}`}function I(i){return(()=>{var b=bt();return t.insert(b,t.createComponent(d.Switch,{get fallback(){return wt()},get children(){return[t.createComponent(d.Match,{get when(){return i.state==="working"||i.state==="forking"},get children(){return $e()}}),t.createComponent(d.Match,{get when(){return i.state==="approval"},get children(){return t.createComponent(o.Icon,{name:"shield",size:"small"})}}),t.createComponent(d.Match,{get when(){return i.state==="question"},get children(){return t.createComponent(o.Icon,{name:"comment",size:"small"})}}),t.createComponent(d.Match,{get when(){return i.state==="failed"},get children(){return t.createComponent(o.Icon,{name:"circle-exclamation",size:"small"})}}),t.createComponent(d.Match,{get when(){return i.state==="interrupted"},get children(){return t.createComponent(o.Icon,{name:"circle-ban-sign",size:"small"})}}),t.createComponent(d.Match,{get when(){return t.memo(()=>!!i.quiet)()&&i.state==="done"},get children(){return t.createComponent(o.Icon,{name:"check",size:"small"})}})]}})),t.effect(l=>{var p=!!i.quiet,h=i.state,M=i.label,F=i.label;return p!==l.e&&b.classList.toggle("ocft-quiet",l.e=p),h!==l.t&&t.setAttribute(b,"data-status",l.t=h),M!==l.a&&t.setAttribute(b,"aria-label",l.a=M),F!==l.o&&t.setAttribute(b,"title",l.o=F),l},{e:void 0,t:void 0,a:void 0,o:void 0}),b})()}X.createKeyed(()=>{const i=L();return i&&y().rows.has(i)&&i},()=>{const i=D(),b=v.value.collapsed.filter(p=>!i.has(p));b.length!==v.value.collapsed.length&&v.set({...v.value,collapsed:b});const l=requestAnimationFrame(()=>{var p;(p=E.querySelector('[aria-current="page"]'))==null||p.scrollIntoView({block:"nearest"})});d.onCleanup(()=>cancelAnimationFrame(l))});function u(i){const b=()=>y().rows.get(i.id),l=()=>n.servers.get(b().server),p=()=>!V(i.id),h=()=>b().children.length>0,M=()=>g.isSelected(i.id),F=()=>n.t("projectActions",{name:b().title}),O=d.createMemo(()=>!p()&&je(b(),y().rows,!0,j)),K=()=>n.t("newIn",{name:b().title||b().directory});return(()=>{var P=kt(),A=P.firstChild,$=A.firstChild,_=$.firstChild,Y=_.nextSibling,te=Y.nextSibling,G=$.nextSibling,U=G.nextSibling;return A.$$keydown=S=>g.keydown(S,b),A.$$contextmenu=S=>g.show(S,b()),$.$$click=S=>{h()&&m.clicked(S)&&s(i.id)},$.$$keydown=S=>m.keydown(S,i.id),$.$$pointerdown=S=>m.start(S,i.id),t.insert(_,t.createComponent(d.Show,{get when(){return h()},get children(){return t.createComponent(o.Icon,{get name(){return p()?"chevron-down":"chevron-right"},size:"small"})}})),t.insert(Y,t.createComponent(o.Icon,{name:"folder"})),t.insert(te,()=>b().title),t.insert($,t.createComponent(d.Show,{get when(){return c().length>1},get children(){var S=yt();return t.insert(S,()=>{var R;return(R=l())==null?void 0:R.name}),S}}),null),t.insert($,t.createComponent(d.Show,{get when(){return O()},children:S=>t.createComponent(I,{get state(){return S().status},get label(){return a(S())}})}),null),G.$$click=S=>g.show(S,b()),t.insert(G,t.createComponent(o.Icon,{name:"outline-dots"})),U.$$click=S=>{S.detail<=1&&z(b())},t.insert(U,t.createComponent(d.Show,{get when(){return x()===i.id},get fallback(){return t.createComponent(o.Icon,{name:"plus"})},get children(){return $e()}})),t.insert(P,t.createComponent(d.Show,{get when(){return t.memo(()=>!!h())()&&p()},get children(){var S=ze();return t.insert(S,t.createComponent(d.For,{get each(){return b().children},children:R=>t.createComponent(k,{id:R,depth:0})})),S}}),null),t.effect(S=>{var ae;var R=m.dragging()===i.id,B=!!D().has(i.id),T=!!M(),N=se(b().server,b().directory),Z=b().directory,oe=f().length>1,J=h()?p():void 0,C=f().length>1?n.t("reorderProject"):void 0,H=M(),ee=F(),Q=F(),ne=K(),re=K(),ie=!((ae=l())!=null&&ae.connected)||!!x();return R!==S.e&&P.classList.toggle("ocft-dragging",S.e=R),B!==S.t&&A.classList.toggle("ocft-current-project",S.t=B),T!==S.a&&A.classList.toggle("ocft-selected",S.a=T),N!==S.o&&t.setAttribute(A,"data-project",S.o=N),Z!==S.i&&t.setAttribute($,"title",S.i=Z),oe!==S.n&&$.classList.toggle("ocft-movable",S.n=oe),J!==S.s&&t.setAttribute($,"aria-expanded",S.s=J),C!==S.h&&t.setAttribute(Y,"title",S.h=C),H!==S.r&&t.setAttribute(G,"aria-expanded",S.r=H),ee!==S.d&&t.setAttribute(G,"aria-label",S.d=ee),Q!==S.l&&t.setAttribute(G,"title",S.l=Q),ne!==S.u&&t.setAttribute(U,"title",S.u=ne),re!==S.c&&t.setAttribute(U,"aria-label",S.c=re),ie!==S.w&&(U.disabled=S.w=ie),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0}),P})()}function k(i){const b=()=>y().rows.get(i.id),l=d.createMemo(()=>r.chat(b())),p=b().server,h=()=>n.servers.get(p),M=()=>r.active(i.id),F=()=>g.isSelected(i.id),O=()=>b().children,K=()=>!V(i.id),P=d.createMemo(()=>{var B;return(B=l().title)==null?void 0:B.trim()}),A=()=>P()||n.t("untitled"),$=()=>({key:i.id,server:p,sessionID:l().id,time:l().time,title:P()}),_=d.createMemo(()=>r.modelFor(p,l())),Y=()=>{var T;const B=(T=_())==null?void 0:T.family;return B?n.icons[B]:_()?"models":"comment"},te=d.createMemo(()=>i.depth?A().match(/^(.+) \(fork #(\d+)\)$/):null),G=d.createMemo(()=>je(b(),y().rows,!K(),j)),U=()=>{var T;const{outcome:B}=l();return((T=G())==null?void 0:T.status)??(B==="succeeded"?"done":B)},S=()=>{const B=G();if(B&&B.row.key!==i.id)return a(B);const T=U();return T?n.t(`status.${T}`):""},R=()=>n.t(K()?"collapse":"expand",{name:A()});return(()=>{var B=jt(),T=B.firstChild,N=T.firstChild,Z=N.firstChild,oe=Z.nextSibling,J=N.nextSibling;return T.$$keydown=C=>g.keydown(C,$),T.$$contextmenu=C=>g.show(C,$()),t.insert(T,t.createComponent(d.Show,{get when(){return O().length>0},get children(){var C=xt();return C.$$click=()=>s(i.id),t.insert(C,t.createComponent(o.Icon,{get name(){return K()?"chevron-down":"chevron-right"},size:"small"})),t.effect(H=>{var ee=K(),Q=R(),ne=R();return ee!==H.e&&t.setAttribute(C,"aria-expanded",H.e=ee),Q!==H.t&&t.setAttribute(C,"aria-label",H.t=Q),ne!==H.a&&t.setAttribute(C,"title",H.a=ne),H},{e:void 0,t:void 0,a:void 0}),C}}),N),N.$$click=()=>r.actions.open(b()),t.insert(Z,t.createComponent(o.Icon,{get name(){return Y()},size:"small"}),null),t.insert(Z,t.createComponent(d.Show,{get when(){var C;return(C=_())==null?void 0:C.fast},get children(){return Ct()}}),null),t.insert(oe,()=>{var C;return((C=te())==null?void 0:C[1])??A()}),t.insert(N,t.createComponent(d.Show,{get when(){return te()},children:C=>(()=>{var H=Mt();return H.firstChild,t.insert(H,()=>C()[2],null),H})()}),null),t.insert(N,t.createComponent(d.Show,{get when(){return r.pinned(i.id)},get children(){var C=St();return t.insert(C,t.createComponent(o.Icon,{name:"pin",size:"small"})),t.effect(()=>t.setAttribute(C,"aria-label",n.t("pinned"))),C}}),null),t.insert(N,t.createComponent(d.Show,{get when(){return U()},children:C=>t.createComponent(I,{get state(){return C()},get quiet(){return!G()},get label(){return S()}})}),null),t.insert(T,t.createComponent(d.Show,{get when(){return w().length},get children(){var C=At();return t.insert(C,t.createComponent(d.For,{get each(){return w()},children:H=>t.createComponent(d.ErrorBoundary,{fallback:null,get children(){return t.createComponent(H.Badge,{server:p,get sessionID(){return l().id},get title(){return A()}})}})})),C}}),J),J.$$click=C=>{C.detail<=1&&r.actions.run("archive",$())},t.insert(J,t.createComponent(o.Icon,{name:"archive"})),t.insert(B,t.createComponent(d.Show,{get when(){return t.memo(()=>O().length>0)()&&K()},get children(){var C=ze();return t.insert(C,t.createComponent(d.For,{get each(){return O()},children:H=>t.createComponent(k,{id:H,get depth(){return i.depth+1}})})),C}}),null),t.effect(C=>{var ye,ke,xe,Ce,Se;var H=i.depth,ee=!!(M()||!K()&&D().has(i.id)),Q=!!F(),ne=[A(),(ye=_())==null?void 0:ye.label,S()].filter(Boolean).join(`
`),re=(ke=_())==null?void 0:ke.label,ie=M()?"page":void 0,ae=(xe=_())==null?void 0:xe.family,ge=(Ce=_())==null?void 0:Ce.label,me=n.t("archiveChat",{name:A()}),be=n.t("archive"),we=!((Se=h())!=null&&Se.connected)||q[i.id];return H!==C.e&&t.setStyleProperty(B,"--ocft-depth",C.e=H),ee!==C.t&&T.classList.toggle("ocft-active",C.t=ee),Q!==C.a&&T.classList.toggle("ocft-selected",C.a=Q),ne!==C.o&&t.setAttribute(N,"title",C.o=ne),re!==C.i&&t.setAttribute(N,"aria-description",C.i=re),ie!==C.n&&t.setAttribute(N,"aria-current",C.n=ie),ae!==C.s&&t.setAttribute(Z,"data-family",C.s=ae),ge!==C.h&&t.setAttribute(Z,"title",C.h=ge),me!==C.r&&t.setAttribute(J,"aria-label",C.r=me),be!==C.d&&t.setAttribute(J,"title",C.d=be),we!==C.l&&(J.disabled=C.l=we),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),B})()}return(()=>{var i=$t(),b=i.firstChild,l=E;return typeof l=="function"?t.use(l,i):E=i,t.insert(i,t.createComponent(d.For,{get each(){return c()},children:p=>t.createComponent(d.Show,{get when(){return t.memo(()=>!!p.failed())()&&p.server.connected},get children(){var h=zt(),M=h.firstChild;return t.addEventListener(h,"click",p.retry,!0),t.insert(h,()=>n.t("failed"),M),t.insert(h,()=>n.t("retry"),null),h}})}),b),t.insert(i,t.createComponent(d.Show,{get when(){return t.memo(()=>!f().length)()&&!c().some(p=>p.failed())},get children(){var p=It();return t.insert(p,()=>n.t(c().some(h=>h.server.connected)?c().some(h=>h.server.connected&&h.loading())?"loading":"empty":"offline")),p}}),b),b.$$keydown=p=>{m.dragging()||Pt(p)},t.insert(b,t.createComponent(d.For,{get each(){return f()},children:p=>t.createComponent(u,{id:p})})),t.insert(i,t.createComponent(d.Show,{get when(){return m.marker()},children:p=>(()=>{var h=Dt();return t.effect(M=>{var F=`${p().top}px`,O=p().edge;return F!==M.e&&t.setStyleProperty(h,"top",M.e=F),O!==M.t&&t.setAttribute(h,"data-edge",M.t=O),M},{e:void 0,t:void 0}),h})()}),null),t.insert(i,()=>g.element,null),t.effect(p=>{var h=!!m.dragging(),M=n.t("tree");return h!==p.e&&i.classList.toggle("ocft-reordering",p.e=h),M!==p.t&&t.setAttribute(b,"aria-label",p.t=M),p},{e:void 0,t:void 0}),i})()}t.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const Et=`/* Only hide the adjacent native strip once the replacement actually rendered. */
#vertical-tabs-sidebar .ocft-host:has(.ocft-tree) + .flex.min-h-0.flex-1.flex-col.gap-1,
#vertical-tabs-sidebar div:has(> [data-slot="sidebar-search-input"]):has(+ .ocft-host .ocft-tree),
#vertical-tabs-sidebar:has(.ocft-host .ocft-tree) [data-action="vertical-tabs-new-session"] {
  display: none;
}

.ocft-host {
  --ocft-text: var(--v2-text-text-base, CanvasText);
  --ocft-subtle: var(--v2-text-text-muted, GrayText);
  --ocft-hover: var(--v2-overlay-simple-overlay-hover, #8882);
  --ocft-selected: var(--v2-overlay-simple-overlay-pressed, #8883);
  --ocft-line: var(--v2-border-border-muted, #8884);
  --ocft-focus: var(--v2-border-border-focus, Highlight);
  --ocft-target: 32px;
  --ocft-step: 16px;
  --ocft-arrow: 20px;
  --ocft-icon: 16px;
  --ocft-gap: 6px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  flex: 0 0 auto;
  color: var(--ocft-text);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  -webkit-app-region: no-drag;
  user-select: none;
}

.ocft-host:has(.ocft-tree) {
  flex: 1 1 0;
}

.ocft-host button {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  margin: 0;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: start;
  background: transparent;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  -webkit-app-region: no-drag;
}

.ocft-host button:focus-visible {
  outline: 1px solid var(--ocft-focus);
  outline-offset: -1px;
}

.ocft-host button:disabled {
  opacity: 0.5;
  cursor: default;
}

.ocft-host svg { flex: none; pointer-events: none; }

.ocft-toolbar {
  container-type: inline-size;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  gap: 4px;
  margin: 0 6px 8px 0;
  color: var(--ocft-subtle);
}

.ocft-toolbar .ocft-add-project {
  height: var(--ocft-target);
  justify-content: start;
  padding-inline: 4px 8px;
  gap: 8px;
  font-weight: 500;
}

.ocft-heading {
  padding-inline-start: 8px;
  font-size: 12px;
  font-weight: 500;
}

.ocft-switch {
  display: flex;
  flex: none;
  padding: 2px;
  background: var(--ocft-hover);
  border-radius: 9px;
}

.ocft-switch button {
  width: 30px;
  height: 28px;
  color: var(--ocft-subtle);
}

.ocft-toolbar button:enabled:hover {
  background: var(--ocft-hover);
  color: var(--ocft-text);
}
.ocft-switch button[aria-pressed="true"],
.ocft-switch button[aria-pressed="true"]:hover {
  background: var(--v2-background-bg-base, Canvas);
  color: var(--ocft-text);
  box-shadow: 0 1px 3px #0001, 0 0 0 1px var(--ocft-line);
}

@container (width < 226px) {
  .ocft-toolbar .ocft-add-project {
    font-size: 12px;
    gap: 6px;
    padding-inline: 8px 2px;
  }
  .ocft-switch button { width: 28px; }
}
@container (width < 204px) {
  .ocft-toolbar .ocft-add-project { padding-inline: 5px 0; }
  .ocft-toolbar .ocft-add-project svg { display: none; }
}

.ocft-tree {
  container-type: inline-size;
  position: relative;
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  padding-inline-end: 6px;
  scrollbar-width: thin;
  scroll-padding: calc(var(--ocft-target) + 2px) 0 6px;
}

.ocft-host .ocft-notice {
  padding: 12px 6px;
  font-size: 12px;
  color: var(--ocft-subtle);
}

.ocft-host button.ocft-notice:hover { color: var(--ocft-text); }
.ocft-tree :is(ul, li) { margin: 0; padding: 0; list-style: none; }
.ocft-tree .ocft-project + .ocft-project { margin-top: 4px; }
.ocft-tree .ocft-project:has(> ul) + .ocft-project { margin-top: 8px; }

.ocft-row {
  --ocft-reveal: 0;
  --ocft-action: var(--ocft-reveal);
  --ocft-more: 0;
  --ocft-badge: 0px;
  position: relative;
  display: flex;
  align-items: center;
  height: var(--ocft-target);
  border-radius: 8px;
}

/* Actions take space only when visible. */
.ocft-row:is(:hover, :has(:focus-visible), .ocft-selected) { --ocft-reveal: 1; }
@media (hover: none) { .ocft-row { --ocft-reveal: 1; } }
.ocft-current-project,
.ocft-project:only-child > .ocft-project-heading,
.ocft-project-heading:has(.ocft-add .ocft-spinner) { --ocft-action: 1; }
.ocft-row:has(.ocft-status:not(.ocft-quiet)),
.ocft-row:is(:hover, :has(:focus-visible)):has(.ocft-status) { --ocft-badge: 26px; }

.ocft-row .ocft-name {
  flex: 1 1 0;
  height: 100%;
  justify-content: start;
  padding-inline-end: calc(6px + var(--ocft-badge) + (var(--ocft-action) + var(--ocft-more)) * var(--ocft-target));
}

.ocft-tree .ocft-project-heading {
  --ocft-more: var(--ocft-reveal);
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--v2-background-bg-deep, Canvas);
  border-radius: 0;
}

.ocft-project-heading .ocft-name {
  gap: 0;
  font-weight: 500;
  color: var(--ocft-text);
}
.ocft-current-project .ocft-name { font-weight: 560; }
.ocft-tree .ocft-current-project .ocft-name[aria-expanded="false"] {
  background: var(--ocft-selected);
}

.ocft-chevron, .ocft-grip {
  display: grid;
  place-items: center;
  height: 100%;
  flex: 0 0 var(--ocft-arrow);
  color: var(--ocft-subtle);
}
.ocft-grip { flex-basis: var(--ocft-icon); }
.ocft-project-heading :is(.ocft-label, .ocft-server) { margin-inline-start: var(--ocft-gap); }
.ocft-tree:not(.ocft-reordering) .ocft-project-heading:is(:hover, .ocft-selected) .ocft-name { background: var(--ocft-hover); }
.ocft-project-heading .ocft-name:not([aria-expanded], .ocft-movable) { cursor: default; }
.ocft-project-heading .ocft-movable { touch-action: none; }
.ocft-movable .ocft-grip, .ocft-movable:not([aria-expanded]) { cursor: grab; }
.ocft-movable:is(:hover, :focus-visible) .ocft-grip > * { display: none; }
.ocft-movable:is(:hover, :focus-visible) .ocft-grip::before {
  content: "";
  width: 10px;
  height: 15px;
  background: radial-gradient(circle, currentColor 1.1px, transparent 1.35px) 0 0 / 5px 5px;
}

/* Keep every heading and subtree in place until the drop. */
.ocft-reordering { overflow-anchor: none; }
.ocft-reordering, .ocft-reordering .ocft-row .ocft-name, .ocft-reordering .ocft-movable .ocft-grip { cursor: grabbing; }
.ocft-dragging .ocft-project-heading .ocft-name {
  background: var(--ocft-hover);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ocft-focus) 45%, transparent);
}
.ocft-dragging .ocft-grip { color: var(--ocft-focus); }
.ocft-dragging > ul { opacity: 0.6; }
.ocft-drop-line {
  position: absolute;
  z-index: 3;
  inset-inline: 8px 10px;
  margin-top: -1px;
  height: 2px;
  border-radius: 2px;
  color: var(--ocft-focus);
  background: currentColor;
  pointer-events: none;
}
.ocft-drop-line::before {
  content: "";
  position: absolute;
  inset-inline-start: -3px;
  top: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.ocft-drop-line[data-edge]::after {
  content: "";
  position: absolute;
  inset-inline-end: 0;
  width: 8px;
  height: 8px;
  border-inline-end: 2px solid;
  border-block-end: 2px solid;
}
.ocft-drop-line[data-edge="top"]::after { top: 3px; rotate: 225deg; }
.ocft-drop-line[data-edge="bottom"]::after { bottom: 3px; rotate: 45deg; }

/* Top-level model marks align with the project label. Only forks indent further. */
.ocft-children > li {
  position: relative;
  --ocft-indent: min((var(--ocft-depth, 0) + 1) * var(--ocft-step), 30%);
}
@container (width < 235px) {
  .ocft-roots { --ocft-step: 14px; --ocft-arrow: 18px; --ocft-gap: 5px; }
}
@container (width < 205px) {
  .ocft-roots { --ocft-step: 12px; --ocft-arrow: 16px; }
  .ocft-children > li { --ocft-indent: min((var(--ocft-depth, 0) + 1) * var(--ocft-step), 25%); }
}
.ocft-children > li::before, .ocft-children > li:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-inline-start: calc(var(--ocft-indent) - var(--ocft-step) + var(--ocft-arrow) / 2);
  border-inline-start: 1px solid var(--ocft-line);
  pointer-events: none;
}
.ocft-children > li::before {
  top: 0;
  width: 8px;
  height: calc(var(--ocft-target) / 2);
  border-block-end: 1px solid var(--ocft-line);
  border-end-start-radius: 6px;
}
.ocft-children > li:not(:last-child)::after { inset-block: calc(var(--ocft-target) / 2 - 6px) 0; }
.ocft-node:not(:has(> .ocft-chat > .ocft-disclosure))::before { width: calc(var(--ocft-step) + 4px); }

.ocft-chat {
  color: color-mix(in srgb, var(--ocft-text) 76%, var(--ocft-subtle));
}

.ocft-chat .ocft-name {
  container: ocft-name / inline-size;
  padding-inline-start: calc(var(--ocft-indent) + var(--ocft-arrow) + var(--ocft-gap));
}
.ocft-extras { display: none; }
.ocft-extras:has(> *) {
  display: flex;
  flex: none;
  order: 1;
  gap: 2px;
  padding-inline-end: 4px;
}
/* The hovered action must never replace a clickable badge under the pointer.
   Keep extensions on the outside and reveal the archive button to their left. */
.ocft-chat:has(> .ocft-extras > *) .ocft-name { padding-inline-end: 3px; }
.ocft-chat:has(> .ocft-extras > *) .ocft-status {
  position: static;
  flex: none;
  margin-inline: auto 4px;
}
.ocft-chat:has(> .ocft-extras > *) > button.ocft-archive {
  position: relative;
  width: calc(var(--ocft-action) * var(--ocft-target));
  flex: none;
  overflow: hidden;
}
/* Measure the space left after indentation, status and hover actions. */
@container ocft-name (width < 96px) {
  .ocft-count + .ocft-pin { display: none; }
}
@container ocft-name (width < 72px) {
  .ocft-chat :is(.ocft-count, .ocft-pin) { display: none; }
}
.ocft-chat:is(:hover, .ocft-selected) {
  background: var(--ocft-hover);
  color: var(--ocft-text);
}
.ocft-chat.ocft-active {
  background: var(--ocft-selected);
  color: var(--ocft-text);
  font-weight: 500;
}

.ocft-model {
  position: relative;
  display: grid;
  place-items: center;
  flex: 0 0 var(--ocft-icon);
  height: var(--ocft-icon);
  color: var(--ocft-subtle);
}
.ocft-model[data-family] { color: color-mix(in srgb, currentColor 50%, var(--ocft-text)); }
.ocft-model:is([data-family="claude"], [data-family="mistral"]) { color: light-dark(#bd5835, #e89470); }
.ocft-model:is([data-family="deepseek"], [data-family="meta"], [data-family="gemma"]) { color: light-dark(#3264d9, #74a1ff); }
.ocft-model:is([data-family="gemini"], [data-family="qwen"]) { color: light-dark(#6b5cda, #a899ff); }
.ocft-fast {
  position: absolute;
  inset-inline-end: -3px;
  bottom: -2px;
  width: 8px;
  height: 11px;
  fill: light-dark(#ab6400, #f8c460);
  stroke: var(--v2-background-bg-deep, Canvas);
  stroke-width: 2px;
  stroke-linejoin: round;
  paint-order: stroke;
  overflow: visible;
}

.ocft-pin { display: flex; color: var(--ocft-subtle); }
.ocft-status {
  position: absolute;
  inset-inline-end: 8px;
  inset-block-start: calc(50% - 8px);
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ocft-subtle);
}
.ocft-chat .ocft-status {
  inset-inline-end: calc(8px + var(--ocft-action) * var(--ocft-badge));
}
.ocft-chat:not(:hover, :has(:focus-visible)) .ocft-status.ocft-quiet { visibility: hidden; }
.ocft-status:is([data-status="approval"], [data-status="question"]) {
  color: var(--v2-state-fg-warning, light-dark(#a35600, #f8bc54));
}
.ocft-status[data-status="failed"] { color: var(--v2-state-fg-danger, light-dark(#b32922, #ff948c)); }
.ocft-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--v2-background-bg-accent, #528dff);
}

.ocft-label, .ocft-server {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ocft-server { max-width: 35%; }
.ocft-count, .ocft-server {
  font-size: 11px;
  font-weight: 400;
  color: var(--ocft-subtle);
  font-variant-numeric: tabular-nums;
}

.ocft-row > button:not(.ocft-name) {
  position: absolute;
  display: grid;
  place-items: center;
  width: var(--ocft-target);
  height: 100%;
  color: var(--ocft-subtle);
}

.ocft-row .ocft-disclosure {
  inset-inline-start: calc(var(--ocft-indent) + var(--ocft-arrow) - var(--ocft-target));
  padding-inline-start: calc(var(--ocft-target) - var(--ocft-arrow));
}
.ocft-row .ocft-add { inset-inline-end: var(--ocft-badge); }
.ocft-row .ocft-archive { inset-inline-end: 0; }
.ocft-row :is(.ocft-add, .ocft-archive) { opacity: var(--ocft-action); }
.ocft-row :is(.ocft-add, .ocft-archive):disabled { opacity: calc(0.5 * var(--ocft-action)); }
.ocft-row .ocft-more {
  inset-inline-end: calc(var(--ocft-badge) + var(--ocft-target));
  opacity: var(--ocft-more);
}
.ocft-row > button:not(.ocft-name):enabled:hover {
  color: var(--ocft-text);
}
.ocft-row > button:not(.ocft-name):enabled:hover::before {
  content: "";
  position: absolute;
  inset: 4px;
  background: var(--ocft-selected);
  border-radius: 6px;
}
.ocft-row button.ocft-disclosure:enabled:hover::before {
  inset-block: 6px;
  inset-inline: calc(var(--ocft-target) - var(--ocft-arrow)) 0;
  border-radius: 5px;
}

.ocft-spinner {
  flex: none;
  width: 12px;
  height: 12px;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ocft-rotate 0.8s linear infinite;
}

@keyframes ocft-rotate { to { transform: rotate(1turn); } }
@media (prefers-reduced-motion: reduce) {
  .ocft-spinner { animation: none; }
}

.ocft-menu {
  position: fixed;
  inset: auto;
  margin: 0;
  min-width: 188px;
  max-width: calc(100vw - 8px);
  max-height: calc(100vh - 8px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px;
  color: var(--ocft-text);
  background: var(--v2-background-bg-base, Canvas);
  border: 1px solid var(--ocft-line);
  border-radius: 9px;
  box-shadow: 0 3px 14px #0002, 0 1px 3px #0001;
  font-size: 13px;
}

.ocft-menu button {
  width: 100%;
  min-height: var(--ocft-target);
  justify-content: start;
  gap: 9px;
  padding: 6px 9px;
}

.ocft-menu [role="separator"] {
  height: 1px;
  margin: 4px 6px;
  background: var(--ocft-line);
}
.ocft-menu button:not(.ocft-danger) svg { color: var(--ocft-subtle); }
.ocft-menu button.ocft-danger { color: var(--text-on-critical-weak, light-dark(#b32922, #ff948c)); }
.ocft-menu button:enabled:is(:hover, :focus-visible) { background: var(--ocft-hover); }
`;var qt=t.template("<button class=ocft-add-project type=button><span class=ocft-label>"),Ft=t.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),Vt=t.template("<span class=ocft-heading>"),Bt=t.template("<button class=ocft-notice> · ");const Ht=X.Plugin.define({icons:Ue,stores:{folders:X.Store.global(W.Schema.Array(W.Schema.String),[]),hiddenProjects:X.Store.global(W.Schema.Array(W.Schema.String),[]),projectOrder:X.Store.global(W.Schema.Array(W.Schema.String),[]),marks:X.Store.global(W.Schema.Struct({pinned:W.Schema.Array(W.Schema.String),unread:W.Schema.Array(W.Schema.String)}),{pinned:[],unread:[]}),view:X.Store.global(W.Schema.Struct({tree:W.Schema.Boolean,collapsed:W.Schema.Array(W.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),Tt=X.Plugin.define({...Ht,setup(e){e.add(X.Style,Et);const n=e.stores.view,r=e.ui;function o(c){async function y(f){var D;const L=await((D=c.state)==null?void 0:D.projectActions.add());L&&requestAnimationFrame(()=>{var s,j;const V=(s=f.closest(".ocft-host"))==null?void 0:s.querySelectorAll(".ocft-project-heading");V&&((j=[...V].find(x=>x.dataset.project===L))==null||j.scrollIntoView({block:"nearest"}))})}return(()=>{var f=Ft(),L=f.firstChild,D=L.firstChild,V=D.nextSibling;return t.insert(f,t.createComponent(d.Show,{get when(){return c.state},get fallback(){return(()=>{var s=Vt();return t.insert(s,()=>e.t("sessions")),s})()},get children(){var s=qt(),j=s.firstChild;return s.$$click=x=>void y(x.currentTarget),t.insert(s,t.createComponent(r.Icon,{name:"folder-add-left"}),j),t.insert(j,()=>e.t("addProject")),t.effect(x=>{var E;var z=!((E=c.state)!=null&&E.projectActions.canAdd()),q=e.t("addProject");return z!==x.e&&(s.disabled=x.e=z),q!==x.t&&t.setAttribute(s,"title",x.t=q),x},{e:void 0,t:void 0}),s}}),L),D.$$click=()=>n.set({...n.value,tree:!1}),t.insert(D,t.createComponent(r.Icon,{name:"bullet-list"})),V.$$click=()=>n.set({...n.value,tree:!0}),t.insert(V,t.createComponent(r.Icon,{name:"filetree"})),t.effect(s=>{var j=e.t("view"),x=!n.value.tree,z=e.t("list"),q=e.t("list"),E=n.value.tree,m=e.t("tree"),g=e.t("tree");return j!==s.e&&t.setAttribute(L,"aria-label",s.e=j),x!==s.t&&t.setAttribute(D,"aria-pressed",s.t=x),z!==s.a&&t.setAttribute(D,"title",s.a=z),q!==s.o&&t.setAttribute(D,"aria-label",s.o=q),E!==s.i&&t.setAttribute(V,"aria-pressed",s.i=E),m!==s.n&&t.setAttribute(V,"title",s.n=m),g!==s.s&&t.setAttribute(V,"aria-label",s.s=g),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),f})()}function v(){const c=ft(e);return[t.createComponent(o,{state:c}),t.createComponent(Lt,{ctx:e,state:c})]}Re(()=>t.createComponent(d.Show,{get when(){return n.value.tree},get fallback(){return t.createComponent(o,{})},get children(){return t.createComponent(d.ErrorBoundary,{fallback:(c,y)=>(console.error(e.id,c),[t.createComponent(o,{}),(()=>{var f=Bt(),L=f.firstChild;return t.addEventListener(f,"click",y,!0),t.insert(f,()=>e.t("failed"),L),t.insert(f,()=>e.t("retry"),null),f})()]),get children(){return t.createComponent(v,{})}})}}))}});t.delegateEvents(["click"]);exports.default=Tt;
