import {  createMember as createMemberFirestore, getAllMembers as getAllMembersFirestore } from "@/services/memberService";
// import { createMember as createMemberPrisma, getAllMembers as getAllMembersPrisma } from "@/services/memberPrisma";

export function getDatabaseAdapter(type: "firestore" | "prisma") {
  if (type === "firestore") {
    return {
      createMember: createMemberFirestore,
      getAllMembers: getAllMembersFirestore,
    };
  }
  // return {
  //   createMember: createMemberPrisma,
  //   getAllMembers: getAllMembersPrisma,
  // };
}