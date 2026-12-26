// Draws the footer signature (Mrs Saint Delafield, OFL) as one SVG path, so no font is loaded for it:
//   swift scripts/signature.swift <mrs-saint-delafield-latin-400-normal.woff> > public/images/signature.svg
import Foundation
import CoreText
import CoreGraphics
let data = try! Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1])) as CFData
guard let d = CTFontManagerCreateFontDescriptorFromData(data) else { print("no font"); exit(1) }
let font = CTFontCreateWithFontDescriptor(d, 100, nil)
let s = CFAttributedStringCreate(nil, "Mardiansyah Gunting" as CFString, [kCTFontAttributeName: font] as CFDictionary)!
let line = CTLineCreateWithAttributedString(s)
let all = CGMutablePath()
for run in CTLineGetGlyphRuns(line) as! [CTRun] {
  let f = (CTRunGetAttributes(run) as NSDictionary)[kCTFontAttributeName] as! CTFont
  let n = CTRunGetGlyphCount(run)
  var g = [CGGlyph](repeating: 0, count: n), p = [CGPoint](repeating: .zero, count: n)
  CTRunGetGlyphs(run, CFRange(location: 0, length: 0), &g); CTRunGetPositions(run, CFRange(location: 0, length: 0), &p)
  FileHandle.standardError.write("\(CTFontCopyPostScriptName(f)) \(n)\n".data(using: .utf8)!)
  for i in 0..<n { if let path = CTFontCreatePathForGlyph(f, g[i], nil) { all.addPath(path, transform: CGAffineTransform(translationX: p[i].x, y: p[i].y)) } }
}
let b = all.boundingBoxOfPath
func r(_ v: CGFloat) -> String { let x = (v * 10).rounded() / 10; return x == x.rounded() ? String(Int(x)) : String(Double(x)) }
func pt(_ q: CGPoint) -> String { r(q.x - b.minX + 1) + " " + r(b.maxY - q.y + 1) }
var o = ""
all.applyWithBlock { e in let q = e.pointee.points
  switch e.pointee.type { case .moveToPoint: o += "M" + pt(q[0]); case .addLineToPoint: o += "L" + pt(q[0]); case .addQuadCurveToPoint: o += "Q" + pt(q[0]) + " " + pt(q[1]); case .addCurveToPoint: o += "C" + pt(q[0]) + " " + pt(q[1]) + " " + pt(q[2]); case .closeSubpath: o += "Z"; @unknown default: break } }
print("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"\(r(b.width + 2))\" height=\"\(r(b.height + 2))\" viewBox=\"0 0 \(r(b.width + 2)) \(r(b.height + 2))\" fill=\"#fff\"><path d=\"\(o)\"/></svg>")
