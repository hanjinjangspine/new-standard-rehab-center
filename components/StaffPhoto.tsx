import Image from "next/image";
import { doctorPortrait, photoDescriptions } from "@/lib/semantic-images";

export default function StaffPhoto({ director = false }: { director?: boolean }) {
  return (
    <div className="staff-photo" data-staff-photo={director ? "director" : "jang"} data-photo-ownership-marked="true">
      {director ? (
        <Image
          src="/images/rehab/gallery-01.jpg"
          alt="새기준병원 공개 홍보사진: 치료 장비를 사용하는 재활치료실장"
          width={1800}
          height={1200}
        />
      ) : (
        <Image src={doctorPortrait} alt={photoDescriptions[doctorPortrait]} width={867} height={1464} />
      )}
      <span className="photo-ownership-badge" aria-hidden="true">© 새기준병원 회복재활센터 · 무단 복제 금지</span>
    </div>
  );
}
