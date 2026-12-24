// 4x photo enlarger for print, using the super-resolution model built into macOS 26. Compiled and run by make-book.mjs --print.

import VideoToolbox
import CoreImage
import Foundation
@available(macOS 26.0,*) func run() async throws {
  print("supported", VTSuperResolutionScalerConfiguration.isSupported, "factors", VTSuperResolutionScalerConfiguration.supportedScaleFactors)
  let a=CommandLine.arguments; let img=CIImage(contentsOf:URL(fileURLWithPath:a[1]))!; let w=Int(img.extent.width),h=Int(img.extent.height)
  guard let cfg=VTSuperResolutionScalerConfiguration(frameWidth:w,frameHeight:h,scaleFactor:4,inputType:.image,usePrecomputedFlow:false,qualityPrioritization:.normal,revision:.revision1) else { print("no config for",w,h); return }
  print("model status",cfg.configurationModelStatus.rawValue)
  if cfg.configurationModelStatus != .ready { try await cfg.downloadConfigurationModel(); print("model status now",cfg.configurationModelStatus.rawValue) }
  func buf(_ attrs:[String:Any],_ w:Int,_ h:Int)->CVPixelBuffer{ var p:CVPixelBuffer?; var at=attrs; at[kCVPixelBufferIOSurfacePropertiesKey as String]=[String:Any](); let f=(attrs[kCVPixelBufferPixelFormatTypeKey as String] as? [NSNumber])?.first?.uint32Value ?? (attrs[kCVPixelBufferPixelFormatTypeKey as String] as? NSNumber)?.uint32Value ?? kCVPixelFormatType_64RGBAHalf; CVPixelBufferCreate(nil,w,h,f,at as CFDictionary,&p); return p! }
  let ctx=CIContext(); let s=buf(cfg.sourcePixelBufferAttributes as! [String:Any],w,h), d=buf(cfg.destinationPixelBufferAttributes as! [String:Any],w*4,h*4)
  ctx.render(img,to:s); let P=VTFrameProcessor(); try P.startSession(configuration:cfg)
  let par=VTSuperResolutionScalerParameters(sourceFrame:VTFrameProcessorFrame(buffer:s,presentationTimeStamp:.zero)!,previousFrame:nil,previousOutputFrame:nil,opticalFlow:nil,submissionMode:.random,destinationFrame:VTFrameProcessorFrame(buffer:d,presentationTimeStamp:.zero)!)!
  _ = try await P.process(parameters:par); P.endSession()
  let o=CIImage(cvPixelBuffer:d); try ctx.writePNGRepresentation(of:o,to:URL(fileURLWithPath:a[2]),format:.RGBA8,colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!); print("wrote",Int(o.extent.width),Int(o.extent.height))
}
if #available(macOS 26.0,*) { do{ try await run() }catch{ print("ERR",error) } }
