"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),Q=require("@opencode/plugin/gui"),J=require("effect"),c=require("solid-js"),ce=require("solid-js/store"),Ie='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',je='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',ze='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',De='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',Le='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',Ee='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',Pe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',qe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',Fe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',Oe='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',Ve='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',_e='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',Te='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Be={claude:Ie,codex:je,deepseek:ze,gemini:De,gemma:Le,grok:Ee,kimi:Pe,meta:qe,minimax:Fe,mistral:Oe,openai:Ve,qwen:_e,zai:Te};function xe(){const n=document.getElementById("vertical-tabs-sidebar");return n==null?void 0:n.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function He(n){const[r,s]=c.createSignal(xe());let d;Q.createKeyed(r,v=>{const p=document.createElement("div");p.className="ocft-host",d=p,v.before(p),c.onCleanup(()=>{d=void 0,p.remove()}),e.insert(p,n())});const m=new MutationObserver(()=>{const v=r();if(v!=null&&v.isConnected){d&&d.nextElementSibling!==v&&v.before(d);return}s(xe())});m.observe(document.body,{childList:!0,subtree:!0}),c.onCleanup(()=>m.disconnect())}const Ce={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function de(n){const r=n.time;return(r==null?void 0:r.idle)!==void 0&&(r.viewed===void 0||r.idle>r.viewed)}function Ue(n,r){var d,m;let s;for(const v of new Set([r,...n.family(r)])){if((d=n.permission.list(v))!=null&&d.length)return"approval";(m=n.form.list(v))!=null&&m.some(({metadata:p})=>(p==null?void 0:p.kind)==="question"||(p==null?void 0:p.kind)==="websearch.provider"||(p==null?void 0:p.kind)==="mcp-elicitation")&&(s="question"),!s&&(n.status(v)==="running"||n.pending.list(v).some(p=>p.type!=="synthetic"))&&(s="working")}return s}function Ke(n,r,s){var d;if(((d=n.time)==null?void 0:d.archived)===void 0){if(s)return"unread";if(!(r||!de(n)))return n.outcome==="failed"?"failed":n.outcome==="succeeded"?"done":"unread"}}function Se(n,r,s,d){let m;const v=[n];for(const p of v){const $=p.sessionID&&d(p);if($&&(!m||Ce[$]>Ce[m.status])&&(m={row:p,status:$}),s)for(const E of p.children)v.push(r.get(E))}return m}var Re=e.template("<button type=button role=menuitem>"),Ne=e.template("<div class=ocft-menu popover=manual role=menu>"),se=e.template("<div role=separator>");const We={fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",close:"close",closeOthers:"sessions-stack",closeAfter:"arrow-down-to-line",archive:"archive",restore:"arrow-up",delete:"trash"};function Ye(n,r,s){const d=n.ui,m=n.stores.marks,[v,p]=c.createSignal(),[$,E]=c.createSignal(),[x,T]=c.createSignal(),g=i=>m.value.pinned.includes(i),l=i=>m.value.unread.includes(i),S=i=>l(i.key)||de(i),D=()=>n.tabs.list().findIndex(i=>{var y,t;return((y=i.session)==null?void 0:y.key)===((t=v())==null?void 0:t.key)});let k,P;function A(i){m.value.unread.includes(i)&&m.update(y=>{y.unread=y.unread.filter(t=>t!==i)})}function U(){k.hidePopover(),P=void 0,p(void 0)}Q.createKeyed(v,()=>{var o;const i=new AbortController,y={capture:!0,signal:i.signal},t=f=>{const u=f.composedPath();u.includes(k)||P&&u.includes(P)||U()};document.addEventListener("pointerdown",t,y),document.addEventListener("focusin",t,y),(o=k.parentElement)==null||o.addEventListener("scroll",U,{signal:i.signal}),window.addEventListener("blur",U,{signal:i.signal}),c.onCleanup(()=>i.abort())});function C(i,y){var M;i.preventDefault(),i.stopPropagation();const t=i.currentTarget;if(i.type==="click"&&P===t)return U();P=i.type==="click"?t:void 0;const o=t.getBoundingClientRect(),f=i.type==="contextmenu"&&(i.clientX||i.clientY),u=f?i.clientX:o.right,a=f?i.clientY:o.bottom+3;p(y),k.showPopover(),k.style.left=`${Math.max(4,Math.min(u,innerWidth-k.offsetWidth-4))}px`,k.style.top=`${Math.max(4,Math.min(a,innerHeight-k.offsetHeight-4))}px`,(M=k.querySelector("button:enabled"))==null||M.focus({preventScroll:!0})}function w(i,y){const t=[...n.tabs.list()],o=t.findIndex(u=>{var a;return((a=u.session)==null?void 0:a.key)===i});if(o<0)return;const f=y==="close"?[t[o]]:y==="closeAfter"?t.slice(o+1):t.filter((u,a)=>a!==o);for(const u of f)n.tabs.close(u.key)}async function I(i,y){var a,M,L,K,N,O;if(!y.sessionID||n.signal.aborted)return;const{key:t}=y,o=y.sessionID,f=n.servers.get(y.server);if(!(f!=null&&f.connected))return;const u={signal:n.signal};try{if(i==="showInList"){A(t),n.tabs.open({server:y.server,id:o},{focus:!0}),n.stores.view.update(z=>{z.tree=!1});return}if(i==="close"||i==="closeOthers"||i==="closeAfter")return w(t,i);if(i==="pin"||i==="unpin"){m.update(z=>{z.pinned=z.pinned.filter(q=>q!==t),i==="pin"&&z.pinned.unshift(t)});return}if(i==="markUnread"){m.update(z=>{z.unread.includes(t)||z.unread.push(t)});return}if(i==="markRead"){const z=(a=y.time)==null?void 0:a.idle;z!==void 0&&de(y)&&(await f.client.session.view({sessionID:o,idle:z},u),(M=s(y.server))==null||M.updateTime(o,{viewed:z})),A(t);return}if(i==="archive"||i==="restore"){const z=i==="archive";if(await f.client.session.update({sessionID:o,archived:z},u),n.signal.aborted)return;(L=s(y.server))==null||L.updateTime(o,{archived:z?Date.now():void 0}),z&&(w(t,"close"),n.toast.show({title:n.t("archived"),description:y.title||n.t("untitled"),actions:[{label:n.t("undo"),run:()=>void I("restore",y)}]}));return}if(i==="delete"){if(!await n.dialogs.confirm({title:n.t("deleteTitle"),description:n.t("deleteDescription",{name:y.title||n.t("untitled")}),confirm:n.t("deleteConfirm"),danger:!0})||n.signal.aborted||(await f.client.session.remove({sessionID:o},u),n.signal.aborted))return;(K=s(y.server))==null||K.forget(o),w(t,"close"),m.update(q=>{q.pinned=q.pinned.filter(X=>X!==t),q.unread=q.unread.filter(X=>X!==t)});return}if(i==="export"){T(t);const z=await f.client.experimental.session.export({sessionID:o},u);if(n.signal.aborted)return;const q=(N=z.info.title)==null?void 0:N.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await n.system.save({name:`${q||o}.json`,content:JSON.stringify(z,null,2)});return}if(i==="rename"){const z=(O=await n.dialogs.prompt({title:n.t("rename"),value:y.title,submit:n.t("save")}))==null?void 0:O.trim();z&&z!==y.title&&await f.client.session.update({sessionID:o,title:z},u);return}E(t);const V=await f.client.session.fork({sessionID:o},u);if(n.signal.aborted)return;r(f,V)}catch(V){if(n.signal.aborted)return;const z=V instanceof Error?V.message:String(V);n.toast.show({variant:"error",title:n.t(i==="fork"?"forkFailed":i==="rename"?"renameFailed":"actionFailed"),description:z.includes("Cannot fork empty session")?n.t("forkEmpty"):z})}finally{i==="fork"&&E(void 0),i==="export"&&T(void 0)}}function F(i){var u;if(i.key==="Escape"){i.preventDefault(),i.stopPropagation();const a=P;U(),a==null||a.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(i.key))return;i.preventDefault();const y=[...k.querySelectorAll("button:enabled")],t=y.findIndex(a=>a===document.activeElement),o=i.key==="ArrowDown"?1:-1,f=i.key==="Home"?0:i.key==="End"?y.length-1:t+o;(u=y[(f+y.length)%y.length])==null||u.focus()}function j(i){const y=()=>{const t=v(),o=i.action;U(),t&&I(o,t)};return(()=>{var t=Re();return t.$$click=y,e.insert(t,e.createComponent(d.Icon,{get name(){return We[i.action]}}),null),e.insert(t,()=>n.t(i.action==="fork"&&$()?"forking":i.action),null),e.effect(o=>{var f=i.disabled,u=i.title,a=i.action==="delete";return f!==o.e&&(t.disabled=o.e=f),u!==o.t&&e.setAttribute(t,"title",o.t=u),a!==o.a&&t.classList.toggle("ocft-danger",o.a=a),o},{e:void 0,t:void 0,a:void 0}),t})()}return{show:C,pending:$,selected:v,pinned:g,manuallyUnread:l,clearUnread:A,element:(()=>{var i=Ne();i.$$keydown=F;var y=k;return typeof y=="function"?e.use(y,i):k=i,e.insert(i,e.createComponent(c.Show,{get when(){return v()},children:t=>[e.createComponent(c.Show,{get when(){var o;return((o=t().time)==null?void 0:o.archived)===void 0},get fallback(){return e.createComponent(j,{action:"restore"})},get children(){return e.createComponent(j,{action:"fork",get disabled(){return!!$()}})}}),e.createComponent(j,{action:"rename"}),e.createComponent(j,{action:"export",get disabled(){return!!x()}}),e.createComponent(c.Show,{get when(){var o;return((o=t().time)==null?void 0:o.archived)===void 0},get children(){return[se(),e.createComponent(j,{get action(){return g(t().key)?"unpin":"pin"}}),e.createComponent(j,{get action(){return S(t())?"markRead":"markUnread"}}),e.createComponent(j,{action:"showInList"})]}}),e.createComponent(c.Show,{get when(){return D()>=0},get children(){return[se(),e.createComponent(j,{action:"close"}),e.createComponent(j,{action:"closeOthers",get disabled(){return n.tabs.list().length<2}}),e.createComponent(j,{action:"closeAfter",get disabled(){return D()===n.tabs.list().length-1},get title(){return n.t("tabOrder")}})]}}),se(),e.createComponent(c.Show,{get when(){var o;return((o=t().time)==null?void 0:o.archived)===void 0},get children(){return e.createComponent(j,{action:"archive"})}}),e.createComponent(j,{action:"delete"})]})),e.effect(()=>{var t;return e.setAttribute(i,"aria-label",((t=v())==null?void 0:t.title)||n.t("untitled"))}),i})()}}e.delegateEvents(["click","keydown"]);function ie(n){const r=n.slice(n.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(r))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(r))return"openai";if(/\bclaude\b/.test(r))return"claude";if(/\bgemini\b/.test(r))return"gemini";if(/\bgemma\d*\b/.test(r))return"gemma";if(/\bdeepseek\b/.test(r))return"deepseek";if(/\bgrok\b/.test(r))return"grok";if(/\bqwen\d*\b/.test(r))return"qwen";if(/\bkimi\b/.test(r))return"kimi";if(/\bllama\d*\b/.test(r))return"meta";if(/\bminimax\b/.test(r))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(r))return"mistral";if(/\bglm\b/.test(r))return"zai"}const Ae=new WeakMap;function Ge(n,r){let s=Ae.get(r);return s||(s=new Map(r.map(d=>[`${d.providerID}
${d.id}`,d])),Ae.set(r,s)),s.get(`${n.providerID}
${n.id}`)}function Xe(n,r,s){var x,T,g;const d=r&&Ge(n,r),m=((x=s==null?void 0:s.find(l=>l.id===n.providerID))==null?void 0:x.name)||n.providerID,v=(d==null?void 0:d.name)||n.id,p=ie(n.id)??(d&&(ie(d.modelID)??ie(d.family??"")??ie(v))),$=((g=(T=d==null?void 0:d.experimental)==null?void 0:T.speed)==null?void 0:g.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(n.id.split("/").at(-1)),E=[v,$&&!/\bfast\b/i.test(v)&&"Fast",m,n.variant].filter(Boolean).join(" · ");return{family:p,fast:$,label:E}}function Je(n,r,s){const d=new Set(r),m=new Set(s),v=new Set(n);return[...n.filter(p=>!m.has(p)&&!d.has(p)),...s.filter(p=>v.has(p)&&!d.has(p)),...d]}function Ze(n,r,s,d=s){let m=0;for(let v=0;v<n.length;v++){if(v===s)continue;const p=n[v]+(v<s?4:-4)+(m<d?-2:2);if(r<p)break;m++}return m}function Qe(n,r,s){if(r===s.key||!n.includes(r))return;const d=n.filter(p=>p!==r),m=d.indexOf(s.key);if(m<0)return;const v=s.side==="before"?m:m+1;if(n[v]!==r)return d.splice(v,0,r),d}function et(n,r,s){const[d,m]=c.createSignal(),[v,p]=c.createSignal();let $,E=!1;c.onCleanup(()=>$==null?void 0:$());function x(l){const S=r();return l.length===S.length&&l.every((D,k)=>D===S[k])}c.createEffect(()=>{const l=d();l&&!x(l.keys)&&($==null||$())});function T(l,S){if(l.button!==0||!l.isPrimary||l.ctrlKey)return;$==null||$(),E=!1;const D=r(),k=D.indexOf(S);if(D.length<2||k<0||l.target.closest(".ocft-chevron"))return;const P=l.currentTarget,A=n(),U=[...A.querySelectorAll(".ocft-roots > .ocft-project")],C=U.map(O=>O.firstElementChild),{pointerId:w,clientY:I}=l,F=new AbortController,j={signal:F.signal,capture:!0};let i=l,y=0,t=0,o=0,f=0;const u=A.scrollTop;let a=k;function M(){d()&&!y&&(y=requestAnimationFrame(K))}function L(O,V,z){const q=Math.min(30,O.height/4),X=Math.max(0,V-O.bottom+q)-Math.max(0,O.top+q-V),te=V-I+A.scrollTop-u,Z=X*te>0?Math.sign(X):0;Z!==f&&(f=Z,o=z);const _=Math.min(32,z-t);if(t=z,!Z)return;if(z-o<160)return M();const b=A.scrollTop;A.scrollTop+=Z*(X/q)**2*_*.36,b!==A.scrollTop&&M()}function K(O){var h,H,G,ee;y=0;const V=A.getBoundingClientRect(),{clientX:z,clientY:q}=i;if(!(z>=V.left&&z<=V.right&&q>=V.top&&q<=V.bottom)){f=0,a=k,p(void 0);return}O!==void 0&&L(V,q,O);const te=C.map(ne=>{const oe=ne.getBoundingClientRect();return(oe.top+oe.bottom)/2});if(a=Ze(te,q,k,a),a===k){p(void 0);return}const Z=a<k?a:a+1,_=(h=U[Z-1])==null?void 0:h.getBoundingClientRect().bottom,b=(H=U[Z])==null?void 0:H.getBoundingClientRect().top,B=_===void 0?b:b===void 0?_:(_+b)/2,Y=Math.max(4,Math.min(B-V.top,V.height-4)),W=Math.round(A.scrollTop+Y),R=B<V.top?"top":B>V.bottom?"bottom":void 0;(((G=v())==null?void 0:G.top)!==W||((ee=v())==null?void 0:ee.edge)!==R)&&p({top:W,edge:R})}function N(O=!1){F.abort(),cancelAnimationFrame(y),P.hasPointerCapture(w)&&P.releasePointerCapture(w),$=void 0,p(void 0);try{if(!O||a===k||!x(D))return;const V=A.scrollTop;s(S,{key:D[a],side:a<k?"before":"after"}),A.scrollTop=V,matchMedia("(prefers-reduced-motion: reduce)").matches||P.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{m(void 0)}}$=()=>N(),P.setPointerCapture(w),window.addEventListener("pointermove",O=>{if(O.pointerId===w){if(!E){if(Math.abs(O.clientY-I)<6)return;if(E=!0,!x(D))return N();m({keys:D,source:S})}i=O,M()}},j),window.addEventListener("pointerup",O=>{O.pointerId===w&&(cancelAnimationFrame(y),i=O,d()&&K(),N(!0))},j),window.addEventListener("keydown",O=>{O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),E=!0,N())},j),window.addEventListener("blur",$,{signal:F.signal});for(const O of["pointercancel","lostpointercapture"])window.addEventListener(O,V=>{V.pointerId===w&&N()},j);A.addEventListener("scroll",M,j)}function g(l,S){if(!l.altKey||l.metaKey||l.ctrlKey||$||l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault(),l.stopPropagation();const D=l.key==="ArrowUp",k=r()[r().indexOf(S)+(D?-1:1)];if(!k)return;const P=l.currentTarget;s(S,{key:k,side:D?"before":"after"}),P.focus({preventScroll:!0}),P.scrollIntoView({block:"nearest"})}return{dragging:()=>{var l;return(l=d())==null?void 0:l.source},marker:v,start:T,keydown:g,clicked:l=>!E||l.detail===0}}async function tt(n,r){const s=[];let d;do{const m=await n.session.list({parentID:null,order:"desc",limit:500,cursor:d},{signal:r});if(s.push(...m.data),!m.data.length||m.cursor.next===d)break;d=m.cursor.next??void 0}while(d);return s}function nt(n){const[r,s]=c.createSignal([]),d=c.createMemo(()=>{const w=r(),I=new Set(w.map(F=>F.id));return[...w,...n.data.project.list().filter(F=>!I.has(F.id))]}),[m,v]=c.createSignal([]),[p,$]=c.createSignal(!0),[E,x]=c.createSignal(!1),[T,g]=c.createSignal(0),l=new Map,S=new Map,[D,k]=ce.createStore({});function P(w,I){k(w,{id:I.id,providerID:I.providerID,variant:I.variant})}function A(w){const I=(S.get(w)??0)+1;return S.set(w,I),I}function U(w,I){if(A(w),I&&!I.parentID)l.set(w,I);else if(k(w,void 0),!l.delete(w))return;v([...l.values()])}function C(w,I){const F=l.get(w);F&&U(w,{...F,time:{...F.time,...I}})}return Q.createKeyed(()=>n.connected&&{data:n.data,client:n.client,attempt:T()},({data:w,client:I})=>{const F=new AbortController,{signal:j}=F;c.onCleanup(()=>F.abort()),S.clear(),k(ce.reconcile({})),$(!0),x(!1);const{session:i}=w,y=c.untrack(()=>[...i.permission.sessions(),...i.form.sessions()]),t=new Set;c.createEffect(()=>{for(const a of[...i.active(),...y])t.has(a)||(t.add(a),Promise.allSettled([i.permission.sync(a),i.form.sync(a),i.pending.sync(a)]))});const o=new Map;let f=!1;c.onCleanup(w.on("project.updated",({data:a})=>{o.set(a.id,a),f&&s([...o.values()])}));async function u(a){const M=A(a);try{const L=await I.session.get({sessionID:a},{signal:j});!j.aborted&&M===S.get(a)&&U(a,L)}catch{!j.aborted&&M===S.get(a)&&x(!0)}}c.onCleanup(w.on("session.created",a=>{a.data.parentID||u(a.data.sessionID)}));for(const a of["session.forked","session.moved","session.archived","session.unarchived","session.renamed","session.viewed"])c.onCleanup(w.on(a,M=>void u(M.data.sessionID)));c.onCleanup(w.on("session.deleted",a=>U(a.data.sessionID))),c.onCleanup(w.on("session.model.selected",({data:{sessionID:a,model:M}})=>{(!f||l.has(a))&&P(a,M)}));for(const a of["session.execution.succeeded","session.execution.failed","session.execution.interrupted","session.idle"])c.onCleanup(w.on(a,M=>{if(M.type==="session.execution.interrupted"&&M.data.reason==="shutdown")return;const L=M.data.sessionID;(!f||l.has(L))&&u(L)}));Promise.all([tt(I,j),I.project.list({archived:!0},{signal:j})]).then(([a,M])=>{if(!j.aborted){for(const L of M)o.has(L.id)||o.set(L.id,L);for(const L of l.keys())S.has(L)||l.delete(L);for(const L of a)S.has(L.id)||l.set(L.id,L);f=!0,c.batch(()=>{s([...o.values()]),v([...l.values()]),$(!1)})}},()=>{j.aborted||($(!1),x(!0))})}),{server:n,projects:d,sessions:m,loading:p,failed:E,selections:D,selectModel:P,updateTime:C,forget:w=>U(w),remember:w=>U(w.id,w),retry:()=>g(w=>w+1)}}function Me(n,r){return`${n}
${r}`}function ot(n){return n.split(/[/\\]/).filter(Boolean).at(-1)||n}function ae(n){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(n)?n.replaceAll("\\","/"):n).replace(/\/+$/,"")||"/"}function rt(n,r=[]){var x,T;const s=new Map,d=new Map,m=new Map(r.map((g,l)=>[g,l])),v=new Map,p=new Map;for(const{server:g,sessions:l,projects:S,folders:D=[]}of n){let k=function(C,w){var u;const I=C==="global"?void 0:P.get(C),F=ae((I==null?void 0:I.canonical)||w),j=A.get(F)??I,i=(j==null?void 0:j.id)??C,y=`project
${g}
${i==="global"?F:i}`,t=s.get(y);if(t)return t;const o=(j==null?void 0:j.canonical)||w,f={key:y,server:g,directory:o,title:((u=j==null?void 0:j.name)==null?void 0:u.trim())||ot(o),children:[],count:0};return s.set(y,f),f};const P=new Map(S.map(C=>[C.id,C])),A=new Map,U=new Set;for(const C of S){if(!C.canonical)continue;const w=ae(C.canonical);if(C.time.archived!==void 0){U.add(w);continue}const I=A.get(w);(!I||C.id!=="global"&&(I.id==="global"||C.time.active>I.time.active))&&A.set(w,C)}for(const C of l){if(C.parentID)continue;const w=C.location.directory;if(C.projectID==="global"){const i=ae(w);if(U.has(i)&&!A.has(i))continue}else if(((x=P.get(C.projectID))==null?void 0:x.time.archived)!==void 0)continue;const I=Me(g,C.id);if(v.has(I))continue;const F=k(C.projectID,w),j={key:I,server:g,directory:w,title:(T=C.title)==null?void 0:T.trim(),sessionID:C.id,time:C.time,outcome:C.outcome,model:C.model,children:[],count:0};if(C.time.archived!==void 0){const i=d.get(F.key)??[];i.push(j),d.set(F.key,i),p.has(F.key)||p.set(F.key,0);continue}p.set(F.key,Math.max(p.get(F.key)??0,C.time.updated)),F.count++,s.set(I,j),v.set(I,{row:j,group:F,updated:C.time.updated,forkOf:C.fork&&Me(g,C.fork.sessionID)})}for(const C of A.values()){const w=k(C.id,C.canonical);p.has(w.key)||p.set(w.key,C.time.active)}for(const C of D){const w=ae(C);if(A.has(w)||U.has(w))continue;const I=k("global",C);p.has(I.key)||p.set(I.key,0)}}for(const g of d.values())g.sort((l,S)=>{var D,k;return(((D=S.time)==null?void 0:D.archived)??0)-(((k=l.time)==null?void 0:k.archived)??0)});const $=[...v.values()].sort((g,l)=>(m.get(g.row.key)??m.size)-(m.get(l.row.key)??m.size)||l.updated-g.updated||g.row.key.localeCompare(l.row.key));for(const g of $){let l=g;const S=new Set;for(;!l.row.parent;){const{group:D,row:k,forkOf:P}=l;S.add(k.key);const A=P?v.get(P):void 0;if(!A||A.group!==D||S.has(A.row.key)){D.children.push(k.key),k.parent=D.key;break}A.row.children.push(k.key),k.parent=A.row.key,l=A}}return{projects:[...p].sort((g,l)=>l[1]-g[1]).map(([g])=>g),rows:s,archives:d}}function it(n,r){var m,v;const s=new Set;let d=(m=n.get(r))==null?void 0:m.parent;for(;d;)s.add(d),d=(v=n.get(d))==null?void 0:v.parent;return s}var $e=e.template("<span class=ocft-spinner>"),at=e.template("<span class=ocft-status role=img>"),ct=e.template("<span class=ocft-status-dot>"),st=e.template("<span class=ocft-server>"),le=e.template("<ul class=ocft-children>"),lt=e.template("<li class=ocft-archive><button type=button class=ocft-archive-toggle><span class=ocft-chevron aria-hidden=true></span><span class=ocft-label></span><span class=ocft-count>"),dt=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-add>'),ft=e.template("<button type=button class=ocft-disclosure>"),ut=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),ht=e.template("<span class=ocft-pin role=img>"),pt=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu>'),gt=e.template("<span class=ocft-count>#"),vt=e.template("<div class=ocft-notice role=status>"),mt=e.template("<div class=ocft-tree><ul class=ocft-roots>"),bt=e.template("<button type=button class=ocft-notice> · "),wt=e.template("<div class=ocft-drop-line aria-hidden=true>");function yt(n){var p,$,E;if(n.altKey||n.metaKey||n.ctrlKey||n.shiftKey||n.defaultPrevented)return;const r=".ocft-name:enabled, .ocft-archive-toggle",s=n.target.closest("li"),d=s==null?void 0:s.querySelector(r);if(!s||!d||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.key))return;if(n.preventDefault(),n.stopPropagation(),n.key==="ArrowUp"||n.key==="ArrowDown"){const x=[...n.currentTarget.querySelectorAll(r)];(p=x[x.indexOf(d)+(n.key==="ArrowUp"?-1:1)])==null||p.focus();return}const m=n.key==="ArrowRight",v=s.querySelector(":scope > .ocft-row > .ocft-disclosure")??d;if(v.ariaExpanded===String(!m))v.click(),d.focus({preventScroll:!0});else{const x=m?s.querySelector("ul"):($=s.parentElement)==null?void 0:$.closest("li");(E=x==null?void 0:x.querySelector(r))==null||E.focus()}}function kt(n){const{ctx:r}=n,{ui:s}=r,d=r.stores.view,m=c.createMemo(c.mapArray(()=>r.servers.list().map(t=>r.servers.get(t)).filter(t=>!!t),nt)),v=t=>m().find(o=>o.server.id===t),p=c.createMemo(()=>rt(m().map(({server:t,projects:o,sessions:f})=>({server:t.id,projects:o(),folders:t.builtin?r.stores.folders.value:void 0,sessions:f()})),r.stores.marks.value.pinned)),$=r.stores.projectOrder,E=c.createMemo(t=>Je(p().projects,$.value,t),[]),x=c.createMemo(()=>E().filter(t=>p().rows.has(t)));let T;const g=et(()=>T,x,(t,o)=>{const f=Qe(E(),t,o);f&&$.set(f)}),l=c.createMemo(()=>{var t,o,f;return((t=r.sessions.current())==null?void 0:t.key)??((f=(o=r.tabs.list().find(u=>u.active))==null?void 0:o.session)==null?void 0:f.key)}),S=c.createMemo(()=>it(p().rows,l()??"")),D=c.createMemo(()=>new Set(d.value.collapsed)),[k,P]=c.createSignal(),A=Ye(r,F,v);c.createEffect(()=>{var f,u;const t=r.sessions.current(),o=(f=r.screen.current())==null?void 0:f.composer.model();!(t!=null&&t.server.connected)||!o||(u=v(t.server.id))==null||u.selectModel(t.id,{id:o.modelID,providerID:o.providerID,variant:o.variant})});function U(t){const o=r.servers.get(t.server);if(o!=null&&o.connected){const f=Ue(o.data.session,t.sessionID);if(f)return f}return A.pending()===t.key?"forking":Ke(t,l()===t.key,A.manuallyUnread(t.key))}function C(t){return`${t.row.title||r.t("untitled")} — ${r.t(`status.${t.status}`)}`}function w(t){return(()=>{var o=at();return e.insert(o,e.createComponent(c.Switch,{get fallback(){return ct()},get children(){return[e.createComponent(c.Match,{get when(){return t.state==="working"||t.state==="forking"},get children(){return $e()}}),e.createComponent(c.Match,{get when(){return t.state==="approval"},get children(){return e.createComponent(s.Icon,{name:"shield",size:"small"})}}),e.createComponent(c.Match,{get when(){return t.state==="question"},get children(){return e.createComponent(s.Icon,{name:"comment",size:"small"})}}),e.createComponent(c.Match,{get when(){return t.state==="failed"},get children(){return e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(c.Match,{get when(){return t.state==="interrupted"},get children(){return e.createComponent(s.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(c.Match,{get when(){return e.memo(()=>!!t.quiet)()&&t.state==="done"},get children(){return e.createComponent(s.Icon,{name:"check",size:"small"})}})]}})),e.effect(f=>{var u=!!t.quiet,a=t.state,M=t.label,L=t.label;return u!==f.e&&o.classList.toggle("ocft-quiet",f.e=u),a!==f.t&&e.setAttribute(o,"data-status",f.t=a),M!==f.a&&e.setAttribute(o,"aria-label",f.a=M),L!==f.o&&e.setAttribute(o,"title",f.o=L),f},{e:void 0,t:void 0,a:void 0,o:void 0}),o})()}function I(t){const o=new Set(D());o.delete(t)||o.add(t),d.set({...d.value,collapsed:[...o]})}function F(t,o){var f;t.data.session.remember(o),(f=v(t.id))==null||f.remember(o),r.tabs.open({server:t.id,id:o.id},{focus:!0})}async function j(t){const o=r.servers.get(t.server);if(!(!(o!=null&&o.connected)||k())){P(t.key);try{const f=await o.client.session.create({location:{directory:t.directory}},{signal:r.signal});r.signal.aborted||F(o,f)}catch(f){r.signal.aborted||r.toast.show({variant:"error",title:r.t("createFailed"),description:f instanceof Error?f.message:String(f)})}finally{P(void 0)}}}Q.createKeyed(l,t=>A.clearUnread(t)),Q.createKeyed(()=>{const t=l();return t&&p().rows.has(t)&&t},()=>{const t=S(),o=d.value.collapsed.filter(u=>!t.has(u));o.length!==d.value.collapsed.length&&d.set({...d.value,collapsed:o});const f=requestAnimationFrame(()=>{var u;(u=T.querySelector('[aria-current="page"]'))==null||u.scrollIntoView({block:"nearest"})});c.onCleanup(()=>cancelAnimationFrame(f))});function i(t){const o=()=>p().rows.get(t.id),f=()=>r.servers.get(o().server),u=()=>!D().has(t.id),a=()=>p().archives.get(t.id)??[],[M,L]=c.createSignal(!1),K=()=>o().children.length>0||a().length>0,N=c.createMemo(()=>!u()&&Se(o(),p().rows,!0,U)),O=()=>r.t("newIn",{name:o().title||o().directory});return(()=>{var V=dt(),z=V.firstChild,q=z.firstChild,X=q.firstChild,te=X.nextSibling,Z=te.nextSibling,_=q.nextSibling;return q.$$click=b=>{K()&&g.clicked(b)&&I(t.id)},q.$$keydown=b=>g.keydown(b,t.id),q.$$pointerdown=b=>g.start(b,t.id),e.insert(X,e.createComponent(c.Show,{get when(){return K()},get children(){return e.createComponent(s.Icon,{get name(){return u()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(te,e.createComponent(s.Icon,{name:"folder"})),e.insert(Z,()=>o().title),e.insert(q,e.createComponent(c.Show,{get when(){return m().length>1},get children(){var b=st();return e.insert(b,()=>{var B;return(B=f())==null?void 0:B.name}),b}}),null),e.insert(q,e.createComponent(c.Show,{get when(){return N()},children:b=>e.createComponent(w,{get state(){return b().status},get label(){return C(b())}})}),null),_.$$click=b=>{b.detail<=1&&j(o())},e.insert(_,e.createComponent(c.Show,{get when(){return k()===t.id},get fallback(){return e.createComponent(s.Icon,{name:"plus"})},get children(){return $e()}})),e.insert(V,e.createComponent(c.Show,{get when(){return e.memo(()=>!!K())()&&u()},get children(){var b=le();return e.insert(b,e.createComponent(c.For,{get each(){return o().children},children:B=>e.createComponent(y,{id:B,depth:0})}),null),e.insert(b,e.createComponent(c.Show,{get when(){return a().length>0},get children(){var B=lt(),Y=B.firstChild,W=Y.firstChild,R=W.nextSibling,h=R.nextSibling;return Y.$$click=()=>L(H=>!H),e.insert(W,e.createComponent(s.Icon,{get name(){return M()?"chevron-down":"chevron-right"},size:"small"})),e.insert(Y,e.createComponent(s.Icon,{name:"archive",size:"small"}),R),e.insert(R,()=>r.t("archiveFolder")),e.insert(h,()=>a().length),e.insert(B,e.createComponent(c.Show,{get when(){return M()},get children(){var H=le();return e.insert(H,e.createComponent(c.For,{get each(){return a()},children:G=>e.createComponent(y,{get id(){return G.key},depth:1,archived:G})})),H}}),null),e.effect(()=>e.setAttribute(Y,"aria-expanded",M())),B}}),null),b}}),null),e.effect(b=>{var re;var B=g.dragging()===t.id,Y=!!S().has(t.id),W=o().directory,R=x().length>1,h=!K()&&x().length<2,H=K()?u():void 0,G=x().length>1?r.t("reorderProject"):void 0,ee=O(),ne=O(),oe=!((re=f())!=null&&re.connected)||!!k();return B!==b.e&&V.classList.toggle("ocft-dragging",b.e=B),Y!==b.t&&z.classList.toggle("ocft-current-project",b.t=Y),W!==b.a&&e.setAttribute(q,"title",b.a=W),R!==b.o&&q.classList.toggle("ocft-movable",b.o=R),h!==b.i&&(q.disabled=b.i=h),H!==b.n&&e.setAttribute(q,"aria-expanded",b.n=H),G!==b.s&&e.setAttribute(te,"title",b.s=G),ee!==b.h&&e.setAttribute(_,"title",b.h=ee),ne!==b.r&&e.setAttribute(_,"aria-label",b.r=ne),oe!==b.d&&(_.disabled=b.d=oe),b},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0}),V})()}function y(t){const o=()=>t.archived??p().rows.get(t.id),f=()=>r.servers.get(o().server),u=()=>l()===t.id,a=()=>{var _;return((_=A.selected())==null?void 0:_.key)===t.id},M=()=>o().children,L=()=>!D().has(t.id),K=()=>o().title||r.t("untitled"),N=c.createMemo(()=>{const{server:_,sessionID:b,directory:B,model:Y}=o(),W=v(_),R=(W==null?void 0:W.selections[b])??Y;if(!R)return;const h=W!=null&&W.server.connected?W.server.data.location:void 0,H=(h==null?void 0:h.model.list({directory:B}))??(h==null?void 0:h.model.list()),G=(h==null?void 0:h.provider.list({directory:B}))??(h==null?void 0:h.provider.list());return Xe(R,ce.unwrap(H),ce.unwrap(G))}),O=()=>{var b;const _=(b=N())==null?void 0:b.family;return _?r.icons[_]:N()?"models":"comment"},V=c.createMemo(()=>t.depth&&!t.archived?K().match(/^(.+) \(fork #(\d+)\)$/):null),z=c.createMemo(()=>Se(o(),p().rows,!L(),U)),q=()=>{var b;const{outcome:_}=o();return((b=z())==null?void 0:b.status)??(_==="succeeded"?"done":_)},X=()=>{const _=z();if(_&&_.row.key!==t.id)return C(_);const b=q();return b?r.t(`status.${b}`):""},te=()=>r.t("actions",{name:K()}),Z=()=>r.t(L()?"collapse":"expand",{name:K()});return(()=>{var _=pt(),b=_.firstChild,B=b.firstChild,Y=B.firstChild,W=Y.nextSibling,R=B.nextSibling;return b.$$contextmenu=h=>A.show(h,o()),e.insert(b,e.createComponent(c.Show,{get when(){return M().length>0},get children(){var h=ft();return h.$$click=()=>I(t.id),e.insert(h,e.createComponent(s.Icon,{get name(){return L()?"chevron-down":"chevron-right"},size:"small"})),e.effect(H=>{var G=L(),ee=Z(),ne=Z();return G!==H.e&&e.setAttribute(h,"aria-expanded",H.e=G),ee!==H.t&&e.setAttribute(h,"aria-label",H.t=ee),ne!==H.a&&e.setAttribute(h,"title",H.a=ne),H},{e:void 0,t:void 0,a:void 0}),h}}),B),B.$$click=()=>{A.clearUnread(t.id),r.tabs.open({server:o().server,id:o().sessionID},{focus:!0})},e.insert(Y,e.createComponent(s.Icon,{get name(){return O()},size:"small"}),null),e.insert(Y,e.createComponent(c.Show,{get when(){var h;return(h=N())==null?void 0:h.fast},get children(){return ut()}}),null),e.insert(W,()=>{var h;return((h=V())==null?void 0:h[1])??K()}),e.insert(B,e.createComponent(c.Show,{get when(){return V()},children:h=>(()=>{var H=gt();return H.firstChild,e.insert(H,()=>h()[2],null),H})()}),null),e.insert(B,e.createComponent(c.Show,{get when(){return e.memo(()=>!t.archived)()&&A.pinned(t.id)},get children(){var h=ht();return e.insert(h,e.createComponent(s.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(h,"aria-label",r.t("pinned"))),h}}),null),e.insert(B,e.createComponent(c.Show,{get when(){return q()},children:h=>e.createComponent(w,{get state(){return h()},get quiet(){return!z()},get label(){return X()}})}),null),R.$$click=h=>A.show(h,o()),e.insert(R,e.createComponent(s.Icon,{name:"outline-dots"})),e.insert(_,e.createComponent(c.Show,{get when(){return e.memo(()=>M().length>0)()&&L()},get children(){var h=le();return e.insert(h,e.createComponent(c.For,{get each(){return M()},children:H=>e.createComponent(y,{id:H,get depth(){return t.depth+1}})})),h}}),null),e.effect(h=>{var me,be,we,ye,ke;var H=t.depth,G=!!(u()||!L()&&S().has(t.id)),ee=!!a(),ne=[K(),(me=N())==null?void 0:me.label,X()].filter(Boolean).join(`
`),oe=(be=N())==null?void 0:be.label,re=u()?"page":void 0,fe=(we=N())==null?void 0:we.family,ue=(ye=N())==null?void 0:ye.label,he=a(),pe=te(),ge=te(),ve=!((ke=f())!=null&&ke.connected);return H!==h.e&&e.setStyleProperty(_,"--ocft-depth",h.e=H),G!==h.t&&b.classList.toggle("ocft-active",h.t=G),ee!==h.a&&b.classList.toggle("ocft-selected",h.a=ee),ne!==h.o&&e.setAttribute(B,"title",h.o=ne),oe!==h.i&&e.setAttribute(B,"aria-description",h.i=oe),re!==h.n&&e.setAttribute(B,"aria-current",h.n=re),fe!==h.s&&e.setAttribute(Y,"data-family",h.s=fe),ue!==h.h&&e.setAttribute(Y,"title",h.h=ue),he!==h.r&&e.setAttribute(R,"aria-expanded",h.r=he),pe!==h.d&&e.setAttribute(R,"aria-label",h.d=pe),ge!==h.l&&e.setAttribute(R,"title",h.l=ge),ve!==h.u&&(R.disabled=h.u=ve),h},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0}),_})()}return(()=>{var t=mt(),o=t.firstChild,f=T;return typeof f=="function"?e.use(f,t):T=t,e.insert(t,e.createComponent(c.For,{get each(){return m()},children:u=>e.createComponent(c.Show,{get when(){return e.memo(()=>!!u.failed())()&&u.server.connected},get children(){var a=bt(),M=a.firstChild;return e.addEventListener(a,"click",u.retry,!0),e.insert(a,()=>r.t("failed"),M),e.insert(a,()=>r.t("retry"),null),a}})}),o),e.insert(t,e.createComponent(c.Show,{get when(){return e.memo(()=>!x().length)()&&!m().some(u=>u.failed())},get children(){var u=vt();return e.insert(u,()=>r.t(m().some(a=>a.server.connected)?m().some(a=>a.server.connected&&a.loading())?"loading":"empty":"offline")),u}}),o),o.$$keydown=u=>{g.dragging()||yt(u)},e.insert(o,e.createComponent(c.For,{get each(){return x()},children:u=>e.createComponent(i,{id:u})})),e.insert(t,e.createComponent(c.Show,{get when(){return g.marker()},children:u=>(()=>{var a=wt();return e.effect(M=>{var L=`${u().top}px`,K=u().edge;return L!==M.e&&e.setStyleProperty(a,"top",M.e=L),K!==M.t&&e.setAttribute(a,"data-edge",M.t=K),M},{e:void 0,t:void 0}),a})()}),null),e.insert(t,()=>A.element,null),e.effect(u=>{var a=!!g.dragging(),M=r.t("tree");return a!==u.e&&t.classList.toggle("ocft-reordering",u.e=a),M!==u.t&&e.setAttribute(o,"aria-label",u.t=M),u},{e:void 0,t:void 0}),t})()}e.delegateEvents(["pointerdown","keydown","click","contextmenu"]);const xt=`/* Only hide the adjacent native strip once the replacement actually rendered. */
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
  --ocft-action: 0;
  --ocft-badge: 0px;
  position: relative;
  display: flex;
  align-items: center;
  height: var(--ocft-target);
  border-radius: 8px;
}

/* Actions take space only when visible. A live status keeps the same
   trailing column, even when the pointer reveals the action beside it. */
.ocft-row:is(:hover, :has(:focus-visible), .ocft-selected),
.ocft-current-project,
.ocft-project:only-child > .ocft-project-heading,
.ocft-project-heading:has(.ocft-add .ocft-spinner) { --ocft-action: 1; }
@media (hover: none) { .ocft-row { --ocft-action: 1; } }
.ocft-row:has(.ocft-status:not(.ocft-quiet)),
.ocft-row:is(:hover, :has(:focus-visible)):has(.ocft-status) { --ocft-badge: 26px; }

.ocft-row .ocft-name {
  flex: 1 1 0;
  height: 100%;
  justify-content: start;
  padding-inline-end: calc(6px + var(--ocft-badge) + var(--ocft-action) * var(--ocft-target));
}

.ocft-tree .ocft-project-heading {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--v2-background-bg-deep, Canvas);
  border-radius: 0;
}

.ocft-project-heading .ocft-name,
.ocft-archive .ocft-archive-toggle {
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
.ocft-project-heading :is(.ocft-label, .ocft-server),
.ocft-archive-toggle :is(.ocft-label, .ocft-count) { margin-inline-start: var(--ocft-gap); }
.ocft-project-heading .ocft-name:disabled { opacity: 1; }
.ocft-tree:not(.ocft-reordering) .ocft-project-heading:hover .ocft-name:enabled { background: var(--ocft-hover); }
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
.ocft-archive .ocft-archive-toggle {
  width: 100%;
  height: var(--ocft-target);
  padding-inline-start: var(--ocft-indent);
  justify-content: start;
  font-weight: 400;
  color: var(--ocft-subtle);
}
.ocft-archive-toggle > svg { width: var(--ocft-icon); }
.ocft-archive-toggle:hover { background: var(--ocft-hover); }
.ocft-archive .ocft-chat:not(:hover, .ocft-active, .ocft-selected) { color: var(--ocft-subtle); }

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

.ocft-row :is(.ocft-disclosure, .ocft-add, .ocft-more) {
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
.ocft-row :is(.ocft-add, .ocft-more) {
  inset-inline-end: var(--ocft-badge);
  opacity: var(--ocft-action);
}
.ocft-row :is(.ocft-more, .ocft-disclosure, .ocft-add):enabled:hover {
  color: var(--ocft-text);
}
.ocft-row :is(.ocft-more, .ocft-disclosure, .ocft-add):enabled:hover::before {
  content: "";
  position: absolute;
  inset: 4px;
  background: var(--ocft-selected);
  border-radius: 6px;
}
.ocft-row .ocft-disclosure:enabled:hover::before {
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
`;var Ct=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),St=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),At=e.template("<span class=ocft-heading>"),Mt=e.template("<button class=ocft-notice> · ");const $t=Q.Plugin.define({icons:Be,stores:{folders:Q.Store.global(J.Schema.Array(J.Schema.String),[]),projectOrder:Q.Store.global(J.Schema.Array(J.Schema.String),[]),marks:Q.Store.global(J.Schema.Struct({pinned:J.Schema.Array(J.Schema.String),unread:J.Schema.Array(J.Schema.String)}),{pinned:[],unread:[]}),view:Q.Store.global(J.Schema.Struct({tree:J.Schema.Boolean,collapsed:J.Schema.Array(J.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",actions:"Chat actions: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archived:"Chat archived",archiveFolder:"Archive",restore:"Restore",undo:"Undo",showInList:"Open in list",close:"Close tab",closeOthers:"Close other tabs",closeAfter:"Close following tabs",tabOrder:"Uses the tab order in the OpenCode list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",actions:"Действия с чатом: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archived:"Чат в архиве",archiveFolder:"Архив",restore:"Восстановить",undo:"Отменить",showInList:"Открыть в списке",close:"Закрыть вкладку",closeOthers:"Закрыть другие вкладки",closeAfter:"Закрыть следующие вкладки",tabOrder:"По порядку вкладок в списке OpenCode",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),It=Q.Plugin.define({...$t,setup(n){n.add(Q.Style,xt);const r=n.stores.view,s=n.ui,[d,m]=c.createSignal(!1),v=()=>n.servers.get("sidecar");async function p($){const E=v();if(!(!n.desktop||!(E!=null&&E.connected)||d())){m(!0);try{const[x]=await n.desktop.pick({directory:!0,title:n.t("addProject")});if(!x||n.signal.aborted)return;const{project:T}=await E.client.location.get({location:{directory:x}},{signal:n.signal});if(n.signal.aborted)return;const g=T.id==="global"?T.directory:T.canonical;T.id==="global"&&n.stores.folders.update(l=>{l.includes(g)||l.push(g)}),E.data.project.invalidate(),await E.data.project.sync(),requestAnimationFrame(()=>{var S,D;const l=(S=$.closest(".ocft-host"))==null?void 0:S.querySelectorAll(".ocft-project-heading .ocft-name");l&&((D=[...l].find(k=>k.title===g))==null||D.scrollIntoView({block:"nearest"}))})}catch(x){n.signal.aborted||n.toast.show({variant:"error",title:n.t("projectFailed"),description:x instanceof Error?x.message:String(x)})}finally{m(!1)}}}He(()=>[(()=>{var $=St(),E=$.firstChild,x=E.firstChild,T=x.nextSibling;return e.insert($,e.createComponent(c.Show,{get when(){return r.value.tree},get fallback(){return(()=>{var g=At();return e.insert(g,()=>n.t("sessions")),g})()},get children(){var g=Ct(),l=g.firstChild;return g.$$click=S=>void p(S.currentTarget),e.insert(g,e.createComponent(s.Icon,{name:"folder-add-left"}),l),e.insert(l,()=>n.t("addProject")),e.effect(S=>{var P;var D=!n.desktop||!((P=v())!=null&&P.connected)||d(),k=n.t("addProject");return D!==S.e&&(g.disabled=S.e=D),k!==S.t&&e.setAttribute(g,"title",S.t=k),S},{e:void 0,t:void 0}),g}}),E),x.$$click=()=>r.set({...r.value,tree:!1}),e.insert(x,e.createComponent(s.Icon,{name:"bullet-list"})),T.$$click=()=>r.set({...r.value,tree:!0}),e.insert(T,e.createComponent(s.Icon,{name:"filetree"})),e.effect(g=>{var l=n.t("view"),S=!r.value.tree,D=n.t("list"),k=n.t("list"),P=r.value.tree,A=n.t("tree"),U=n.t("tree");return l!==g.e&&e.setAttribute(E,"aria-label",g.e=l),S!==g.t&&e.setAttribute(x,"aria-pressed",g.t=S),D!==g.a&&e.setAttribute(x,"title",g.a=D),k!==g.o&&e.setAttribute(x,"aria-label",g.o=k),P!==g.i&&e.setAttribute(T,"aria-pressed",g.i=P),A!==g.n&&e.setAttribute(T,"title",g.n=A),U!==g.s&&e.setAttribute(T,"aria-label",g.s=U),g},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),$})(),e.createComponent(c.Show,{get when(){return r.value.tree},get children(){return e.createComponent(c.ErrorBoundary,{fallback:($,E)=>(console.error(n.id,$),(()=>{var x=Mt(),T=x.firstChild;return e.addEventListener(x,"click",E,!0),e.insert(x,()=>n.t("failed"),T),e.insert(x,()=>n.t("retry"),null),x})()),get children(){return e.createComponent(kt,{ctx:n})}})}})])}});e.delegateEvents(["click"]);exports.default=It;
