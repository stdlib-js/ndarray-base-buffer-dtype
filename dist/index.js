"use strict";var t=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(s){throw r=0,s}}};var i=t(function(L,a){"use strict";var p={Buffer:"binary",Float16Array:"float16",Float32Array:"float32",Float64Array:"float64",Array:"generic",Int16Array:"int16",Int32Array:"int32",Int8Array:"int8",Object:"generic",Uint16Array:"uint16",Uint32Array:"uint32",Uint8Array:"uint8",Uint8ClampedArray:"uint8c",Complex32Array:"complex32",Complex64Array:"complex64",Complex128Array:"complex128",BooleanArray:"bool"};a.exports=p});var o=t(function(z,n){"use strict";var q=require("@stdlib/array-float64"),v=require("@stdlib/array-float32"),m=require("@stdlib/array-float16"),f=require("@stdlib/array-uint32"),x=require("@stdlib/array-int32"),C=require("@stdlib/array-uint16"),U=require("@stdlib/array-int16"),d=require("@stdlib/array-uint8"),I=require("@stdlib/array-uint8c"),F=require("@stdlib/array-int8"),S=require("@stdlib/array-complex64"),b=require("@stdlib/array-complex128"),T=require("@stdlib/array-bool");function g(){throw new Error("not implemented")}var B=[q,v,m,x,f,U,C,F,d,I,g,S,b,T];n.exports=B});var y=t(function(G,u){"use strict";var E=["float64","float32","float16","int32","uint32","int16","uint16","int8","uint8","uint8c","complex32","complex64","complex128","bool"];u.exports=E});var c=t(function(H,l){"use strict";var O=require("@stdlib/assert-is-struct-constructor-like"),P=require("@stdlib/assert-is-buffer"),Y=require("@stdlib/assert-is-array"),h=require("@stdlib/utils-constructor-name"),w=i(),D=o(),A=y(),N=A.length;function R(e){var r;if(Y(e))return"generic";if(P(e))return"binary";for(r=0;r<N;r++)if(e instanceof D[r])return A[r];return e&&O(e.struct)?e.struct:w[h(e)]||null}l.exports=R});var j=c();module.exports=j;
/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license Apache-2.0
*
* Copyright (c) 2018 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
//# sourceMappingURL=index.js.map
