# Vendored files

Committed so that building the site needs nothing to be published or downloaded besides npm packages.

| Folder | What | Source | License |
|---|---|---|---|
| `arm-sysroot-v6m/` | picolibc headers, `libc.a`, `libm.a` and `libclang_rt.builtins.a` for `armv6m_soft_nofp_size` (Cortex-M0) | Arm Toolchain for Embedded 21.1.1 (`lib/clang-runtimes/arm-none-eabi/armv6m_soft_nofp_size`) | picolibc: BSD-3-Clause and others (see picolibc COPYING); compiler-rt: Apache-2.0 WITH LLVM-exception |
| `stm32/include/` CMSIS device | `stm32f072xb.h`, `stm32f0xx.h`, `system_stm32f0xx.h` | github.com/STMicroelectronics/cmsis-device-f0 v2.3.8 | Apache-2.0 (`LICENSE-cmsis-device-f0.md`) |
| `stm32/include/` CMSIS core | `core_cm0.h`, `cmsis_compiler.h`, `cmsis_gcc.h`, `cmsis_version.h` | github.com/ARM-software/CMSIS_5 5.9.0 | Apache-2.0 (`LICENSE-cmsis-core.txt`) |
| `stm32/include/stm32f0xx_ll_*.h`, `stm32/ll-src/` | ST LL drivers | github.com/STMicroelectronics/stm32f0xx-hal-driver v1.7.9 | BSD-3-Clause (`LICENSE-ll-drivers.md`) |

The browser gets them as one file, `public/rt/arm-sysroot/<version>/sysroot.json`, made by `scripts/copy-runtime-assets.ts`.
- LL USB files (need the HAL) are removed.
