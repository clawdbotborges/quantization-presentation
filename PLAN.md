# Model Quantization Presentation - Project Plan

## Overview
A deep dive presentation about model quantization for beginners - explaining what it is, why it matters for running LLMs locally (especially on Mac), and the different quantization methods.

## Audience
- Beginners who heard about quantization but don't understand it
- People wanting to run LLMs locally on Mac/consumer hardware
- Connects to vLLM + Hugging Face presentations

---

## Research Summary

### What is Quantization?
- Compression technique that reduces numerical precision of model weights
- FP32 (32-bit) → INT8 (8-bit) = 75% memory reduction
- FP32 → INT4 (4-bit) = 87.5% memory reduction
- Like converting a high-res image to smaller file while keeping quality

### Why It Matters
- A 70B parameter model in FP32 needs 280GB RAM
- Quantized to 4-bit, same model needs ~35GB
- Enables running LLMs on consumer hardware (Mac, gaming PC)
- Faster inference, lower costs

### Key Concepts
1. **Precision types**: FP32, FP16, BF16, INT8, INT4
2. **Symmetric vs Asymmetric quantization**
3. **Post-Training Quantization (PTQ)** - After training
4. **Quantization-Aware Training (QAT)** - During training

### Major Methods
1. **GPTQ** - GPU optimized, first 4-bit method for LLMs
2. **AWQ** - Activation-aware, protects important weights
3. **GGUF** - CPU optimized, perfect for Mac/local inference
4. **SmoothQuant** - Handles outliers, W8A8

### GGUF Naming Convention
- Q4_K_M = 4-bit, K-means optimized, Medium blocks
- Q8_0 = 8-bit, basic linear quantization
- Q3_K_S = 3-bit, K-means, Small blocks

### Running on Mac
- **llama.cpp** - C++ engine optimized for Apple Silicon
- **MLX** - Apple's ML framework for M-series chips
- **Ollama** - Easy interface built on llama.cpp
- **LM Studio** - GUI for running local models

### Performance on Mac
- M1/M2/M3/M4 have unified memory (RAM = VRAM)
- Can run 7B-70B models depending on RAM
- Q4_K_M recommended for best quality/speed balance
- 60-120 tokens/sec on 7B model typical

---

## Slide Structure (15 slides)

1. **Title** - Model Quantization: Run AI on Your Laptop
2. **The Size Problem** - LLMs are massive
3. **What is Quantization?** - Simple explanation
4. **The Math Made Simple** - Bits and precision
5. **How Much Smaller?** - Size comparisons
6. **Quantization Methods** - GPTQ, AWQ, GGUF
7. **GGUF Deep Dive** - CPU-optimized format
8. **Understanding Names** - Q4_K_M explained
9. **Quality vs Size** - The tradeoffs
10. **Running on Mac** - llama.cpp, Ollama, MLX
11. **What Can You Run?** - Model sizes by RAM
12. **Connects to HF & vLLM** - The ecosystem
13. **Getting Started** - Try it yourself
14. **Tips & Tricks** - Best practices
15. **Thank You** - Resources

---

## References for Each Slide

### Slide 1-2: Introduction
- Maarten Grootendorst, "A Visual Guide to Quantization" (2024)
  https://www.maartengrootendorst.com/blog/quantization/

### Slide 3-5: What is Quantization
- LocalLLM.in, "The Complete Guide to LLM Quantization" (2025)
  https://localllm.in/blog/quantization-explained
- Cast.AI, "Demystifying Quantizations: Guide to Quantization Methods" (2025)
  https://cast.ai/blog/demystifying-quantizations-llms/

### Slide 6-8: Methods
- Medium, "LLM Quantization | GPTQ | QAT | AWQ | GGUF" (2024)
  https://medium.com/@siddharth.vij10/llm-quantization-gptq-qat-awq-gguf-ggml-ptq-2e172cd1b3b5
- GGML GitHub Documentation
  https://github.com/ggml-org/ggml/blob/master/docs/gguf.md

### Slide 9: Tradeoffs
- JarvisLabs, "Complete Guide to LLM Quantization with vLLM" (2025)
  https://docs.jarvislabs.ai/blog/vllm-quantization-complete-guide-benchmarks

### Slide 10-11: Running on Mac
- GitHub Discussion: "Performance of llama.cpp on Apple Silicon"
  https://github.com/ggml-org/llama.cpp/discussions/4167
- arXiv: "Production-Grade Local LLM Inference on Apple Silicon" (2025)
  https://arxiv.org/abs/2511.05502

### Slide 12: Ecosystem
- vLLM Documentation - Quantization
  https://docs.vllm.ai/en/latest/features/quantization/

### Slide 13-14: Getting Started
- Medium: "How to run llama.cpp on Mac in 2025"
  https://t81dev.medium.com/how-to-run-llama-cpp-on-mac-in-2025-local-ai-on-apple-silicon-2e4f8aba70e4

---

## New Feature: References Modal
- Each slide will have a "📚 References" button
- Clicking shows a modal with:
  - Title of source
  - URL (clickable)
  - Brief description

