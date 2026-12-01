import { useState, type KeyboardEvent, } from 'react'

import Box from '../../../Design/Container/Box/Box'
import Text from '../../../Design/Texts/Text'
import ProcessData from './ProcessData'
import './Process.css'
import Container from '../../../Design/Container/Container'
import Image from '../../../Design/Img/Img'



const Process = () => {
    const [activeIndex, setActiveIndex] = useState(0)

    const [activePoint, setActivePoint] = useState<number | null>(0)
    const step = ProcessData[activeIndex]
    const ImageHigh = activePoint === null ? step.img[0] : (step.img[activePoint] ?? step.img[0])
    const Alt = activePoint === null ? step.alt[0] : `${step.alt[activePoint]} – ${step.alt[0]}`

    const selectStep = (index: number) => {
        setActiveIndex(index)
        setActivePoint(0)
    }

    const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
        event.preventDefault()
        const delta = event.key === 'ArrowRight' ? 1 : -1
        const next = (activeIndex + delta + ProcessData.length) % ProcessData.length
        selectStep(next)
        const nextTab = event.currentTarget.querySelector<HTMLButtonElement>(`[data-step="${ProcessData[next].name}"]`)
        nextTab?.focus()
    }

    return (
        <div className="Process" >
            <div className="Process-Inner">
                <div className="Process-Tabs" role="tablist" aria-label="Sales process" onKeyDown={onTabKeyDown}>
                    {ProcessData.map((item, index) => (
                        <button
                            key={item.name}
                            type="button"
                            role="tab"
                            data-step={item.name}
                            className={`Process-Tab${index === activeIndex ? ' is-active' : ''}`}

                            aria-selected={index === activeIndex}
                            aria-controls="process-panel"
                            id={`process-tab-${item.name}`}
                            tabIndex={index === activeIndex ? 0 : -1}
                            onClick={() => selectStep(index)}
                        >

                            {item.name}

                        </button>
                    ))}
                </div>

                <Container className='Process-Card-Outer'>
                    <section
                        className="Process-Card"
                        role="tabpanel"
                        id="process-panel"
                        aria-labelledby={`process-tab-${step.name}`}
                    >

                        <Box className="Process-Info" variant="Transparent">
                            <Container color='Transparent'>
                                <Text textType="H3" weight='500' color="Black" font='Geist'>{step.title}</Text>
                                <Text textType="H5" weight='400' color="Dark" font='Roboto'>{step.body}</Text>
                                {step.point.map((point, index) => (
                                    <Text textType="H6" weight='400' color="Black" font='Roboto'> ✦&nbsp; {point}</Text>
                                ))}
                            </Container>
                        </Box>
                        <Box className="Process-Img">
                            <Image highRes={step.img[0]} lowRes={ImageHigh} alt={Alt} />

                        </Box>

                    </section>
                </Container>
            </div>
        </div>
    )
}

export default Process
