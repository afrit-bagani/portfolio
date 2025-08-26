import { CometCard } from "@/components/ui/comet-card";
import { imageURL } from "@/config";

export default function ProfileImage() {
  return (
    <CometCard>
      <button
        type="button"
        className="my-6 w-72 max-w-full cursor-pointer rounded-[16px] border-0 bg-[#1F2121] p-2 md:my-8 md:p-4"
        aria-label="Profile Image"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        <div className="mx-2">
          <div className="relative aspect-[3/4] w-full">
            <img
              loading="lazy"
              className="absolute inset-0 h-full w-full rounded-[16px] bg-[#000000] object-cover"
              alt="Afrit Bagani profile"
              src={imageURL}
              decoding="async"
              style={{
                boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
              }}
            />
          </div>
        </div>
      </button>
    </CometCard>
  );
}
