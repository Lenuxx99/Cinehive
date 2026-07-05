// "use client";
// import React, { useEffect, useState } from "react";
// import { createAvatar } from "@dicebear/core";
// import { adventurer } from "@dicebear/collection";
// import { motion } from "framer-motion";
// import { MessageSquare } from "lucide-react";
// import { useRouter } from "next/navigation";

// interface Comment {
//   user: string;
//   avatar: string;
//   text: string;
//   date: string;
//   sourceId: string;
//   type: "movie" | "series";
// }

// interface EnrichedComment extends Comment {
//   title?: string;
//   poster?: string;
// }

// export default function LatestComments() {
//   const [comments, setComments] = useState<EnrichedComment[]>([]);
//   const [loading, setLoading] = useState(true); //  Loading State
//   const router = useRouter();

//   // Helper für "x days ago"
//   const timeAgo = (dateStr: string) => {
//     const diffMs = Date.now() - new Date(dateStr).getTime();
//     const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//     return diffDays === 0 ? "today" : `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
//   };

//   useEffect(() => {
//     async function loadComments() {
//       try {
//         const [seriesRes, movieRes] = await Promise.all([
//           fetch("/api/getComments?type=series"),
//           fetch("/api/getComments?type=movie"),
//         ]);

//         const [seriesData, movieData] = await Promise.all([
//           seriesRes.json(),
//           movieRes.json(),
//         ]);

//         // Series Comments
//         const seriesComments = Object.entries(seriesData).flatMap(
//           ([id, arr]: [string, any]) =>
//             Array.isArray(arr)
//               ? arr.map((c) => ({
//                   ...c,
//                   sourceId: id, 
//                   type: "series",
//                 }))
//               : []
//         );

//         // Movie Comments
//         const movieComments = Object.entries(movieData).flatMap(
//           ([id, arr]: [string, any]) =>
//             Array.isArray(arr)
//               ? arr.map((c) => ({
//                   ...c,
//                   sourceId: id, 
//                   type: "movie",
//                 }))
//               : []
//         );

//         const allComments = [...seriesComments, ...movieComments].sort(
//           (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
//         );

//         const last8 = allComments.slice(0, 8);

//         const enriched = await Promise.all(
//           last8.map(async (c) => {
//             try {
//               const res = await fetch(
//                 `/api/${c.type === "movie" ? "movie" : "serie"}/${c.sourceId.split("-")[0]}`
//               );
//               const data = await res.json();
//               return {
//                 ...c,
//                 title: c.type === "movie" ? data.title : data.name,
//                 poster: data.poster_path
//                   ? `https://image.tmdb.org/t/p/w200${data.poster_path}`
//                   : null,
//               };
//             } catch {
//               return c;
//             }
//           })
//         );

//         setComments(enriched);
//       } catch (err) {
//         console.error("Fehler beim Laden der Kommentare:", err);
//       } finally {
//         setLoading(false); // Sobald fertig, Loading auf false
//       }
//     }

//     loadComments();
//   }, []);
//   if (!loading && comments.length === 0) {
//     return null; 
//   }
//   return (
//       <section className="flex justify-center px-8 bg-[#111] text-gray-100 font-sans overflow-visible" style = {{paddingBottom :"2rem"}}>
//       <div className="w-full max-w-[1600px] flex flex-col lg:flex-row gap-8 items-center">
//         {/* Linke Seite: Character Image */}
//         <div className="flex-shrink-0 flex justify-center lg:justify-start">
//           <motion.img
//             src="/comments.png"
//             alt="Character"
//             className="w-[220px] lg:w-[300px] object-contain drop-shadow-xl"
//             initial={{ y: 0 }}
//             animate={{ y: [0, -10, 0] }}
//             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
//           />
//         </div>

//         {/* Rechte Seite */}
//         <div className="flex-1">
//           {/* Header */}
//           <div className="flex items-center gap-2 pb-2 mb-4">
//             <MessageSquare className="w-6 h-6 text-[darkgoldenrod] animate-pulse" />
//             <h2 className="text-2xl text-[darkgoldenrod] tracking-wide">
//               Latest Comments
//             </h2>
//           </div>

//           {/* Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
//             {loading
//               ? Array.from({ length: 8 }).map((_, i) => (
//                   <div
//                     key={i}
//                     className="bg-[#1a1a2e] rounded-xl p-4 animate-pulse flex flex-col gap-3"
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className="w-8 h-8 rounded-full bg-gray-700"></div>
//                       <div className="flex-1">
//                         <div className="h-3 bg-gray-700 rounded w-1/2 mb-1"></div>
//                         <div className="h-2 bg-gray-700 rounded w-1/3"></div>
//                       </div>
//                     </div>
//                     <div className="h-3 bg-gray-700 rounded w-full"></div>
//                     <div className="h-3 bg-gray-700 rounded w-2/3"></div>
//                   </div>
//                 ))
//               : comments.map((c, i) => {
//                   const avatarSvg = createAvatar(adventurer, {
//                     seed: c.avatar || c.user,
//                     size: 40,
//                   }).toString();

//                   return (
//                     <motion.div
//                       key={i}
//                       onClick={() =>
//                         router.push(
//                           c.type === "movie"
//                             ? `/movie/${c.sourceId}`
//                             : `/serie/${c.sourceId}`
//                         )
//                       }
//                       className="bg-[#1a1a2e] rounded-xl p-4 shadow-md flex flex-col gap-3 border border-transparent hover:border-[darkgoldenrod] transition cursor-pointer"
//                     >
//                       {/* Avatar + User */}
//                       <div className="flex items-center gap-3">
//                         <div
//                           className="w-8 h-8 rounded-full border border-[darkgoldenrod] bg-[#111]"
//                           dangerouslySetInnerHTML={{ __html: avatarSvg }}
//                         />
//                         <div>
//                           <p className="font-semibold text-sm">{c.user}</p>
//                           <small className="text-gray-400 text-xs">
//                             {timeAgo(c.date)}
//                           </small>
//                         </div>
//                       </div>

//                       {/* Text */}
//                       <p className="text-gray-300 text-sm line-clamp-2">
//                         {c.text}
//                       </p>

//                       {/* Movie/Series Info */}
//                       {c.title && (
//                         <div className="mt-auto pt-3 border-t border-gray-700 flex items-center justify-between gap-3">
//                           <div>
//                             <p className="font-medium text-[darkgoldenrod] text-sm">
//                               {c.title}
//                             </p>
//                             <span
//                               className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-white`}
//                             >
//                               {c.type === "movie" ? "🎬 Movie" : "📺 TV Show"}
//                             </span>
//                           </div>
//                           {c.poster && (
//                             <motion.img
//                               src={c.poster}
//                               alt={c.title}
//                               className="w-12 h-16 object-cover rounded-md shadow-sm"
//                               whileHover={{ scale: 1.08 }}
//                               transition={{ duration: 0.3 }}
//                             />
//                           )}
//                         </div>
//                       )}
//                     </motion.div>
//                   );
//                 })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
