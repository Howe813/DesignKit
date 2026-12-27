import { DayPicker, type DayPickerProps } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
export function DatePicker(props: DayPickerProps) {
  return (
    <div className="dk-x dk-date">
      <DayPicker locale={zhCN} showOutsideDays {...props} />
    </div>
  );
}
