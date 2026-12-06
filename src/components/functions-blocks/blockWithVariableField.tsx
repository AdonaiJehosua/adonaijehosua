import {a11yLight, CodeBlock} from 'react-code-blocks';
import {Button, TextField, Typography} from '@mui/material';
import {useState} from 'react';

type BlockWithVariableFieldParams = {
    title: string,
    resultTitle: string,
    startResultValue: number,
    startVariable: number,
    func: (arg: number) => number,
}

export function BlockWithVariableField({title, resultTitle, func, startResultValue, startVariable}: BlockWithVariableFieldParams): JSX.Element {

    const [result, setResult] = useState(startResultValue)
    const [variable, setVariable] = useState(startVariable)
    const onClickHandler = () => setResult(func(variable))

    return (
        <div>
            <h1>{title}</h1>
            <CodeBlock
                theme={a11yLight}
                language={'JavaScript'}
                text={func.toString()}
            />
            <TextField InputProps={{inputProps: {min: 1}}} type={'number'} value={variable}
                       onChange={(event) => setVariable(parseInt(event.target.value))}></TextField>
            <Button onClick={onClickHandler}>Рассчитать</Button>
            <Typography>{resultTitle}: {result}</Typography>
        </div>
    )
}
