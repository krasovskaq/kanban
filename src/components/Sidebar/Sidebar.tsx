import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar as CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { ru } from "date-fns/locale"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useState } from "react"
import { format } from "date-fns"
export const Sidebar = () => {1
    const [date, setDate] = useState<Date | undefined>(new Date())

    const status = [
        {label: "К выполнению", value:"todo"},
        {label: "В процессе", value:"inProgress"},
        {label: "Выполнено", value:"done"},
    ]

    const priority = [
        {label: "Низкий", value:"low"},
        {label: "Средний", value:"medium"},
        {label: "Высокий", value:"high"},
    ]
   
 
    return (
        <div>
            <form action="" className="flex flex-col">


                <label> Название задачи:
                    <input />
                </label>

                  <Select items={status}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Выберите статус" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                        {status.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                            {item.label}
                            </SelectItem>
                        ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
               
                
                    <Select items={priority}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Выберите приоритет" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                        {priority.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                            {item.label}
                            </SelectItem>
                        ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                

                  <label>
                    Описание
                    <textarea/>
                </label>

                   <label>
                    Исполнитель
                    <input/>
                </label>

                   <label>
                    Дедлайн:
                    <Popover>
                        <PopoverTrigger asChild>
                            <button
                            type="button">
                                {date ? 
                                (format(date, "dd.MM.yyyy", { locale: ru})) : 
                                (<span>Укажите дедлайн</span>)
                                }
                                  <CalendarIcon />
                            </button>
                          
                        </PopoverTrigger>
                        <PopoverContent>
                             <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="rounded-lg border "
                                locale={ru}
                            />
                        </PopoverContent>
                    </Popover>
                </label>
                <button>
                    Добавить задачу
                </button>
            </form>
        </div>
    )
}