import clsx from 'clsx'

const getBadgeTone = (label) => {
  const value = label.toLowerCase()

  if (value.includes('react') || value.includes('javascript') || value.includes('html') || value.includes('css') || value.includes('three')) {
    return 'border-[rgba(108,99,255,0.35)] text-[#b7b3ff] bg-[rgba(108,99,255,0.08)]'
  }

  if (value.includes('python') || value.includes('flask') || value.includes('opencv') || value.includes('numpy')) {
    return 'border-[rgba(52,211,153,0.35)] text-[#9ff1cf] bg-[rgba(52,211,153,0.08)]'
  }

  if (value.includes('mongodb') || value.includes('express')) {
    return 'border-[rgba(251,191,36,0.35)] text-[#f7d98a] bg-[rgba(251,191,36,0.08)]'
  }

  if (value.includes('java')) {
    return 'border-[rgba(248,113,113,0.35)] text-[#f7b0b0] bg-[rgba(248,113,113,0.08)]'
  }

  if (value.includes('aws') || value.includes('cloud') || value.includes('s3')) {
    return 'border-[rgba(96,165,250,0.35)] text-[#b6d8ff] bg-[rgba(96,165,250,0.08)]'
  }

  return 'border-[var(--border)] text-[var(--text-primary)] bg-[rgba(255,255,255,0.03)]'
}

export default function TechBadge({ label }) {
  return (
    <span
      className={clsx(
        'tech-badge mono inline-flex rounded-full border px-3 py-1 text-[12px] font-medium',
        getBadgeTone(label),
      )}
    >
      {label}
    </span>
  )
}
