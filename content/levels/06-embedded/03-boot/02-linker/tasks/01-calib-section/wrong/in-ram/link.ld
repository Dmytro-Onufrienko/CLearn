/* Memory layout of the STM32F072RB (CLearn). */
ENTRY(Reset_Handler)
MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 128K
  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 16K
}
SECTIONS {
  .isr_vector : { KEEP(*(.isr_vector)) } > FLASH
  .text : { *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH
  .ARM.exidx : { *(.ARM.exidx*) } > FLASH
  .data : { __data_start = .; *(.data*) *(.got .got.*) . = ALIGN(4); } > RAM AT > FLASH
  .tdata : { __tls_base = .; *(.tdata .tdata.*) . = ALIGN(4); __data_end = .; } > RAM AT > FLASH
  __data_lma = LOADADDR(.data);
  __arm32_tls_tcb_offset = 8;
  .tbss (NOLOAD) : { __bss_start = .; *(.tbss .tbss.*) . = ALIGN(4); } > RAM
  /* The linker may not advance past .tbss (thread-local zero data): reserve its room at the start of .bss. */
  .calib (NOLOAD) : { . = ALIGN(4); __calib_start = .; KEEP(*(.calib)) __calib_end = .; } > RAM
  .bss (NOLOAD) : { . += SIZEOF(.tbss); *(.bss*) *(COMMON) . = ALIGN(4); __bss_end = .; } > RAM
  __heap_start = .;
  __heap_end = ORIGIN(RAM) + LENGTH(RAM) - 2K;
  __stack_top = ORIGIN(RAM) + LENGTH(RAM);
}
