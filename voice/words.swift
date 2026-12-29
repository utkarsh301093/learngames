import Speech
import AVFoundation
@main struct M { static func main() async throws {
  let a = CommandLine.arguments[1]
  let t = SpeechTranscriber(locale:Locale(identifier:"en-US"), transcriptionOptions:[], reportingOptions:[], attributeOptions:[.audioTimeRange])
  let an = SpeechAnalyzer(modules:[t])
  let f = try AVAudioFile(forReading: URL(fileURLWithPath:a))
  let r = Task { var o:[String]=[]; for try await x in t.results { for run in x.text.runs { if let g = run.audioTimeRange { let w=String(x.text[run.range].characters).trimmingCharacters(in:.whitespacesAndNewlines); if !w.isEmpty { o.append(String(format:"%.3f\t%.3f\t",g.start.seconds,g.end.seconds)+w) } } } }; return o }
  if let last = try await an.analyzeSequence(from:f) { try await an.finalizeAndFinish(through:last) } else { await an.cancelAndFinishNow() }
  print(try await r.value.joined(separator:"\n"))
}}
