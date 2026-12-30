"use client"
import { Package, packageApi } from "@/services/packages/packageApi"
import { IndianRupee, MapPin, Moon, Sun,ArrowRight } from "lucide-react"
import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
const PackageCard2 = ({ pck }: { pck: Package }) => {
  return (
    <div className="group rounded shadow-lg overflow-hidden bg-white w-full hover:border border-gray-300">
      <Link href={`/packages/${pck._id}`}>
        <div className="h-56 w-full overflow-hidden bg-slate-100 flex-shrink-0 relative">
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full relative">
            {pck?.packageImages?.[0]?.secure_url && (
              <Image
                src={pck.packageImages[0].secure_url}
                alt={pck.title}
                fill
                sizes="(max-w-7xl) 25vw, 100vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </div>

        {/* now outside the image container */}
        <div className="flex flex-col px-2 py-2">
          <h1 className="text-lg md:text-xl font-bold text-slate-900 min-h-14 h-full">
            {pck?.title}
          </h1>
          <div className="flex justify-between items-center mt-1">
            <h1 className="flex items-center gap-1 text-slate-600 text-sm">
              <MapPin size={16} />
              <span>{pck?.destinationId?.destinationLocation}</span>
            </h1>
            <h1 className="flex items-center gap-1 text-amber-800 font-semibold">
              <IndianRupee size={16} />
              <span>{pck?.price}</span>
            </h1>
          </div>
          <div className="flex justify-between gap-1.5 text-slate-600">
            <div className="flex items-center gap-1 text-slate-600 text-sm ">
              <Sun size={15} />
              <span>{pck?.duration} Days</span>
            </div>
            <div className="flex items-center gap-1 text-slate-600 text-sm">
              <Moon size={15} />
              <span>{pck?.duration - 1} Nights</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-gray-400 mt-1 py-1">
            <span className="text-xs font-bold  tracking-wide text-slate-700 transition-colors ">
              Explore Package
            </span>
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200
               text-slate-800 
              transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-gray-900 group-hover:text-white">
              <ArrowRight className="h-2.5 w-2.5 stroke-[2.5]" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}
export default PackageCard2
