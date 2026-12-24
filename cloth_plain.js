/* the cloth solver as plain script, generated from solver.c; loaded only where WebAssembly is blocked */

var bufferView;
var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
for (var i = 25; i >= 0; --i) {
base64ReverseLookup[48+i] = 52+i; // '0-9'
base64ReverseLookup[65+i] = i; // 'A-Z'
base64ReverseLookup[97+i] = 26+i; // 'a-z'
}
base64ReverseLookup[43] = 62; // '+'
base64ReverseLookup[47] = 63; // '/'
/** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
for (; i < bLength; i += 4) {
b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
}
}
function initActiveSegments(imports) {
base64DecodeToExistingUint8Array(bufferView, 1024, "CtcjPo/C9Tw=");
}

var scratchBuffer = new ArrayBuffer(16);
var i32ScratchView = new Int32Array(scratchBuffer);
var f32ScratchView = new Float32Array(scratchBuffer);
var f64ScratchView = new Float64Array(scratchBuffer);

function wasm2js_scratch_store_f32(value) {
f32ScratchView[2] = value;
}

function wasm2js_scratch_load_i32(index) {
return i32ScratchView[index];
}

function wasm2js_scratch_store_i32(index, value) {
i32ScratchView[index] = value;
}

function wasm2js_scratch_load_f32() {
return f32ScratchView[2];
}

function asmFunc(env) {
var buffer = new ArrayBuffer(2621440);
var HEAP8 = new Int8Array(buffer);
var HEAP16 = new Int16Array(buffer);
var HEAP32 = new Int32Array(buffer);
var HEAPU8 = new Uint8Array(buffer);
var HEAPU16 = new Uint16Array(buffer);
var HEAPU32 = new Uint32Array(buffer);
var HEAPF32 = new Float32Array(buffer);
var HEAPF64 = new Float64Array(buffer);
var Math_imul = Math.imul;
var Math_fround = Math.fround;
var Math_abs = Math.abs;
var Math_clz32 = Math.clz32;
var Math_min = Math.min;
var Math_max = Math.max;
var Math_floor = Math.floor;
var Math_ceil = Math.ceil;
var Math_trunc = Math.trunc;
var Math_sqrt = Math.sqrt;
var abort = env.abort;
var nan = NaN;
var infinity = Infinity;
var global$0 = 2619808;
function $0() {
return 1040;
}

function $1() {
return 293360;
}

function $2() {
return 408560;
}

function $3($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
$0_1 = Math_fround($0_1);
$1_1 = Math_fround($1_1);
$2_1 = Math_fround($2_1);
$3_1 = Math_fround($3_1);
$4_1 = Math_fround($4_1);
$5_1 = Math_fround($5_1);
$6_1 = $6_1 | 0;
$7_1 = $7_1 | 0;
$8_1 = $8_1 | 0;
var $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17 = 0, $18 = 0, $19 = 0, $20 = 0, $21 = 0, $22 = 0, $23 = 0, $24 = 0, $25 = 0, $26 = 0, $27 = 0, $28 = 0, $29 = 0;
HEAPF32[140543] = $2_1;
HEAPF32[140544] = $3_1;
HEAPF32[140545] = $4_1;
HEAP32[140547] = $6_1;
HEAP32[140548] = $7_1;
HEAP32[140549] = $8_1;
$1_1 = Math_fround($1_1 * Math_fround(.012658228166401386));
HEAPF32[140541] = $1_1;
$0_1 = Math_fround($0_1 * Math_fround(.008403361774981022));
HEAPF32[140540] = $0_1;
HEAPF32[140546] = Math_fround(1.0) / $5_1;
HEAPF32[140542] = Math_sqrt(Math_fround(Math_fround($1_1 * $1_1) + Math_fround($0_1 * $0_1)));
label$1 : {
if (($6_1 | 0) <= 0) {
break label$1
}
if (($7_1 | 0) <= 0) {
break label$1
}
if (($8_1 | 0) <= 0) {
break label$1
}
$22 = $8_1 - 1 | 0;
$23 = $7_1 - 1 | 0;
$24 = $6_1 - 1 | 0;
$25 = $8_1 << 2;
$16_1 = Math_imul($7_1, $8_1);
$26 = $16_1 << 2;
$13_1 = 1040;
$18 = 562208;
while (1) {
$19 = $13_1 - ($17 ? $16_1 : 0) | 0;
$20 = (($17 | 0) < ($24 | 0) ? $16_1 : 0) + $13_1 | 0;
$11_1 = $13_1;
$21 = $18;
$14_1 = 0;
while (1) {
$9_1 = 0;
$27 = $11_1 - ($14_1 ? $8_1 : 0) | 0;
$28 = (($14_1 | 0) < ($23 | 0) ? $8_1 : 0) + $11_1 | 0;
$12_1 = $21;
while (1) {
$10_1 = HEAP8[$9_1 + $19 | 0];
$15_1 = HEAP8[$9_1 + $20 | 0];
HEAP8[$12_1 | 0] = HEAPU8[$9_1 + $11_1 | 0];
$29 = $12_1 + 3 | 0;
$1_1 = Math_fround(HEAP8[$9_1 + $28 | 0] - HEAP8[$9_1 + $27 | 0] | 0);
$2_1 = Math_fround($15_1 - $10_1 | 0);
$3_1 = Math_fround(HEAP8[((($9_1 | 0) < ($22 | 0)) + $9_1 | 0) + $11_1 | 0] - HEAP8[($9_1 - (($9_1 | 0) != 0) | 0) + $11_1 | 0] | 0);
$0_1 = Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($1_1 * $1_1) + Math_fround($2_1 * $2_1)) + Math_fround($3_1 * $3_1)))) + Math_fround(9.999999974752427e-07));
$1_1 = Math_fround(Math_fround($1_1 * Math_fround(120.0)) / $0_1);
label$5 : {
if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$1_1;
break label$5;
}
$10_1 = -2147483648;
}
HEAP8[$29 | 0] = $10_1;
$15_1 = $12_1 + 2 | 0;
$1_1 = Math_fround(Math_fround($3_1 * Math_fround(120.0)) / $0_1);
label$7 : {
if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$1_1;
break label$7;
}
$10_1 = -2147483648;
}
HEAP8[$15_1 | 0] = $10_1;
$15_1 = $12_1 + 1 | 0;
$0_1 = Math_fround(Math_fround($2_1 * Math_fround(120.0)) / $0_1);
label$9 : {
if (Math_fround(Math_abs($0_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$0_1;
break label$9;
}
$10_1 = -2147483648;
}
HEAP8[$15_1 | 0] = $10_1;
$12_1 = $12_1 + 4 | 0;
$9_1 = $9_1 + 1 | 0;
if (($9_1 | 0) != ($8_1 | 0)) {
continue
}
break;
};
$11_1 = $8_1 + $11_1 | 0;
$21 = $21 + $25 | 0;
$19 = $8_1 + $19 | 0;
$20 = $8_1 + $20 | 0;
$14_1 = $14_1 + 1 | 0;
if (($14_1 | 0) != ($7_1 | 0)) {
continue
}
break;
};
$18 = $18 + $26 | 0;
$13_1 = $13_1 + $16_1 | 0;
$17 = $17 + 1 | 0;
if (($17 | 0) != ($6_1 | 0)) {
continue
}
break;
};
}
}

function $4($0_1) {
$0_1 = $0_1 | 0;
var $1_1 = 0, $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17 = Math_fround(0), $18 = Math_fround(0), $19 = Math_fround(0), $20 = 0, $21 = Math_fround(0), $22 = 0, $23 = Math_fround(0), $24 = Math_fround(0), $25 = Math_fround(0), $26 = 0, $27 = Math_fround(0), $28 = 0, $29 = 0, $30 = 0, $31 = Math_fround(0), $32 = 0, $33 = 0, $34 = 0, $35 = 0, $36 = 0, $37 = 0, $38 = Math_fround(0), $39 = 0, $40 = Math_fround(0), $41 = Math_fround(0), $42 = Math_fround(0), $43 = Math_fround(0), $44 = Math_fround(0), $45 = 0, $46 = Math_fround(0), $47 = 0, $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = 0, $53 = 0, $54 = 0, $55 = Math_fround(0), $56 = Math_fround(0), $57 = Math_fround(0), $58 = Math_fround(0), $59 = Math_fround(0), $60 = Math_fround(0), $61 = Math_fround(0), $62 = 0, $63 = Math_fround(0), $64 = 0, $65 = Math_fround(0), $66 = Math_fround(0), $67 = Math_fround(0), $68 = Math_fround(0), $69 = Math_fround(0), $70 = 0, $71 = Math_fround(0), $72 = Math_fround(0), $73 = Math_fround(0), $74 = Math_fround(0), $75 = Math_fround(0), $76 = 0, $77 = Math_fround(0), $78 = 0, $79 = 0, $80 = 0, $81 = Math_fround(0), $82 = 0, $83 = Math_fround(0), $84 = 0, $85 = Math_fround(0), $86 = Math_fround(0), $87 = Math_fround(0), $88 = Math_fround(0), $89 = Math_fround(0), $90 = Math_fround(0), $91 = Math_fround(0), $92 = Math_fround(0), $93 = Math_fround(0), $94 = Math_fround(0), $95 = Math_fround(0);
$64 = global$0 - 992 | 0;
global$0 = $64;
if (($0_1 | 0) > 0) {
while (1) {
$15_1 = -4;
$1_1 = 0;
while (1) {
$7_1 = $1_1 + 1858216 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1731496 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1858208 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1731488 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1858232 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1731512 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1858224 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1731504 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$1_1 = $1_1 + 32 | 0;
$15_1 = $15_1 + 8 | 0;
if ($15_1 >>> 0 < 10556) {
continue
}
break;
};
$1_1 = 0;
$15_1 = -4;
while (1) {
$7_1 = $1_1 + 1900456 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1773736 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1900448 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1773728 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1900472 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1773752 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1900464 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1773744 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$1_1 = $1_1 + 32 | 0;
$15_1 = $15_1 + 8 | 0;
if ($15_1 >>> 0 < 10556) {
continue
}
break;
};
$1_1 = 0;
$15_1 = -4;
while (1) {
$7_1 = $1_1 + 1942696 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1815976 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1942688 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1815968 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1942712 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1815992 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$7_1 = $1_1 + 1942704 | 0;
$36 = HEAP32[$7_1 + 4 >> 2];
$10_1 = $1_1 + 1815984 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$7_1 >> 2];
HEAP32[$10_1 + 4 >> 2] = $36;
$1_1 = $1_1 + 32 | 0;
$15_1 = $15_1 + 8 | 0;
if ($15_1 >>> 0 < 10556) {
continue
}
break;
};
$62 = 1858208;
$36 = 0;
$7_1 = 0;
while (1) {
$15_1 = Math_imul($7_1 ? 1 : $7_1, -352) + $62 | 0;
$1_1 = -320;
while (1) {
$9_1 = $1_1 + $62 | 0;
$47 = $9_1 + 320 | 0;
$16_1 = HEAP32[$47 + 4 >> 2];
$10_1 = $1_1 + $64 | 0;
$34 = $10_1 + 324 | 0;
HEAP32[$34 >> 2] = HEAP32[$47 >> 2];
HEAP32[$34 + 4 >> 2] = $16_1;
$34 = $9_1 + 328 | 0;
$9_1 = HEAP32[$34 + 4 >> 2];
$10_1 = $10_1 + 332 | 0;
HEAP32[$10_1 >> 2] = HEAP32[$34 >> 2];
HEAP32[$10_1 + 4 >> 2] = $9_1;
$1_1 = $1_1 + 16 | 0;
if ($1_1) {
continue
}
break;
};
HEAPF32[$64 >> 2] = HEAPF32[$64 + 4 >> 2];
HEAPF32[$64 + 324 >> 2] = HEAPF32[$64 + 320 >> 2];
$10_1 = $7_1 + 1 | 0;
$1_1 = -320;
while (1) {
$47 = $1_1 + $62 | 0;
$16_1 = $47 + 42560 | 0;
$76 = HEAP32[$16_1 + 4 >> 2];
$34 = $1_1 + $64 | 0;
$9_1 = $34 + 652 | 0;
HEAP32[$9_1 >> 2] = HEAP32[$16_1 >> 2];
HEAP32[$9_1 + 4 >> 2] = $76;
$9_1 = $47 + 42568 | 0;
$47 = HEAP32[$9_1 + 4 >> 2];
$34 = $34 + 660 | 0;
HEAP32[$34 >> 2] = HEAP32[$9_1 >> 2];
HEAP32[$34 + 4 >> 2] = $47;
$1_1 = $1_1 + 16 | 0;
if ($1_1) {
continue
}
break;
};
HEAPF32[$64 + 328 >> 2] = HEAPF32[$64 + 332 >> 2];
HEAPF32[$64 + 652 >> 2] = HEAPF32[$64 + 648 >> 2];
$1_1 = -320;
while (1) {
$47 = $1_1 + $62 | 0;
$16_1 = $47 + 84800 | 0;
$76 = HEAP32[$16_1 + 4 >> 2];
$34 = $1_1 + $64 | 0;
$9_1 = $34 + 980 | 0;
HEAP32[$9_1 >> 2] = HEAP32[$16_1 >> 2];
HEAP32[$9_1 + 4 >> 2] = $76;
$9_1 = $47 + 84808 | 0;
$47 = HEAP32[$9_1 + 4 >> 2];
$34 = $34 + 988 | 0;
HEAP32[$34 >> 2] = HEAP32[$9_1 >> 2];
HEAP32[$34 + 4 >> 2] = $47;
$1_1 = $1_1 + 16 | 0;
if ($1_1) {
continue
}
break;
};
HEAPF32[$64 + 656 >> 2] = HEAPF32[$64 + 660 >> 2];
HEAPF32[$64 + 980 >> 2] = HEAPF32[$64 + 976 >> 2];
$76 = ((($7_1 | 0) == 119 ? 10472 : Math_imul($10_1, 88)) << 2) + 1858208 | 0;
$1_1 = -4;
$16_1 = 0;
while (1) {
$7_1 = $16_1 + $64 | 0;
$21 = HEAPF32[$7_1 + 12 >> 2];
$34 = $16_1 + $36 | 0;
$2_1 = Math_fround(HEAPF32[$7_1 + 20 >> 2] - $21);
$9_1 = $16_1 + $76 | 0;
$47 = $15_1 + $16_1 | 0;
$46 = Math_fround(HEAPF32[$9_1 + 42252 >> 2] - HEAPF32[$47 + 42252 >> 2]);
$71 = HEAPF32[$7_1 + 340 >> 2];
$40 = Math_fround(HEAPF32[$7_1 + 348 >> 2] - $71);
$50 = Math_fround(HEAPF32[$9_1 + 12 >> 2] - HEAPF32[$47 + 12 >> 2]);
$27 = Math_fround(Math_fround($2_1 * $46) - Math_fround($40 * $50));
$65 = HEAPF32[$7_1 + 668 >> 2];
$3_1 = Math_fround(HEAPF32[$7_1 + 676 >> 2] - $65);
$11_1 = Math_fround($3_1 * $50);
$50 = Math_fround(HEAPF32[$9_1 + 84492 >> 2] - HEAPF32[$47 + 84492 >> 2]);
$2_1 = Math_fround($11_1 - Math_fround($2_1 * $50));
$46 = Math_fround(Math_fround($40 * $50) - Math_fround($3_1 * $46));
$40 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($27 * $27) + Math_fround(9.999999682655225e-21)) + Math_fround($2_1 * $2_1)) + Math_fround($46 * $46)))));
HEAPF32[$34 + 2473644 >> 2] = $40 * $27;
$66 = HEAPF32[$7_1 + 8 >> 2];
$50 = Math_fround(HEAPF32[$7_1 + 16 >> 2] - $66);
$3_1 = Math_fround(HEAPF32[$9_1 + 42248 >> 2] - HEAPF32[$47 + 42248 >> 2]);
$67 = HEAPF32[$7_1 + 336 >> 2];
$5_1 = Math_fround(HEAPF32[$7_1 + 344 >> 2] - $67);
$51 = Math_fround(HEAPF32[$9_1 + 8 >> 2] - HEAPF32[$47 + 8 >> 2]);
$27 = Math_fround(Math_fround($50 * $3_1) - Math_fround($5_1 * $51));
$77 = HEAPF32[$7_1 + 664 >> 2];
$63 = Math_fround(HEAPF32[$7_1 + 672 >> 2] - $77);
$11_1 = Math_fround($63 * $51);
$51 = Math_fround(HEAPF32[$9_1 + 84488 >> 2] - HEAPF32[$47 + 84488 >> 2]);
$50 = Math_fround($11_1 - Math_fround($50 * $51));
$3_1 = Math_fround(Math_fround($5_1 * $51) - Math_fround($63 * $3_1));
$5_1 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($27 * $27) + Math_fround(9.999999682655225e-21)) + Math_fround($50 * $50)) + Math_fround($3_1 * $3_1)))));
HEAPF32[$34 + 2473640 >> 2] = $5_1 * $27;
$27 = Math_fround($21 - HEAPF32[$7_1 + 4 >> 2]);
$51 = Math_fround(HEAPF32[$9_1 + 42244 >> 2] - HEAPF32[$47 + 42244 >> 2]);
$71 = Math_fround($71 - HEAPF32[$7_1 + 332 >> 2]);
$63 = Math_fround(HEAPF32[$9_1 + 4 >> 2] - HEAPF32[$47 + 4 >> 2]);
$21 = Math_fround(Math_fround($27 * $51) - Math_fround($71 * $63));
$65 = Math_fround($65 - HEAPF32[$7_1 + 660 >> 2]);
$11_1 = Math_fround($65 * $63);
$63 = Math_fround(HEAPF32[$9_1 + 84484 >> 2] - HEAPF32[$47 + 84484 >> 2]);
$27 = Math_fround($11_1 - Math_fround($27 * $63));
$71 = Math_fround(Math_fround($71 * $63) - Math_fround($65 * $51));
$65 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($21 * $21) + Math_fround(9.999999682655225e-21)) + Math_fround($27 * $27)) + Math_fround($71 * $71)))));
HEAPF32[$34 + 2473636 >> 2] = $65 * $21;
$66 = Math_fround($66 - HEAPF32[$7_1 >> 2]);
$51 = Math_fround(HEAPF32[$9_1 + 42240 >> 2] - HEAPF32[$47 + 42240 >> 2]);
$67 = Math_fround($67 - HEAPF32[$7_1 + 328 >> 2]);
$63 = Math_fround(HEAPF32[$9_1 >> 2] - HEAPF32[$47 >> 2]);
$21 = Math_fround(Math_fround($66 * $51) - Math_fround($67 * $63));
$77 = Math_fround($77 - HEAPF32[$7_1 + 656 >> 2]);
$11_1 = Math_fround($77 * $63);
$63 = Math_fround(HEAPF32[$9_1 + 84480 >> 2] - HEAPF32[$47 + 84480 >> 2]);
$66 = Math_fround($11_1 - Math_fround($66 * $63));
$67 = Math_fround(Math_fround($67 * $63) - Math_fround($77 * $51));
$51 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($21 * $21) + Math_fround(9.999999682655225e-21)) + Math_fround($66 * $66)) + Math_fround($67 * $67)))));
HEAPF32[$34 + 2473632 >> 2] = $51 * $21;
HEAPF32[$34 + 2431404 >> 2] = $40 * $2_1;
HEAPF32[$34 + 2431400 >> 2] = $5_1 * $50;
HEAPF32[$34 + 2431396 >> 2] = $65 * $27;
HEAPF32[$34 + 2431392 >> 2] = $51 * $66;
HEAPF32[$34 + 2389164 >> 2] = $40 * $46;
HEAPF32[$34 + 2389160 >> 2] = $5_1 * $3_1;
HEAPF32[$34 + 2389156 >> 2] = $65 * $71;
HEAPF32[$34 + 2389152 >> 2] = $51 * $67;
$16_1 = $16_1 + 16 | 0;
$1_1 = $1_1 + 4 | 0;
if ($1_1 >>> 0 < 76) {
continue
}
break;
};
$36 = $36 + 352 | 0;
$62 = $62 + 352 | 0;
$7_1 = $10_1;
if (($7_1 | 0) != 120) {
continue
}
break;
};
$84 = HEAP32[496233];
$26 = HEAPU8[1984928];
label$11 : {
if (!$26) {
break label$11
}
if (!$84) {
break label$11
}
$21 = Math_fround(Math_min(Math_fround(HEAPF32[597284] + Math_fround(.04583333432674408)), Math_fround(9.0)));
HEAPF32[597284] = $21;
HEAPF32[502239] = Math_fround(HEAPF32[502239] * Math_fround(.9816666841506958)) + Math_fround(.02108333446085453);
$21 = Math_fround($21 * Math_fround(.008333333767950535));
HEAPF32[502238] = Math_fround($21 * HEAPF32[597285]) + HEAPF32[502238];
HEAPF32[502240] = HEAPF32[502240] + Math_fround(HEAPF32[597286] * $21);
}
$47 = $0_1 - 1 | 0;
$16_1 = 0;
$62 = 0;
while (1) {
$15_1 = 0;
while (1) {
$1_1 = $15_1 + $16_1 | 0;
$10_1 = $1_1 + 2346896 | 0;
$21 = HEAPF32[$10_1 >> 2];
$9_1 = $10_1;
$11_1 = $21;
$27 = HEAPF32[$1_1 + 2431392 >> 2];
$10_1 = $1_1 + 2304656 | 0;
$2_1 = HEAPF32[$10_1 >> 2];
$46 = HEAPF32[$1_1 + 2389152 >> 2];
$7_1 = $1_1 + 2262416 | 0;
$40 = HEAPF32[$7_1 >> 2];
$50 = HEAPF32[$1_1 + 2473632 >> 2];
$21 = Math_fround(Math_fround(Math_fround(Math_fround($27 * $2_1) + Math_fround($46 * $40)) + Math_fround($21 * $50)) * Math_fround(.013244910165667534));
HEAPF32[$9_1 >> 2] = $11_1 - Math_fround($21 * $50);
HEAPF32[$10_1 >> 2] = $2_1 - Math_fround($21 * $27);
HEAPF32[$7_1 >> 2] = $40 - Math_fround($21 * $46);
$15_1 = $15_1 + 4 | 0;
if (($15_1 | 0) != 320) {
continue
}
break;
};
$16_1 = $16_1 + 352 | 0;
$62 = $62 + 1 | 0;
if (($62 | 0) != 120) {
continue
}
break;
};
$36 = 0;
$63 = HEAPF32[140544];
$1_1 = HEAP32[140548];
$50 = HEAPF32[140546];
$71 = Math_fround(Math_fround($63 + Math_fround(.15000000596046448)) + Math_fround(Math_fround($1_1 | 0) / $50));
$81 = HEAPF32[140543];
$10_1 = HEAP32[140547];
$65 = Math_fround(Math_fround($81 + Math_fround(.15000000596046448)) + Math_fround(Math_fround($10_1 | 0) / $50));
$62 = HEAP32[140549];
$82 = Math_imul($62, $1_1);
$66 = Math_fround($63 + Math_fround(-.15000000596046448));
$67 = Math_fround($81 + Math_fround(-.15000000596046448));
$85 = Math_fround($62 - 1 | 0);
$86 = Math_fround($1_1 - 1 | 0);
$87 = Math_fround($10_1 - 1 | 0);
$88 = HEAPF32[140545];
$7_1 = 0;
$76 = 0;
$34 = 0;
while (1) {
$10_1 = $36;
$1_1 = 0;
while (1) {
$9_1 = $1_1 + $7_1 | 0;
$40 = HEAPF32[$9_1 + 1900448 >> 2];
label$16 : {
if ($40 > Math_fround(2.0)) {
break label$16
}
$46 = HEAPF32[$9_1 + 1942688 >> 2];
label$17 : {
label$18 : {
$3_1 = HEAPF32[$9_1 + 1858208 >> 2];
$21 = Math_fround(Math_fround($3_1 - $81) * $50);
label$19 : {
if ($21 < Math_fround(0.0)) {
break label$19
}
$27 = Math_fround(Math_fround($46 - $63) * $50);
if ($27 < Math_fround(0.0)) {
break label$19
}
$2_1 = Math_fround(Math_fround($40 - $88) * $50);
if ($2_1 < Math_fround(0.0)) {
break label$19
}
if ($21 >= $87) {
break label$19
}
if ($27 >= $86) {
break label$19
}
if ($2_1 < $85) {
break label$18
}
}
if ($40 >= Math_fround(1.9800000190734863)) {
break label$16
}
if ($3_1 <= $67) {
break label$16
}
if ($46 <= $66) {
break label$16
}
if ($3_1 >= $65) {
break label$16
}
if ($46 >= $71) {
break label$16
}
$21 = HEAPF32[$9_1 + 2346896 >> 2];
$11_1 = Math_fround($21 * $21);
$21 = HEAPF32[$9_1 + 2262416 >> 2];
if (Math_fround($11_1 + Math_fround($21 * $21)) > Math_fround(1.0)) {
break label$17
}
break label$16;
}
if (Math_fround(Math_abs($27)) < Math_fround(2147483648.0)) {
$16_1 = ~~$27
} else {
$16_1 = -2147483648
}
$16_1 = Math_imul($16_1, $62);
if (Math_fround(Math_abs($21)) < Math_fround(2147483648.0)) {
$15_1 = ~~$21
} else {
$15_1 = -2147483648
}
$15_1 = Math_imul($15_1, $82);
$51 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs(HEAPF32[$9_1 + 2304656 >> 2])) + Math_fround(Math_abs(HEAPF32[$9_1 + 2262416 >> 2]))) + Math_fround(Math_abs(HEAPF32[$9_1 + 2346896 >> 2]))) * Math_fround(.010000000707805157)) + Math_fround(.06400000303983688));
if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
$9_1 = ~~$2_1
} else {
$9_1 = -2147483648
}
$9_1 = $16_1 + ($9_1 + $15_1 | 0) | 0;
$15_1 = $9_1 + $82 | 0;
$16_1 = $15_1 << 2;
$46 = Math_fround(HEAP8[$16_1 + 562208 | 0]);
$28 = $9_1 + $62 << 2;
$40 = Math_fround(HEAP8[$28 + 562208 | 0]);
$9_1 = $9_1 << 2;
$3_1 = Math_fround(HEAP8[$9_1 + 562208 | 0]);
$15_1 = $15_1 + $62 << 2;
$5_1 = Math_fround(HEAP8[$15_1 + 562208 | 0]);
$2_1 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
$46 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$16_1 + 562212 | 0]) - $46) * $2_1) + $46);
$11_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$28 + 562212 | 0]) - $40) * $2_1) + $40);
$40 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$9_1 + 562212 | 0]) - $3_1) * $2_1) + $3_1);
$27 = Math_fround($27 - Math_fround(Math_trunc($27)));
$40 = Math_fround(Math_fround(Math_fround($11_1 - $40) * $27) + $40);
if (Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($46 - $40) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$15_1 + 562212 | 0]) - $5_1) * $2_1) + $5_1) - $46) * $27)) * Math_fround($21 - Math_fround(Math_trunc($21)))) + $40) * Math_fround(2.4999999441206455e-03)) >= $51) {
break label$16
}
}
HEAP32[($34 << 2) + 2515872 >> 2] = $10_1;
$34 = $34 + 1 | 0;
}
$10_1 = $10_1 + 1 | 0;
$1_1 = $1_1 + 4 | 0;
if (($1_1 | 0) != 320) {
continue
}
break;
};
$36 = $36 + 88 | 0;
$7_1 = $7_1 + 352 | 0;
$76 = $76 + 1 | 0;
if (($76 | 0) != 120) {
continue
}
break;
};
$83 = $26 ? Math_fround(1.0) : Math_fround(.11500000208616257);
$76 = 0;
$89 = HEAPF32[256];
$91 = Math_fround($89 * Math_fround(.05000000074505806));
$21 = HEAPF32[257];
$92 = Math_fround($21 * Math_fround(2.7777778450399637e-03));
$90 = Math_fround(HEAPF32[502241] * Math_fround(2.7777778450399637e-03));
$71 = Math_fround(Math_fround($21 * $21) * Math_fround(7.716049367445521e-06));
$46 = HEAPF32[140542];
$36 = HEAP32[496234];
$93 = HEAPF32[502240];
$94 = HEAPF32[502239];
$95 = HEAPF32[502238];
$65 = HEAPF32[502237];
$66 = HEAPF32[502236];
$67 = HEAPF32[502235];
$51 = HEAPF32[502242];
$21 = HEAPF32[140541];
$40 = Math_fround($21 + $21);
$27 = HEAPF32[140540];
$77 = Math_fround($27 + $27);
while (1) {
$10_1 = 0;
$7_1 = 0;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
$9_1 = $1_1 + 1942700 | 0;
$2_1 = HEAPF32[$9_1 >> 2];
HEAPF32[$1_1 + 2220188 >> 2] = $2_1;
$16_1 = $1_1 + 1942696 | 0;
$6_1 = HEAPF32[$16_1 >> 2];
HEAPF32[$1_1 + 2220184 >> 2] = $6_1;
$26 = $1_1 + 1942692 | 0;
$11_1 = HEAPF32[$26 >> 2];
HEAPF32[$1_1 + 2220180 >> 2] = $11_1;
$28 = $1_1 + 1942688 | 0;
$14_1 = HEAPF32[$28 >> 2];
HEAPF32[$1_1 + 2220176 >> 2] = $14_1;
$29 = $1_1 + 1900460 | 0;
$23 = HEAPF32[$29 >> 2];
HEAPF32[$1_1 + 2177948 >> 2] = $23;
$20 = $1_1 + 1900456 | 0;
$25 = HEAPF32[$20 >> 2];
HEAPF32[$1_1 + 2177944 >> 2] = $25;
$32 = $1_1 + 1900452 | 0;
$24 = HEAPF32[$32 >> 2];
HEAPF32[$1_1 + 2177940 >> 2] = $24;
$37 = $1_1 + 1900448 | 0;
$41 = HEAPF32[$37 >> 2];
HEAPF32[$1_1 + 2177936 >> 2] = $41;
$33 = $1_1 + 1858220 | 0;
$42 = HEAPF32[$33 >> 2];
HEAPF32[$1_1 + 2135708 >> 2] = $42;
$22 = $1_1 + 1858216 | 0;
$38 = HEAPF32[$22 >> 2];
HEAPF32[$1_1 + 2135704 >> 2] = $38;
$30 = $1_1 + 1858212 | 0;
$43 = HEAPF32[$30 >> 2];
HEAPF32[$1_1 + 2135700 >> 2] = $43;
$35 = $1_1 + 1858208 | 0;
$44 = HEAPF32[$35 >> 2];
HEAPF32[$1_1 + 2135696 >> 2] = $44;
$31 = $2_1;
$2_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 2304668 >> 2] * Math_fround(.9990282654762268)) + Math_fround(-.027195770293474197));
$3_1 = Math_fround(HEAPF32[$1_1 + 2262428 >> 2] * Math_fround(.9990282654762268));
$5_1 = Math_fround(HEAPF32[$1_1 + 2346908 >> 2] * Math_fround(.9990282654762268));
$4_1 = Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1));
$4_1 = $4_1 > Math_fround(196.0) ? Math_fround(Math_fround(.03888889029622078) / Math_fround(Math_sqrt(Math_fround($4_1 + Math_fround(9.999999717180685e-10))))) : Math_fround(2.7777778450399637e-03);
HEAPF32[$9_1 >> 2] = $31 + Math_fround($4_1 * $5_1);
$31 = $6_1;
$5_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 2304664 >> 2] * Math_fround(.9990282654762268)) + Math_fround(-.027195770293474197));
$6_1 = Math_fround(HEAPF32[$1_1 + 2262424 >> 2] * Math_fround(.9990282654762268));
$8_1 = Math_fround(HEAPF32[$1_1 + 2346904 >> 2] * Math_fround(.9990282654762268));
$12_1 = Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround($6_1 * $6_1)) + Math_fround($8_1 * $8_1));
$12_1 = $12_1 > Math_fround(196.0) ? Math_fround(Math_fround(.03888889029622078) / Math_fround(Math_sqrt(Math_fround($12_1 + Math_fround(9.999999717180685e-10))))) : Math_fround(2.7777778450399637e-03);
HEAPF32[$16_1 >> 2] = $31 + Math_fround($12_1 * $8_1);
$31 = $11_1;
$8_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 2304660 >> 2] * Math_fround(.9990282654762268)) + Math_fround(-.027195770293474197));
$11_1 = Math_fround(HEAPF32[$1_1 + 2262420 >> 2] * Math_fround(.9990282654762268));
$13_1 = Math_fround(HEAPF32[$1_1 + 2346900 >> 2] * Math_fround(.9990282654762268));
$17 = Math_fround(Math_fround(Math_fround($8_1 * $8_1) + Math_fround($11_1 * $11_1)) + Math_fround($13_1 * $13_1));
$17 = $17 > Math_fround(196.0) ? Math_fround(Math_fround(.03888889029622078) / Math_fround(Math_sqrt(Math_fround($17 + Math_fround(9.999999717180685e-10))))) : Math_fround(2.7777778450399637e-03);
HEAPF32[$26 >> 2] = $31 + Math_fround($17 * $13_1);
$31 = $14_1;
$13_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 2304656 >> 2] * Math_fround(.9990282654762268)) + Math_fround(-.027195770293474197));
$14_1 = Math_fround(HEAPF32[$1_1 + 2262416 >> 2] * Math_fround(.9990282654762268));
$18 = Math_fround(HEAPF32[$1_1 + 2346896 >> 2] * Math_fround(.9990282654762268));
$19 = Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround($14_1 * $14_1)) + Math_fround($18 * $18));
$19 = $19 > Math_fround(196.0) ? Math_fround(Math_fround(.03888889029622078) / Math_fround(Math_sqrt(Math_fround($19 + Math_fround(9.999999717180685e-10))))) : Math_fround(2.7777778450399637e-03);
HEAPF32[$28 >> 2] = $31 + Math_fround($19 * $18);
HEAPF32[$29 >> 2] = $23 + Math_fround($4_1 * $2_1);
HEAPF32[$20 >> 2] = $25 + Math_fround($12_1 * $5_1);
HEAPF32[$32 >> 2] = $24 + Math_fround($17 * $8_1);
HEAPF32[$37 >> 2] = $41 + Math_fround($19 * $13_1);
HEAPF32[$33 >> 2] = $42 + Math_fround($4_1 * $3_1);
HEAPF32[$22 >> 2] = $38 + Math_fround($12_1 * $6_1);
HEAPF32[$30 >> 2] = $43 + Math_fround($17 * $11_1);
HEAPF32[$35 >> 2] = $44 + Math_fround($19 * $14_1);
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
label$29 : {
if (!$84) {
break label$29
}
$51 = Math_fround($51 + Math_fround(2.7777778450399637e-03));
HEAPF32[502242] = $51;
$2_1 = Math_fround(Math_fround($94 - $66) * $83);
$3_1 = Math_fround(Math_fround($95 - $67) * $83);
$5_1 = Math_fround(Math_fround($93 - $65) * $83);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = $4_1 > $90 ? Math_fround($90 / $4_1) : Math_fround(1.0);
$65 = Math_fround(Math_fround($4_1 * $5_1) + $65);
HEAPF32[502237] = $65;
$66 = Math_fround(Math_fround($4_1 * $2_1) + $66);
HEAPF32[502236] = $66;
$67 = Math_fround(Math_fround($4_1 * $3_1) + $67);
HEAPF32[502235] = $67;
if (($36 | 0) <= 0) {
break label$29
}
$2_1 = Math_fround(Math_fround(Math_fround(Math_min(Math_fround($51 * Math_fround(3.5)), Math_fround(1.0))) * Math_fround(-.44999998807907104)) + Math_fround(1.0));
$3_1 = Math_fround(Math_min(Math_fround($51 * Math_fround(7.0)), Math_fround(1.0)));
$4_1 = Math_fround(Math_fround(Math_fround($3_1 * $3_1) * Math_fround(.6000000238418579)) * Math_fround(Math_fround(3.0) - Math_fround($3_1 + $3_1)));
$1_1 = 2004140;
$10_1 = $36;
while (1) {
$7_1 = HEAP32[$1_1 - 19200 >> 2] << 2;
$9_1 = $7_1 + 1858208 | 0;
$3_1 = HEAPF32[$9_1 >> 2];
$5_1 = Math_fround($4_1 * Math_fround(Math_min(Math_fround(HEAPF32[$1_1 - 14400 >> 2] * Math_fround(1.2000000476837158)), Math_fround(1.0))));
HEAPF32[$9_1 >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1_1 - 9600 >> 2] * $2_1) + $67) - $3_1) * $5_1) + $3_1;
$9_1 = $7_1 + 1900448 | 0;
$3_1 = HEAPF32[$9_1 >> 2];
HEAPF32[$9_1 >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1_1 - 4800 >> 2] * $2_1) + $66) - $3_1) * $5_1) + $3_1;
$7_1 = $7_1 + 1942688 | 0;
$3_1 = HEAPF32[$7_1 >> 2];
HEAPF32[$7_1 >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1_1 >> 2] * $2_1) + $65) - $3_1) * $5_1) + $3_1;
$1_1 = $1_1 + 4 | 0;
$10_1 = $10_1 - 1 | 0;
if ($10_1) {
continue
}
break;
};
}
$7_1 = 0;
$10_1 = 1858208;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
$9_1 = $1_1 + 364 | 0;
$41 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 12 | 0;
$42 = HEAPF32[$16_1 >> 2];
$2_1 = Math_fround($41 - $42);
$26 = $1_1 + 42604 | 0;
$38 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42252 | 0;
$43 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($38 - $43);
$29 = $1_1 + 84844 | 0;
$44 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84492 | 0;
$6_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($44 - $6_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(($4_1 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($4_1 - $27)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$20 >> 2] = $5_1 + $6_1;
$20 = $1_1 + 360 | 0;
$31 = HEAPF32[$20 >> 2];
$48 = HEAPF32[$1_1 + 8 >> 2];
$6_1 = Math_fround($31 - $48);
$32 = $1_1 + 42600 | 0;
$49 = HEAPF32[$32 >> 2];
$37 = $1_1 + 42248 | 0;
$55 = HEAPF32[$37 >> 2];
$8_1 = Math_fround($49 - $55);
$33 = $1_1 + 84840 | 0;
$56 = HEAPF32[$33 >> 2];
$22 = $1_1 + 84488 | 0;
$13_1 = HEAPF32[$22 >> 2];
$12_1 = Math_fround($56 - $13_1);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(($11_1 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($11_1 - $27)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$22 >> 2] = $12_1 + $13_1;
$22 = $1_1 + 356 | 0;
$57 = HEAPF32[$22 >> 2];
$58 = HEAPF32[$1_1 + 4 >> 2];
$13_1 = Math_fround($57 - $58);
$30 = $1_1 + 42596 | 0;
$59 = HEAPF32[$30 >> 2];
$35 = $1_1 + 42244 | 0;
$60 = HEAPF32[$35 >> 2];
$17 = Math_fround($59 - $60);
$39 = $1_1 + 84836 | 0;
$61 = HEAPF32[$39 >> 2];
$45 = $1_1 + 84484 | 0;
$19 = HEAPF32[$45 >> 2];
$14_1 = Math_fround($61 - $19);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($17 * $17)) + Math_fround($14_1 * $14_1))));
$18 = Math_fround(Math_fround(($18 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($18 - $27)) / $18);
$14_1 = Math_fround($18 * $14_1);
HEAPF32[$45 >> 2] = $14_1 + $19;
$45 = $1_1 + 352 | 0;
$68 = HEAPF32[$45 >> 2];
$69 = HEAPF32[$1_1 >> 2];
$19 = Math_fround($68 - $69);
$52 = $1_1 + 42592 | 0;
$72 = HEAPF32[$52 >> 2];
$53 = $1_1 + 42240 | 0;
$73 = HEAPF32[$53 >> 2];
$23 = Math_fround($72 - $73);
$54 = $1_1 + 84832 | 0;
$74 = HEAPF32[$54 >> 2];
$70 = $1_1 + 84480 | 0;
$75 = HEAPF32[$70 >> 2];
$25 = Math_fround($74 - $75);
$24 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($19 * $19) + Math_fround(9.9999998245167e-15)) + Math_fround($23 * $23)) + Math_fround($25 * $25))));
$24 = Math_fround(Math_fround(($24 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($24 - $27)) / $24);
$25 = Math_fround($24 * $25);
HEAPF32[$70 >> 2] = $25 + $75;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$28 >> 2] = $43 + $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$37 >> 2] = $55 + $8_1;
$17 = Math_fround($18 * $17);
HEAPF32[$35 >> 2] = $60 + $17;
$23 = Math_fround($24 * $23);
HEAPF32[$53 >> 2] = $73 + $23;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$16_1 >> 2] = $42 + $2_1;
$4_1 = Math_fround($11_1 * $6_1);
HEAPF32[$1_1 + 8 >> 2] = $48 + $4_1;
$6_1 = Math_fround($18 * $13_1);
HEAPF32[$1_1 + 4 >> 2] = $58 + $6_1;
$11_1 = Math_fround($24 * $19);
HEAPF32[$1_1 >> 2] = $69 + $11_1;
HEAPF32[$29 >> 2] = $44 - $5_1;
HEAPF32[$33 >> 2] = $56 - $12_1;
HEAPF32[$39 >> 2] = $61 - $14_1;
HEAPF32[$54 >> 2] = $74 - $25;
HEAPF32[$26 >> 2] = $38 - $3_1;
HEAPF32[$32 >> 2] = $49 - $8_1;
HEAPF32[$30 >> 2] = $59 - $17;
HEAPF32[$52 >> 2] = $72 - $23;
HEAPF32[$9_1 >> 2] = $41 - $2_1;
HEAPF32[$20 >> 2] = $31 - $4_1;
HEAPF32[$22 >> 2] = $57 - $6_1;
HEAPF32[$45 >> 2] = $68 - $11_1;
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 704 | 0;
$1_1 = $7_1 >>> 0 < 117;
$7_1 = $7_1 + 2 | 0;
if ($1_1) {
continue
}
break;
};
$16_1 = 1;
$7_1 = 1858208;
while (1) {
$15_1 = -4;
$1_1 = $7_1;
while (1) {
$10_1 = $1_1 + 716 | 0;
$41 = HEAPF32[$10_1 >> 2];
$9_1 = $1_1 + 364 | 0;
$42 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround($41 - $42);
$26 = $1_1 + 42956 | 0;
$38 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42604 | 0;
$43 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($38 - $43);
$29 = $1_1 + 85196 | 0;
$44 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84844 | 0;
$6_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($44 - $6_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(($4_1 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($4_1 - $27)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$20 >> 2] = $5_1 + $6_1;
$20 = $1_1 + 712 | 0;
$31 = HEAPF32[$20 >> 2];
$32 = $1_1 + 360 | 0;
$48 = HEAPF32[$32 >> 2];
$6_1 = Math_fround($31 - $48);
$37 = $1_1 + 42952 | 0;
$49 = HEAPF32[$37 >> 2];
$33 = $1_1 + 42600 | 0;
$55 = HEAPF32[$33 >> 2];
$8_1 = Math_fround($49 - $55);
$22 = $1_1 + 85192 | 0;
$56 = HEAPF32[$22 >> 2];
$30 = $1_1 + 84840 | 0;
$13_1 = HEAPF32[$30 >> 2];
$12_1 = Math_fround($56 - $13_1);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(($11_1 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($11_1 - $27)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$30 >> 2] = $12_1 + $13_1;
$30 = $1_1 + 708 | 0;
$57 = HEAPF32[$30 >> 2];
$35 = $1_1 + 356 | 0;
$58 = HEAPF32[$35 >> 2];
$13_1 = Math_fround($57 - $58);
$39 = $1_1 + 42948 | 0;
$59 = HEAPF32[$39 >> 2];
$45 = $1_1 + 42596 | 0;
$60 = HEAPF32[$45 >> 2];
$17 = Math_fround($59 - $60);
$52 = $1_1 + 85188 | 0;
$61 = HEAPF32[$52 >> 2];
$53 = $1_1 + 84836 | 0;
$19 = HEAPF32[$53 >> 2];
$14_1 = Math_fround($61 - $19);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($17 * $17)) + Math_fround($14_1 * $14_1))));
$18 = Math_fround(Math_fround(($18 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($18 - $27)) / $18);
$14_1 = Math_fround($18 * $14_1);
HEAPF32[$53 >> 2] = $14_1 + $19;
$53 = $1_1 + 704 | 0;
$68 = HEAPF32[$53 >> 2];
$54 = $1_1 + 352 | 0;
$69 = HEAPF32[$54 >> 2];
$19 = Math_fround($68 - $69);
$70 = $1_1 + 42944 | 0;
$72 = HEAPF32[$70 >> 2];
$78 = $1_1 + 42592 | 0;
$73 = HEAPF32[$78 >> 2];
$23 = Math_fround($72 - $73);
$79 = $1_1 + 85184 | 0;
$74 = HEAPF32[$79 >> 2];
$80 = $1_1 + 84832 | 0;
$75 = HEAPF32[$80 >> 2];
$25 = Math_fround($74 - $75);
$24 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($19 * $19) + Math_fround(9.9999998245167e-15)) + Math_fround($23 * $23)) + Math_fround($25 * $25))));
$24 = Math_fround(Math_fround(($24 < $27 ? Math_fround(.125) : Math_fround(.5)) * Math_fround($24 - $27)) / $24);
$25 = Math_fround($24 * $25);
HEAPF32[$80 >> 2] = $25 + $75;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$28 >> 2] = $43 + $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$33 >> 2] = $55 + $8_1;
$17 = Math_fround($18 * $17);
HEAPF32[$45 >> 2] = $60 + $17;
$23 = Math_fround($24 * $23);
HEAPF32[$78 >> 2] = $73 + $23;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$9_1 >> 2] = $42 + $2_1;
$4_1 = Math_fround($11_1 * $6_1);
HEAPF32[$32 >> 2] = $48 + $4_1;
$6_1 = Math_fround($18 * $13_1);
HEAPF32[$35 >> 2] = $58 + $6_1;
$11_1 = Math_fround($24 * $19);
HEAPF32[$54 >> 2] = $69 + $11_1;
HEAPF32[$29 >> 2] = $44 - $5_1;
HEAPF32[$22 >> 2] = $56 - $12_1;
HEAPF32[$52 >> 2] = $61 - $14_1;
HEAPF32[$79 >> 2] = $74 - $25;
HEAPF32[$26 >> 2] = $38 - $3_1;
HEAPF32[$37 >> 2] = $49 - $8_1;
HEAPF32[$39 >> 2] = $59 - $17;
HEAPF32[$70 >> 2] = $72 - $23;
HEAPF32[$10_1 >> 2] = $41 - $2_1;
HEAPF32[$20 >> 2] = $31 - $4_1;
HEAPF32[$30 >> 2] = $57 - $6_1;
HEAPF32[$53 >> 2] = $68 - $11_1;
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$7_1 = $7_1 + 704 | 0;
$1_1 = $16_1 >>> 0 < 117;
$16_1 = $16_1 + 2 | 0;
if ($1_1) {
continue
}
break;
};
$10_1 = 0;
$7_1 = 1858208;
while (1) {
$15_1 = -8;
$1_1 = $7_1;
while (1) {
$6_1 = HEAPF32[$1_1 + 4 >> 2];
$8_1 = HEAPF32[$1_1 >> 2];
$2_1 = Math_fround($6_1 - $8_1);
$9_1 = $1_1 + 42244 | 0;
$12_1 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 42240 | 0;
$11_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround($12_1 - $11_1);
$26 = $1_1 + 84484 | 0;
$13_1 = HEAPF32[$26 >> 2];
$28 = $1_1 + 84480 | 0;
$17 = HEAPF32[$28 >> 2];
$5_1 = Math_fround($13_1 - $17);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(($4_1 >= $21 ? Math_fround(.5) : Math_fround(.125)) * Math_fround($4_1 - $21)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$26 >> 2] = $13_1 - $5_1;
HEAPF32[$28 >> 2] = $5_1 + $17;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$9_1 >> 2] = $12_1 - $3_1;
HEAPF32[$16_1 >> 2] = $3_1 + $11_1;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$1_1 + 4 >> 2] = $6_1 - $2_1;
HEAPF32[$1_1 >> 2] = $2_1 + $8_1;
$9_1 = $1_1 + 28 | 0;
$14_1 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 24 | 0;
$18 = HEAPF32[$16_1 >> 2];
$2_1 = Math_fround($14_1 - $18);
$26 = $1_1 + 42268 | 0;
$19 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42264 | 0;
$23 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($19 - $23);
$29 = $1_1 + 84508 | 0;
$6_1 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84504 | 0;
$8_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($6_1 - $8_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(($4_1 >= $21 ? Math_fround(.5) : Math_fround(.125)) * Math_fround($4_1 - $21)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$29 >> 2] = $6_1 - $5_1;
HEAPF32[$20 >> 2] = $5_1 + $8_1;
$29 = $1_1 + 20 | 0;
$25 = HEAPF32[$29 >> 2];
$20 = $1_1 + 16 | 0;
$24 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($25 - $24);
$32 = $1_1 + 42260 | 0;
$41 = HEAPF32[$32 >> 2];
$37 = $1_1 + 42256 | 0;
$42 = HEAPF32[$37 >> 2];
$6_1 = Math_fround($41 - $42);
$33 = $1_1 + 84500 | 0;
$11_1 = HEAPF32[$33 >> 2];
$22 = $1_1 + 84496 | 0;
$13_1 = HEAPF32[$22 >> 2];
$8_1 = Math_fround($11_1 - $13_1);
$12_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround(9.9999998245167e-15)) + Math_fround($6_1 * $6_1)) + Math_fround($8_1 * $8_1))));
$12_1 = Math_fround(Math_fround(($12_1 >= $21 ? Math_fround(.5) : Math_fround(.125)) * Math_fround($12_1 - $21)) / $12_1);
$8_1 = Math_fround($12_1 * $8_1);
HEAPF32[$33 >> 2] = $11_1 - $8_1;
HEAPF32[$22 >> 2] = $8_1 + $13_1;
$33 = $1_1 + 12 | 0;
$38 = HEAPF32[$33 >> 2];
$43 = HEAPF32[$1_1 + 8 >> 2];
$8_1 = Math_fround($38 - $43);
$22 = $1_1 + 42252 | 0;
$44 = HEAPF32[$22 >> 2];
$30 = $1_1 + 42248 | 0;
$31 = HEAPF32[$30 >> 2];
$11_1 = Math_fround($44 - $31);
$35 = $1_1 + 84492 | 0;
$48 = HEAPF32[$35 >> 2];
$39 = $1_1 + 84488 | 0;
$49 = HEAPF32[$39 >> 2];
$13_1 = Math_fround($48 - $49);
$17 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($8_1 * $8_1) + Math_fround(9.9999998245167e-15)) + Math_fround($11_1 * $11_1)) + Math_fround($13_1 * $13_1))));
$17 = Math_fround(Math_fround(($17 >= $21 ? Math_fround(.5) : Math_fround(.125)) * Math_fround($17 - $21)) / $17);
$13_1 = Math_fround($17 * $13_1);
HEAPF32[$35 >> 2] = $48 - $13_1;
HEAPF32[$39 >> 2] = $13_1 + $49;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$26 >> 2] = $19 - $3_1;
HEAPF32[$28 >> 2] = $3_1 + $23;
$3_1 = Math_fround($12_1 * $6_1);
HEAPF32[$32 >> 2] = $41 - $3_1;
HEAPF32[$37 >> 2] = $3_1 + $42;
$3_1 = Math_fround($17 * $11_1);
HEAPF32[$22 >> 2] = $44 - $3_1;
HEAPF32[$30 >> 2] = $3_1 + $31;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$9_1 >> 2] = $14_1 - $2_1;
HEAPF32[$16_1 >> 2] = $2_1 + $18;
$2_1 = Math_fround($12_1 * $5_1);
HEAPF32[$29 >> 2] = $25 - $2_1;
HEAPF32[$20 >> 2] = $2_1 + $24;
$2_1 = Math_fround($17 * $8_1);
HEAPF32[$33 >> 2] = $38 - $2_1;
HEAPF32[$1_1 + 8 >> 2] = $2_1 + $43;
$1_1 = $1_1 + 32 | 0;
$15_1 = $15_1 + 8 | 0;
if ($15_1 >>> 0 < 71) {
continue
}
break;
};
$15_1 = -7;
$1_1 = $7_1;
while (1) {
$9_1 = $1_1 + 32 | 0;
$23 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 28 | 0;
$25 = HEAPF32[$16_1 >> 2];
$2_1 = Math_fround($23 - $25);
$26 = $1_1 + 42272 | 0;
$24 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42268 | 0;
$41 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($24 - $41);
$29 = $1_1 + 84512 | 0;
$6_1 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84508 | 0;
$8_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($6_1 - $8_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$15_1 = $15_1 + 8 | 0;
$4_1 = Math_fround(Math_fround(Math_fround(Math_fround($4_1 - $21) * ($15_1 >>> 0 > 70 ? Math_fround(0.0) : Math_fround(1.0))) * ($4_1 >= $21 ? Math_fround(.5) : Math_fround(.125))) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$29 >> 2] = $6_1 - $5_1;
HEAPF32[$20 >> 2] = $5_1 + $8_1;
$29 = $1_1 + 24 | 0;
$42 = HEAPF32[$29 >> 2];
$20 = $1_1 + 20 | 0;
$38 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($42 - $38);
$32 = $1_1 + 42264 | 0;
$43 = HEAPF32[$32 >> 2];
$37 = $1_1 + 42260 | 0;
$44 = HEAPF32[$37 >> 2];
$6_1 = Math_fround($43 - $44);
$33 = $1_1 + 84504 | 0;
$11_1 = HEAPF32[$33 >> 2];
$22 = $1_1 + 84500 | 0;
$13_1 = HEAPF32[$22 >> 2];
$8_1 = Math_fround($11_1 - $13_1);
$12_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround(9.9999998245167e-15)) + Math_fround($6_1 * $6_1)) + Math_fround($8_1 * $8_1))));
$12_1 = Math_fround(Math_fround(Math_fround($12_1 - $21) * ($12_1 >= $21 ? Math_fround(.5) : Math_fround(.125))) / $12_1);
$8_1 = Math_fround($12_1 * $8_1);
HEAPF32[$33 >> 2] = $11_1 - $8_1;
HEAPF32[$22 >> 2] = $8_1 + $13_1;
$33 = $1_1 + 16 | 0;
$31 = HEAPF32[$33 >> 2];
$22 = $1_1 + 12 | 0;
$48 = HEAPF32[$22 >> 2];
$8_1 = Math_fround($31 - $48);
$30 = $1_1 + 42256 | 0;
$49 = HEAPF32[$30 >> 2];
$35 = $1_1 + 42252 | 0;
$55 = HEAPF32[$35 >> 2];
$11_1 = Math_fround($49 - $55);
$39 = $1_1 + 84496 | 0;
$14_1 = HEAPF32[$39 >> 2];
$45 = $1_1 + 84492 | 0;
$18 = HEAPF32[$45 >> 2];
$13_1 = Math_fround($14_1 - $18);
$17 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($8_1 * $8_1) + Math_fround(9.9999998245167e-15)) + Math_fround($11_1 * $11_1)) + Math_fround($13_1 * $13_1))));
$17 = Math_fround(Math_fround(Math_fround($17 - $21) * ($17 >= $21 ? Math_fround(.5) : Math_fround(.125))) / $17);
$13_1 = Math_fround($17 * $13_1);
HEAPF32[$39 >> 2] = $14_1 - $13_1;
HEAPF32[$45 >> 2] = $13_1 + $18;
$39 = $1_1 + 8 | 0;
$56 = HEAPF32[$39 >> 2];
$45 = $1_1 + 4 | 0;
$57 = HEAPF32[$45 >> 2];
$13_1 = Math_fround($56 - $57);
$52 = $1_1 + 42248 | 0;
$58 = HEAPF32[$52 >> 2];
$53 = $1_1 + 42244 | 0;
$59 = HEAPF32[$53 >> 2];
$14_1 = Math_fround($58 - $59);
$54 = $1_1 + 84488 | 0;
$60 = HEAPF32[$54 >> 2];
$1_1 = $1_1 + 84484 | 0;
$61 = HEAPF32[$1_1 >> 2];
$18 = Math_fround($60 - $61);
$19 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($14_1 * $14_1)) + Math_fround($18 * $18))));
$19 = Math_fround(Math_fround(Math_fround($19 - $21) * ($21 <= $19 ? Math_fround(.5) : Math_fround(.125))) / $19);
$18 = Math_fround($19 * $18);
HEAPF32[$54 >> 2] = $60 - $18;
HEAPF32[$1_1 >> 2] = $18 + $61;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$26 >> 2] = $24 - $3_1;
HEAPF32[$28 >> 2] = $3_1 + $41;
$3_1 = Math_fround($12_1 * $6_1);
HEAPF32[$32 >> 2] = $43 - $3_1;
HEAPF32[$37 >> 2] = $3_1 + $44;
$3_1 = Math_fround($17 * $11_1);
HEAPF32[$30 >> 2] = $49 - $3_1;
HEAPF32[$35 >> 2] = $3_1 + $55;
$3_1 = Math_fround($19 * $14_1);
HEAPF32[$52 >> 2] = $58 - $3_1;
HEAPF32[$53 >> 2] = $3_1 + $59;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$9_1 >> 2] = $23 - $2_1;
HEAPF32[$16_1 >> 2] = $2_1 + $25;
$2_1 = Math_fround($12_1 * $5_1);
HEAPF32[$29 >> 2] = $42 - $2_1;
HEAPF32[$20 >> 2] = $2_1 + $38;
$2_1 = Math_fround($17 * $8_1);
HEAPF32[$33 >> 2] = $31 - $2_1;
HEAPF32[$22 >> 2] = $2_1 + $48;
$2_1 = Math_fround($19 * $13_1);
HEAPF32[$39 >> 2] = $56 - $2_1;
HEAPF32[$45 >> 2] = $2_1 + $57;
$1_1 = $9_1;
if ($15_1 >>> 0 < 71) {
continue
}
break;
};
$7_1 = $7_1 + 352 | 0;
$10_1 = $10_1 + 1 | 0;
if (($10_1 | 0) != 120) {
continue
}
break;
};
$16_1 = 0;
$7_1 = 1;
while (1) {
$10_1 = Math_imul($16_1, 352) + 1858208 | 0;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
$9_1 = $1_1 + 368 | 0;
$41 = HEAPF32[$9_1 >> 2];
$26 = $1_1 + 12 | 0;
$42 = HEAPF32[$26 >> 2];
$2_1 = Math_fround($41 - $42);
$28 = $1_1 + 42608 | 0;
$38 = HEAPF32[$28 >> 2];
$29 = $1_1 + 42252 | 0;
$43 = HEAPF32[$29 >> 2];
$3_1 = Math_fround($38 - $43);
$20 = $1_1 + 84848 | 0;
$44 = HEAPF32[$20 >> 2];
$32 = $1_1 + 84492 | 0;
$6_1 = HEAPF32[$32 >> 2];
$5_1 = Math_fround($44 - $6_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$15_1 = $15_1 + 4 | 0;
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $46) * ($15_1 >>> 0 > 75 ? Math_fround(0.0) : Math_fround(.17499999701976776))) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$32 >> 2] = $5_1 + $6_1;
$32 = $1_1 + 364 | 0;
$31 = HEAPF32[$32 >> 2];
$48 = HEAPF32[$1_1 + 8 >> 2];
$6_1 = Math_fround($31 - $48);
$37 = $1_1 + 42604 | 0;
$49 = HEAPF32[$37 >> 2];
$33 = $1_1 + 42248 | 0;
$55 = HEAPF32[$33 >> 2];
$8_1 = Math_fround($49 - $55);
$22 = $1_1 + 84844 | 0;
$56 = HEAPF32[$22 >> 2];
$30 = $1_1 + 84488 | 0;
$13_1 = HEAPF32[$30 >> 2];
$12_1 = Math_fround($56 - $13_1);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(Math_fround($11_1 - $46) * Math_fround(.17499999701976776)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$30 >> 2] = $12_1 + $13_1;
$30 = $1_1 + 360 | 0;
$57 = HEAPF32[$30 >> 2];
$58 = HEAPF32[$1_1 + 4 >> 2];
$13_1 = Math_fround($57 - $58);
$35 = $1_1 + 42600 | 0;
$59 = HEAPF32[$35 >> 2];
$39 = $1_1 + 42244 | 0;
$60 = HEAPF32[$39 >> 2];
$17 = Math_fround($59 - $60);
$45 = $1_1 + 84840 | 0;
$61 = HEAPF32[$45 >> 2];
$52 = $1_1 + 84484 | 0;
$19 = HEAPF32[$52 >> 2];
$14_1 = Math_fround($61 - $19);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($17 * $17)) + Math_fround($14_1 * $14_1))));
$18 = Math_fround(Math_fround(Math_fround($18 - $46) * Math_fround(.17499999701976776)) / $18);
$14_1 = Math_fround($18 * $14_1);
HEAPF32[$52 >> 2] = $14_1 + $19;
$52 = $1_1 + 356 | 0;
$68 = HEAPF32[$52 >> 2];
$69 = HEAPF32[$1_1 >> 2];
$19 = Math_fround($68 - $69);
$53 = $1_1 + 42596 | 0;
$72 = HEAPF32[$53 >> 2];
$54 = $1_1 + 42240 | 0;
$73 = HEAPF32[$54 >> 2];
$23 = Math_fround($72 - $73);
$70 = $1_1 + 84836 | 0;
$74 = HEAPF32[$70 >> 2];
$78 = $1_1 + 84480 | 0;
$75 = HEAPF32[$78 >> 2];
$25 = Math_fround($74 - $75);
$24 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($19 * $19) + Math_fround(9.9999998245167e-15)) + Math_fround($23 * $23)) + Math_fround($25 * $25))));
$24 = Math_fround(Math_fround(Math_fround($24 - $46) * Math_fround(.17499999701976776)) / $24);
$25 = Math_fround($24 * $25);
HEAPF32[$78 >> 2] = $25 + $75;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$29 >> 2] = $43 + $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$33 >> 2] = $55 + $8_1;
$17 = Math_fround($18 * $17);
HEAPF32[$39 >> 2] = $60 + $17;
$23 = Math_fround($24 * $23);
HEAPF32[$54 >> 2] = $73 + $23;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$26 >> 2] = $42 + $2_1;
$4_1 = Math_fround($11_1 * $6_1);
HEAPF32[$1_1 + 8 >> 2] = $48 + $4_1;
$6_1 = Math_fround($18 * $13_1);
HEAPF32[$1_1 + 4 >> 2] = $58 + $6_1;
$11_1 = Math_fround($24 * $19);
HEAPF32[$1_1 >> 2] = $69 + $11_1;
HEAPF32[$20 >> 2] = $44 - $5_1;
HEAPF32[$22 >> 2] = $56 - $12_1;
HEAPF32[$45 >> 2] = $61 - $14_1;
HEAPF32[$70 >> 2] = $74 - $25;
HEAPF32[$28 >> 2] = $38 - $3_1;
HEAPF32[$37 >> 2] = $49 - $8_1;
HEAPF32[$35 >> 2] = $59 - $17;
HEAPF32[$53 >> 2] = $72 - $23;
HEAPF32[$9_1 >> 2] = $41 - $2_1;
HEAPF32[$32 >> 2] = $31 - $4_1;
HEAPF32[$30 >> 2] = $57 - $6_1;
HEAPF32[$52 >> 2] = $68 - $11_1;
$1_1 = $1_1 + 16 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$15_1 = -4;
$1_1 = $10_1;
while (1) {
$26 = $1_1 + 364 | 0;
$41 = HEAPF32[$26 >> 2];
$9_1 = $1_1 + 16 | 0;
$42 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround($41 - $42);
$28 = $1_1 + 42604 | 0;
$38 = HEAPF32[$28 >> 2];
$29 = $1_1 + 42256 | 0;
$43 = HEAPF32[$29 >> 2];
$3_1 = Math_fround($38 - $43);
$20 = $1_1 + 84844 | 0;
$44 = HEAPF32[$20 >> 2];
$32 = $1_1 + 84496 | 0;
$6_1 = HEAPF32[$32 >> 2];
$5_1 = Math_fround($44 - $6_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$15_1 = $15_1 + 4 | 0;
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $46) * ($15_1 >>> 0 > 75 ? Math_fround(0.0) : Math_fround(.17499999701976776))) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$32 >> 2] = $5_1 + $6_1;
$32 = $1_1 + 360 | 0;
$31 = HEAPF32[$32 >> 2];
$37 = $1_1 + 12 | 0;
$48 = HEAPF32[$37 >> 2];
$6_1 = Math_fround($31 - $48);
$33 = $1_1 + 42600 | 0;
$49 = HEAPF32[$33 >> 2];
$22 = $1_1 + 42252 | 0;
$55 = HEAPF32[$22 >> 2];
$8_1 = Math_fround($49 - $55);
$30 = $1_1 + 84840 | 0;
$56 = HEAPF32[$30 >> 2];
$35 = $1_1 + 84492 | 0;
$13_1 = HEAPF32[$35 >> 2];
$12_1 = Math_fround($56 - $13_1);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(Math_fround($11_1 - $46) * Math_fround(.17499999701976776)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$35 >> 2] = $12_1 + $13_1;
$35 = $1_1 + 356 | 0;
$57 = HEAPF32[$35 >> 2];
$39 = $1_1 + 8 | 0;
$58 = HEAPF32[$39 >> 2];
$13_1 = Math_fround($57 - $58);
$45 = $1_1 + 42596 | 0;
$59 = HEAPF32[$45 >> 2];
$52 = $1_1 + 42248 | 0;
$60 = HEAPF32[$52 >> 2];
$17 = Math_fround($59 - $60);
$53 = $1_1 + 84836 | 0;
$61 = HEAPF32[$53 >> 2];
$54 = $1_1 + 84488 | 0;
$19 = HEAPF32[$54 >> 2];
$14_1 = Math_fround($61 - $19);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($17 * $17)) + Math_fround($14_1 * $14_1))));
$18 = Math_fround(Math_fround(Math_fround($18 - $46) * Math_fround(.17499999701976776)) / $18);
$14_1 = Math_fround($18 * $14_1);
HEAPF32[$54 >> 2] = $14_1 + $19;
$54 = $1_1 + 352 | 0;
$68 = HEAPF32[$54 >> 2];
$70 = $1_1 + 4 | 0;
$69 = HEAPF32[$70 >> 2];
$19 = Math_fround($68 - $69);
$78 = $1_1 + 42592 | 0;
$72 = HEAPF32[$78 >> 2];
$79 = $1_1 + 42244 | 0;
$73 = HEAPF32[$79 >> 2];
$23 = Math_fround($72 - $73);
$80 = $1_1 + 84832 | 0;
$74 = HEAPF32[$80 >> 2];
$1_1 = $1_1 + 84484 | 0;
$75 = HEAPF32[$1_1 >> 2];
$25 = Math_fround($74 - $75);
$24 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($19 * $19) + Math_fround(9.9999998245167e-15)) + Math_fround($23 * $23)) + Math_fround($25 * $25))));
$24 = Math_fround(Math_fround(Math_fround($24 - $46) * Math_fround(.17499999701976776)) / $24);
$25 = Math_fround($24 * $25);
HEAPF32[$1_1 >> 2] = $25 + $75;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$29 >> 2] = $43 + $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$22 >> 2] = $55 + $8_1;
$17 = Math_fround($18 * $17);
HEAPF32[$52 >> 2] = $60 + $17;
$23 = Math_fround($24 * $23);
HEAPF32[$79 >> 2] = $73 + $23;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$9_1 >> 2] = $42 + $2_1;
$4_1 = Math_fround($11_1 * $6_1);
HEAPF32[$37 >> 2] = $48 + $4_1;
$6_1 = Math_fround($18 * $13_1);
HEAPF32[$39 >> 2] = $58 + $6_1;
$11_1 = Math_fround($24 * $19);
HEAPF32[$70 >> 2] = $69 + $11_1;
HEAPF32[$20 >> 2] = $44 - $5_1;
HEAPF32[$30 >> 2] = $56 - $12_1;
HEAPF32[$53 >> 2] = $61 - $14_1;
HEAPF32[$80 >> 2] = $74 - $25;
HEAPF32[$28 >> 2] = $38 - $3_1;
HEAPF32[$33 >> 2] = $49 - $8_1;
HEAPF32[$45 >> 2] = $59 - $17;
HEAPF32[$78 >> 2] = $72 - $23;
HEAPF32[$26 >> 2] = $41 - $2_1;
HEAPF32[$32 >> 2] = $31 - $4_1;
HEAPF32[$35 >> 2] = $57 - $6_1;
HEAPF32[$54 >> 2] = $68 - $11_1;
$1_1 = $9_1;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 704 | 0;
$1_1 = $16_1 >>> 0 < 117;
$16_1 = $16_1 + 2 | 0;
if ($1_1) {
continue
}
break;
};
$16_1 = 1;
$1_1 = $7_1 & 1;
$7_1 = 0;
if ($1_1) {
continue
}
break;
};
$10_1 = 0;
$7_1 = 1858208;
while (1) {
$15_1 = -4;
$1_1 = $7_1;
while (1) {
$9_1 = $1_1 + 716 | 0;
$41 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 12 | 0;
$42 = HEAPF32[$16_1 >> 2];
$2_1 = Math_fround($41 - $42);
$26 = $1_1 + 42956 | 0;
$38 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42252 | 0;
$43 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($38 - $43);
$29 = $1_1 + 85196 | 0;
$44 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84492 | 0;
$6_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($44 - $6_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $77) * Math_fround(.017500000074505806)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$20 >> 2] = $5_1 + $6_1;
$20 = $1_1 + 712 | 0;
$31 = HEAPF32[$20 >> 2];
$48 = HEAPF32[$1_1 + 8 >> 2];
$6_1 = Math_fround($31 - $48);
$32 = $1_1 + 42952 | 0;
$49 = HEAPF32[$32 >> 2];
$37 = $1_1 + 42248 | 0;
$55 = HEAPF32[$37 >> 2];
$8_1 = Math_fround($49 - $55);
$33 = $1_1 + 85192 | 0;
$56 = HEAPF32[$33 >> 2];
$22 = $1_1 + 84488 | 0;
$13_1 = HEAPF32[$22 >> 2];
$12_1 = Math_fround($56 - $13_1);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(Math_fround($11_1 - $77) * Math_fround(.017500000074505806)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$22 >> 2] = $12_1 + $13_1;
$22 = $1_1 + 708 | 0;
$57 = HEAPF32[$22 >> 2];
$58 = HEAPF32[$1_1 + 4 >> 2];
$13_1 = Math_fround($57 - $58);
$30 = $1_1 + 42948 | 0;
$59 = HEAPF32[$30 >> 2];
$35 = $1_1 + 42244 | 0;
$60 = HEAPF32[$35 >> 2];
$17 = Math_fround($59 - $60);
$39 = $1_1 + 85188 | 0;
$61 = HEAPF32[$39 >> 2];
$45 = $1_1 + 84484 | 0;
$19 = HEAPF32[$45 >> 2];
$14_1 = Math_fround($61 - $19);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($13_1 * $13_1) + Math_fround(9.9999998245167e-15)) + Math_fround($17 * $17)) + Math_fround($14_1 * $14_1))));
$18 = Math_fround(Math_fround(Math_fround($18 - $77) * Math_fround(.017500000074505806)) / $18);
$14_1 = Math_fround($18 * $14_1);
HEAPF32[$45 >> 2] = $14_1 + $19;
$45 = $1_1 + 704 | 0;
$68 = HEAPF32[$45 >> 2];
$69 = HEAPF32[$1_1 >> 2];
$19 = Math_fround($68 - $69);
$52 = $1_1 + 42944 | 0;
$72 = HEAPF32[$52 >> 2];
$53 = $1_1 + 42240 | 0;
$73 = HEAPF32[$53 >> 2];
$23 = Math_fround($72 - $73);
$54 = $1_1 + 85184 | 0;
$74 = HEAPF32[$54 >> 2];
$70 = $1_1 + 84480 | 0;
$75 = HEAPF32[$70 >> 2];
$25 = Math_fround($74 - $75);
$24 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($19 * $19) + Math_fround(9.9999998245167e-15)) + Math_fround($23 * $23)) + Math_fround($25 * $25))));
$24 = Math_fround(Math_fround(Math_fround($24 - $77) * Math_fround(.017500000074505806)) / $24);
$25 = Math_fround($24 * $25);
HEAPF32[$70 >> 2] = $25 + $75;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$28 >> 2] = $43 + $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$37 >> 2] = $55 + $8_1;
$17 = Math_fround($18 * $17);
HEAPF32[$35 >> 2] = $60 + $17;
$23 = Math_fround($24 * $23);
HEAPF32[$53 >> 2] = $73 + $23;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$16_1 >> 2] = $42 + $2_1;
$4_1 = Math_fround($11_1 * $6_1);
HEAPF32[$1_1 + 8 >> 2] = $48 + $4_1;
$6_1 = Math_fround($18 * $13_1);
HEAPF32[$1_1 + 4 >> 2] = $58 + $6_1;
$11_1 = Math_fround($24 * $19);
HEAPF32[$1_1 >> 2] = $69 + $11_1;
HEAPF32[$29 >> 2] = $44 - $5_1;
HEAPF32[$33 >> 2] = $56 - $12_1;
HEAPF32[$39 >> 2] = $61 - $14_1;
HEAPF32[$54 >> 2] = $74 - $25;
HEAPF32[$26 >> 2] = $38 - $3_1;
HEAPF32[$32 >> 2] = $49 - $8_1;
HEAPF32[$30 >> 2] = $59 - $17;
HEAPF32[$52 >> 2] = $72 - $23;
HEAPF32[$9_1 >> 2] = $41 - $2_1;
HEAPF32[$20 >> 2] = $31 - $4_1;
HEAPF32[$22 >> 2] = $57 - $6_1;
HEAPF32[$45 >> 2] = $68 - $11_1;
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$7_1 = $7_1 + 352 | 0;
$10_1 = $10_1 + 1 | 0;
if (($10_1 | 0) != 118) {
continue
}
break;
};
$7_1 = 0;
$10_1 = 1858208;
while (1) {
$15_1 = -8;
$1_1 = $10_1;
while (1) {
$6_1 = HEAPF32[$1_1 + 8 >> 2];
$8_1 = HEAPF32[$1_1 >> 2];
$2_1 = Math_fround($6_1 - $8_1);
$9_1 = $1_1 + 42248 | 0;
$12_1 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 42240 | 0;
$11_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround($12_1 - $11_1);
$26 = $1_1 + 84488 | 0;
$13_1 = HEAPF32[$26 >> 2];
$28 = $1_1 + 84480 | 0;
$17 = HEAPF32[$28 >> 2];
$5_1 = Math_fround($13_1 - $17);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $40) * Math_fround(.017500000074505806)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$26 >> 2] = $13_1 - $5_1;
HEAPF32[$28 >> 2] = $5_1 + $17;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$9_1 >> 2] = $12_1 - $3_1;
HEAPF32[$16_1 >> 2] = $3_1 + $11_1;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$1_1 + 8 >> 2] = $6_1 - $2_1;
HEAPF32[$1_1 >> 2] = $2_1 + $8_1;
$9_1 = $1_1 + 28 | 0;
$14_1 = HEAPF32[$9_1 >> 2];
$16_1 = $1_1 + 20 | 0;
$18 = HEAPF32[$16_1 >> 2];
$2_1 = Math_fround($14_1 - $18);
$26 = $1_1 + 42268 | 0;
$19 = HEAPF32[$26 >> 2];
$28 = $1_1 + 42260 | 0;
$23 = HEAPF32[$28 >> 2];
$3_1 = Math_fround($19 - $23);
$29 = $1_1 + 84508 | 0;
$6_1 = HEAPF32[$29 >> 2];
$20 = $1_1 + 84500 | 0;
$13_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($6_1 - $13_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $40) * Math_fround(.017500000074505806)) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$29 >> 2] = $6_1 - $5_1;
$29 = $1_1 + 24 | 0;
$25 = HEAPF32[$29 >> 2];
$32 = $1_1 + 16 | 0;
$24 = HEAPF32[$32 >> 2];
$6_1 = Math_fround($25 - $24);
$37 = $1_1 + 42264 | 0;
$41 = HEAPF32[$37 >> 2];
$33 = $1_1 + 42256 | 0;
$42 = HEAPF32[$33 >> 2];
$8_1 = Math_fround($41 - $42);
$22 = $1_1 + 84504 | 0;
$17 = HEAPF32[$22 >> 2];
$30 = $1_1 + 84496 | 0;
$38 = HEAPF32[$30 >> 2];
$12_1 = Math_fround($17 - $38);
$11_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(Math_fround($11_1 - $40) * Math_fround(.017500000074505806)) / $11_1);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$22 >> 2] = $17 - $12_1;
HEAPF32[$20 >> 2] = $5_1 + $13_1;
HEAPF32[$30 >> 2] = $12_1 + $38;
$20 = $1_1 + 12 | 0;
$38 = HEAPF32[$20 >> 2];
$43 = HEAPF32[$1_1 + 4 >> 2];
$5_1 = Math_fround($38 - $43);
$22 = $1_1 + 42252 | 0;
$44 = HEAPF32[$22 >> 2];
$30 = $1_1 + 42244 | 0;
$31 = HEAPF32[$30 >> 2];
$12_1 = Math_fround($44 - $31);
$35 = $1_1 + 84492 | 0;
$48 = HEAPF32[$35 >> 2];
$39 = $1_1 + 84484 | 0;
$49 = HEAPF32[$39 >> 2];
$13_1 = Math_fround($48 - $49);
$17 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround(9.9999998245167e-15)) + Math_fround($12_1 * $12_1)) + Math_fround($13_1 * $13_1))));
$17 = Math_fround(Math_fround(Math_fround($17 - $40) * Math_fround(.017500000074505806)) / $17);
$13_1 = Math_fround($17 * $13_1);
HEAPF32[$35 >> 2] = $48 - $13_1;
HEAPF32[$39 >> 2] = $13_1 + $49;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$26 >> 2] = $19 - $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$37 >> 2] = $41 - $8_1;
HEAPF32[$28 >> 2] = $3_1 + $23;
HEAPF32[$33 >> 2] = $8_1 + $42;
$3_1 = Math_fround($17 * $12_1);
HEAPF32[$22 >> 2] = $44 - $3_1;
HEAPF32[$30 >> 2] = $3_1 + $31;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$9_1 >> 2] = $14_1 - $2_1;
$3_1 = Math_fround($11_1 * $6_1);
HEAPF32[$29 >> 2] = $25 - $3_1;
HEAPF32[$16_1 >> 2] = $2_1 + $18;
HEAPF32[$32 >> 2] = $3_1 + $24;
$2_1 = Math_fround($17 * $5_1);
HEAPF32[$20 >> 2] = $38 - $2_1;
HEAPF32[$1_1 + 4 >> 2] = $2_1 + $43;
$1_1 = $1_1 + 32 | 0;
$15_1 = $15_1 + 8 | 0;
if ($15_1 >>> 0 < 71) {
continue
}
break;
};
$15_1 = -6;
$1_1 = $10_1;
while (1) {
$16_1 = $1_1 + 36 | 0;
$25 = HEAPF32[$16_1 >> 2];
$26 = $1_1 + 28 | 0;
$24 = HEAPF32[$26 >> 2];
$2_1 = Math_fround($25 - $24);
$28 = $1_1 + 42276 | 0;
$41 = HEAPF32[$28 >> 2];
$29 = $1_1 + 42268 | 0;
$42 = HEAPF32[$29 >> 2];
$3_1 = Math_fround($41 - $42);
$9_1 = $1_1 + 84516 | 0;
$6_1 = HEAPF32[$9_1 >> 2];
$20 = $1_1 + 84508 | 0;
$13_1 = HEAPF32[$20 >> 2];
$5_1 = Math_fround($6_1 - $13_1);
$4_1 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($2_1 * $2_1) + Math_fround(9.9999998245167e-15)) + Math_fround($3_1 * $3_1)) + Math_fround($5_1 * $5_1))));
$15_1 = $15_1 + 8 | 0;
$11_1 = $15_1 >>> 0 > 70 ? Math_fround(0.0) : Math_fround(.017500000074505806);
$4_1 = Math_fround(Math_fround(Math_fround($4_1 - $40) * $11_1) / $4_1);
$5_1 = Math_fround($4_1 * $5_1);
HEAPF32[$9_1 >> 2] = $6_1 - $5_1;
$9_1 = $1_1 + 32 | 0;
$38 = HEAPF32[$9_1 >> 2];
$32 = $1_1 + 24 | 0;
$43 = HEAPF32[$32 >> 2];
$6_1 = Math_fround($38 - $43);
$37 = $1_1 + 42272 | 0;
$44 = HEAPF32[$37 >> 2];
$33 = $1_1 + 42264 | 0;
$31 = HEAPF32[$33 >> 2];
$8_1 = Math_fround($44 - $31);
$22 = $1_1 + 84512 | 0;
$17 = HEAPF32[$22 >> 2];
$30 = $1_1 + 84504 | 0;
$14_1 = HEAPF32[$30 >> 2];
$12_1 = Math_fround($17 - $14_1);
$18 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround(9.9999998245167e-15)) + Math_fround($8_1 * $8_1)) + Math_fround($12_1 * $12_1))));
$11_1 = Math_fround(Math_fround(Math_fround($18 - $40) * $11_1) / $18);
$12_1 = Math_fround($11_1 * $12_1);
HEAPF32[$22 >> 2] = $17 - $12_1;
HEAPF32[$20 >> 2] = $5_1 + $13_1;
HEAPF32[$30 >> 2] = $12_1 + $14_1;
$20 = $1_1 + 20 | 0;
$48 = HEAPF32[$20 >> 2];
$22 = $1_1 + 12 | 0;
$49 = HEAPF32[$22 >> 2];
$5_1 = Math_fround($48 - $49);
$30 = $1_1 + 42260 | 0;
$55 = HEAPF32[$30 >> 2];
$35 = $1_1 + 42252 | 0;
$56 = HEAPF32[$35 >> 2];
$12_1 = Math_fround($55 - $56);
$39 = $1_1 + 84500 | 0;
$14_1 = HEAPF32[$39 >> 2];
$45 = $1_1 + 84492 | 0;
$57 = HEAPF32[$45 >> 2];
$13_1 = Math_fround($14_1 - $57);
$17 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($5_1 * $5_1) + Math_fround(9.9999998245167e-15)) + Math_fround($12_1 * $12_1)) + Math_fround($13_1 * $13_1))));
$17 = Math_fround(Math_fround(Math_fround($17 - $40) * Math_fround(.017500000074505806)) / $17);
$13_1 = Math_fround($17 * $13_1);
HEAPF32[$39 >> 2] = $14_1 - $13_1;
$39 = $1_1 + 16 | 0;
$58 = HEAPF32[$39 >> 2];
$52 = $1_1 + 8 | 0;
$59 = HEAPF32[$52 >> 2];
$14_1 = Math_fround($58 - $59);
$53 = $1_1 + 42256 | 0;
$60 = HEAPF32[$53 >> 2];
$54 = $1_1 + 42248 | 0;
$61 = HEAPF32[$54 >> 2];
$18 = Math_fround($60 - $61);
$70 = $1_1 + 84496 | 0;
$68 = HEAPF32[$70 >> 2];
$1_1 = $1_1 + 84488 | 0;
$69 = HEAPF32[$1_1 >> 2];
$19 = Math_fround($68 - $69);
$23 = Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround(Math_fround($14_1 * $14_1) + Math_fround(9.9999998245167e-15)) + Math_fround($18 * $18)) + Math_fround($19 * $19))));
$23 = Math_fround(Math_fround(Math_fround($23 - $40) * Math_fround(.017500000074505806)) / $23);
$19 = Math_fround($23 * $19);
HEAPF32[$70 >> 2] = $68 - $19;
HEAPF32[$45 >> 2] = $13_1 + $57;
HEAPF32[$1_1 >> 2] = $19 + $69;
$3_1 = Math_fround($4_1 * $3_1);
HEAPF32[$28 >> 2] = $41 - $3_1;
$8_1 = Math_fround($11_1 * $8_1);
HEAPF32[$37 >> 2] = $44 - $8_1;
HEAPF32[$29 >> 2] = $3_1 + $42;
HEAPF32[$33 >> 2] = $8_1 + $31;
$3_1 = Math_fround($17 * $12_1);
HEAPF32[$30 >> 2] = $55 - $3_1;
$8_1 = Math_fround($23 * $18);
HEAPF32[$53 >> 2] = $60 - $8_1;
HEAPF32[$35 >> 2] = $3_1 + $56;
HEAPF32[$54 >> 2] = $8_1 + $61;
$2_1 = Math_fround($4_1 * $2_1);
HEAPF32[$16_1 >> 2] = $25 - $2_1;
$3_1 = Math_fround($11_1 * $6_1);
HEAPF32[$9_1 >> 2] = $38 - $3_1;
HEAPF32[$26 >> 2] = $2_1 + $24;
HEAPF32[$32 >> 2] = $3_1 + $43;
$2_1 = Math_fround($17 * $5_1);
HEAPF32[$20 >> 2] = $48 - $2_1;
$3_1 = Math_fround($23 * $14_1);
HEAPF32[$39 >> 2] = $58 - $3_1;
HEAPF32[$22 >> 2] = $2_1 + $49;
HEAPF32[$52 >> 2] = $3_1 + $59;
$1_1 = $9_1;
if ($15_1 >>> 0 < 71) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
$10_1 = 0;
$7_1 = 0;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
$22 = $1_1 + 1900460 | 0;
$12_1 = HEAPF32[$22 >> 2];
$11_1 = Math_fround(Math_fround(.00800000037997961) - $12_1);
$30 = $11_1 > Math_fround(0.0);
$35 = 0 - $30 | 0;
$32 = $1_1 + 1900456 | 0;
$6_1 = HEAPF32[$32 >> 2];
$8_1 = Math_fround(Math_fround(.00800000037997961) - $6_1);
$37 = $8_1 > Math_fround(0.0);
$33 = 0 - $37 | 0;
$9_1 = $1_1 + 1900448 | 0;
$2_1 = HEAPF32[$9_1 >> 2];
$3_1 = Math_fround(Math_fround(.00800000037997961) - $2_1);
$16_1 = $3_1 > Math_fround(0.0);
$26 = 0 - $16_1 | 0;
$28 = $1_1 + 1900452 | 0;
$5_1 = HEAPF32[$28 >> 2];
$4_1 = Math_fround(Math_fround(.00800000037997961) - $5_1);
$29 = $4_1 > Math_fround(0.0);
$20 = 0 - $29 | 0;
if ($35 | ($33 | ($26 | $20))) {
HEAPF32[$9_1 >> 2] = $16_1 ? Math_fround(.00800000037997961) : $2_1;
HEAPF32[$28 >> 2] = $29 ? Math_fround(.00800000037997961) : $5_1;
HEAPF32[$32 >> 2] = $37 ? Math_fround(.00800000037997961) : $6_1;
HEAPF32[$22 >> 2] = $30 ? Math_fround(.00800000037997961) : $12_1;
$2_1 = Math_fround(Math_fround($3_1 * Math_fround(6.0)) + Math_fround(.05000000074505806));
$22 = (wasm2js_scratch_store_f32(Math_fround(($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1) * Math_fround(.5))), wasm2js_scratch_load_i32(2));
$9_1 = $1_1 + 1942688 | 0;
$6_1 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround(HEAPF32[$1_1 + 2220176 >> 2] - $6_1);
$16_1 = $1_1 + 1858208 | 0;
$12_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround(HEAPF32[$1_1 + 2135696 >> 2] - $12_1);
$5_1 = (wasm2js_scratch_store_i32(2, $26 & ($71 <= Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) ? $22 : 1065353216)), wasm2js_scratch_load_f32());
HEAPF32[$9_1 >> 2] = Math_fround($2_1 * $5_1) + $6_1;
HEAPF32[$16_1 >> 2] = $12_1 + Math_fround($3_1 * $5_1);
$2_1 = Math_fround(Math_fround($4_1 * Math_fround(6.0)) + Math_fround(.05000000074505806));
$22 = (wasm2js_scratch_store_f32(Math_fround(($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1) * Math_fround(.5))), wasm2js_scratch_load_i32(2));
$9_1 = $1_1 + 1942692 | 0;
$4_1 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround(HEAPF32[$1_1 + 2220180 >> 2] - $4_1);
$16_1 = $1_1 + 1858212 | 0;
$6_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround(HEAPF32[$1_1 + 2135700 >> 2] - $6_1);
$5_1 = (wasm2js_scratch_store_i32(2, $20 & ($71 <= Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) ? $22 : 1065353216)), wasm2js_scratch_load_f32());
HEAPF32[$9_1 >> 2] = Math_fround($2_1 * $5_1) + $4_1;
HEAPF32[$16_1 >> 2] = $6_1 + Math_fround($3_1 * $5_1);
$2_1 = Math_fround(Math_fround($8_1 * Math_fround(6.0)) + Math_fround(.05000000074505806));
$20 = (wasm2js_scratch_store_f32(Math_fround(($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1) * Math_fround(.5))), wasm2js_scratch_load_i32(2));
$9_1 = $1_1 + 1942696 | 0;
$4_1 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround(HEAPF32[$1_1 + 2220184 >> 2] - $4_1);
$16_1 = $1_1 + 1858216 | 0;
$6_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround(HEAPF32[$1_1 + 2135704 >> 2] - $6_1);
$5_1 = (wasm2js_scratch_store_i32(2, $33 & ($71 <= Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) ? $20 : 1065353216)), wasm2js_scratch_load_f32());
HEAPF32[$9_1 >> 2] = Math_fround($2_1 * $5_1) + $4_1;
HEAPF32[$16_1 >> 2] = $6_1 + Math_fround($3_1 * $5_1);
$2_1 = Math_fround(Math_fround($11_1 * Math_fround(6.0)) + Math_fround(.05000000074505806));
$20 = (wasm2js_scratch_store_f32(Math_fround(($2_1 > Math_fround(1.0) ? Math_fround(1.0) : $2_1) * Math_fround(.5))), wasm2js_scratch_load_i32(2));
$9_1 = $1_1 + 1942700 | 0;
$4_1 = HEAPF32[$9_1 >> 2];
$2_1 = Math_fround(HEAPF32[$1_1 + 2220188 >> 2] - $4_1);
$16_1 = $1_1 + 1858220 | 0;
$6_1 = HEAPF32[$16_1 >> 2];
$3_1 = Math_fround(HEAPF32[$1_1 + 2135708 >> 2] - $6_1);
$5_1 = (wasm2js_scratch_store_i32(2, $35 & ($71 <= Math_fround(Math_fround($2_1 * $2_1) + Math_fround($3_1 * $3_1)) ? $20 : 1065353216)), wasm2js_scratch_load_f32());
HEAPF32[$9_1 >> 2] = Math_fround($2_1 * $5_1) + $4_1;
HEAPF32[$16_1 >> 2] = $6_1 + Math_fround($3_1 * $5_1);
}
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
if (($34 | 0) > 0) {
$15_1 = 2515872;
$1_1 = $34;
while (1) {
$26 = HEAP32[$15_1 >> 2] << 2;
$28 = $26 + 1858208 | 0;
$11_1 = HEAPF32[$28 >> 2];
$5_1 = Math_fround(Math_fround($11_1 - $81) * $50);
label$52 : {
if ($5_1 < Math_fround(0.0)) {
break label$52
}
$29 = $26 + 1942688 | 0;
$13_1 = HEAPF32[$29 >> 2];
$3_1 = Math_fround(Math_fround($13_1 - $63) * $50);
if ($3_1 < Math_fround(0.0)) {
break label$52
}
$20 = $26 + 1900448 | 0;
$17 = HEAPF32[$20 >> 2];
$2_1 = Math_fround(Math_fround($17 - $88) * $50);
if ($2_1 < Math_fround(0.0)) {
break label$52
}
if ($5_1 >= $87) {
break label$52
}
if ($3_1 >= $86) {
break label$52
}
if ($2_1 >= $85) {
break label$52
}
if (Math_fround(Math_abs($3_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$3_1
} else {
$10_1 = -2147483648
}
$7_1 = Math_imul($10_1, $62);
if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$5_1
} else {
$10_1 = -2147483648
}
$9_1 = Math_imul($10_1, $82);
if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
$10_1 = ~~$2_1
} else {
$10_1 = -2147483648
}
$9_1 = $7_1 + ($10_1 + $9_1 | 0) | 0;
$16_1 = $9_1 + $82 | 0;
$10_1 = $16_1 << 2;
$4_1 = Math_fround(HEAP8[$10_1 + 562208 | 0]);
$7_1 = $9_1 + $62 << 2;
$6_1 = Math_fround(HEAP8[$7_1 + 562208 | 0]);
$9_1 = $9_1 << 2;
$8_1 = Math_fround(HEAP8[$9_1 + 562208 | 0]);
$16_1 = $16_1 + $62 << 2;
$12_1 = Math_fround(HEAP8[$16_1 + 562208 | 0]);
$2_1 = Math_fround($2_1 - Math_fround(Math_trunc($2_1)));
$4_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$10_1 + 562212 | 0]) - $4_1) * $2_1) + $4_1);
$14_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$7_1 + 562212 | 0]) - $6_1) * $2_1) + $6_1);
$6_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$9_1 + 562212 | 0]) - $8_1) * $2_1) + $8_1);
$3_1 = Math_fround($3_1 - Math_fround(Math_trunc($3_1)));
$6_1 = Math_fround(Math_fround(Math_fround($14_1 - $6_1) * $3_1) + $6_1);
$14_1 = Math_fround(Math_fround($4_1 - $6_1) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$16_1 + 562212 | 0]) - $12_1) * $2_1) + $12_1) - $4_1) * $3_1));
$4_1 = Math_fround($5_1 - Math_fround(Math_trunc($5_1)));
$12_1 = Math_fround(Math_fround(Math_fround($14_1 * $4_1) + $6_1) * Math_fround(2.4999999441206455e-03));
if ($12_1 >= Math_fround(.03400000184774399)) {
break label$52
}
$5_1 = Math_fround(1.0);
$6_1 = Math_fround(HEAP8[$10_1 + 562209 | 0]);
$6_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$10_1 + 562213 | 0]) - $6_1) * $2_1) + $6_1);
$8_1 = Math_fround(HEAP8[$7_1 + 562209 | 0]);
$14_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$7_1 + 562213 | 0]) - $8_1) * $2_1) + $8_1);
$8_1 = Math_fround(HEAP8[$9_1 + 562209 | 0]);
$8_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$9_1 + 562213 | 0]) - $8_1) * $2_1) + $8_1);
$8_1 = Math_fround(Math_fround(Math_fround($14_1 - $8_1) * $3_1) + $8_1);
$14_1 = Math_fround(HEAP8[$16_1 + 562209 | 0]);
$6_1 = Math_fround(Math_fround(Math_fround(Math_fround($6_1 - $8_1) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$16_1 + 562213 | 0]) - $14_1) * $2_1) + $14_1) - $6_1) * $3_1)) * $4_1) + $8_1);
$8_1 = Math_fround(HEAP8[$10_1 + 562210 | 0]);
$8_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$10_1 + 562214 | 0]) - $8_1) * $2_1) + $8_1);
$14_1 = Math_fround(HEAP8[$7_1 + 562210 | 0]);
$31 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$7_1 + 562214 | 0]) - $14_1) * $2_1) + $14_1);
$14_1 = Math_fround(HEAP8[$9_1 + 562210 | 0]);
$14_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$9_1 + 562214 | 0]) - $14_1) * $2_1) + $14_1);
$14_1 = Math_fround(Math_fround(Math_fround($31 - $14_1) * $3_1) + $14_1);
$18 = Math_fround(HEAP8[$16_1 + 562210 | 0]);
$8_1 = Math_fround(Math_fround(Math_fround(Math_fround($8_1 - $14_1) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$16_1 + 562214 | 0]) - $18) * $2_1) + $18) - $8_1) * $3_1)) * $4_1) + $14_1);
$14_1 = Math_fround(HEAP8[$10_1 + 562211 | 0]);
$14_1 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$10_1 + 562215 | 0]) - $14_1) * $2_1) + $14_1);
$18 = Math_fround(HEAP8[$7_1 + 562211 | 0]);
$31 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$7_1 + 562215 | 0]) - $18) * $2_1) + $18);
$18 = Math_fround(HEAP8[$9_1 + 562211 | 0]);
$18 = Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$9_1 + 562215 | 0]) - $18) * $2_1) + $18);
$18 = Math_fround(Math_fround(Math_fround($31 - $18) * $3_1) + $18);
$19 = Math_fround(HEAP8[$16_1 + 562211 | 0]);
$3_1 = Math_fround(Math_fround(Math_fround(Math_fround($14_1 - $18) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAP8[$16_1 + 562215 | 0]) - $19) * $2_1) + $19) - $14_1) * $3_1)) * $4_1) + $18);
$4_1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround($8_1 * $8_1)) + Math_fround($3_1 * $3_1)))) + Math_fround(9.999999974752427e-07)));
$6_1 = Math_fround($4_1 * $6_1);
$2_1 = Math_fround(Math_min(Math_fround(Math_fround(.03400000184774399) - $12_1), Math_fround(.05000000074505806)));
$12_1 = Math_fround(Math_fround($6_1 * $2_1) + $11_1);
$11_1 = Math_fround($12_1 - HEAPF32[$26 + 2135696 >> 2]);
$31 = $11_1;
$8_1 = Math_fround($4_1 * $8_1);
$17 = Math_fround(Math_fround($8_1 * $2_1) + $17);
$14_1 = Math_fround($17 - HEAPF32[$26 + 2177936 >> 2]);
$18 = Math_fround(Math_fround($14_1 * $8_1) + Math_fround($11_1 * $6_1));
$3_1 = Math_fround($4_1 * $3_1);
$11_1 = Math_fround(Math_fround($3_1 * $2_1) + $13_1);
$13_1 = Math_fround($11_1 - HEAPF32[$26 + 2220176 >> 2]);
$4_1 = Math_fround($18 + Math_fround($13_1 * $3_1));
$6_1 = Math_fround($31 - Math_fround($4_1 * $6_1));
$8_1 = Math_fround($14_1 - Math_fround($4_1 * $8_1));
$3_1 = Math_fround($13_1 - Math_fround($4_1 * $3_1));
$4_1 = Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($6_1 * $6_1) + Math_fround($8_1 * $8_1)) + Math_fround($3_1 * $3_1)))) + Math_fround(9.999999717180685e-10));
if (!($4_1 < $92)) {
$5_1 = Math_fround(Math_min(Math_fround(Math_fround(Math_fround($2_1 * $89) / $4_1) + $91), Math_fround(1.0)))
}
HEAPF32[$20 >> 2] = $17 - Math_fround($5_1 * $8_1);
HEAPF32[$28 >> 2] = $12_1 - Math_fround($5_1 * $6_1);
HEAPF32[$29 >> 2] = $11_1 - Math_fround($5_1 * $3_1);
}
$15_1 = $15_1 + 4 | 0;
$1_1 = $1_1 - 1 | 0;
if ($1_1) {
continue
}
break;
};
}
$10_1 = 0;
$7_1 = 0;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
HEAPF32[$1_1 + 2262428 >> 2] = Math_fround(HEAPF32[$1_1 + 1858220 >> 2] - HEAPF32[$1_1 + 2135708 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262424 >> 2] = Math_fround(HEAPF32[$1_1 + 1858216 >> 2] - HEAPF32[$1_1 + 2135704 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262420 >> 2] = Math_fround(HEAPF32[$1_1 + 1858212 >> 2] - HEAPF32[$1_1 + 2135700 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262416 >> 2] = Math_fround(HEAPF32[$1_1 + 1858208 >> 2] - HEAPF32[$1_1 + 2135696 >> 2]) * Math_fround(360.0);
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
$7_1 = 0;
$10_1 = 42240;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
HEAPF32[$1_1 + 2262428 >> 2] = Math_fround(HEAPF32[$1_1 + 1858220 >> 2] - HEAPF32[$1_1 + 2135708 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262424 >> 2] = Math_fround(HEAPF32[$1_1 + 1858216 >> 2] - HEAPF32[$1_1 + 2135704 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262420 >> 2] = Math_fround(HEAPF32[$1_1 + 1858212 >> 2] - HEAPF32[$1_1 + 2135700 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262416 >> 2] = Math_fround(HEAPF32[$1_1 + 1858208 >> 2] - HEAPF32[$1_1 + 2135696 >> 2]) * Math_fround(360.0);
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
$7_1 = 0;
$10_1 = 84480;
while (1) {
$15_1 = -4;
$1_1 = $10_1;
while (1) {
HEAPF32[$1_1 + 2262428 >> 2] = Math_fround(HEAPF32[$1_1 + 1858220 >> 2] - HEAPF32[$1_1 + 2135708 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262424 >> 2] = Math_fround(HEAPF32[$1_1 + 1858216 >> 2] - HEAPF32[$1_1 + 2135704 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262420 >> 2] = Math_fround(HEAPF32[$1_1 + 1858212 >> 2] - HEAPF32[$1_1 + 2135700 >> 2]) * Math_fround(360.0);
HEAPF32[$1_1 + 2262416 >> 2] = Math_fround(HEAPF32[$1_1 + 1858208 >> 2] - HEAPF32[$1_1 + 2135696 >> 2]) * Math_fround(360.0);
$1_1 = $1_1 + 16 | 0;
$15_1 = $15_1 + 4 | 0;
if ($15_1 >>> 0 < 76) {
continue
}
break;
};
$10_1 = $10_1 + 352 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
$76 = $76 + 1 | 0;
if (($76 | 0) != 3) {
continue
}
break;
};
$1_1 = ($0_1 | 0) > 1;
$0_1 = $47;
if ($1_1) {
continue
}
break;
}
}
global$0 = $64 + 992 | 0;
}

function $5($0_1) {
$0_1 = Math_fround($0_1);
var $1_1 = Math_fround(0), $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
$5_1 = 408560;
while (1) {
$2_1 = $5_1;
$4_1 = 0;
while (1) {
HEAP32[$2_1 + 12 >> 2] = 1065353216;
$3_1 = $4_1 + $6_1 | 0;
$1_1 = HEAPF32[$3_1 + 1731488 >> 2];
HEAPF32[$2_1 >> 2] = Math_fround(Math_fround(HEAPF32[$3_1 + 1858208 >> 2] - $1_1) * $0_1) + $1_1;
$1_1 = HEAPF32[$3_1 + 1773728 >> 2];
HEAPF32[$2_1 + 4 >> 2] = Math_fround(Math_fround(HEAPF32[$3_1 + 1900448 >> 2] - $1_1) * $0_1) + $1_1;
$1_1 = HEAPF32[$3_1 + 1815968 >> 2];
HEAPF32[$2_1 + 8 >> 2] = Math_fround(Math_fround(HEAPF32[$3_1 + 1942688 >> 2] - $1_1) * $0_1) + $1_1;
$2_1 = $2_1 + 16 | 0;
$4_1 = $4_1 + 4 | 0;
if (($4_1 | 0) != 320) {
continue
}
break;
};
$6_1 = $6_1 + 352 | 0;
$5_1 = $5_1 + 1280 | 0;
$7_1 = $7_1 + 1 | 0;
if (($7_1 | 0) != 120) {
continue
}
break;
};
}

function $6() {
if (!HEAPU8[1984928]) {
HEAP32[496233] = 0
}
}

function $7($0_1) {
$0_1 = $0_1 | 0;
var $1_1 = Math_fround(0), $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
label$1 : {
if ($0_1) {
$2_1 = 293360;
while (1) {
$0_1 = $2_1;
$4_1 = 0;
while (1) {
$3_1 = $4_1 + $5_1 | 0;
$1_1 = HEAPF32[$0_1 >> 2];
HEAPF32[$3_1 + 2008976 >> 2] = $1_1;
HEAPF32[$3_1 + 2135696 >> 2] = $1_1;
HEAPF32[$3_1 + 1731488 >> 2] = $1_1;
HEAPF32[$3_1 + 1858208 >> 2] = $1_1;
HEAP32[$3_1 + 2262416 >> 2] = 0;
$1_1 = HEAPF32[$0_1 + 4 >> 2];
HEAPF32[$3_1 + 2051216 >> 2] = $1_1;
HEAPF32[$3_1 + 2177936 >> 2] = $1_1;
HEAPF32[$3_1 + 1773728 >> 2] = $1_1;
HEAPF32[$3_1 + 1900448 >> 2] = $1_1;
HEAP32[$3_1 + 2304656 >> 2] = 0;
$1_1 = HEAPF32[$0_1 + 8 >> 2];
HEAPF32[$3_1 + 2093456 >> 2] = $1_1;
HEAPF32[$3_1 + 2220176 >> 2] = $1_1;
HEAPF32[$3_1 + 1815968 >> 2] = $1_1;
HEAPF32[$3_1 + 1942688 >> 2] = $1_1;
HEAP32[$3_1 + 2346896 >> 2] = 0;
$0_1 = $0_1 + 12 | 0;
$4_1 = $4_1 + 4 | 0;
if (($4_1 | 0) != 320) {
continue
}
break;
};
$5_1 = $5_1 + 352 | 0;
$2_1 = $2_1 + 960 | 0;
$6_1 = $6_1 + 1 | 0;
if (($6_1 | 0) != 120) {
continue
}
break;
};
break label$1;
}
while (1) {
$0_1 = 0;
while (1) {
$2_1 = $0_1 + $4_1 | 0;
HEAP32[$2_1 + 2262416 >> 2] = 0;
HEAP32[$2_1 + 2304656 >> 2] = 0;
HEAP32[$2_1 + 2346896 >> 2] = 0;
$1_1 = HEAPF32[$2_1 + 2008976 >> 2];
HEAPF32[$2_1 + 2135696 >> 2] = $1_1;
HEAPF32[$2_1 + 1731488 >> 2] = $1_1;
HEAPF32[$2_1 + 1858208 >> 2] = $1_1;
$1_1 = HEAPF32[$2_1 + 2051216 >> 2];
HEAPF32[$2_1 + 2177936 >> 2] = $1_1;
HEAPF32[$2_1 + 1773728 >> 2] = $1_1;
HEAPF32[$2_1 + 1900448 >> 2] = $1_1;
$1_1 = HEAPF32[$2_1 + 2093456 >> 2];
HEAPF32[$2_1 + 2220176 >> 2] = $1_1;
HEAPF32[$2_1 + 1815968 >> 2] = $1_1;
HEAPF32[$2_1 + 1942688 >> 2] = $1_1;
$0_1 = $0_1 + 4 | 0;
if (($0_1 | 0) != 320) {
continue
}
break;
};
$4_1 = $4_1 + 352 | 0;
$5_1 = $5_1 + 1 | 0;
if (($5_1 | 0) != 120) {
continue
}
break;
};
}
$6_1 = 0;
HEAP32[256] = 1042536202;
HEAP32[257] = 1022739087;
HEAP32[496233] = 0;
HEAP8[1984928] = 0;
$5_1 = 408560;
$2_1 = 1858208;
while (1) {
$0_1 = $2_1;
$4_1 = 0;
while (1) {
$3_1 = $4_1 + $5_1 | 0;
HEAPF32[$3_1 >> 2] = HEAPF32[$0_1 >> 2];
HEAPF32[$3_1 + 4 >> 2] = HEAPF32[$0_1 + 42240 >> 2];
HEAP32[$3_1 + 12 >> 2] = 1065353216;
HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$0_1 + 84480 >> 2];
$0_1 = $0_1 + 4 | 0;
$4_1 = $4_1 + 16 | 0;
if (($4_1 | 0) != 1280) {
continue
}
break;
};
$2_1 = $2_1 + 352 | 0;
$5_1 = $5_1 + 1280 | 0;
$6_1 = $6_1 + 1 | 0;
if (($6_1 | 0) != 120) {
continue
}
break;
};
}

function $8($0_1, $1_1) {
$0_1 = $0_1 | 0;
$1_1 = Math_fround($1_1);
var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17 = Math_fround(0);
$7_1 = ($0_1 | 0) / 80 | 0;
$3_1 = Math_imul($7_1, 80);
$10_1 = ($0_1 - $3_1 | 0) + Math_imul($7_1, 88) | 0;
$2_1 = $10_1 << 2;
$12_1 = $2_1 + 1942688 | 0;
$13_1 = $2_1 + 1900448 | 0;
$8_1 = 1858208;
$14_1 = $2_1 + 1858208 | 0;
$1_1 = Math_fround(Math_fround(1.0) / Math_fround($1_1 * $1_1));
$15_1 = $3_1 - $0_1 | 0;
$16_1 = HEAPF32[140541];
$17 = HEAPF32[140540];
$3_1 = 0;
while (1) {
$6_1 = Math_fround($17 * Math_fround($9_1 - $7_1 | 0));
$6_1 = Math_fround($6_1 * $6_1);
$0_1 = $8_1;
$2_1 = 0;
while (1) {
$4_1 = Math_fround($16_1 * Math_fround($2_1 + $15_1 | 0));
$4_1 = Math_fround(Math_fround(Math_fround($4_1 * $4_1) + $6_1) * $1_1);
label$3 : {
if ($4_1 > Math_fround(1.0)) {
break label$3
}
if (($3_1 | 0) > 1199) {
break label$3
}
$5_1 = $3_1 << 2;
HEAPF32[$5_1 + 1989740 >> 2] = Math_fround(1.0) - $4_1;
HEAP32[$5_1 + 1984940 >> 2] = $2_1 + $11_1;
HEAPF32[$5_1 + 1994540 >> 2] = HEAPF32[$0_1 >> 2] - HEAPF32[$14_1 >> 2];
HEAPF32[$5_1 + 1999340 >> 2] = HEAPF32[$0_1 + 42240 >> 2] - HEAPF32[$13_1 >> 2];
HEAPF32[$5_1 + 2004140 >> 2] = HEAPF32[$0_1 + 84480 >> 2] - HEAPF32[$12_1 >> 2];
$3_1 = $3_1 + 1 | 0;
}
$0_1 = $0_1 + 4 | 0;
$2_1 = $2_1 + 1 | 0;
if (($2_1 | 0) != 80) {
continue
}
break;
};
$11_1 = $11_1 + 88 | 0;
$8_1 = $8_1 + 352 | 0;
$9_1 = $9_1 + 1 | 0;
if (($9_1 | 0) != 120) {
continue
}
break;
};
HEAP32[496234] = $3_1;
HEAP32[502241] = 1088421888;
HEAP32[502242] = 0;
HEAP32[496233] = 1;
$0_1 = $10_1 << 2;
$1_1 = HEAPF32[$0_1 + 1858208 >> 2];
HEAPF32[502238] = $1_1;
HEAPF32[502235] = $1_1;
$1_1 = HEAPF32[$0_1 + 1900448 >> 2];
HEAPF32[502239] = $1_1;
HEAPF32[502236] = $1_1;
$1_1 = HEAPF32[$0_1 + 1942688 >> 2];
HEAPF32[502240] = $1_1;
HEAPF32[502237] = $1_1;
}

function $9($0_1, $1_1, $2_1) {
$0_1 = Math_fround($0_1);
$1_1 = Math_fround($1_1);
$2_1 = Math_fround($2_1);
if (!HEAPU8[1984928]) {
HEAPF32[502240] = $2_1;
HEAPF32[502239] = $1_1;
HEAPF32[502238] = $0_1;
}
}

function $10($0_1, $1_1) {
$0_1 = Math_fround($0_1);
$1_1 = Math_fround($1_1);
var $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
HEAP32[256] = 1022739087;
HEAP32[257] = 0;
$2_1 = $1_1;
$1_1 = Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround($1_1 * $1_1) + Math_fround($0_1 * $0_1)))) + Math_fround(9.999999974752427e-07));
$2_1 = Math_fround($2_1 / $1_1);
$5_1 = Math_fround($0_1 / $1_1);
label$1 : {
if (!HEAP32[496233]) {
$0_1 = Math_fround(-1.0e9);
$6_1 = 1858208;
while (1) {
$3_1 = 0;
$4_1 = $6_1;
while (1) {
$7_1 = Math_fround(HEAPF32[$4_1 >> 2] + Math_fround(-1.4199999570846558));
$1_1 = HEAPF32[$4_1 + 84480 >> 2];
$1_1 = Math_fround(Math_fround(Math_fround($7_1 * $5_1) + Math_fround($1_1 * $2_1)) + Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($7_1 * $2_1) - Math_fround($1_1 * $5_1)))) * Math_fround(-.8999999761581421)));
$8_1 = $1_1 > $0_1;
$0_1 = $8_1 ? $1_1 : $0_1;
$10_1 = $8_1 ? $3_1 + $9_1 | 0 : $10_1;
$4_1 = $4_1 + 4 | 0;
$3_1 = $3_1 + 1 | 0;
if (($3_1 | 0) != 80) {
continue
}
break;
};
$6_1 = $6_1 + 352 | 0;
$9_1 = $9_1 + 80 | 0;
$11_1 = $11_1 + 1 | 0;
if (($11_1 | 0) != 120) {
continue
}
break;
};
$8($10_1, Math_fround(1.100000023841858));
HEAP32[597284] = 1065353216;
break label$1;
}
HEAP32[502242] = 1065353216;
HEAP32[597284] = 1069547520;
$0_1 = HEAPF32[502235];
HEAPF32[502238] = Math_fround(Math_fround(HEAPF32[502238] - $0_1) * Math_fround(.3499999940395355)) + $0_1;
$0_1 = HEAPF32[502236];
HEAPF32[502239] = Math_fround(Math_fround(HEAPF32[502239] - $0_1) * Math_fround(.3499999940395355)) + $0_1;
$0_1 = HEAPF32[502237];
HEAPF32[502240] = Math_fround(Math_fround(HEAPF32[502240] - $0_1) * Math_fround(.3499999940395355)) + $0_1;
}
HEAPF32[597285] = $5_1;
HEAP8[1984928] = 1;
HEAPF32[597286] = $2_1;
HEAP32[502241] = 1096810496;
}

function $11() {
var $0_1 = Math_fround(0), $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0;
$3_1 = -7;
while (1) {
$1_1 = ($4_1 >>> 0) / 7 | 0;
$2_1 = $6_1 - Math_imul($1_1, 28) | 0;
$1_1 = $3_1 - Math_imul($1_1, 7) | 0;
while (1) {
$0_1 = HEAPF32[$2_1 + 2304656 >> 2];
$5_1 = Math_fround($0_1 * $0_1);
$0_1 = HEAPF32[$2_1 + 2262416 >> 2];
$5_1 = Math_fround($5_1 + Math_fround($0_1 * $0_1));
$0_1 = HEAPF32[$2_1 + 2346896 >> 2];
$7_1 = Math_fround(Math_fround(Math_sqrt(Math_fround($5_1 + Math_fround($0_1 * $0_1)))) + $7_1);
$2_1 = $2_1 + 28 | 0;
$8_1 = $8_1 + 1 | 0;
$1_1 = $1_1 + 7 | 0;
if ($1_1 >>> 0 < 73) {
continue
}
break;
};
$6_1 = $6_1 + 356 | 0;
$3_1 = $3_1 + 1 | 0;
$4_1 = $4_1 + 1 | 0;
if (($4_1 | 0) != 120) {
continue
}
break;
};
return Math_fround(Math_fround($7_1 / Math_fround($8_1 | 0)));
}

function $12() {
var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0;
$1_1 = 1858208;
while (1) {
$0_1 = 0;
while (1) {
$3_1 = 0;
$2_1 = $1_1 + $0_1 | 0;
$4_1 = HEAPF32[$2_1 >> 2];
label$3 : {
if ($4_1 <= Math_fround(-.800000011920929)) {
break label$3
}
if ($4_1 >= Math_fround(3.700000047683716)) {
break label$3
}
if (Math_fround(Math_abs(HEAPF32[$2_1 + 84480 >> 2])) >= Math_fround(.8999999761581421)) {
break label$3
}
$3_1 = HEAPF32[$2_1 + 42240 >> 2] > Math_fround(.3499999940395355);
}
$5_1 = $3_1 + $5_1 | 0;
$0_1 = $0_1 + 4 | 0;
if (($0_1 | 0) != 320) {
continue
}
break;
};
$1_1 = $1_1 + 352 | 0;
$6_1 = $6_1 + 1 | 0;
if (($6_1 | 0) != 120) {
continue
}
break;
};
return Math_fround(Math_fround(Math_fround($5_1 | 0) * Math_fround(1.0416666918899864e-04)));
}

function $13() {
var $0_1 = Math_fround(0), $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0);
while (1) {
$1_1 = $4_1 & 1;
$2_1 = $1_1 | -2;
$7_1 = $1_1 + $5_1 << 2;
$3_1 = 0;
while (1) {
$8_1 = $0_1;
$1_1 = $3_1 + $7_1 | 0;
$0_1 = Math_fround(HEAPF32[$1_1 + 1942688 >> 2] - HEAPF32[$1_1 + 2093456 >> 2]);
$9_1 = Math_fround($0_1 * $0_1);
$0_1 = Math_fround(HEAPF32[$1_1 + 1900448 >> 2] - HEAPF32[$1_1 + 2051216 >> 2]);
$10_1 = Math_fround($0_1 * $0_1);
$0_1 = Math_fround(HEAPF32[$1_1 + 1858208 >> 2] - HEAPF32[$1_1 + 2008976 >> 2]);
$0_1 = Math_fround(Math_max($8_1, Math_fround($9_1 + Math_fround($10_1 + Math_fround($0_1 * $0_1)))));
$3_1 = $3_1 + 8 | 0;
$2_1 = $2_1 + 2 | 0;
if ($2_1 >>> 0 < 78) {
continue
}
break;
};
$5_1 = $5_1 + 88 | 0;
$4_1 = $4_1 + 1 | 0;
$6_1 = $6_1 + 1 | 0;
if (($6_1 | 0) != 120) {
continue
}
break;
};
return Math_fround(Math_fround(Math_sqrt($0_1)));
}

function $14($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
$0_1 = Math_fround($0_1);
$1_1 = Math_fround($1_1);
$2_1 = Math_fround($2_1);
$3_1 = Math_fround($3_1);
$4_1 = Math_fround($4_1);
$5_1 = Math_fround($5_1);
var $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17 = Math_fround(0), $18 = Math_fround(0), $19 = Math_fround(0), $20 = Math_fround(0), $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = Math_fround(0), $25 = Math_fround(0), $26 = Math_fround(0), $27 = 0, $28 = 0, $29 = 0, $30 = Math_fround(0), $31 = Math_fround(0), $32 = Math_fround(0), $33 = Math_fround(0), $34 = 0, $35 = 0, $36 = 0, $37 = 0;
$8_1 = -1;
$26 = Math_fround(1.0e9);
$29 = 1858208;
while (1) {
$27 = $34;
$28 = 0;
while (1) {
$16_1 = $27;
$35 = $16_1 + 88 | 0;
$27 = $16_1 + 1 | 0;
$10_1 = $29 + $28 | 0;
$15_1 = HEAPF32[$10_1 + 352 >> 2];
$30 = HEAPF32[$10_1 >> 2];
$31 = Math_fround($15_1 - $30);
$22 = HEAPF32[$10_1 + 84832 >> 2];
$14_1 = HEAPF32[$10_1 + 84480 >> 2];
$32 = Math_fround($22 - $14_1);
$11_1 = Math_fround(Math_fround($31 * $5_1) - Math_fround($32 * $3_1));
$23 = HEAPF32[$10_1 + 42244 >> 2];
$7_1 = HEAPF32[$10_1 + 42240 >> 2];
$33 = Math_fround($23 - $7_1);
$24 = HEAPF32[$10_1 + 42592 >> 2];
$17 = Math_fround($24 - $7_1);
$12_1 = Math_fround(Math_fround($17 * $3_1) - Math_fround($31 * $4_1));
$25 = HEAPF32[$10_1 + 84484 >> 2];
$18 = Math_fround($25 - $14_1);
$13_1 = Math_fround(Math_fround($32 * $4_1) - Math_fround($17 * $5_1));
$9_1 = HEAPF32[$10_1 + 4 >> 2];
$19 = Math_fround($9_1 - $30);
$6_1 = Math_fround(Math_fround(Math_fround($11_1 * $33) + Math_fround($12_1 * $18)) + Math_fround($13_1 * $19));
label$3 : {
if (Math_fround(Math_abs($6_1)) < Math_fround(9.999999960041972e-13)) {
break label$3
}
$20 = Math_fround(Math_fround(1.0) / $6_1);
$21 = Math_fround($1_1 - $7_1);
$7_1 = Math_fround($2_1 - $14_1);
$6_1 = Math_fround($0_1 - $30);
$14_1 = Math_fround($20 * Math_fround(Math_fround(Math_fround($11_1 * $21) + Math_fround($12_1 * $7_1)) + Math_fround($13_1 * $6_1)));
if ($14_1 < Math_fround(0.0)) {
break label$3
}
if ($14_1 > Math_fround(1.0)) {
break label$3
}
$11_1 = Math_fround(Math_fround($19 * $7_1) - Math_fround($18 * $6_1));
$12_1 = Math_fround(Math_fround($33 * $6_1) - Math_fround($19 * $21));
$6_1 = Math_fround(Math_fround($18 * $21) - Math_fround($33 * $7_1));
$7_1 = Math_fround($20 * Math_fround(Math_fround(Math_fround($11_1 * $4_1) + Math_fround($12_1 * $5_1)) + Math_fround($6_1 * $3_1)));
if ($7_1 < Math_fround(0.0)) {
break label$3
}
$13_1 = Math_fround($14_1 + $7_1);
if ($13_1 > Math_fround(1.0)) {
break label$3
}
$6_1 = Math_fround($20 * Math_fround(Math_fround(Math_fround($6_1 * $31) + Math_fround($17 * $11_1)) + Math_fround($32 * $12_1)));
if ($6_1 <= Math_fround(0.0)) {
break label$3
}
if ($6_1 >= $26) {
break label$3
}
$8_1 = $7_1 < $14_1;
$36 = Math_fround(Math_fround(1.0) - $13_1) < ($8_1 ? $14_1 : $7_1) ? ($8_1 ? $27 : $35) : $16_1;
$8_1 = ($36 >>> 0) / 88 | 0;
$8_1 = Math_imul($8_1, 80) + ($36 - Math_imul($8_1, 88) | 0) | 0;
$26 = $6_1;
}
$17 = HEAPF32[$10_1 + 356 >> 2];
$18 = Math_fround($9_1 - $17);
$19 = HEAPF32[$10_1 + 84836 >> 2];
$20 = Math_fround($25 - $19);
$11_1 = Math_fround(Math_fround($18 * $5_1) - Math_fround($20 * $3_1));
$9_1 = HEAPF32[$10_1 + 42596 >> 2];
$21 = Math_fround($24 - $9_1);
$7_1 = Math_fround($23 - $9_1);
$12_1 = Math_fround(Math_fround($7_1 * $3_1) - Math_fround($18 * $4_1));
$22 = Math_fround($22 - $19);
$13_1 = Math_fround(Math_fround($20 * $4_1) - Math_fround($7_1 * $5_1));
$23 = Math_fround($15_1 - $17);
$6_1 = Math_fround(Math_fround(Math_fround($11_1 * $21) + Math_fround($12_1 * $22)) + Math_fround($13_1 * $23));
label$4 : {
if (Math_fround(Math_abs($6_1)) < Math_fround(9.999999960041972e-13)) {
break label$4
}
$24 = Math_fround(Math_fround(1.0) / $6_1);
$25 = Math_fround($1_1 - $9_1);
$9_1 = Math_fround($2_1 - $19);
$6_1 = Math_fround($0_1 - $17);
$15_1 = Math_fround($24 * Math_fround(Math_fround(Math_fround($11_1 * $25) + Math_fround($12_1 * $9_1)) + Math_fround($13_1 * $6_1)));
if ($15_1 < Math_fround(0.0)) {
break label$4
}
if ($15_1 > Math_fround(1.0)) {
break label$4
}
$11_1 = Math_fround(Math_fround($23 * $9_1) - Math_fround($22 * $6_1));
$12_1 = Math_fround(Math_fround($21 * $6_1) - Math_fround($23 * $25));
$6_1 = Math_fround(Math_fround($22 * $25) - Math_fround($21 * $9_1));
$9_1 = Math_fround($24 * Math_fround(Math_fround(Math_fround($11_1 * $4_1) + Math_fround($12_1 * $5_1)) + Math_fround($6_1 * $3_1)));
if ($9_1 < Math_fround(0.0)) {
break label$4
}
$13_1 = Math_fround($15_1 + $9_1);
if ($13_1 > Math_fround(1.0)) {
break label$4
}
$6_1 = Math_fround($24 * Math_fround(Math_fround(Math_fround($6_1 * $18) + Math_fround($7_1 * $11_1)) + Math_fround($20 * $12_1)));
if ($6_1 <= Math_fround(0.0)) {
break label$4
}
if ($6_1 >= $26) {
break label$4
}
$8_1 = $9_1 < $15_1;
$8_1 = Math_fround(Math_fround(1.0) - $13_1) < ($8_1 ? $15_1 : $9_1) ? ($8_1 ? $35 : $27) : $16_1 + 89 | 0;
$16_1 = ($8_1 >>> 0) / 88 | 0;
$8_1 = Math_imul($16_1, 80) + ($8_1 - Math_imul($16_1, 88) | 0) | 0;
$26 = $6_1;
}
$28 = $28 + 4 | 0;
if (($28 | 0) != 316) {
continue
}
break;
};
$29 = $29 + 352 | 0;
$34 = $34 + 88 | 0;
$37 = $37 + 1 | 0;
if (($37 | 0) != 119) {
continue
}
break;
};
return $8_1 | 0;
}

function $15($0_1, $1_1) {
$0_1 = $0_1 | 0;
$1_1 = $1_1 | 0;
var $2_1 = 0;
$2_1 = Math_imul($1_1, 42240);
$1_1 = ($0_1 | 0) / 80 | 0;
return Math_fround(HEAPF32[($2_1 + (Math_imul($1_1, 88) + ($0_1 - Math_imul($1_1, 80) | 0) << 2) | 0) + 1858208 >> 2]);
}

function $16($0_1, $1_1) {
$0_1 = Math_fround($0_1);
$1_1 = Math_fround($1_1);
HEAPF32[257] = $1_1;
HEAPF32[256] = $0_1;
}

bufferView = HEAPU8;
initActiveSegments(env);
function __wasm_memory_size() {
return buffer.byteLength / 65536 | 0;
}

function __wasm_memory_grow(pagesToAdd) {
pagesToAdd = pagesToAdd | 0;
var oldPages = __wasm_memory_size() | 0;
var newPages = oldPages + pagesToAdd | 0;
if ((oldPages < newPages) && (newPages < 65536)) {
var newBuffer = new ArrayBuffer(Math_imul(newPages, 65536));
var newHEAP8 = new Int8Array(newBuffer);
newHEAP8.set(HEAP8);
HEAP8 = new Int8Array(newBuffer);
HEAP16 = new Int16Array(newBuffer);
HEAP32 = new Int32Array(newBuffer);
HEAPU8 = new Uint8Array(newBuffer);
HEAPU16 = new Uint16Array(newBuffer);
HEAPU32 = new Uint32Array(newBuffer);
HEAPF32 = new Float32Array(newBuffer);
HEAPF64 = new Float64Array(newBuffer);
buffer = newBuffer;
bufferView = HEAPU8;
}
return oldPages;
}

return {
"memory": Object.create(Object.prototype, {
"grow": {
"value": __wasm_memory_grow
}, 
"buffer": {
"get": function () {
return buffer;
}

}
}), 
"sdf": $0, 
"input": $1, 
"output": $2, 
"build": $3, 
"step": $4, 
"blend": $5, 
"drop": $6, 
"rest": $7, 
"grab": $8, 
"move": $9, 
"finish": $10, 
"speed": $11, 
"covered": $12, 
"moved": $13, 
"hit": $14, 
"reader": $15, 
"slack": $16
};
}

var retasmFunc = asmFunc(  { abort: function() { throw new Error('abort'); }
});
export var memory = retasmFunc.memory;
export var sdf = retasmFunc.sdf;
export var input = retasmFunc.input;
export var output = retasmFunc.output;
export var build = retasmFunc.build;
export var step = retasmFunc.step;
export var blend = retasmFunc.blend;
export var drop = retasmFunc.drop;
export var rest = retasmFunc.rest;
export var grab = retasmFunc.grab;
export var move = retasmFunc.move;
export var finish = retasmFunc.finish;
export var speed = retasmFunc.speed;
export var covered = retasmFunc.covered;
export var moved = retasmFunc.moved;
export var hit = retasmFunc.hit;
export var reader = retasmFunc.reader;
export var slack = retasmFunc.slack;
