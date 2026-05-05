import { Modal, Button } from "@shared/components";
import { Box, Flex, Slider, Text } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { PointerEvent, useRef, useState } from "react";
import { useAccountSettingStore } from "../../../store/indes";
import { AccountSettingServices } from "../../../service/api";
import { useMutation } from "@tanstack/react-query";
import { MODAL_TYPE_KEY } from "../../../constant";

export default function ChangeProfile({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  const { selectedImage, scale, setScale, reset, setNewImage, setOpenAlert } = useAccountSettingStore();

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const uploadMutation = useMutation({
    mutationFn: (base64Photo: string) => AccountSettingServices.useProfileUpload(base64Photo),
    onSuccess: () => setOpenAlert(MODAL_TYPE_KEY.UPLOAD_SUCCESS),
  });

  const cropSize = 500;

  const handlePointerDown = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setHasInteracted(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    setPosition({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
  };

  const handlePointerUp = () => setIsDragging(false);

  const handleSave = () => {
    if (!selectedImage) return;

    const img = new Image();
    img.src = selectedImage;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const size = 500;
      canvas.width = size;
      canvas.height = size;

      ctx.save();
      ctx.translate(position.x + size / 2, position.y + size / 2);
      ctx.scale(scale, scale);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();

      ctx.globalCompositeOperation = "destination-in";
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();

      const dataUrl = canvas.toDataURL("image/png");
      setNewImage(dataUrl);

      const base64String = dataUrl.split(",")[1];
      uploadMutation.mutate(base64String);

      reset();
      setHasInteracted(false);
      onClose();
    };
  };

  if (!selectedImage) return null;

  return (
    <Modal
      opened={opened}
      onClose={() => {
        reset();
        setHasInteracted(false);
        onClose();
      }}
      header="Adjust Image"
      size="xs"
      footer={
        <>
          <Button
            variant="outlineBlue"
            className="w-full"
            onClick={() => {
              reset();
              onClose();
            }}>
            CANCEL
          </Button>
          <Button variant="gradient" className="w-full" onClick={handleSave} loading={uploadMutation.isPending} disabled={uploadMutation.isPending}>
            SAVE
          </Button>
        </>
      }>
      <Box
        className="relative flex justify-center items-center bg-gray-800 overflow-hidden"
        style={{ width: "100%", aspectRatio: "1/1" }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}>
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: `radial-gradient(circle at center, transparent ${cropSize / 2}px, rgba(0,0,0,0.7) ${cropSize / 2 + 2}px)`,
          }}
        />

        <div
          className="absolute border-2 border-white rounded-full pointer-events-none z-20"
          style={{
            width: cropSize,
            height: cropSize,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {!hasInteracted && (
          <Text className="absolute text-white text-sm z-30 pointer-events-none select-none" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
            Drag to adjust image
          </Text>
        )}

        <img
          src={selectedImage}
          alt="preview"
          className="absolute select-none cursor-grab"
          draggable={false}
          onPointerDown={handlePointerDown}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          }}
        />
      </Box>

      <Flex className="w-full items-center gap-3 px-6 py-4 bg-white border-t border-gray-200">
        <IconMinus size={16} color="#969696" />
        <Slider value={scale * 50} onChange={(v) => setScale(v / 50)} min={25} max={200} step={1} className="flex-1" color="blue" />
        <IconPlus size={16} color="#969696" />
      </Flex>
    </Modal>
  );
}
