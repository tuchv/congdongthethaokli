import React, { useState } from 'react';
import { fields, type BasicFormField } from '@keystatic/core';
import {
  DEFAULT_LOOKBOOK_DESIGN,
  LOOKBOOK_MODULE_META,
  LOOKBOOK_THEME_PRESETS,
  parseLookbookDesignConfig,
  type LookbookDesignConfig,
  type LookbookMobileCols,
  type LookbookModuleId,
  type LookbookSizeScale,
} from '../../utils/lookbookDesign';

interface StudioInputProps {
  value: string;
  onChange: (value: string) => void;
}

function LookbookDesignStudioUI({ value, onChange }: StudioInputProps) {
  const cfg = parseLookbookDesignConfig(value);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const commit = (next: LookbookDesignConfig) => {
    onChange(JSON.stringify(next));
  };

  const updateField = <K extends keyof LookbookDesignConfig>(
    key: K,
    nextVal: LookbookDesignConfig[K]
  ) => {
    commit({ ...cfg, [key]: nextVal });
  };

  const moveModule = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= cfg.modules.length || fromIdx === toIdx) return;
    const nextModules = [...cfg.modules];
    const [moved] = nextModules.splice(fromIdx, 1);
    nextModules.splice(toIdx, 0, moved);
    commit({ ...cfg, modules: nextModules });
  };

  const toggleModule = (id: LookbookModuleId) => {
    const nextModules = cfg.modules.map((m) =>
      m.id === id ? { ...m, enabled: !m.enabled } : m
    );
    commit({ ...cfg, modules: nextModules });
  };

  const titlePx =
    cfg.titleSize === 'sm'
      ? previewDevice === 'mobile'
        ? 18
        : 24
      : cfg.titleSize === 'lg'
        ? previewDevice === 'mobile'
          ? 24
          : 32
        : previewDevice === 'mobile'
          ? 21
          : 28;

  const bodyPx =
    cfg.bodySize === 'sm' ? 11 : cfg.bodySize === 'lg' ? 13.5 : 12;

  const previewGridCols =
    previewDevice === 'mobile' ? Number(cfg.mobileColumns) : 3;

  return (
    <div
      style={{
        border: '1px solid #d4d4d8',
        borderRadius: 16,
        background: '#fafafa',
        padding: 16,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        color: '#18181b',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 14,
          paddingBottom: 12,
          borderBottom: '1px solid #e4e4e7',
        }}
      >
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>
            🎨 Xưởng Thiết Kế Trực Quan &amp; Xem Trước (Live Preview — Christmas Lookbook &apos;26)
          </div>
          <div style={{ fontSize: 12.5, color: '#52525b', marginTop: 2 }}>
            PO/PM tùy chỉnh màu sắc, cỡ chữ, kéo thả vị trí module và quan sát trực tiếp giao diện Điện thoại / PC trước khi bấm Save.
          </div>
        </div>
        <button
          type="button"
          onClick={() => commit(DEFAULT_LOOKBOOK_DESIGN)}
          style={{
            padding: '6px 12px',
            borderRadius: 999,
            border: '1px solid #d4d4d8',
            background: '#ffffff',
            color: '#3f3f46',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ↺ Khôi phục mặc định
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* CỘT TRÁI: BẢNG ĐIỀU KHIỂN MÀU, CỠ CHỮ & KÉO THẢ MODULE */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* 1. BỘ MÀU CHỌN NHANH */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e4e4e7',
              borderRadius: 12,
              padding: 12,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
              1. Bộ màu gợi ý nhanh (1 click)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {LOOKBOOK_THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => commit({ ...cfg, ...preset.colors })}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 10px',
                    borderRadius: 999,
                    border: '1px solid #d4d4d8',
                    background: '#fafafa',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: preset.colors.titleColor,
                      display: 'inline-block',
                    }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 8,
              }}
            >
              {(
                [
                  ['bgColor', 'Màu nền trang'],
                  ['titleColor', 'Màu tiêu đề chính'],
                  ['accentColor', 'Màu nhấn phụ (Xanh)'],
                  ['bodyColor', 'Màu chữ nội dung'],
                  ['goldColor', 'Màu đường kẻ / viền'],
                  ['surfaceColor', 'Màu nền thẻ ảnh'],
                ] as Array<[keyof LookbookDesignConfig, string]>
              ).map(([fieldKey, label]) => (
                <label
                  key={fieldKey}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '6px 8px',
                    border: '1px solid #e4e4e7',
                    borderRadius: 8,
                    fontSize: 12,
                    background: '#fcfcfc',
                  }}
                >
                  <span style={{ color: '#3f3f46', fontWeight: 500 }}>{label}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <input
                      type="color"
                      value={String(cfg[fieldKey])}
                      onChange={(e) =>
                        updateField(fieldKey, e.target.value as LookbookDesignConfig[typeof fieldKey])
                      }
                      style={{
                        width: 24,
                        height: 24,
                        border: 'none',
                        padding: 0,
                        background: 'transparent',
                        cursor: 'pointer',
                      }}
                    />
                    <code style={{ fontSize: 11, color: '#71717a' }}>
                      {String(cfg[fieldKey]).toUpperCase()}
                    </code>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* 2. CỠ CHỮ & LƯỚI ĐIỆN THOẠI */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e4e4e7',
              borderRadius: 12,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>
              2. Kích thước chữ &amp; Bố cục Điện thoại
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <div style={{ fontSize: 11.5, color: '#52525b', marginBottom: 4 }}>
                  Cỡ chữ tiêu đề
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {(
                    [
                      ['sm', 'Nhỏ'],
                      ['md', 'Chuẩn'],
                      ['lg', 'Lớn'],
                    ] as Array<[LookbookSizeScale, string]>
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateField('titleSize', val)}
                      style={{
                        flex: 1,
                        padding: '5px 0',
                        borderRadius: 8,
                        border: '1px solid',
                        borderColor: cfg.titleSize === val ? '#8B1E24' : '#d4d4d8',
                        background: cfg.titleSize === val ? '#8B1E24' : '#fff',
                        color: cfg.titleSize === val ? '#fff' : '#3f3f46',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 11.5, color: '#52525b', marginBottom: 4 }}>
                  Cỡ chữ nội dung
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {(
                    [
                      ['sm', 'Gọn'],
                      ['md', 'Chuẩn'],
                      ['lg', 'Dễ đọc'],
                    ] as Array<[LookbookSizeScale, string]>
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateField('bodySize', val)}
                      style={{
                        flex: 1,
                        padding: '5px 0',
                        borderRadius: 8,
                        border: '1px solid',
                        borderColor: cfg.bodySize === val ? '#1B4332' : '#d4d4d8',
                        background: cfg.bodySize === val ? '#1B4332' : '#fff',
                        color: cfg.bodySize === val ? '#fff' : '#3f3f46',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11.5, color: '#52525b', marginBottom: 4 }}>
                Số cột ảnh mặc định trên điện thoại (Mobile-first)
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {(
                  [
                    ['2', '📱 2 cột tạp chí (Xem được nhiều ảnh nhanh)'],
                    ['1', '📱 1 cột ảnh lớn (Tập trung từng khoảnh khắc)'],
                  ] as Array<[LookbookMobileCols, string]>
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updateField('mobileColumns', val)}
                    style={{
                      flex: 1,
                      padding: '6px 8px',
                      borderRadius: 8,
                      border: '1px solid',
                      borderColor: cfg.mobileColumns === val ? '#1B4332' : '#d4d4d8',
                      background: cfg.mobileColumns === val ? '#ecfdf5' : '#fff',
                      color: cfg.mobileColumns === val ? '#1B4332' : '#3f3f46',
                      fontSize: 11.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. KÉO THẢ VỊ TRÍ CÁC MODULE */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e4e4e7',
              borderRadius: 12,
              padding: 12,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 4 }}>
              3. Kéo thả đổi vị trí &amp; Bật/Ẩn các Module
            </div>
            <div style={{ fontSize: 11.5, color: '#71717a', marginBottom: 8 }}>
              Nắm kéo từng khối lên/xuống hoặc bấm mũi tên ↑ ↓ để sắp xếp thứ tự hiển thị thực tế.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {cfg.modules.map((mod, idx) => {
                const meta = LOOKBOOK_MODULE_META[mod.id];
                return (
                  <div
                    key={mod.id}
                    draggable
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIdx !== null) moveModule(dragIdx, idx);
                      setDragIdx(null);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1px solid',
                      borderColor: dragIdx === idx ? '#8B1E24' : '#e4e4e7',
                      background: mod.enabled ? '#ffffff' : '#f4f4f5',
                      opacity: mod.enabled ? 1 : 0.65,
                      cursor: 'grab',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                      <span style={{ color: '#a1a1aa', fontSize: 14, userSelect: 'none' }}>⋮⋮</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600, color: '#18181b' }}>
                          {meta.icon} {meta.label}
                        </div>
                        <div style={{ fontSize: 11, color: '#71717a' }}>{meta.desc}</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={() => moveModule(idx, idx - 1)}
                        disabled={idx === 0}
                        title="Đưa lên trên"
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 6,
                          border: '1px solid #d4d4d8',
                          background: '#fff',
                          cursor: idx === 0 ? 'not-allowed' : 'pointer',
                          opacity: idx === 0 ? 0.4 : 1,
                        }}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveModule(idx, idx + 1)}
                        disabled={idx === cfg.modules.length - 1}
                        title="Đưa xuống dưới"
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 6,
                          border: '1px solid #d4d4d8',
                          background: '#fff',
                          cursor: idx === cfg.modules.length - 1 ? 'not-allowed' : 'pointer',
                          opacity: idx === cfg.modules.length - 1 ? 0.4 : 1,
                        }}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        style={{
                          padding: '3px 8px',
                          borderRadius: 999,
                          border: 'none',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                          background: mod.enabled ? '#dcfce7' : '#e4e4e7',
                          color: mod.enabled ? '#166534' : '#52525b',
                        }}
                      >
                        {mod.enabled ? 'BẬT' : 'ẨN'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: KHUNG MÔ PHỎNG TRỰC TIẾP (LIVE PREVIEW) */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e4e4e7',
            borderRadius: 14,
            padding: 12,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 12.5, fontWeight: 700, color: '#18181b' }}>
              👁️ Khung Mô Phỏng Trực Tiếp (Live Preview)
            </span>
            <div style={{ display: 'inline-flex', gap: 4 }}>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                style={{
                  padding: '4px 9px',
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: previewDevice === 'mobile' ? '#18181b' : '#d4d4d8',
                  background: previewDevice === 'mobile' ? '#18181b' : '#fff',
                  color: previewDevice === 'mobile' ? '#fff' : '#3f3f46',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                📱 Điện thoại
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                style={{
                  padding: '4px 9px',
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: previewDevice === 'desktop' ? '#18181b' : '#d4d4d8',
                  background: previewDevice === 'desktop' ? '#18181b' : '#fff',
                  color: previewDevice === 'desktop' ? '#fff' : '#3f3f46',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                💻 Máy tính
              </button>
            </div>
          </div>

          <div
            style={{
              background: '#f4f4f5',
              borderRadius: 12,
              padding: 12,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: previewDevice === 'mobile' ? 300 : '100%',
                maxWidth: '100%',
                borderRadius: previewDevice === 'mobile' ? 28 : 10,
                border: previewDevice === 'mobile' ? '6px solid #18181b' : '1px solid #d4d4d8',
                background: cfg.bgColor,
                color: cfg.bodyColor,
                overflow: 'hidden',
                boxShadow: '0 14px 32px rgba(0,0,0,0.14)',
                transition: 'width 0.25s ease',
              }}
            >
              {/* Render các Module theo đúng thứ tự PO/PM kéo thả */}
              <div
                style={{
                  padding: previewDevice === 'mobile' ? 0 : 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: previewDevice === 'mobile' ? 4 : 12,
                }}
              >
                {cfg.modules
                  .filter((m) => m.enabled)
                  .map((mod) => {
                    if (mod.id === 'hero') {
                      if (previewDevice === 'mobile') {
                        return (
                          <div
                            key="hero"
                            style={{
                              position: 'relative',
                              height: 158,
                              background: `linear-gradient(180deg, rgba(15,15,18,0.45) 0%, ${cfg.titleColor}88 50%, rgba(12,12,14,0.86) 100%)`,
                              color: '#ffffff',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              padding: '10px 10px 12px',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span
                                style={{
                                  width: 22,
                                  height: 22,
                                  borderRadius: '50%',
                                  background: 'rgba(255,255,255,0.78)',
                                  color: '#18181b',
                                  fontSize: 11,
                                  fontWeight: 700,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                ‹
                              </span>
                              <span
                                style={{
                                  padding: '3px 8px',
                                  borderRadius: 999,
                                  background: 'rgba(255,255,255,0.72)',
                                  color: '#18181b',
                                  fontSize: 9.5,
                                  fontWeight: 700,
                                }}
                              >
                                ▶ · 🔍
                              </span>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div
                                style={{
                                  fontSize: titlePx,
                                  fontWeight: 700,
                                  letterSpacing: '0.04em',
                                  lineHeight: 1.08,
                                  textTransform: 'uppercase',
                                }}
                              >
                                CHRISTMAS LOOKBOOK &apos;26
                              </div>
                              <div style={{ fontSize: 9.5, opacity: 0.9, marginTop: 3 }}>
                                20 – 25 thg 12 · Đã chia sẻ · 🔗
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key="hero"
                          style={{
                            background: cfg.surfaceColor,
                            border: '1px solid #e4e2de',
                            borderRadius: 4,
                            padding: 12,
                            display: 'grid',
                            gridTemplateColumns: '1.2fr 0.8fr',
                            gap: 10,
                            alignItems: 'center',
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontFamily: 'Georgia, serif',
                                fontSize: Math.max(18, titlePx - 4),
                                fontWeight: 700,
                                color: cfg.titleColor,
                                lineHeight: 1.12,
                                marginBottom: 4,
                              }}
                            >
                              Christmas Lookbook &apos;26
                            </div>
                            <div style={{ fontSize: bodyPx - 1, opacity: 0.8, marginBottom: 8 }}>
                              Digital Event Lookbook — 5 chủ đề lớp học mùa Giáng sinh.
                            </div>
                            <div style={{ display: 'flex', gap: 5 }}>
                              <span
                                style={{
                                  fontSize: 9.5,
                                  padding: '4px 8px',
                                  borderRadius: 2,
                                  background: cfg.titleColor,
                                  color: '#fff',
                                  fontWeight: 600,
                                }}
                              >
                                Khám phá
                              </span>
                              <span
                                style={{
                                  fontSize: 9.5,
                                  padding: '4px 8px',
                                  borderRadius: 2,
                                  background: cfg.accentColor,
                                  color: '#fff',
                                  fontWeight: 600,
                                }}
                              >
                                ▶ Trình chiếu
                              </span>
                            </div>
                          </div>
                          <div
                            style={{
                              height: 76,
                              borderRadius: 3,
                              background: `linear-gradient(135deg, ${cfg.titleColor}35, ${cfg.goldColor}45)`,
                            }}
                          />
                        </div>
                      );
                    }

                    if (mod.id === 'stats') {
                      if (previewDevice === 'mobile') return null;
                      return (
                        <div
                          key="stats"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: 6,
                            padding: '7px 8px',
                            borderRadius: 4,
                            background: cfg.surfaceColor,
                            border: '1px solid #e4e2de',
                            textAlign: 'center',
                          }}
                        >
                          {[
                            ['5', 'Chủ đề'],
                            ['25+', 'Ảnh duyệt'],
                            ['100%', 'Tải gốc'],
                          ].map(([num, lbl]) => (
                            <div key={lbl}>
                              <span style={{ fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 700, color: cfg.titleColor, marginRight: 4 }}>
                                {num}
                              </span>
                              <span style={{ fontSize: 9.5, opacity: 0.72 }}>{lbl}</span>
                            </div>
                          ))}
                        </div>
                      );
                    }

                    if (mod.id === 'gallery') {
                      if (previewDevice === 'mobile') {
                        return (
                          <div key="gallery">
                            {/* Dải lọc ngang siêu gọn giống Ảnh 2 */}
                            <div style={{ display: 'flex', gap: 4, padding: '4px 8px', overflow: 'hidden' }}>
                              {['Tất cả', 'Body Combat', 'Body Pump', 'Zumba'].map((tab, i) => (
                                <span
                                  key={tab}
                                  style={{
                                    fontSize: 9,
                                    padding: '2px 7px',
                                    borderRadius: 999,
                                    whiteSpace: 'nowrap',
                                    background: i === 0 ? cfg.titleColor : '#fff',
                                    color: i === 0 ? '#fff' : cfg.bodyColor,
                                    border: '1px solid #e4e4e7',
                                  }}
                                >
                                  {tab}
                                </span>
                              ))}
                            </div>
                            {/* Collage 3px tràn viền: 1 ảnh lớn trên + 2 cột khít dưới (Ảnh 2) */}
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: `repeat(${previewGridCols}, 1fr)`,
                                gap: 3,
                              }}
                            >
                              <div
                                style={{
                                  gridColumn: '1 / -1',
                                  height: 82,
                                  background: `linear-gradient(135deg, ${cfg.titleColor}35, ${cfg.goldColor}45)`,
                                }}
                              />
                              {[0, 1, 2, 3].slice(0, previewGridCols === 1 ? 2 : 4).map((i) => (
                                <div
                                  key={i}
                                  style={{
                                    height: 58,
                                    background:
                                      i % 2 === 0
                                        ? `linear-gradient(135deg, ${cfg.accentColor}35, ${cfg.goldColor}30)`
                                        : `linear-gradient(135deg, ${cfg.titleColor}28, ${cfg.accentColor}25)`,
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      }

                      // PC Preview: Chuẩn Ảnh 1 (88Events — nút chữ nhật trắng + lưới 3 cột full-bleed có badge góc phải)
                      return (
                        <div key="gallery">
                          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 5, marginBottom: 10 }}>
                            {['Tất cả', 'Body Combat', 'Body Pump', 'Dance Fit', 'Zumba'].map((tab, i) => (
                              <span
                                key={tab}
                                style={{
                                  fontSize: 9.5,
                                  padding: '4px 9px',
                                  borderRadius: 2,
                                  background: i === 0 ? cfg.bodyColor : '#ffffff',
                                  color: i === 0 ? '#ffffff' : cfg.bodyColor,
                                  border: '1px solid #e2e0dc',
                                }}
                              >
                                {tab}
                              </span>
                            ))}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                            {['01', '02', '03', '04', '05', '06'].map((num, i) => (
                              <div
                                key={num}
                                style={{
                                  position: 'relative',
                                  height: 58,
                                  borderRadius: 2,
                                  overflow: 'hidden',
                                  background:
                                    i % 2 === 0
                                      ? `linear-gradient(135deg, ${cfg.titleColor}30, ${cfg.goldColor}38)`
                                      : `linear-gradient(135deg, ${cfg.accentColor}30, ${cfg.goldColor}32)`,
                                }}
                              >
                                <span
                                  style={{
                                    position: 'absolute',
                                    top: 0,
                                    right: 0,
                                    padding: '2px 5px',
                                    background: 'rgba(30,30,32,0.72)',
                                    color: '#fff',
                                    fontSize: 8,
                                    fontWeight: 700,
                                  }}
                                >
                                  🖼 {num}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key="contribute"
                        style={{
                          margin: previewDevice === 'mobile' ? '6px 8px 46px' : 0,
                          background: cfg.accentColor,
                          color: '#FAF8F5',
                          borderRadius: previewDevice === 'mobile' ? 14 : 6,
                          padding: 10,
                          textAlign: 'center',
                          border: `1px solid ${cfg.goldColor}88`,
                        }}
                      >
                        <div style={{ fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 700, marginBottom: 3 }}>
                          Góp thêm khoảnh khắc của bạn
                        </div>
                        <div style={{ fontSize: 9, opacity: 0.85, marginBottom: 6 }}>
                          Tải ảnh ➔ BTC kiểm duyệt ➔ Lên đúng chủ đề
                        </div>
                        <span
                          style={{
                            display: 'inline-block',
                            fontSize: 9.5,
                            fontWeight: 700,
                            padding: '4px 10px',
                            borderRadius: 999,
                            background: cfg.titleColor,
                            color: '#fff',
                          }}
                        >
                          ⬆ Gửi ảnh ngay
                        </span>
                      </div>
                    );
                  })}
              </div>

              {/* Viên thuốc kính mờ tối nổi giữa đáy màn hình điện thoại (Giống Ảnh 2) */}
              {previewDevice === 'mobile' && (
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: 8,
                    transform: 'translateX(-50%)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: 'rgba(28, 28, 30, 0.82)',
                    color: '#ffffff',
                    fontSize: 9.5,
                    fontWeight: 600,
                    boxShadow: '0 6px 18px rgba(0,0,0,0.32)',
                  }}
                >
                  <span>⬆ Gửi ảnh</span>
                  <span style={{ opacity: 0.35 }}>|</span>
                  <span>💬 Chủ đề</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function lookbookDesignStudioField(options: {
  label: string;
}): BasicFormField<string> {
  const defaultSerialized = JSON.stringify(DEFAULT_LOOKBOOK_DESIGN);
  const baseField = fields.text({
    label: options.label,
    defaultValue: defaultSerialized,
  });

  return {
    ...baseField,
    Input(props) {
      return (
        <LookbookDesignStudioUI
          value={typeof props.value === 'string' ? props.value : defaultSerialized}
          onChange={props.onChange}
        />
      );
    },
  };
}
