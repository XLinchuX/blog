---
title: "学习 Rust 的第一周"
date: "2026-04-22"
slug: "learning-rust"
tags: ["Rust", "学习"]
category: "编程语言"
excerpt: "记录我学习 Rust 第一周的体验，包括所有权、借用和生命周期的理解。"
---

## 为什么学 Rust

高性能 + 内存安全 + 出色的工具链。适合系统编程和 WebAssembly。

## 所有权系统

Rust 最核心的概念：

```rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;  // s1 被移动，不再有效
    // println!("{}", s1);  // 编译错误
    println!("{}", s2);
}
```

## 借用与引用

```rust
fn main() {
    let s = String::from("hello");
    print_str(&s);  // 不可变借用
    println!("{}", s);  // s 仍然有效
}

fn print_str(s: &String) {
    println!("{}", s);
}
```

## Cargo 工具链

```bash
cargo new my-project
cargo build --release
cargo test
cargo fmt     # 自动格式化
cargo clippy  # 代码检查
```

## 第一周心得

所有权概念需要时间来适应，但一旦理解了，编译器错误信息非常友好。
